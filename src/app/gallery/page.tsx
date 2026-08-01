import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { BreadcrumbSchema } from "@/components/shared/structured-data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs from the Flames Food Et Al kitchen, dining room and catered events across Lagos.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: `Gallery · ${site.name}`,
    description:
      "Photographs from the Flames Food Et Al kitchen and catered events across Lagos.",
    url: `${site.url}/gallery`,
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    title: `Gallery · ${site.name}`,
    description:
      "Photographs from the Flames Food Et Al kitchen and catered events across Lagos.",
    images: ["/brand/og-image.png"],
  },
};

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Gallery", href: "/gallery" },
        ]}
      />

      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Plates, people
            <br />
            and <span className="text-gradient-ember italic">proper parties</span>
          </>
        }
        description="A look at what leaves our kitchen — in the restaurant, in lunch packs, and at events across Lagos."
        breadcrumb={[
          { name: "Home", href: "/" },
          { name: "Gallery", href: "/gallery" },
        ]}
      />

      <section className="py-14 lg:py-20">
        <div className="container-page">
          <GalleryGrid />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
