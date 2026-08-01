"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import * as React from "react";
import { motion } from "framer-motion";
import { ParallaxLayer } from "@/components/shared/parallax";
import { RevealText } from "@/components/shared/reveal-text";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumb: { name: string; href: string }[];
  children?: React.ReactNode;
}

/** The dark banner that opens every inner page. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: PageHeroProps) {
  return (
    <section
      id="site-hero"
      className="relative isolate overflow-hidden surface-ink pt-32 pb-20 text-white noise lg:pt-40 lg:pb-24"
    >
      <ParallaxLayer speed={0.3} className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-brand/22 blur-[130px]" />
        <div className="absolute right-[-8rem] bottom-[-10rem] size-[24rem] rounded-full bg-gold/12 blur-[110px]" />
      </ParallaxLayer>

      <div className="container-page relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/50">
            {breadcrumb.map((crumb, index) => {
              const last = index === breadcrumb.length - 1;
              return (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight className="size-3.5 opacity-60" aria-hidden />
                  ) : null}
                  {last ? (
                    <span aria-current="page" className="text-gold">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {eyebrow ? (
          <p className="mt-8 text-[0.7rem] font-semibold tracking-[0.32em] text-brand uppercase">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="mt-4 max-w-3xl text-5xl leading-[1.04] font-medium sm:text-6xl lg:text-7xl">
          <RevealText className="pb-[0.08em]">{title}</RevealText>
        </h1>

        {description ? (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70"
          >
            {description}
          </motion.p>
        ) : null}

        {children ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
            className="mt-9"
          >
            {children}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
