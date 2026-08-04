"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { useIntroDone } from "@/components/shared/intro-overlay";
import { site } from "@/lib/site";
import { orderNowLink } from "@/lib/whatsapp";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Content rises in sequence once the intro panel has lifted. */
const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.09, ease: EASE },
  }),
};

export function Hero() {
  const introDone = useIntroDone();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  /** Three depths: glow furthest back, content nearest, so they separate. */
  const glowY = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 260]);
  const contentY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -70]);
  const contentFade = useTransform(scrollY, [0, 480], [1, reduce ? 1 : 0.1]);

  return (
    <section
      id="site-hero"
      className="relative isolate flex min-h-[92svh] items-center overflow-hidden surface-ink noise"
      aria-label="Welcome to Flames Food Et Al"
    >
      <motion.div
        aria-hidden
        style={{ y: glowY }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 left-1/2 size-[46rem] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]" />
        <div className="absolute bottom-[-12rem] left-[8%] size-[30rem] rounded-full bg-gold/10 blur-[130px]" />
        <div className="absolute top-[42%] right-[-8rem] size-[26rem] rounded-full bg-brand-strong/18 blur-[120px]" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentFade }}
        className="container-page relative z-10 py-28 text-center lg:py-32"
      >
        <motion.div
          custom={0}
          variants={rise}
          initial="hidden"
          animate={introDone ? "show" : "hidden"}
          className="mx-auto w-fit"
        >
          <Image
            src="/brand/logo-mark.png"
            alt={`${site.name} logo`}
            width={1520}
            height={1120}
            priority
            sizes="(max-width: 640px) 220px, 340px"
            className="h-28 w-auto drop-shadow-[0_20px_45px_rgba(0,0,0,0.55)] sm:h-36 lg:h-40"
          />
        </motion.div>

        <motion.p
          custom={1}
          variants={rise}
          initial="hidden"
          animate={introDone ? "show" : "hidden"}
          className="mt-8 text-[0.7rem] font-semibold tracking-[0.42em] text-gold uppercase sm:text-xs"
        >
          {site.descriptor}
        </motion.p>

        <h1 className="mx-auto mt-5 max-w-4xl text-5xl leading-[1.04] font-medium text-white sm:text-6xl lg:text-7xl">
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "115%" }}
              animate={introDone ? { y: "0%" } : { y: "115%" }}
              transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
            >
              The Secret is in{" "}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.12em]">
            <motion.span
              className="block"
              initial={{ y: "115%" }}
              animate={introDone ? { y: "0%" } : { y: "115%" }}
              transition={{ duration: 0.85, delay: 0.28, ease: EASE }}
            >
              the <span className="text-gradient-ember italic">Taste.</span>
            </motion.span>
          </span>
        </h1>

        <motion.p
          custom={5}
          variants={rise}
          initial="hidden"
          animate={introDone ? "show" : "hidden"}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
        >
          Fresh Nigerian and Intercontinental Meals &amp; Premium Catering Services
        </motion.p>

        <motion.div
          custom={6}
          variants={rise}
          initial="hidden"
          animate={introDone ? "show" : "hidden"}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <Button asChild size="lg" className="w-full sm:w-auto">
            <a href={orderNowLink} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5" />
              Order Now
            </a>
          </Button>
          <Button asChild size="lg" variant="outlineLight" className="w-full sm:w-auto">
            <Link href="/menu">
              View Menu
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute inset-x-0 bottom-8 z-10 flex justify-center"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="h-9 w-[1px] bg-gradient-to-b from-transparent via-white/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
