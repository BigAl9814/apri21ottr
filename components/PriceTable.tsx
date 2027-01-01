import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AFTER_HOURS_NOTE, PRICING_DISCLAIMER, TRUCK_NOTE, amount, type PriceItem } from "@/lib/pricing";

export function PriceRows({ items, quotes = [] }: { items: readonly PriceItem[]; quotes?: { name: string; note: string }[] }) {
  return (
    <ul className="stamp-card divide-y divide-foreground/10">
      {items.map((p) => (
        <li key={p.id} className="p-5 md:px-7 md:flex md:items-start md:justify-between md:gap-8">
          <div>
            <h3 className="font-semibold text-lg text-primary leading-snug" style={{ fontFamily: "inherit" }}>{p.name}</h3>
            <p className="text-sm text-foreground/75 mt-1">{p.scope}{p.labourOnly && <strong className="font-semibold text-foreground"> Labour only. Parts are additional.</strong>}</p>
          </div>
          <p className="mt-3 md:mt-0 md:text-right shrink-0">
            <span className="block text-sm text-foreground/70">Starting at</span>
            <span className="block font-display text-2xl text-primary">{amount({ ...p, unit: undefined })}</span>
            <span className="block text-sm text-foreground/70">{p.unit ? `${p.unit}, ` : ""}plus HST</span>
          </p>
        </li>
      ))}
      {quotes.map((q) => (
        <li key={q.name} className="p-5 md:px-7 md:flex md:items-start md:justify-between md:gap-8">
          <div>
            <h3 className="font-semibold text-lg text-primary leading-snug" style={{ fontFamily: "inherit" }}>{q.name}</h3>
            <p className="text-sm text-foreground/75 mt-1">{q.note}</p>
          </div>
          <Link href="/contact" className="mt-3 md:mt-1 inline-flex items-center gap-1.5 font-semibold text-accent underline underline-offset-4 shrink-0">Request a Quote <ArrowRight className="h-4 w-4" /></Link>
        </li>
      ))}
    </ul>
  );
}

/** Always rendered beside prices, never only in the footer. */
export function PricingTerms({ className = "" }: { className?: string }) {
  return (
    <div className={`text-sm text-foreground/80 space-y-2 ${className}`}>
      <p>{PRICING_DISCLAIMER}</p>
      <p>{TRUCK_NOTE}</p>
      <p>{AFTER_HOURS_NOTE}</p>
    </div>
  );
}
