"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DishVisual } from "@/components/shared/dish-visual";
import { SectionHeading } from "@/components/shared/section-heading";
import { featuredItems, getCategory } from "@/lib/menu";

export function FeaturedCarousel() {
  const scroller = React.useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = React.useState(true);
  const [atEnd, setAtEnd] = React.useState(false);

  const syncEdges = React.useCallback(() => {
    const node = scroller.current;
    if (!node) return;
    setAtStart(node.scrollLeft < 8);
    setAtEnd(node.scrollLeft + node.clientWidth >= node.scrollWidth - 8);
  }, []);

  React.useEffect(() => {
    syncEdges();
  }, [syncEdges]);

  const scrollBy = (direction: 1 | -1) => {
    const node = scroller.current;
    if (!node) return;
    node.scrollBy({ left: direction * (node.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="py-20 lg:py-28" aria-labelledby="featured-heading">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Chef's selection"
            title={
              <span id="featured-heading">
                Dishes people come
                <br className="hidden sm:block" /> back for
              </span>
            }
            description="A short list from a much longer menu. Tap any dish to see it priced in full."
            className="md:max-w-xl"
          />

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={atStart}
              aria-label="Previous dishes"
              className="grid size-11 place-items-center rounded-full border border-border transition-colors duration-200 hover:border-brand hover:text-brand disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              disabled={atEnd}
              aria-label="More dishes"
              className="grid size-11 place-items-center rounded-full border border-border transition-colors duration-200 hover:border-brand hover:text-brand disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          onScroll={syncEdges}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scroll-padding-inline:1.25rem]"
        >
          {featuredItems.map((item, index) => {
            const category = getCategory(item.category);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.06, 0.36),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-[17rem] shrink-0 snap-start sm:w-[19rem]"
              >
                <Link
                  href={`/menu#${item.category}`}
                  aria-label={`${item.name} — see it on the menu`}
                  className="group block overflow-hidden rounded-3xl border border-border bg-white transition-colors duration-200 hover:border-brand/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <div className="relative overflow-hidden">
                    <DishVisual
                      name={item.name}
                      seed={item.id}
                      src={item.image}
                      fit={item.fit}
                      rounded="rounded-none"
                      className="aspect-[4/3] w-full"
                      sizes="(max-width: 640px) 70vw, 19rem"
                    />

                    {item.tags?.length ? (
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2 transition-opacity duration-200 group-hover:opacity-0">
                        <Badge variant="glass">{item.tags[0]}</Badge>
                      </div>
                    ) : null}

                    {/* Slides up out of the image on hover */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-ink/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <span className="flex w-full translate-y-3 items-center gap-2 p-5 text-sm font-semibold text-white transition-transform duration-300 group-hover:translate-y-0">
                        See it on the menu
                        <ArrowRight className="size-4" />
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-brand uppercase">
                      {category?.name}
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-tight">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground transition-colors duration-200 group-hover:text-brand">
                        View on menu
                      </span>
                      <span className="grid size-10 place-items-center rounded-full bg-ink text-white transition-colors duration-200 group-hover:bg-brand">
                        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}

          <Link
            href="/menu"
            className="group grid w-[17rem] shrink-0 snap-start place-items-center rounded-3xl border border-dashed border-border bg-muted/40 p-8 text-center transition-colors hover:border-brand hover:bg-brand-soft sm:w-[19rem]"
          >
            <span>
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-white text-brand shadow-soft">
                <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
              <span className="mt-4 block font-display text-xl">See the full menu</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                Seven categories, everything priced.
              </span>
            </span>
          </Link>
        </div>

        <div className="mt-8 flex justify-center md:hidden">
          <Button asChild variant="outline">
            <Link href="/menu">
              View full menu
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
