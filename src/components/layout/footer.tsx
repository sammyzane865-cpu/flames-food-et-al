import Image from "next/image";
import Link from "next/link";
import { Clock, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { TikTokIcon, WhatsAppIcon } from "@/components/shared/brand-icons";
import { navLinks, site } from "@/lib/site";
import { openingRows } from "@/lib/opening-hours";
import { OpenStatus } from "@/components/shared/open-status";
import { categories } from "@/lib/menu";
import { orderNowLink } from "@/lib/whatsapp";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden surface-ink text-white noise">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 size-[28rem] rounded-full bg-brand/20 blur-[120px]"
      />

      <div className="container-page relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Image
              src="/brand/logo-mark.png"
              alt={`${site.name} logo`}
              width={1520}
              height={1120}
              sizes="220px"
              className="h-16 w-auto"
            />
            <p className="mt-5 max-w-xs leading-relaxed text-white/65">
              {site.tagline} Nigerian cooking done properly — dining in, packed to go,
              and catered at scale, with delivery nationwide.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram — ${site.socials.instagram.handle}`}
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:border-brand hover:bg-brand hover:text-white"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href={site.socials.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Facebook — ${site.socials.facebook.handle}`}
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href={site.socials.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok — ${site.socials.tiktok.handle}`}
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:border-brand hover:bg-brand hover:text-white"
              >
                <TikTokIcon className="size-4" />
              </a>
              <a
                href={orderNowLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:border-success hover:bg-success hover:text-white"
              >
                <WhatsAppIcon className="size-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h3 className="font-display text-lg text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-white/65">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Menu categories */}
          <div>
            <h3 className="font-display text-lg text-white">On the Menu</h3>
            <ul className="mt-5 space-y-3 text-white/65">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/menu#${category.id}`}
                    className="transition-colors hover:text-gold"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h3 className="font-display text-lg text-white">Visit Us</h3>
            <OpenStatus tone="dark" className="mt-4" />
            <ul className="mt-5 space-y-4 text-white/65">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                <address className="not-italic leading-relaxed">
                  {site.address.street},<br />
                  {site.address.area},<br />
                  {site.address.locality}, {site.address.state}
                </address>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
                <a
                  href={`tel:${site.phone.tel}`}
                  className="transition-colors hover:text-gold"
                >
                  {site.phone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-brand" />
                <div className="space-y-1">
                  {openingRows.map((entry) => (
                    <p key={entry.day}>
                      {entry.day}: {entry.hours}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 pb-24 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between lg:pb-0">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-display text-base tracking-wide text-white/60">
            {site.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
