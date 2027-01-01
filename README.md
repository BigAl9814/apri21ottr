# plumr.ca

Marketing site for Ottr Plumr Plumbing & Heating. Next.js 14 (App Router), hosted on Netlify.

## Where to change things

| To change | Edit |
| --- | --- |
| Any price, travel charge or pricing wording | `lib/pricing.ts` |
| Rebate programs and the last-checked date | `lib/rebates.ts` |
| Completed projects and photos | `lib/projects.ts`, photos in `public/assets/projects/` |
| Services | `lib/services.ts` (H1s and related links: `lib/service-seo.ts`) |
| Cities and local notes | `lib/cities.ts`, `lib/city-service-notes.ts` |
| Articles | `lib/posts.ts` (set `updatedAt` on real changes) |
| Phone, address, reviews, homepage FAQs | `lib/site.ts` |
| Sitemap dates | `lib/content-dates.ts` |
| Business structured data | `lib/schema.ts` |
| Publish the terms, warranty and privacy pages to search | `lib/policies.ts` |

Never type one of our prices into a page. Use `from("drain-cleaning")` or `<ServicePricing />`.

## Analytics

Set `NEXT_PUBLIC_GTM_ID` in Netlify to load Google Tag Manager. Consent defaults to denied, so
a consent banner is needed before analytics cookies are used. Events sent to the data layer:
`click_to_call`, `email_clicked`, `booking_started`, and, once FieldR posts success messages,
`quote_requested`, `booking_completed` and `generate_lead`.
