import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

interface LogoProps {
  className?: string;
  imageClassName?: string;
  tone?: "light" | "dark";
  showWordmark?: boolean;
  priority?: boolean;
}

/**
 * The brand mark, extracted from the client's logo artwork with a
 * transparent background so it sits on any surface.
 */
export function Logo({
  className,
  imageClassName,
  tone = "light",
  showWordmark = false,
  priority = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn("group flex items-center gap-3", className)}
    >
      <Image
        src="/brand/logo-mark.png"
        alt={`${site.name} logo`}
        width={1520}
        height={1120}
        priority={priority}
        sizes="180px"
        className={cn(
          "h-11 w-auto transition-transform duration-200 ease-out group-hover:scale-105 sm:h-12",
          tone === "dark" && "drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]",
          imageClassName,
        )}
      />
      {showWordmark ? (
        <span className="sr-only sm:not-sr-only">
          <span
            className={cn(
              "block font-display text-lg leading-none",
              tone === "dark" ? "text-white" : "text-ink",
            )}
          >
            {site.name}
          </span>
          <span
            className={cn(
              "block text-[0.65rem] tracking-[0.18em] uppercase",
              tone === "dark" ? "text-white/60" : "text-muted-foreground",
            )}
          >
            {site.descriptor}
          </span>
        </span>
      ) : null}
    </Link>
  );
}
