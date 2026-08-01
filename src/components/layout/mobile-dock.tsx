"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChefHat,
  Home,
  Images,
  Phone,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { cn } from "@/lib/utils";

/** Nav order is preserved left to right, with the cart raised in the middle. */
const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "/catering", label: "Catering", icon: ChefHat },
  { href: "/gallery", label: "Gallery", icon: Images },
  { href: "/contact", label: "Contact", icon: Phone },
] as const;

export function MobileDock() {
  const pathname = usePathname();
  const { count, setOpen, hydrated } = useCart();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const renderLink = ({ href, label, icon: Icon }: (typeof links)[number]) => {
    const active = isActive(href);
    return (
      <Link
        key={href}
        href={href}
        aria-label={label}
        aria-current={active ? "page" : undefined}
        className={cn(
          "relative flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-full px-2 transition-colors duration-200 sm:h-11 sm:min-w-11 sm:px-3",
          active ? "text-white" : "text-white/55",
        )}
      >
        {active ? (
          <motion.span
            layoutId="dock-active"
            className="absolute inset-0 rounded-full bg-white/12"
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          />
        ) : null}
        <Icon className="relative size-[1.1rem] shrink-0" strokeWidth={1.9} />
        {/* Six slots is tight — the label only appears where there's room for it. */}
        {active ? (
          <span className="relative hidden text-xs font-medium whitespace-nowrap min-[400px]:inline">
            {label}
          </span>
        ) : null}
      </Link>
    );
  };

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-2 pt-2 sm:px-4 lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex max-w-full items-center gap-0.5 rounded-full border border-white/10 bg-ink/95 p-1.5 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:gap-1">
        {links.slice(0, 3).map(renderLink)}

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open your order${count ? `, ${count} items` : ""}`}
          className="relative mx-0.5 grid size-11 shrink-0 place-items-center rounded-full surface-ember text-white shadow-[0_8px_22px_-6px_rgba(245,124,0,0.95)] transition-transform active:scale-95 sm:mx-1 sm:size-12"
        >
          <ShoppingBag className="size-[1.1rem]" strokeWidth={1.9} />
          <AnimatePresence>
            {hydrated && count > 0 ? (
              <motion.span
                key={count}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-ink px-1.5 text-[0.65rem] font-bold text-white tabular-nums ring-2 ring-white/20"
              >
                {count}
              </motion.span>
            ) : null}
          </AnimatePresence>
        </button>

        {links.slice(3).map(renderLink)}
      </div>
    </nav>
  );
}
