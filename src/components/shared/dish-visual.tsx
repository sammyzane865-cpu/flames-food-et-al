"use client";

import Image from "next/image";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Renders the dish photograph when one exists at `src`, and an on-brand
 * generated visual when it doesn't — so the layout is never broken by a
 * missing image while the client's photography is being shot.
 *
 * To use real photography: drop the file in /public/images/menu/ and set
 * `image:"/images/menu/your-file.jpg"` on the item in src/lib/menu.ts.
 */

const palettes = [
  ["#f57c00", "#ffb648", "#ffd54f"],
  ["#d96a00", "#f57c00", "#ffa726"],
  ["#8c3b00", "#d96a00", "#ffb648"],
  ["#b34700", "#ff8f2e", "#ffd54f"],
  ["#5c2a00", "#b35400", "#f57c00"],
];

function hash(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

interface DishVisualProps {
  name: string;
  seed: string;
  src?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  rounded?: string;
  /** Bottled drinks are shot on white — contain them instead of cropping. */
  fit?: "cover" | "contain";
}

export function DishVisual({
  name,
  seed,
  src,
  className,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  rounded = "rounded-2xl",
  fit = "cover",
}: DishVisualProps) {
  const [failed, setFailed] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);
  const showImage = Boolean(src) && !failed;

  const h = hash(seed);
  const palette = palettes[h % palettes.length];
  const angle = 115 + (h % 60);
  const initials = name
    .replace(/[^a-zA-Z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden",
        fit === "contain" ? "bg-brand-soft" : "bg-muted",
        rounded,
        className,
      )}
    >
      {showImage ? (
        <>
          {!loaded ? (
            <Skeleton aria-hidden className="absolute inset-0 rounded-none" />
          ) : null}
          <Image
            src={src as string}
            alt={name}
            fill
            sizes={sizes}
            priority={priority}
            onError={() => setFailed(true)}
            onLoad={() => setLoaded(true)}
            className={cn(
              "transition-opacity duration-200 ease-out",
              fit === "contain" ? "object-contain p-6" : "object-cover",
              loaded ? "opacity-100" : "opacity-0",
            )}
          />
        </>
      ) : (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(${angle}deg, ${palette[0]} 0%, ${palette[1]} 52%, ${palette[2]} 100%)`,
          }}
        >
          <div
            className="absolute inset-0 opacity-60 mix-blend-soft-light"
            style={{
              backgroundImage:
                "radial-gradient(60% 55% at 25% 20%, rgba(255,255,255,0.55), transparent 65%), radial-gradient(45% 45% at 82% 78%, rgba(0,0,0,0.35), transparent 70%)",
            }}
          />
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-display text-5xl font-medium tracking-tight text-white/85 drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]">
              {initials || "F"}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
        </div>
      )}

      {!showImage ? <span className="sr-only">{name}</span> : null}
    </div>
  );
}
