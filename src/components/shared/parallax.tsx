"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface ParallaxProps extends React.ComponentProps<typeof motion.div> {
  /** Pixels of drift across the element's full pass through the viewport. */
  distance?: number;
  /** Negative moves against the scroll (feels closer), positive with it. */
  direction?: 1 | -1;
}

/**
 * Drifts its children as they pass through the viewport. Deliberately small —
 * enough to give depth, not enough to feel like a gimmick.
 */
export function Parallax({
  children,
  distance = 40,
  direction = -1,
  style,
  ...props
}: ParallaxProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const raw = useTransform(
    scrollYProgress,
    [0, 1],
    [distance * direction * -1, distance * direction],
  );
  const y = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.div ref={ref} style={reduce ? style : { y, ...style }} {...props}>
      {children}
    </motion.div>
  );
}

/**
 * Same idea for a background layer that should lag the page as you scroll past
 * it — used behind the hero.
 */
export function ParallaxLayer({
  children,
  speed = 0.4,
  className,
}: {
  children?: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) => (reduce ? 0 : value * speed));

  return (
    <motion.div style={{ y }} className={className} aria-hidden>
      {children}
    </motion.div>
  );
}
