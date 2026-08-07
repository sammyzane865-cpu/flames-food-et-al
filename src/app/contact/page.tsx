import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Truck,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { DishVisual } from "@/components/shared/dish-visual";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { TikTokIcon, WhatsAppIcon } from "@/components/shared/brand-icons";
import { BreadcrumbSchema } from "@/components/shared/structured-data";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { openingRows } from "@/lib/opening-hours";
import { OpenStatus } from "@/components/shared/open-status";
import { orderNowLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: `Visit Flames Food Et Al at ${site.address.street}, ${site.address.area}, Lagos. Call ${site.phone.display}, message us on WhatsApp, or find us on Instagram and TikTok.`,
  alternates: { canonical: "/contact" },
};

const socials = [
  {
    icon: Instagram,
    label: "Instagram",
    value: site.socials.instagram.handle,
    href: site.socials.instagram.url,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: site.socials.instagramSecond.handle,
    href: site.socials.instagramSecond.url,
  },
  {
    icon: TikTokIcon,
    label: "TikTok",
    value: site.socials.tiktok.handle,
    href: site.socials.tiktok.url,
  },
  {
    icon: TikTokIcon,
    label: "TikTok",
    value: site.socials.tiktokSecond.handle,
    href: site.socials.tiktokSecond.url,
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: site.socials.facebook.handle,
    href: site.socials.facebook.url,
  },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />

      <PageHero
        eyebrow="Contact"
        title={
          <>
            Come and eat,<br />
            or <span className="text-gradient-ember italic">let us come to you</span>
          </>
        }
        description={`We're on ${site.address.street}, ${site.address.area} — and one WhatsApp message away, wherever you are in Lagos.`}
        breadcrumb={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />

      {/* Channels */}
      <section className="py-12 lg:py-20">
        <div className="container-page">
          <RevealGroup className="grid gap-4 lg:grid-cols-3">
            {/* One number, two ways to use it — no more listing it twice */}
            <RevealItem className="lg:col-span-2">
              <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-border bg-white p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                    Call or message
                  </p>
                  <a
                    href={`tel:${site.phone.tel}`}
                    className="mt-2 block font-display text-3xl transition-colors hover:text-brand sm:text-4xl"
                  >
                    {site.phone.display}
                  </a>
                  <p className="mt-2 text-sm text-muted-foreground">
                    WhatsApp is the fastest way to place an order.
                  </p>
                </div>

                {/* Side by side rather than stacked — two identical pills
                    directly above each other are easy to mis-tap, since thumbs
                    travel vertically when scrolling. */}
                <div className="flex gap-3">
                  <Button asChild size="lg" variant="success" className="flex-1">
                    <a href={orderNowLink} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="size-5" />
                      WhatsApp
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="flex-1">
                    <a href={`tel:${site.phone.tel}`}>
                      <Phone className="size-4" />
                      Call
                    </a>
                  </Button>
                </div>
              </div>
            </RevealItem>

            {/* Socials sit as compact rows rather than tall cards */}
            <RevealItem>
              <div className="flex h-full flex-col gap-3">
                {socials.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={value}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-1 items-center gap-4 rounded-3xl border border-border bg-white p-4 transition-all duration-200 hover:border-brand/40 hover:shadow-soft sm:p-5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                        {label}
                      </span>
                      <span className="block truncate font-medium">{value}</span>
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
                      aria-hidden
                    />
                  </a>
                ))}
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* Form + details */}
      <section className="pb-20 lg:pb-28">
        <div className="container-page grid items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal from="right">
            <ContactForm />
          </Reveal>

          <Reveal from="left" className="space-y-8 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-white">
              {/* So people know what they're looking for when they arrive */}
              <DishVisual
                name="Jollof, coconut rice, chicken and plantain, packed"
                seed="contact-food"
                src="/images/gallery/packs-close.jpg"
                rounded="rounded-none"
                className="aspect-[16/11] w-full"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="flex items-start gap-4 p-7 sm:p-9">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-2xl">Find the restaurant</h2>
                  <address className="mt-2 leading-relaxed text-muted-foreground not-italic">
                    {site.legalName}
                    <br />
                    {site.address.street},<br />
                    {site.address.area},<br />
                    {site.address.locality}, {site.address.state}
                  </address>
                  <Button asChild variant="outline" size="sm" className="mt-5">
                    <a
                      href={site.maps.directions}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation className="size-4" />
                      Get directions
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-white p-7 sm:p-9">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Clock className="size-5" aria-hidden />
                </span>
                <div className="w-full">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-2xl">Business hours</h2>
                    <OpenStatus />
                  </div>
                  <dl className="mt-4 space-y-3">
                    {openingRows.map((entry) => (
                      <div
                        key={entry.day}
                        className="flex items-baseline justify-between gap-4 border-b border-border pb-3 last:border-b-0 last:pb-0"
                      >
                        <dt className="text-muted-foreground">{entry.day}</dt>
                        <dd
                          className={
                            entry.closed
                              ? "font-medium text-muted-foreground"
                              : "font-medium tabular-nums"
                          }
                        >
                          {entry.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 flex items-start gap-2 text-sm text-muted-foreground">
                    <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                    Catering enquiries are answered outside these hours too — send a
                    WhatsApp message any time.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] border border-border bg-white p-7 sm:p-9">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Truck className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-2xl">Delivery</h2>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {site.delivery.areas}. {site.delivery.minimum}{" "}
                    {site.delivery.note}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section aria-label="Restaurant location on Google Maps">
        <div className="container-page pb-20 lg:pb-28">
          <Reveal className="overflow-hidden rounded-[2rem] border border-border shadow-soft">
            <iframe
              title={`${site.legalName} on Google Maps`}
              src={site.maps.embed}
              width="100%"
              height="480"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[26rem] w-full border-0 lg:h-[30rem]"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
