import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  /** A 404 shouldn't be indexed, and shouldn't claim the homepage as canonical. */
  robots: { index: false, follow: true },
  alternates: {},
};

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden surface-ink px-6 text-center text-white noise">
      <div>
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-white/10 text-brand">
          <UtensilsCrossed className="size-7" aria-hidden />
        </span>
        <p className="mt-8 font-display text-7xl text-gradient-ember sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl">
          That dish isn't on the menu
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-white/65">
          The page you're looking for has moved or never existed. The food, however, is
          exactly where you left it.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/menu">View the menu</Link>
          </Button>
          <Button asChild size="lg" variant="outlineLight">
            <Link href="/">
              <ArrowLeft className="size-4" />
              Back home
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
