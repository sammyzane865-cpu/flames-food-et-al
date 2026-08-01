# Flames Food Et Al — Restaurant Website

> *The Secret is in the Taste.*

A premium, fully responsive marketing and ordering website for **Flames Food Et Al**, a Nigerian
restaurant in Ikosi Ketu, Lagos. Customers browse the menu, build an order, and send it straight
to the restaurant on **WhatsApp** — no payment gateway, no accounts, no third-party delivery fees.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, React Server Components) |
| UI runtime | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 (CSS-first `@theme` tokens) |
| Components | shadcn/ui primitives (Radix under the hood) |
| Animation | Framer Motion |
| Icons | Lucide React |
| Forms | React Hook Form |
| Toasts | Sonner |

---

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run typecheck    # tsc --noEmit
```

Copy `.env.example` to `.env.local` and set your live domain before deploying:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

This drives canonical URLs, `sitemap.xml`, Open Graph tags and the JSON-LD.

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # fonts, metadata, providers, navbar/footer
│   ├── page.tsx            # Home
│   ├── menu/page.tsx
│   ├── catering/page.tsx
│   ├── gallery/page.tsx
│   ├── contact/page.tsx
│   ├── not-found.tsx       # branded 404
│   ├── sitemap.ts          # /sitemap.xml
│   ├── robots.ts           # /robots.txt
│   └── globals.css         # design tokens + utilities
├── components/
│   ├── ui/                 # shadcn primitives (button, card, sheet, …)
│   ├── layout/             # navbar, footer, page hero
│   ├── home/               # hero, carousel, stats, testimonials, CTA …
│   ├── menu/               # menu browser, menu card
│   ├── cart/               # cart provider, slide-out cart, quantity stepper
│   ├── catering/           # quote form
│   ├── contact/            # contact form
│   ├── gallery/            # masonry grid + lightbox
│   └── shared/             # reveal animations, logo, dish visual, schema
├── lib/
│   ├── site.ts             # ⭐ all business info lives here
│   ├── menu.ts             # ⭐ the full menu, verbatim from the client doc
│   ├── gallery.ts          # gallery entries
│   ├── whatsapp.ts         # every WhatsApp deep link
│   └── utils.ts            # cn(), formatNaira()
└── public/
    ├── brand/              # logo assets extracted from the client artwork
    └── images/             # drop real photography here
```

---

## The two files you'll edit most

### `src/lib/site.ts`

Phone number, WhatsApp number, address, Google Maps embed, socials, opening hours,
services. Change it once and it updates the navbar, footer, contact page, schema.org
markup and every WhatsApp link.

### `src/lib/menu.ts`

Every dish, description and price — transcribed exactly from the client's menu
document. To add an item:

```ts
{
  id: "new-dish",                    // unique, kebab-case
  name: "New Dish",
  description: "One or two lines.",
  price: 2500,                       // naira, plain number
  unit: "per portion",               // optional suffix
  category: "main-meals",            // must match a CategoryId
  featured: true,                    // shows on the homepage carousel
  tags: ["Best seller"],             // optional pills on the card
  image: "/images/menu/new-dish.jpg" // optional
}
```

Items with two sizes use `variants` (see *Peppered Fried Chicken* and
*Peppered Fried Turkey*) — the customer picks Medium or Large on the card and the
correct price flows into the cart and the WhatsApp message.

---

## Photography

Every dish has a photo in `public/images/menu/`, named after its item `id` and
extracted from the client's menu document. Bottled drinks carry `fit: "contain"`
so they sit on a warm background instead of being cropped.

To replace one, overwrite the file at `public/images/menu/<item-id>.jpg`. To add a
dish, drop in `public/images/menu/<new-id>.jpg` and set `image` on the item.
Recommended: **1600 × 1200px**, JPG, under 400 KB — Next.js converts to AVIF/WebP
and serves responsive sizes. If a path 404s the component falls back to a generated
visual rather than breaking the layout.

> **Licensing — read before launch.** The dish photos came from the client's menu
> document, and several carried visible watermarks from other food blogs and stock
> sources. Those watermarks have been cropped out (party jollof, jollof spaghetti,
> egusi, hake, titus, white rice, zobo), so nothing on the site reads as borrowed.
>
> Cropping removes the mark, not the copyright. These images are still third-party
> work and are not licensed for commercial use. Before launch, either commission
> the restaurant's own photography — which will look better and be consistent —
> or source replacements from Pexels or Unsplash, whose licences permit commercial
> use. Drop new files over the existing ones in `public/images/menu/`, keeping the
> same filenames, and nothing else needs changing.

---

## How ordering works

There is **no online payment**. The flow is:

1. Customer taps *Add to Cart* on a menu card (with quantity, and size where relevant).
2. The cart badge updates; the slide-out cart shows the running total.
3. They fill in name, phone and delivery address in the cart.
4. *Place Order on WhatsApp* opens `wa.me/2348028437466` with a pre-filled message:

```
Hello Flames Food Et Al,
I'd like to place an order.

Items:
• Smokey Party Jollof Rice ×2 — ₦2,400
• Peppered Fried Chicken (Large) ×1 — ₦3,000

Total: ₦5,400

Customer Name: …
Phone Number: …
Delivery Address: …

Please prepare my order.
```

The same mechanism powers the catering quote form and the contact form — every
enquiry lands in the restaurant's WhatsApp inbox, ready to reply to.

The WhatsApp number is set in one place: `site.phone.whatsapp` in `src/lib/site.ts`.

---

## Performance, SEO and accessibility

- All six pages are **statically prerendered** at build time.
- `next/font` self-hosts Playfair Display and Inter — no render-blocking Google Fonts request.
- `next/image` with AVIF/WebP, responsive `sizes`, and priority hints on above-the-fold art.
- **schema.org `Restaurant`** JSON-LD including the full menu (7 sections, 42 items),
  address, geo, opening hours, `sameAs` socials and an `OrderAction`.
- Breadcrumb JSON-LD on every inner page.
- Open Graph + Twitter card images, canonical URLs, `sitemap.xml`, `robots.txt`.
- Semantic landmarks, skip-to-content link, visible focus rings, `aria-*` on all
  interactive controls, keyboard-navigable lightbox (←/→/Esc).
- Every animation respects `prefers-reduced-motion`.

### Before going live

- [x] Domain confirmed: flamesrestaurant.com. Set `NEXT_PUBLIC_SITE_URL` to it on the host.
- [ ] Replace watermarked/third-party photos with the client's own photography.
- [ ] Confirm the exact Google Maps pin — `site.maps.geo` currently holds approximate
      Ikosi Ketu coordinates. Drop the real pin, copy the lat/long, and update it.
- [x] Opening hours confirmed: Mon–Sat 9am–9pm, Sunday closed.
- [x] Delivery confirmed: nationwide, fee by distance, no minimum order.
- [x] Socials confirmed: @flamesfood_et_al and the TikTok account.

---

## Deploying

Any Node host works. Vercel is the shortest path:

```bash
npx vercel          # preview
npx vercel --prod   # production
```

Set `NEXT_PUBLIC_SITE_URL` in the project's environment variables, then point the
client's domain at the deployment.

---

## Brand

| Token | Value | Use |
| --- | --- | --- |
| Primary | `#F57C00` | CTAs, highlights, active states |
| Secondary | `#111111` | Dark sections, footer, navbar text |
| Accent | `#FFD54F` | Gold detail, eyebrows on dark |
| Text | `#222222` | Body copy |
| Success | `#2E7D32` | WhatsApp actions |
| Background | `#FFFFFF` | Page surface |

Headings: **Playfair Display**. Body and UI: **Inter**. Buttons are semi-bold.

Logo assets in `public/brand/` were extracted from the supplied artwork:
`logo-mark.png` (transparent, used across the site), `logo-lockup.png` (full black
lockup), `logo-square.png` (512px app icon), `og-image.png` (1200×630 social card).
