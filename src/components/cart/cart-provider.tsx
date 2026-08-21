"use client";

import * as React from "react";
import { toast } from "sonner";
import type { CartLine } from "@/lib/cart-types";
import { site } from "@/lib/site";

interface CartContextValue {
  lines: CartLine[];
  count: number;
  /** Food only, before packaging. */
  subtotal: number;
  /** How many takeaway packs the food portions need. */
  packs: number;
  packagingTotal: number;
  total: number;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  /** False until the saved cart has been read back from storage. */
  hydrated: boolean;
  /** When the customer last tapped through to WhatsApp, if they have. */
  pendingSince: number | null;
  /** Record that they've been handed off to WhatsApp. */
  markSent: () => void;
  /** They've told us the order wasn't sent — stop asking. */
  dismissPending: () => void;
}

const CartContext = React.createContext<CartContextValue | null>(null);

const STORAGE_KEY = "flames:cart";

/** A cart older than this is almost certainly abandoned, not in progress. */
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

interface StoredCart {
  lines: CartLine[];
  pendingSince: number | null;
  updatedAt: number;
}

function isLine(line: unknown): line is CartLine {
  const value = line as CartLine;
  return (
    typeof value?.id === "string" &&
    typeof value?.name === "string" &&
    typeof value?.price === "number" &&
    typeof value?.quantity === "number" &&
    value.quantity > 0
  );
}

/**
 * Reads the saved cart, tolerating both the current shape and the earlier
 * bare-array format. Anything stale, malformed or tampered with is discarded
 * rather than trusted.
 */
function parseStored(raw: string | null): StoredCart | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed)) {
      const lines = parsed.filter(isLine);
      return lines.length ? { lines, pendingSince: null, updatedAt: Date.now() } : null;
    }

    if (!Array.isArray(parsed?.lines)) return null;
    if (
      typeof parsed.updatedAt === "number" &&
      Date.now() - parsed.updatedAt > MAX_AGE_MS
    ) {
      return null;
    }

    const lines = parsed.lines.filter(isLine);
    if (!lines.length) return null;

    return {
      lines,
      pendingSince:
        typeof parsed.pendingSince === "number" ? parsed.pendingSince : null,
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<CartLine[]>([]);
  const [isOpen, setOpen] = React.useState(false);
  const [hydrated, setHydrated] = React.useState(false);
  const [pendingSince, setPendingSince] = React.useState<number | null>(null);

  /**
   * Restore after mount rather than during render — the server has no
   * localStorage, so seeding initial state from it would break hydration.
   */
  React.useEffect(() => {
    try {
      const stored = parseStored(window.localStorage.getItem(STORAGE_KEY));
      if (stored) {
        setLines(stored.lines);
        setPendingSince(stored.pendingSince);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      /* storage blocked — carry on with an empty cart */
    }
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      if (!lines.length) {
        window.localStorage.removeItem(STORAGE_KEY);
        return;
      }
      const payload: StoredCart = {
        lines,
        pendingSince,
        updatedAt: Date.now(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* quota or private mode — the cart still works for this session */
    }
  }, [lines, pendingSince, hydrated]);

  const add = React.useCallback((line: Omit<CartLine, "quantity">, quantity = 1) => {
    /** A new item means they're still building — stop treating it as sent. */
    setPendingSince(null);

    setLines((current) => {
      const existing = current.find((entry) => entry.id === line.id);
      if (existing) {
        return current.map((entry) =>
          entry.id === line.id
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry,
        );
      }
      return [...current, { ...line, quantity }];
    });

    toast.success(`${line.name} added`, {
      description:
        quantity > 1 ? `${quantity} portions in your order` : "Added to your order",
    });
  }, []);

  const setQuantity = React.useCallback((id: string, quantity: number) => {
    setLines((current) =>
      quantity <= 0
        ? current.filter((entry) => entry.id !== id)
        : current.map((entry) => (entry.id === id ? { ...entry, quantity } : entry)),
    );
  }, []);

  const remove = React.useCallback((id: string) => {
    setLines((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const clear = React.useCallback(() => {
    setLines([]);
    setPendingSince(null);
  }, []);

  const markSent = React.useCallback(() => setPendingSince(Date.now()), []);
  const dismissPending = React.useCallback(() => setPendingSince(null), []);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

  /**
   * Bottled drinks need no container, and some combos already come in their
   * own box — neither counts towards the takeaway packs.
   */
  const portions = lines
    .filter((line) => line.category !== "drinks" && !line.packed)
    .reduce((sum, line) => sum + line.quantity, 0);

  const packs = Math.ceil(portions / site.packaging.portionsPerPack);
  const packagingTotal = packs * site.packaging.price;
  const total = subtotal + packagingTotal;

  const value = React.useMemo<CartContextValue>(
    () => ({
      lines,
      count,
      subtotal,
      packs,
      packagingTotal,
      total,
      isOpen,
      setOpen,
      add,
      setQuantity,
      remove,
      clear,
      hydrated,
      pendingSince,
      markSent,
      dismissPending,
    }),
    [
      lines,
      count,
      subtotal,
      packs,
      packagingTotal,
      total,
      isOpen,
      add,
      setQuantity,
      remove,
      clear,
      hydrated,
      pendingSince,
      markSent,
      dismissPending,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return context;
}
