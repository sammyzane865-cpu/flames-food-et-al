import { ChefHat, PartyPopper, Timer, UtensilsCrossed } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";

const indicators = [
  {
    icon: ChefHat,
    title: "Fresh Meals",
    copy: "Cooked to order, never held over.",
  },
  {
    icon: Timer,
    title: "Fast Service",
    copy: "In and out on your lunch break.",
  },
  {
    icon: UtensilsCrossed,
    title: "Corporate Catering",
    copy: "Boardrooms, offsites, staff lunches.",
  },
  {
    icon: PartyPopper,
    title: "Outdoor Events",
    copy: "Weddings, launches, owambe.",
  },
];

export function TrustBar() {
  return (
    <section className="relative z-20 -mt-16 pb-4">
      <div className="container-page">
        <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-lift lg:grid-cols-4">
          {indicators.map(({ icon: Icon, title, copy }) => (
            <RevealItem
              key={title}
              className="group bg-white p-4 transition-colors duration-200 hover:bg-brand-soft sm:p-6 lg:p-8"
            >
              <Icon className="size-5 text-brand sm:size-6" aria-hidden />
              <p className="mt-3 font-display text-[0.95rem] leading-snug sm:mt-4 sm:text-lg sm:leading-tight">
                {title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:mt-1.5 sm:text-sm">
                {copy}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
