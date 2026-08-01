"use client";

import { motion, type Variants } from "framer-motion";
import * as React from "react";

const directions = {
  up: { y: 14, x: 0 },
  down: { y: -14, x: 0 },
  left: { x: 18, y: 0 },
  right: { x: -18, y: 0 },
  none: { x: 0, y: 0 },
} as const;

export interface RevealProps extends React.ComponentProps<typeof motion.div> {
  delay?: number;
  duration?: number;
  from?: keyof typeof directions;
  amount?: number;
  once?: boolean;
}

/** Scroll-triggered fade + slide. The workhorse animation of the site. */
export function Reveal({
  children,
  delay = 0,
  duration = 0.5,
  from = "up",
  amount = 0.2,
  once = true,
  ...props
}: RevealProps) {
  const offset = directions[from];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Parent wrapper that staggers each direct <RevealItem> child. */
export function RevealGroup({
  children,
  stagger = 0.05,
  delay = 0,
  amount = 0.15,
  ...props
}: React.ComponentProps<typeof motion.div> & {
  stagger?: number;
  delay?: number;
  amount?: number;
}) {
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={variants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function RevealItem({
  children,
  ...props
}: React.ComponentProps<typeof motion.div>) {
  return (
    <motion.div variants={itemVariants} {...props}>
      {children}
    </motion.div>
  );
}
