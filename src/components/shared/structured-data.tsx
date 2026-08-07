import { site } from "@/lib/site";
import { categories, itemsByCategory } from "@/lib/menu";

/** schema.org/Restaurant — powers rich results and local SEO. */
export function RestaurantSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    alternateName: site.legalName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: site.phone.tel,
    image: `${site.url}/brand/og-image.png`,
    logo: `${site.url}/brand/logo-square.png`,
    priceRange: "₦₦",
    servesCuisine: ["Nigerian", "West African", "Grills"],
    currenciesAccepted: "NGN",
    paymentAccepted: "Cash, Bank Transfer",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.area}`,
      addressLocality: site.address.locality,
      addressRegion: site.address.state,
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.maps.geo.latitude,
      longitude: site.maps.geo.longitude,
    },
    openingHours: site.hoursSchema,
    sameAs: [
      site.socials.instagram.url,
      site.socials.tiktok.url,
      site.socials.facebook.url,
    ],
    hasMenu: {
      "@type": "Menu",
      name: `${site.name} Menu`,
      url: `${site.url}/menu`,
      hasMenuSection: categories.map((category) => ({
        "@type": "MenuSection",
        name: category.name,
        description: category.blurb,
        hasMenuItem: itemsByCategory(category.id).map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          offers: {
            "@type": "Offer",
            price: item.price,
            priceCurrency: "NGN",
          },
        })),
      })),
    },
    makesOffer: site.services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service },
    })),
    potentialAction: {
      "@type": "OrderAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `https://wa.me/${site.phone.whatsapp}`,
        inLanguage: "en-NG",
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModeOwnFleet"],
    },
  };

  return (
    <script
      type="application/ld+json"
      // Content is fully static and authored in this file.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.href}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
