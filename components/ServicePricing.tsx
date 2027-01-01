import Link from "next/link";
import { AFTER_HOURS_NOTE, pricesForService, quoteOnlyForService } from "@/lib/pricing";
import { PriceRows, PricingTerms } from "@/components/PriceTable";

/** Starting prices for one service. Used on service pages and their city pages. */
export default function ServicePricing({ slug, heading }: { slug: string; heading: string }) {
  const items = pricesForService(slug);
  const quotes = quoteOnlyForService(slug);
  if (!items.length && !quotes.length) {
    if (slug !== "emergency-plumber") return null;
    return (
      <section id="pricing" className="container py-12 md:py-16">
        <div className="max-w-3xl mx-auto stamp-card p-7">
          <h2 className="font-display text-2xl md:text-3xl text-primary">{heading}</h2>
          <p className="mt-3 text-foreground/80">{AFTER_HOURS_NOTE}</p>
          <Link href="/pricing" className="mt-4 inline-block font-semibold text-accent underline underline-offset-4">See regular starting prices</Link>
        </div>
      </section>
    );
  }
  return (
    <section id="pricing" className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl text-primary mb-6">{heading}</h2>
        <PriceRows items={items} quotes={quotes} />
        {items.length > 0 && <PricingTerms className="mt-5" />}
        <Link href="/pricing" className="mt-4 inline-block font-semibold text-accent underline underline-offset-4">See all plumbing and heating prices</Link>
      </div>
    </section>
  );
}
