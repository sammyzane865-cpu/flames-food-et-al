import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";
import { RevealText } from "@/components/shared/reveal-text";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase",
            align === "center" && "justify-center",
            tone === "dark" ? "text-gold" : "text-brand",
          )}
        >
          <span className="h-px w-8 bg-current opacity-50" aria-hidden />
          {eyebrow}
          {align === "center" ? (
            <span className="h-px w-8 bg-current opacity-50" aria-hidden />
          ) : null}
        </p>
      ) : null}

      <h2
        className={cn(
          "text-4xl leading-[1.08] font-medium sm:text-5xl",
          tone === "dark" ? "text-white" : "text-ink",
        )}
      >
        <RevealText delay={0.05} className="pb-[0.08em]">
          {title}
        </RevealText>
      </h2>

      {description ? (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            tone === "dark" ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
