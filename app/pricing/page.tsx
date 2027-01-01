import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PriceRows, PricingTerms } from "@/components/PriceTable";
import { AFTER_HOURS_NOTE, PRICES, PRICE_GROUPS, PRICING_FAQS, QUOTE_ONLY } from "@/lib/pricing";
import { BASE, BUSINESS_ID, OG_IMAGE, WEBSITE_ID, breadcrumbs, faqPage, pricingCatalogSchema } from "@/lib/schema";
import { JOBBER_BOOK_URL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

const title = "Plumbing Service Pricing in Niagara & Welland | Ottr Plumr";
const description = "Starting prices for plumbing service calls, drain cleaning, sewer cameras, sump pumps and water heaters in Welland and across Niagara. CAD, plus HST.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { title, description, url: `${BASE}/pricing`, type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
};

const ld = [
  { "@context": "https://schema.org", "@type": "WebPage", "@id": `${BASE}/pricing#webpage`, url: `${BASE}/pricing`, name: title, isPartOf: { "@id": WEBSITE_ID }, about: { "@id": BUSINESS_ID } },
  breadcrumbs([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]),
  pricingCatalogSchema,
  faqPage(PRICING_FAQS),
];

function Actions() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild variant="hero" size="lg"><a href={`tel:${PHONE_TEL}`}><Phone /> Call {PHONE_DISPLAY}</a></Button>
      <Button asChild variant="deep" size="lg"><a href={JOBBER_BOOK_URL} target="_blank" rel="noopener noreferrer"><CalendarCheck /> Book Online</a></Button>
      <Button asChild variant="outline" size="lg"><Link href="/contact">Request a Quote <ArrowRight /></Link></Button>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="bg-gradient-hero pt-12 md:pt-20">
        <div className="container max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-foreground/75"><Link href="/" className="hover:underline">Home</Link> / <span className="font-semibold text-primary">Pricing</span></nav>
          <h1 className="font-display text-4xl md:text-6xl text-primary mt-4">Transparent Plumbing &amp; Heating Pricing in Niagara</h1>
          <p className="mt-5 text-lg text-foreground/80 max-w-2xl">These are our starting prices and exactly what each one covers. If your job needs more, we explain why and you approve it before we carry on.</p>
          <div className="mt-7"><Actions /></div>
          <PricingTerms className="stamp-card p-5 md:p-6 mt-8" />
        </div>
        <div className="water-band h-10 mt-12" aria-hidden="true" />
      </section>

      <div className="container max-w-4xl">
        <nav aria-label="Price categories" className="pt-10">
          <ul className="flex flex-wrap gap-2">
            {[...PRICE_GROUPS.map((g) => ({ id: g.id as string, title: g.title })), { id: "emergency", title: "Emergency and after-hours" }, { id: "faqs", title: "Pricing FAQs" }].map((g) => (
              <li key={g.id}><a href={`#${g.id}`} className="inline-block rounded-full border-2 border-foreground/10 bg-card px-4 py-2 text-sm font-semibold hover:bg-primary hover:text-primary-foreground">{g.title}</a></li>
            ))}
          </ul>
        </nav>

        {PRICE_GROUPS.map((g) => (
          <section key={g.id} id={g.id} className="pt-14 scroll-mt-20">
            <h2 className="font-display text-3xl text-primary">{g.title}</h2>
            <p className="mt-2 mb-5 text-foreground/80">{g.intro} <Link href={`/services/${g.serviceSlug}`} className="font-semibold text-accent underline underline-offset-4">{g.linkLabel}</Link></p>
            <PriceRows items={PRICES.filter((p) => p.group === g.id)} quotes={QUOTE_ONLY.filter((q) => q.group === g.id)} />
          </section>
        ))}

        <section id="emergency" className="pt-14 scroll-mt-20">
          <h2 className="font-display text-3xl text-primary">Emergency and after-hours services</h2>
          <div className="stamp-card p-6 md:p-7 mt-5">
            <p className="text-foreground/85">{AFTER_HOURS_NOTE}</p>
            <p className="mt-3 text-foreground/85">For a burst pipe, sewage backup, no water or no heat, call rather than booking online. The emergency line is open 24/7, subject to crew availability.</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Button asChild variant="hero" size="lg"><a href={`tel:${PHONE_TEL}`}><Phone /> Call {PHONE_DISPLAY}</a></Button>
              <Link href="/services/emergency-plumber" className="font-semibold text-accent underline underline-offset-4">Emergency plumbing in Niagara</Link>
            </div>
          </div>
        </section>

        <section id="faqs" className="pt-14 scroll-mt-20">
          <h2 className="font-display text-3xl text-primary mb-5">Pricing FAQs</h2>
          <div className="space-y-4">
            {PRICING_FAQS.map((f) => <article key={f.q} className="stamp-card p-6"><h3 className="font-display text-lg text-primary">{f.q}</h3><p className="mt-2 text-foreground/80">{f.a}</p></article>)}
          </div>
        </section>

        <section className="py-16">
          <h2 className="font-display text-3xl text-primary">Ready to book, or not sure what you need?</h2>
          <p className="mt-2 mb-6 text-foreground/80">Call and describe the problem. We will tell you which price applies.</p>
          <Actions />
        </section>
      </div>
    </div>
  );
}
