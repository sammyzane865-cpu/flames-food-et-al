"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";

const SEEN_KEY = "flames:intro-seen";

/**
 * The opening moment. A dark panel holds the logo, then lifts to reveal the
 * hero underneath. Runs once per browser session — a repeat visitor within the
 * same session goes straight to the page.
 */
export function IntroOverlay() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = React.useState(false);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* private mode — just play it */
    }

    if (seen || reduce) {
      setReady(true);
      document.body.dataset.introDone = "true";
      return;
    }

    setPlaying(true);
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setPlaying(false);
      setReady(true);
      document.body.style.overflow = "";
      document.body.dataset.introDone = "true";
      try {
        window.sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
    }, 1500);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  if (ready && !playing) return null;

  return (
    <AnimatePresence>
      {playing ? (
        <motion.div
          key="intro"
          aria-hidden
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center surface-ink noise"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <Image
              src="/brand/logo-mark.png"
              alt=""
              width={1520}
              height={1120}
              priority
              sizes="260px"
              className="h-24 w-auto sm:h-28"
            />
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-6 text-[0.65rem] font-semibold tracking-[0.42em] text-gold uppercase"
            >
              {site.descriptor}
            </motion.span>

            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: "easeInOut" }}
              className="mt-7 h-px w-32 origin-left bg-gradient-to-r from-transparent via-brand to-transparent"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** True once the intro has finished (or was skipped), so the hero can start. */
export function useIntroDone() {
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    if (document.body.dataset.introDone === "true") {
      setDone(true);
      return;
    }
    const observer = new MutationObserver(() => {
      if (document.body.dataset.introDone === "true") {
        setDone(true);
        observer.disconnect();
      }
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-intro-done"],
    });
    return () => observer.disconnect();
  }, []);

  return done;
}
