import { Flame, HandPlatter, Leaf, ShieldCheck, Truck, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";

const reasons = [
  {
    icon: Flame,
    title: "Real smoke, real fire",
    copy: "Our party jollof is finished over open flame — the smoke isn't a flavouring, it's the method.",
  },
  {
    icon: Leaf,
    title: "Quality ingredients",
    copy: "Fresh produce, peppers ground in-house, and nothing reheated from yesterday's service.",
  },
  {
    icon: HandPlatter,
    title: "Cooked to order",
    copy: "Portions are plated when you order them, so what reaches you is what just left the pan.",
  },
  {
    icon: Users,
    title: "Catering at any scale",
    copy: "Lunch packs for an office or full service for an event — the same kitchen, the same standard.",
  },
  {
    icon: Truck,
    title: "Nationwide delivery",
    copy: "Packed hot, sealed properly, and dispatched anywhere in Nigeria.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene you can see",
    copy: "A clean kitchen and careful food handling, from prep through to packing.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-muted/60 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why choose us"
          title="Hospitality is the other half of the recipe"
          description="Anyone can sell food. Fewer places make you feel looked after while they do it."
        />

        <RevealGroup className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-14 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, copy }) => (
            <RevealItem
              key={title}
              className="group rounded-2xl border border-border bg-white p-4 transition-all duration-200 hover:border-brand/40 hover:shadow-soft sm:rounded-3xl sm:p-7"
            >
              {/* Icon sits inline with the heading on phones to save a whole row */}
              <div className="flex items-center gap-2.5 sm:block">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand sm:size-12 sm:rounded-2xl">
                  <Icon className="size-[1.05rem] sm:size-5" aria-hidden />
                </span>
                <h3 className="font-display text-[0.95rem] leading-snug sm:mt-5 sm:text-xl sm:leading-tight">
                  {title}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:mt-2.5 sm:text-base">
                {copy}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
