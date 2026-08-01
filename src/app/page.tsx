import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { FeaturedCarousel } from "@/components/home/featured-carousel";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { GalleryStrip } from "@/components/home/gallery-strip";
import { CtaBanner } from "@/components/home/cta-banner";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedCarousel />
      <WhyChooseUs />
      <GalleryStrip />
      <CtaBanner />
    </>
  );
}
