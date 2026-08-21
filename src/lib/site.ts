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

  /**
   * Full address as confirmed by the client. Ogunnaike Avenue sits in
   * Shangisha / Magodo Phase II, which falls inside the Ikosi-Ketu LCDA —
   * which is why earlier versions naming only "Ikosi Ketu" looked wrong
   * against a map pin in Magodo. Both were right; the middle was missing.
   */
  address: {
    street: "Ogunnaike Avenue, by the Adekunle Banjo Avenue junction",
    area: "Shangisha, Magodo Phase II",
    locality: "Ikosi-Ketu LCDA",
    state: "Lagos",
    country: "Nigeria",
    get full() {
      return `${this.street}, ${this.area}, ${this.locality}, ${this.state}, ${this.country}`;
    },
  },

  /** Google Maps — coordinates taken from the restaurant's own listing pin. */
  maps: {
    embed:
      "https://maps.google.com/maps?q=Flames+Food+Restaurant,+Ogunnaike+Ave,+Ikosi+Ketu,+Lagos&ll=6.6116094,3.3737907&z=17&output=embed",
    /** Exact coordinates, so directions never resolve to a similar address. */
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=6.6116094,3.3737907",
    listing: "https://maps.app.goo.gl/vWizhNVXk5vDoFNM9",
    geo: { latitude: 6.6116094, longitude: 3.3737907 },
  },

  /**
   * She runs two accounts on each platform: the "et al" pair and a second
   * "restaurant" pair. The footer links only the primaries to keep it clean;
   * the contact page lists every account.
   */
  socials: {
    instagram: {
      handle: "@flamesfood_et_al",
      url: "https://www.instagram.com/flamesfood_et_al",
    },
    instagramSecond: {
      handle: "@flamesfood_restaurant",
      url: "https://www.instagram.com/flamesfood_restaurant",
    },
    tiktok: {
      handle: "Flames Food Et Al",
      url: "https://www.tiktok.com/@bolaadebayo852",
    },
    tiktokSecond: {
      handle: "@flamesfoodrestaurant",
      url: "https://www.tiktok.com/@flamesfoodrestaurant",
    },
    facebook: {
      handle: "Flames Food Et Al",
      /* Share link — swap for the page's own URL once we have it. */
      url: "https://www.facebook.com/share/1CHViBjGGM/",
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

  /**
   * Takeaway packaging. One pack costs ₦300 and holds up to four portions,
   * so eight portions needs two packs. Portions combine across dishes — two
   * fried rice and two jollof fill a single pack. Bottled drinks and the
   * combos are excluded, the combos because their price already covers it.
   */
  packaging: {
    price: 300,
    portionsPerPack: 4,
    label: "Takeaway packs",
  },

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
