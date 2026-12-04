import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { business, fullAddress } from "@/config/business";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp, MobileActionBar, Preloader, ScrollProgress } from "@/components/layout/Chrome";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.name} — Lonavala Sightseeing, Cabs & Tours | ${business.tagline}`,
    template: `%s | ${business.name}`,
  },
  description: business.description,
  keywords: [
    "Lonavala sightseeing",
    "Lonavala cab service",
    "Lonavala taxi",
    "Khandala sightseeing",
    "Lonavala tour package",
    "Pune airport taxi",
    "Mumbai airport cab Lonavala",
    "outstation cab Lonavala",
    "tempo traveller Lonavala",
    "AC bus hire Lonavala",
  ],
  openGraph: {
    type: "website",
    siteName: business.name,
    title: `${business.name} — ${business.tagline}`,
    description: business.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: business.name }],
    locale: "en_IN",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  ...(business.googleVerification ? { verification: { google: business.googleVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#0b2a1e",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: business.name,
  description: business.description,
  telephone: business.phone,
  ...(business.email ? { email: business.email } : {}),
  ...(business.ownerName ? { founder: { "@type": "Person", name: business.ownerName } } : {}),
  url: business.siteUrl,
  logo: `${business.siteUrl}/brand/logo-full.png`,
  image: `${business.siteUrl}/images/hero/hero-1280.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.line1,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.pincode,
    addressCountry: "IN",
  },
  areaServed: ["Lonavala", "Khandala", "Pune", "Mumbai", "India"],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "₹₹",
  slogan: business.tagline,
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        {/* Skip the intro animation for returning visitors in the same session (runs before paint) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('dt-seen'))document.documentElement.classList.add('seen')}catch(e){}`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Providers>
          <Preloader />
          <ScrollProgress />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <MobileActionBar />
          <FloatingWhatsApp />
        </Providers>
      </body>
    </html>
  );
}
