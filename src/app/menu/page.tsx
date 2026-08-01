import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { MenuBrowser } from "@/components/menu/menu-browser";
import { CtaBanner } from "@/components/home/cta-banner";
import { BreadcrumbSchema } from "@/components/shared/structured-data";
import { Badge } from "@/components/ui/badge";
import { menu, categories } from "@/lib/menu";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Flames Food Et Al menu — mega combos, smoky party jollof, ofada, native soups and swallows, grills, sandwiches, salads and chilled drinks. Order on WhatsApp.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: `Menu · ${site.name}`,
    description:
      "Mega combos, main meals, proteins, sides, soups & swallows, sandwiches, salads and drinks.",
    url: `${site.url}/menu`,
    /* Overriding openGraph replaces the parent block entirely, so the image
       has to be restated or the page shares with no preview picture. */
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    title: `Menu · ${site.name}`,
    description:
      "Mega combos, main meals, proteins, sides, soups & swallows, sandwiches, salads and drinks.",
    images: ["/brand/og-image.png"],
  },
};

export default function MenuPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Menu", href: "/menu" },
        ]}
      />

      <PageHero
        eyebrow="Our menu"
        title={
          <>
            Everything we cook,<br />
            <span className="text-gradient-ember italic">plainly priced</span>
          </>
        }
        description="Build your order below and send it to us on WhatsApp. Prices are exactly as listed — no service charge added on this page."
        breadcrumb={[
          { name: "Home", href: "/" },
          { name: "Menu", href: "/menu" },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          <Badge variant="glass">{menu.length} dishes</Badge>
          <Badge variant="glass">{categories.length} categories</Badge>
          <Badge variant="glass">Order via WhatsApp</Badge>
        </div>
      </PageHero>

      <section className="py-14 lg:py-16">
        <div className="container-page">
          <MenuBrowser />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
