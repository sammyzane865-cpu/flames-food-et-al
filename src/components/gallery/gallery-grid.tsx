"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { DishVisual } from "@/components/shared/dish-visual";
import { galleryCategories, galleryImages, type GalleryCategory } from "@/lib/gallery";

const aspectClass = {
  tall: "aspect-[3/4]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
} as const;

export function GalleryGrid() {
  const [filter, setFilter] = React.useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = React.useState<number | null>(null);

  const visible = React.useMemo(
    () =>
      filter === "All"
        ? galleryImages
        : galleryImages.filter((image) => image.category === filter),
    [filter],
  );

  const close = React.useCallback(() => setLightbox(null), []);
  const step = React.useCallback(
    (direction: 1 | -1) =>
      setLightbox((current) =>
        current === null
          ? null
          : (current + direction + visible.length) % visible.length,
      ),
    [visible.length],
  );

  React.useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  const active = lightbox === null ? null : visible[lightbox];

  return (
    <>
      {/* Filters */}
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="no-scrollbar -mx-1 flex justify-start gap-2 overflow-x-auto px-1 pb-2 sm:justify-center"
      >
        {galleryCategories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={filter === category}
            onClick={() => setFilter(category)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
              filter === category
                ? "text-white"
                : "text-muted-foreground hover:text-ink"
            }`}
          >
            {filter === category ? (
              <motion.span
                layoutId="gallery-pill"
                className="absolute inset-0 rounded-full surface-ember shadow-[0_8px_22px_-10px_rgba(245,124,0,0.9)]"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            ) : (
              <span className="absolute inset-0 rounded-full border border-border bg-white" />
            )}
            <span className="relative">{category}</span>
          </button>
        ))}
      </div>

      {/* Masonry */}
      <div className="mt-12 columns-2 gap-4 lg:columns-3 xl:columns-4 [&>*]:mb-4">
        <AnimatePresence mode="popLayout">
          {visible.map((image, index) => (
            <motion.button
              key={image.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15, margin: "0px 0px -80px 0px" }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.65,
                /* Stagger across a row, not the whole set — otherwise the last
                   tiles wait seconds for their turn. */
                delay: (index % 4) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setLightbox(index)}
              aria-label={`Open image: ${image.caption}`}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <DishVisual
                name={image.caption}
                seed={image.id}
                src={image.src}
                rounded="rounded-2xl"
                className={`w-full ${aspectClass[image.aspect]}`}
                sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
              />
              <span className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/85 via-ink/15 to-transparent p-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Expand className="mb-3 size-5 text-white/80" aria-hidden />
                <span className="text-sm font-medium text-white">{image.caption}</span>
                <span className="mt-0.5 text-xs text-white/60">{image.category}</span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-ink/92 p-4 backdrop-blur-md sm:p-8"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close image"
              className="absolute top-5 right-5 grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              <X className="size-5" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-4 grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:left-8"
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-4 grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:right-8"
            >
              <ChevronRight className="size-5" />
            </button>

            <motion.figure
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-3xl"
            >
              <DishVisual
                name={active.caption}
                seed={active.id}
                src={active.src}
                rounded="rounded-3xl"
                className="aspect-[4/3] w-full shadow-lift"
                sizes="(max-width: 768px) 92vw, 768px"
              />
              <figcaption className="mt-5 text-center">
                <p className="font-display text-xl text-white">{active.caption}</p>
                <p className="mt-1 text-sm text-white/50">
                  {active.category} · {(lightbox ?? 0) + 1} of {visible.length}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
