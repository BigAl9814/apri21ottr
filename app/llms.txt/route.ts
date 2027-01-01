import { SERVICES } from "@/lib/services";
import { CITIES } from "@/lib/cities";
import { POSTS } from "@/lib/posts";
import {
  ADDRESS_LINE,
  EMAIL,
  PHONE_DISPLAY,
  LEGAL_NAME,
  JOBBER_BOOK_URL,
} from "@/lib/site";
import { AFTER_HOURS_NOTE, FLAT_RATE_NOTE, PRICES, PRICING_DISCLAIMER, QUOTE_ONLY, TRUCK_NOTE, startingAt, type PriceItem } from "@/lib/pricing";
import { REBATES, VERIFIED_ON } from "@/lib/rebates";
import { MECHANICAL_NOTE } from "@/components/RebateInfo";

/**
 * /llms.txt: a plain-text summary for AI assistants, built from the same data as
 * the site so it cannot drift. It is a convenience, not a ranking factor.
 */

const BASE = "https://www.plumr.ca";

export const dynamic = "force-static";

export function GET() {
  const sortedPosts = [...POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const price = (p: PriceItem) => `- ${p.name}: ${startingAt(p)} plus HST. ${p.scope}${p.labourOnly ? " Labour only; parts are additional." : ""}`;

  const body = `# Ottr Plumr Plumbing & Heating

> Plumbing and heating company based in Welland, serving all twelve municipalities
> of the Niagara Region, Ontario. Owned by Alex Malkaya, a Red Seal Interprovincial
> Journeyperson Plumber.

## Business

- Trading name: Ottr Plumr Plumbing & Heating
- Legal name: ${LEGAL_NAME}
- Owner: Alex Malkaya, Red Seal Interprovincial Journeyperson Plumber
- Address: ${ADDRESS_LINE} (the only physical location)
- Phone: ${PHONE_DISPLAY}
- Email: ${EMAIL}
- Website: ${BASE}
- Online booking for regular appointments: ${JOBBER_BOOK_URL}
- Office hours: Monday to Friday, 8 AM to 4 PM
- Emergency line: 24/7, subject to availability. Call rather than booking online.
- Gas work is done by a licensed gas technician. Refrigerant work is done by licensed personnel.

## Starting prices

${FLAT_RATE_NOTE}
${PRICING_DISCLAIMER}
${TRUCK_NOTE}
${AFTER_HOURS_NOTE}

${PRICES.map(price).join("\n")}

Quoted rather than listed: ${QUOTE_ONLY.map((q) => q.name.toLowerCase()).join("; ")}.
Full details: ${BASE}/pricing

## Services

${SERVICES.map((s) => `- [${s.title}](${BASE}/services/${s.slug}): ${s.shortDesc}`).join("\n")}

## Service area

${CITIES.map((c) => `- [${c.name}](${BASE}/service-areas/${c.slug})`).join("\n")}

## Municipal flood-protection programs

Checked against official city pages on ${VERIFIED_ON}. Each city decides eligibility, and programs can change or close.

${REBATES.map((r) => `- ${r.city}, ${r.name}: ${r.limit}. Official page: ${r.sources[0].url}`).join("\n")}

${MECHANICAL_NOTE}

## Guides

${sortedPosts.map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.summary}`).join("\n")}

## Other pages

- [About the owner](${BASE}/about)
- [Contact and quote requests](${BASE}/contact)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
