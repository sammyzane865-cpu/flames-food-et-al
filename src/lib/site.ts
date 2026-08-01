/**
 * Single source of truth for every piece of business information on the site.
 * Update this file and the whole website follows.
 */

/**
 * Where this deployment actually lives.
 *
 * Prefers the real domain once NEXT_PUBLIC_SITE_URL is set. Until then it falls
 * back to the Vercel URL, so Open Graph images and social previews resolve to
 * something that exists rather than a domain nobody has bought yet.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;

  const vercel =
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.NEXT_PUBLIC_VERCEL_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export interface ScheduleEntry {
  label: string;
  /** JS weekday numbers, 0 = Sunday. */
  days: number[];
  open?: string;
  close?: string;
  closed?: boolean;
}

export const site = {
  name: "Flames Food Et Al",
  legalName: "Flames Food Restaurant",
  tagline: "The Secret is in the Taste.",
  descriptor: "food • drinks • grills",
  description:
    "Flames Food Et Al is a premium Nigerian restaurant in Ikosi Ketu, Lagos — smoky party jollof, rich native soups, grills, and full-service outdoor, corporate and social catering. Order in minutes on WhatsApp.",
  url: resolveSiteUrl(),

  phone: {
    /** Human readable, as the client gave it */
    display: "0802 843 7466",
    /** tel: link */
    tel: "+2348028437466",
    /** wa.me format — international, digits only */
    whatsapp: "2348028437466",
  },

  address: {
    street: "Ogunnaike Ave, off Adekunle Banjo Avenue",
    area: "Ikosi Ketu",
    city: "Ikeja",
    postalCode: "105102",
    state: "Lagos",
    country: "Nigeria",
    get full() {
      return `${this.street}, ${this.area}, ${this.city} ${this.postalCode}, ${this.state}, ${this.country}`;
    },
  },

  /** Google Maps */
  maps: {
    embed:
      "https://www.google.com/maps?q=Flames+Food+Restaurant,+Ogunnaike+Ave,+off+Adekunle+Banjo+Avenue,+Ikosi+Ketu,+Ikeja+105102,+Lagos,+Nigeria&output=embed",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Flames+Food+Restaurant,+Ogunnaike+Ave,+off+Adekunle+Banjo+Avenue,+Ikosi+Ketu,+Ikeja+105102,+Lagos,+Nigeria",
    /** Approximate coordinates for Ikosi Ketu, Lagos — refine with the exact pin when available */
    geo: { latitude: 6.5847, longitude: 3.3894 },
  },

  socials: {
    instagram: {
      handle: "@flamesfood_et_al",
      url: "https://www.instagram.com/flamesfood_et_al",
    },
    tiktok: {
      handle: "Flames Food Et Al",
      url: "https://www.tiktok.com/@bolaadebayo852",
    },
  },

  /**
   * Opening hours. `days` uses JS weekday numbers (0 = Sunday) and the times
   * are 24-hour, local to Lagos. Everything else — the footer list, the contact
   * page table, the live "Open now" badge and the schema.org markup — is
   * derived from this, so it only needs changing here.
   */
  schedule: [
    {
      label: "Monday – Saturday",
      days: [1, 2, 3, 4, 5, 6],
      open: "09:00",
      close: "21:00",
    },
    { label: "Sunday", days: [0], closed: true },
  ] as ScheduleEntry[],

  /** Machine readable opening hours for schema.org */
  hoursSchema: ["Mo-Sa 09:00-21:00"],

  /** IANA zone the restaurant actually trades in. */
  timeZone: "Africa/Lagos",

  /** Confirmed with the client — shown on the menu page and in the cart. */
  delivery: {
    areas: "Nationwide across Nigeria",
    note: "Delivery fee varies with distance and is confirmed on WhatsApp.",
    minimum: "No minimum order — any order will be delivered.",
    short: "Nationwide delivery · no minimum order",
  },

  services: [
    "Restaurant Dining",
    "Pack Food",
    "Outdoor Catering",
    "Corporate Catering",
    "Social Catering",
    "Lunch Packs",
    "Bulk Soup Orders",
    "Grills",
    "Drinks",
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/catering", label: "Catering" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;
