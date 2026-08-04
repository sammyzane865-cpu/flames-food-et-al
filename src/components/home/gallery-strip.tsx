import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DishVisual } from "@/components/shared/dish-visual";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Parallax } from "@/components/shared/parallax";
import { galleryImages } from "@/lib/gallery";

const strip = galleryImages.slice(0, 6);

export function GalleryStrip() {
  return (
    <section className="bg-muted/60 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="The gallery"
          title="A look into the dining area"
          description="Plates, people and events — a small sample of what we do every week."
        />

        <RevealGroup className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {strip.map((image, index) => (
            <RevealItem
              key={image.id}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 || index === 3 ? "row-span-2" : ""
              }`}
            >
              {/* Scaled up so the drift never exposes an edge inside the
                  clipped tile. */}
              <Parallax
                distance={index % 2 === 0 ? 22 : 14}
                direction={index % 2 === 0 ? -1 : 1}
                className="h-full scale-[1.12]"
              >
                <DishVisual
                  name={image.caption}
                  seed={image.id}
                  src={image.src}
                  rounded="rounded-2xl"
                  className={
                    index === 0 || index === 3
                      ? "aspect-[3/4] w-full"
                      : "aspect-[4/3] w-full"
                  }
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
              </Parallax>
              <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-ink/10 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <p className="text-sm font-medium text-white">{image.caption}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 font-semibold text-brand transition-colors hover:text-brand-strong"
          >
            Browse the full gallery
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
