"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { cn } from "@/lib/utils";

export function CartButton({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const { count, setOpen } = useCart();

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Open your order${count ? `, ${count} items` : ""}`}
      className={cn(
        "relative grid size-11 place-items-center rounded-full border transition-colors duration-200",
        tone === "dark"
          ? "border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
          : "border-border bg-white text-ink hover:border-brand hover:text-brand",
        className,
      )}
    >
      <ShoppingBag className="size-[1.15rem]" />
      <AnimatePresence>
        {count > 0 ? (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
            className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-brand px-1.5 text-[0.65rem] font-bold text-white tabular-nums shadow-[0_4px_12px_-2px_rgba(245,124,0,0.9)]"
          >
            {count}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </button>
  );
}
