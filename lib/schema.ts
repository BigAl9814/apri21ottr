import { ADDRESS, EMAIL, GOOGLE_MAPS_URL, LEGAL_NAME, PHONE_TEL } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { CITIES } from "@/lib/cities";
import { PRICES, offerSchema } from "@/lib/pricing";

export const BASE = "https://www.plumr.ca";
export const BUSINESS_ID = `${BASE}/#business`;
export const OWNER_ID = `${BASE}/about#alex-malkaya`;
export const WEBSITE_ID = `${BASE}/#website`;
export const serviceId = (slug: string) => `${BASE}/services/${slug}#service`;

export const OG_IMAGE = { url: "/assets/og-ottr-plumr.jpg", width: 1200, height: 630, alt: "Ottr Plumr Plumbing & Heating, Niagara Region" };

export const cityPlace = (name: string) => ({
  "@type": "City",
  name,
  containedInPlace: { "@type": "AdministrativeArea", name: "Niagara Region, Ontario, Canada" },
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, item: `${BASE}${i.path}` })),
});

export const faqPage = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Business, owner and website, connected by stable @ids. Rendered on every page. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Plumber",
      "@id": BUSINESS_ID,
      name: "Ottr Plumr Plumbing & Heating",
      alternateName: "Ottr Plumr",
      legalName: LEGAL_NAME,
      url: `${BASE}/`,
      logo: { "@type": "ImageObject", url: `${BASE}/assets/ottr-plumr-logo.webp`, width: 224, height: 133 },
      image: `${BASE}${OG_IMAGE.url}`,
      description:
        "Plumbing and heating company based in Welland, serving the Niagara Region. Residential and commercial plumbing, drain cleaning, water heaters, sump pumps, backwater valves and heating service.",
      telephone: PHONE_TEL,
      email: EMAIL,
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS.street,
        addressLocality: ADDRESS.city,
        addressRegion: ADDRESS.region,
        postalCode: ADDRESS.postalCode,
        addressCountry: ADDRESS.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: 42.9924, longitude: -79.2489 },
      hasMap: GOOGLE_MAPS_URL,
      areaServed: CITIES.map((c) => cityPlace(c.name)),
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "16:00" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "emergency service",
          telephone: PHONE_TEL,
          areaServed: "CA-ON",
          availableLanguage: "English",
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "00:00",
            closes: "23:59",
          },
        },
      ],
      founder: { "@id": OWNER_ID },
      slogan: "Otterly reliable. Professional, start to finish.",
      priceRange: "$$",
      currenciesAccepted: "CAD",
      paymentAccepted: "Cash, Credit Card, Debit",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Plumbing and heating services",
        itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": serviceId(s.slug), name: s.title, url: `${BASE}/services/${s.slug}` } })),
      },
      // sameAs is left out on purpose. Add the real Google Business Profile and
      // social profile URLs here once Alex has confirmed each one.
    },
    {
      "@type": "Person",
      "@id": OWNER_ID,
      name: "Alex Malkaya",
      jobTitle: "Owner, Red Seal Interprovincial Journeyperson Plumber",
      url: `${BASE}/about`,
      image: `${BASE}/assets/alex-malkaya.webp`,
      worksFor: { "@id": BUSINESS_ID },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Red Seal Interprovincial Journeyperson certification",
        competencyRequired: "Plumbing",
      },
    },
    { "@type": "WebSite", "@id": WEBSITE_ID, url: `${BASE}/`, name: "Ottr Plumr Plumbing & Heating", publisher: { "@id": BUSINESS_ID }, inLanguage: "en-CA" },
  ],
};

export const pricingCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "@id": `${BASE}/pricing#catalog`,
  name: "Plumbing and heating starting prices",
  url: `${BASE}/pricing`,
  itemListElement: PRICES.map((p) => offerSchema(p)),
};
