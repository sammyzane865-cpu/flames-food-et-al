import type { Metadata } from "next";
import {
  Building2,
  CalendarClock,
  CalendarHeart,
  ClipboardList,
  Flame,
  PartyPopper,
  MapPin,
  Phone,
  Salad,
  Soup,
  Truck,
  Utensils,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { ParallaxLayer } from "@/components/shared/parallax";
import { CateringForm } from "@/components/catering/catering-form";
import { BulkOrders } from "@/components/catering/bulk-orders";
import { DishVisual } from "@/components/shared/dish-visual";
import { BreadcrumbSchema } from "@/components/shared/structured-data";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { cateringQuoteLink } from "@/lib/whatsapp";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Catering",
  description:
    "Outdoor, corporate and social catering across Lagos — lunch packs, bulk soup orders, grills and full event catering from Flames Food Et Al. Request a quote on WhatsApp.",
  alternates: { canonical: "/catering" },
};

const services = [
  {
    icon: PartyPopper,
    title: "Outdoor Catering",
    copy: "Weddings, introductions, owambe and launches — full set-up, chafing service and a team that keeps the line moving.",
  },
  {
    icon: Building2,
    title: "Corporate Catering",
    copy: "Board lunches, AGMs, training days and staff appreciation. Invoiced properly, delivered on the hour you asked for.",
  },
  {
    icon: CalendarHeart,
    title: "Social Catering",
    copy: "Birthdays, naming ceremonies, house parties. Small enough to feel personal, staffed enough to feel effortless.",
  },
  {
    icon: Utensils,
    title: "Lunch Packs",
    copy: "Individually packed, labelled and sealed. Ideal for offices, conferences, film sets and school runs.",
  },
  {
    icon: Soup,
    title: "Bulk Soup Orders",
    copy: "Egusi, efo riro, ogbono — cooked in volume, portioned and packed to freeze well for the weeks ahead.",
  },
  {
    icon: Flame,
    title: "Grills & Event Catering",
    copy: "Live grill stations, peppered chicken and turkey, plus full event menus built around your guest list.",
  },
];

const process = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Tell us the brief",
    copy: "Date, headcount, location and the kind of event. A WhatsApp message is enough to start.",
  },
  {
    icon: Salad,
    step: "02",
    title: "We build the menu",
    copy: "A costed proposal with dish options, portions per guest, and service style — usually back the same day.",
  },
  {
    icon: Truck,
    step: "03",
    title: "We cook and set up",
    copy: "Food prepared fresh, transported hot, and set up on site by our team well before your first guest arrives.",
  },
];

export default function CateringPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Catering", href: "/catering" },
        ]}
      />

      <PageHero
        eyebrow="Catering"
        title={
          <>
            Catering that carries<br />
            <span className="text-gradient-ember italic">the whole room</span>
          </>
        }
        description="Lunch packs for an office or full service for an event — the same kitchen, the same standard."
        breadcrumb={[
          { name: "Home", href: "/" },
          { name: "Catering", href: "/catering" },
        ]}
      >
        <Button asChild size="lg" variant="success">
          <a href={cateringQuoteLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-5" />
            Request Catering Quote
          </a>
        </Button>
      </PageHero>

      {/* Services */}
      <section className="relative isolate overflow-hidden py-20 lg:py-28">
        <ParallaxLayer
          speed={0.18}
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -top-24 right-[-10rem] size-[30rem] rounded-full bg-brand-soft blur-[120px]" />
          <div className="absolute bottom-[-14rem] left-[-8rem] size-[26rem] rounded-full bg-gold/20 blur-[130px]" />
        </ParallaxLayer>

        <div className="container-page">
          <SectionHeading
            eyebrow="What we cater"
            title="Six ways we feed your event"
            description="Every service below is quoted individually — you only pay for what your event actually needs."
          />

          <RevealGroup
            stagger={0.07}
            className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-14 lg:grid-cols-3"
          >
            {services.map(({ icon: Icon, title, copy }) => (
              <RevealItem
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-white p-4 transition-all duration-200 hover:border-brand/40 hover:shadow-soft sm:rounded-3xl sm:p-8"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-brand-soft opacity-0 blur-2xl transition-opacity duration-200 group-hover:opacity-100"
                />
                {/* Icon inline with the title on phones — saves a full row per card */}
                <div className="relative flex items-center gap-2.5 sm:block">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand sm:size-14 sm:rounded-2xl">
                    <Icon className="size-[1.05rem] sm:size-6" aria-hidden />
                  </span>
                  <h3 className="font-display text-[0.95rem] leading-snug sm:mt-6 sm:text-2xl sm:leading-tight">
                    {title}
                  </h3>
                </div>
                <p className="relative mt-2 text-xs leading-relaxed text-muted-foreground sm:mt-3 sm:text-base">
                  {copy}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Process */}
      <section className="relative isolate overflow-hidden surface-ink py-20 text-white noise lg:py-28">
        <ParallaxLayer speed={0.28} className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/3 size-[34rem] rounded-full bg-brand/20 blur-[140px]" />
          <div className="absolute right-[-10rem] bottom-[-12rem] size-[26rem] rounded-full bg-gold/12 blur-[120px]" />
        </ParallaxLayer>

        <div className="container-page relative">
          <SectionHeading
            tone="dark"
            eyebrow="How it works"
            title="Three steps, no paperwork marathon"
          />

          <RevealGroup
            stagger={0.1}
            className="mt-10 grid gap-3 sm:gap-6 lg:mt-14 lg:grid-cols-3"
          >
            {process.map(({ icon: Icon, step, title, copy }) => (
              <RevealItem
                key={step}
                className="relative rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-brand/40 sm:rounded-3xl sm:p-8"
              >
                <div className="flex items-center gap-3 sm:block">
                  <span className="font-display text-4xl leading-none text-white/15 sm:text-6xl sm:text-white/10">
                    {step}
                  </span>
                  <Icon className="size-5 text-brand sm:mt-4 sm:size-6" aria-hidden />
                  <h3 className="font-display text-lg sm:mt-5 sm:text-2xl">{title}</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65 sm:mt-3 sm:text-base">
                  {copy}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Proof of scale */}
      <section className="pb-4 lg:pb-8">
        <div className="container-page">
          <Reveal className="overflow-hidden rounded-[2rem] border border-border">
            <DishVisual
              name="A batch of lunch packs ready to go out"
              seed="catering-batch"
              src="/images/gallery/packs-batch.jpg"
              rounded="rounded-none"
              className="aspect-[16/9] w-full"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </Reveal>
        </div>
      </section>

      {/* Bulk orders */}
      <section className="relative isolate overflow-hidden py-20 lg:py-28">
        <ParallaxLayer
          speed={0.15}
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute top-1/4 left-[-10rem] size-[28rem] rounded-full bg-brand-soft blur-[130px]" />
        </ParallaxLayer>

        <div className="container-page">
          <SectionHeading
            eyebrow="Bulk orders"
            title="Soups and stews by the litre"
            description="Cooked in volume and packed to keep. Choose a range and a container size to see the price for each one."
          />

          <Reveal className="mx-auto mt-12 max-w-3xl lg:mt-16">
            <BulkOrders />
          </Reveal>
        </div>
      </section>

      {/* Quote form */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Get a quote"
            title="Tell us about your event"
            description="We cater across Lagos and deliver nationwide. Send the brief and we'll come back with a menu and a price, no obligation."
          />
        </div>

        <div className="container-page mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-white">
              <div className="flex items-start gap-4 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Phone className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    Call us
                  </p>
                  <a
                    href={`tel:${site.phone.tel}`}
                    className="mt-1 block font-display text-2xl transition-colors hover:text-brand"
                  >
                    {site.phone.display}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    Kitchen
                  </p>
                  <address className="mt-1 leading-relaxed text-muted-foreground not-italic">
                    {site.address.street},<br />
                    {site.address.area}, {site.address.city} {site.address.postalCode},{" "}
                    {site.address.state}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <CalendarClock className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    Notice period
                  </p>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    The earlier the better. Send us your date and guest count and
                    we&apos;ll confirm availability straight away.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <CateringForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
