"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const inner: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%" },
};

/**
 * A heading that rises out from behind a mask rather than simply fading.
 *
 * The viewport trigger sits on the outer wrapper, never on the masked span.
 * IntersectionObserver accounts for clipping by an ancestor's overflow, so a
 * span translated fully outside its own `overflow-hidden` parent reports zero
 * intersection and would never animate in. The parent drives the state; the
 * child only inherits it.
 */
export function RevealText({
  children,
  delay = 0,
  className,
  amount = 0.3,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  amount?: number;
}) {
  return (
    <motion.span
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      className={cn("block overflow-hidden", className)}
    >
      <motion.span
        className="block"
        variants={inner}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
