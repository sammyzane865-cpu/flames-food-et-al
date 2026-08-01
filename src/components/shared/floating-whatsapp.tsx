"use client";

import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { orderNowLink } from "@/lib/whatsapp";

/** Persistent WhatsApp affordance — appears once the hero is behind you. */
export function FloatingWhatsApp() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 620);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href={orderNowLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed right-8 bottom-8 z-40 hidden size-14 place-items-center rounded-full bg-success text-white shadow-[0_16px_40px_-12px_rgba(46,125,50,0.8)] transition-transform hover:scale-105 lg:grid"
        >
          <WhatsAppIcon className="size-7" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
