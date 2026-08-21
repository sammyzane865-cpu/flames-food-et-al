"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { QuantityStepper } from "@/components/cart/quantity-stepper";
import { useCart } from "@/components/cart/cart-provider";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { orderLink } from "@/lib/whatsapp";
import { formatNaira } from "@/lib/utils";
import { site } from "@/lib/site";

export function CartSheet() {
  const {
    lines,
    isOpen,
    setOpen,
    setQuantity,
    remove,
    subtotal,
    packs,
    packagingTotal,
    total,
    clear,
    markSent,
  } = useCart();

  const [customerName, setCustomerName] = React.useState("");
  const [phoneNumber, setPhoneNumber] = React.useState("");
  const [deliveryAddress, setDeliveryAddress] = React.useState("");
  const [note, setNote] = React.useState("");

  const href = orderLink(
    lines,
    total,
    { customerName, phoneNumber, deliveryAddress, note },
    packs,
  );

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Your Order</SheetTitle>
          <SheetDescription>
            Review your selection, then send it straight to our kitchen on WhatsApp. No
            payment is taken on this website.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-20 text-center">
              <div className="grid size-16 place-items-center rounded-full bg-brand-soft text-brand">
                <ShoppingBag className="size-7" />
              </div>
              <p className="mt-5 font-display text-xl">Your order is empty</p>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                Browse the menu and add a few things — combos, mains, grills, sides.
              </p>
              <Button asChild variant="outline" className="mt-6">
                <Link href="/menu" onClick={() => setOpen(false)}>
                  View the menu
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="space-y-3">
              <AnimatePresence initial={false}>
                {lines.map((line) => (
                  <motion.li
                    key={line.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="rounded-2xl border border-border bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{line.name}</p>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {formatNaira(line.price)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        aria-label={`Remove ${line.name}`}
                        className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <QuantityStepper
                        size="sm"
                        value={line.quantity}
                        onChange={(quantity) => setQuantity(line.id, quantity)}
                        min={0}
                        label={line.name}
                      />
                      <span className="font-display text-lg tabular-nums">
                        {formatNaira(line.price * line.quantity)}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}

          {lines.length > 0 ? (
            <div className="mt-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                Your details
              </p>
              <div className="space-y-1.5">
                <Label htmlFor="cart-name">Full name</Label>
                <Input
                  id="cart-name"
                  value={customerName}
                  autoComplete="name"
                  onChange={(event) => setCustomerName(event.target.value)}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cart-phone">Phone number</Label>
                <Input
                  id="cart-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phoneNumber}
                  onChange={(event) => setPhoneNumber(event.target.value)}
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cart-address">Delivery address</Label>
                <Textarea
                  id="cart-address"
                  value={deliveryAddress}
                  autoComplete="street-address"
                  onChange={(event) => setDeliveryAddress(event.target.value)}
                  placeholder="Enter your delivery address"
                  className="min-h-20"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cart-note">Anything else? (optional)</Label>
                <Textarea
                  id="cart-note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Any special requests"
                  className="min-h-16"
                />
              </div>
            </div>
          ) : null}
        </div>

        {lines.length > 0 ? (
          <SheetFooter className="space-y-4">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="tabular-nums">{formatNaira(subtotal)}</span>
            </div>
            {packs > 0 ? (
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-muted-foreground">
                  {site.packaging.label} ×{packs}
                  <span className="ml-1 text-xs opacity-70">
                    ({site.packaging.portionsPerPack} portions per pack)
                  </span>
                </span>
                <span className="tabular-nums">{formatNaira(packagingTotal)}</span>
              </div>
            ) : null}
            <div className="flex items-baseline justify-between border-t border-border pt-3">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="font-display text-3xl tabular-nums">
                {formatNaira(total)}
              </span>
            </div>
            <Button asChild size="lg" variant="success" className="w-full">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  markSent();
                  setOpen(false);
                }}
              >
                <WhatsAppIcon className="size-5" />
                Place Order on WhatsApp
              </a>
            </Button>
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={clear}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-destructive hover:bg-destructive/5 hover:text-destructive"
              >
                <Trash2 className="size-3.5" />
                Clear order
              </button>
              <span className="max-w-[60%] text-right text-xs text-muted-foreground">
                {site.delivery.short} · fee by distance
              </span>
            </div>
          </SheetFooter>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
