"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";

/**
 * The site hands off to WhatsApp but can never know whether the customer
 * actually pressed send — so it doesn't guess. When they come back to the tab
 * we ask, and keep their items either way until they tell us otherwise.
 */
export function OrderReturnPrompt() {
  const { lines, pendingSince, clear, dismissPending, setOpen } = useCart();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (!pendingSince || lines.length === 0) {
      setVisible(false);
      return;
    }

    const check = () => {
      /** Ignore the instant blur/focus of the link opening itself. */
      const settled = Date.now() - pendingSince > 2500;
      if (document.visibilityState === "visible" && settled) setVisible(true);
    };

    const timer = window.setTimeout(check, 2600);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("focus", check);
    };
  }, [pendingSince, lines.length]);

  const keep = () => {
    setVisible(false);
    dismissPending();
  };

  const startFresh = () => {
    setVisible(false);
    clear();
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-label="Did you send your order?"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-[4.75rem] z-[45] flex justify-center p-4 lg:bottom-6"
          style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
        >
          <div className="w-full max-w-md rounded-3xl border border-border bg-white p-5 shadow-lift">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-success/10 text-success">
                <CheckCircle2 className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg leading-tight">
                  Did you send your order?
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  We&apos;ve kept your items in the cart just in case.
                </p>
              </div>
              <button
                type="button"
                onClick={keep}
                aria-label="Dismiss"
                className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button size="sm" className="flex-1" onClick={startFresh}>
                Yes, start a new order
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1"
                onClick={() => {
                  keep();
                  setOpen(true);
                }}
              >
                No, keep my items
              </Button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
