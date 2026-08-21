import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileDock } from "@/components/layout/mobile-dock";
import { CartProvider } from "@/components/cart/cart-provider";
import { CartSheet } from "@/components/cart/cart-sheet";
import { OrderReturnPrompt } from "@/components/cart/order-return-prompt";
import { FloatingWhatsApp } from "@/components/shared/floating-whatsapp";
import { IntroOverlay } from "@/components/shared/intro-overlay";
import { RestaurantSchema } from "@/components/shared/structured-data";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Nigerian restaurant Lagos",
    "party jollof rice Lagos",
    "Ikosi Ketu restaurant",
    "outdoor catering Lagos",
    "corporate catering Lagos",
    "lunch packs Lagos",
    "bulk soup orders",
    "grills Lagos",
    "Flames Food Et Al",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/brand/og-image.png"],
  },
  icons: {
    /* Google wants a square favicon well above 48px for search results. */
    icon: [
      { url: "/icon.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "restaurant",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-NG"
      className={`${inter.variable} ${playfair.variable}`}
      /**
       * Browser extensions (password managers, grammar checkers and the like)
       * inject attributes into <html> and <body> before React hydrates, which
       * React then reports as a mismatch. This suppresses the warning on these
       * two elements only — it does not hide genuine mismatches in the app.
       */
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <RestaurantSchema />
        <IntroOverlay />
        <CartProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <CartSheet />
          <MobileDock />
          <OrderReturnPrompt />
          <FloatingWhatsApp />
          <Toaster
            position="bottom-center"
            richColors
            toastOptions={{ style: { borderRadius: "999px" } }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
