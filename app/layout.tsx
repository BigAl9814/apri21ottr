import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/QueryProvider";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EmergencyCTA from "@/components/EmergencyCTA";
import { SERVICES } from "@/lib/services";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: "Niagara Plumber & Heating | 24/7 Service | Ottr Plumr", template: "%s | Ottr Plumr" },
  description: "Licensed Niagara plumbers & HVAC techs — 24/7 emergency plumbing, drain cleaning, water heater repair, sump pumps, furnaces & boilers. Same-day service in St. Catharines, Niagara Falls & Welland. Call 289-488-1007.",
  metadataBase: new URL("https://www.plumr.ca"),
  verification: { google: "Iu3AOZz2CkZ7tTJ_50Es7Sa-feUi-zfpi0osdH3gh2s" },
  openGraph: {
    type: "website",
    siteName: "Ottr Plumr Plumbing & Heating",
    title: "Niagara Plumber & Heating | 24/7 Service | Ottr Plumr",
    description: "Licensed Niagara plumbers & HVAC techs — 24/7 emergency plumbing, drain cleaning, water heater repair, sump pumps, furnaces & boilers. Same-day service in St. Catharines, Niagara Falls & Welland. Call 289-488-1007.",
    url: "https://www.plumr.ca",
    images: [{ url: "/assets/hero-otter-plumber.webp", width: 1200, height: 630, alt: "Ottr Plumr — Niagara Region Plumbers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Niagara Plumber & Heating | 24/7 Service | Ottr Plumr",
    description: "Licensed Niagara plumbers & HVAC techs — 24/7 emergency plumbing, drain cleaning, water heater repair, sump pumps, furnaces & boilers.",
    images: ["/assets/hero-otter-plumber.webp"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
};

// Global LocalBusiness schema — appears on every page
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": "https://www.plumr.ca/#business",
  name: "Ottr Plumr Plumbing & Heating",
  alternateName: "Canalside Mechanical LTD",
  url: "https://www.plumr.ca",
  logo: "https://www.plumr.ca/assets/ottr-plumr-logo.webp",
  image: "https://www.plumr.ca/assets/hero-otter-plumber.webp",
  description: "Licensed plumbers and HVAC technicians serving the Niagara Region 24/7. Emergency plumbing, drain cleaning, water heaters, sump pumps, furnaces, and boilers across St. Catharines, Niagara Falls, Welland, and surrounding cities.",
  telephone: "+12894881007",
  email: "info@plumr.ca",
  address: {
    "@type": "PostalAddress",
    streetAddress: "187 King St",
    addressLocality: "Welland",
    addressRegion: "ON",
    postalCode: "L3B 3J4",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 42.9924,
    longitude: -79.2489,
  },
  areaServed: [
    "Welland", "St. Catharines", "Niagara Falls", "Thorold", "Lincoln",
    "Grimsby", "Pelham", "Fort Erie", "Port Colborne", "Niagara-on-the-Lake",
    "West Lincoln", "Wainfleet",
  ].map((cityName) => ({ "@type": "City", name: cityName, containedInPlace: "Niagara Region, Ontario, Canada" })),
  // Phones are answered 24/7/365 for emergencies; office hours are stated in the description.
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: GOOGLE_RATING,
    reviewCount: String(GOOGLE_REVIEW_COUNT),
    bestRating: "5",
    worstRating: "1",
  },
  founder: {
    "@type": "Person",
    name: "Alex Malkaya",
    jobTitle: "Owner, Red Seal Interprovincial Journeyman Plumber",
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Red Seal Interprovincial Journeyman Certification",
      competencyRequired: "Plumbing",
      recognizedBy: { "@type": "Organization", name: "Canadian Council of Directors of Apprenticeship" },
    },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Plumbing & Heating Services — Niagara Region",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.shortDesc,
        url: `https://www.plumr.ca/services/${s.slug}`,
      },
    })),
  },
  knowsAbout: [
    "Emergency plumbing", "Backwater valve installation", "Sump pump installation",
    "Sewer backup prevention", "Drain cleaning", "Hydronic heating", "Boiler repair",
    "Tankless water heaters", "Heat pump installation", "Hard water treatment",
    "Niagara Region municipal flood rebate programs",
  ],
  slogan: "Otterly reliable. Professional, start to finish.",
  priceRange: "$$",
  currenciesAccepted: "CAD",
  paymentAccepted: "Cash, Credit Card, Debit",
  sameAs: [
    "https://www.google.com/maps/search/?api=1&query=187+King+St+Welland+ON+L3B+3J4",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bowlby+One&family=Caveat:wght@600&family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
        <script src="https://identity.netlify.com/v1/netlify-identity-widget.js" async></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <QueryProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <div className="min-h-screen flex flex-col bg-background">
              <Header />
              <main className="flex-1 pb-20">{children}</main>
              <Footer />
              <EmergencyCTA />
            </div>
          </TooltipProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
