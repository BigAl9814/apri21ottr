import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, MapPin, Phone, AlertTriangle, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import UrgencyStrip from "@/components/UrgencyStrip";
import CityMap from "@/components/CityMap";
import { CITIES } from "@/lib/cities";
import { SERVICES } from "@/lib/services";
import { JOBBER_BOOK_URL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import RebateInfo from "@/components/RebateInfo";
import { TRUCK_NOTE, starts } from "@/lib/pricing";
import { getRebateForCity } from "@/lib/rebates";
import { BASE, BUSINESS_ID, OG_IMAGE, breadcrumbs, cityPlace, faqPage } from "@/lib/schema";

export const dynamicParams = false;
export function generateStaticParams() { return CITIES.map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const city = CITIES.find((c) => c.slug === params.slug);
  if (!city) return { title: "Not Found", robots: { index: false } };
  const desc = `Plumber in ${city.name}, Ontario — drains, water heaters, sump pumps, furnaces and a 24/7 emergency line. Starting prices online. Call 289-488-1007.`; return { title: { absolute: `${city.name} Plumber & Heating | Ottr Plumr` }, description: desc, alternates: { canonical: `/service-areas/${city.slug}` }, openGraph: { images: [OG_IMAGE], title: `${city.name} Plumber & Heating | Ottr Plumr`, description: desc, url: `https://www.plumr.ca/service-areas/${city.slug}`, type: 'website' }, twitter: { card: "summary_large_image", images: [OG_IMAGE.url], title: `${city.name} Plumber & Heating | Ottr Plumr`, description: desc } };
}

export default function ServiceAreaPage({ params }: { params: { slug: string } }) {
  const city = CITIES.find((c) => c.slug === params.slug);
  if (!city) notFound();
  const path = `/service-areas/${city.slug}`;
  const rebate = getRebateForCity(city.slug);
  const cityFaqs = [
    { q: `Who provides emergency plumbing in ${city.name}?`, a: `Ottr Plumr takes emergency calls in ${city.name} 24/7, subject to availability. Call ${PHONE_DISPLAY}. We confirm the dispatch charge and an arrival window before anyone is sent.` },
    { q: `How much does a plumber cost in ${city.name}?`, a: `A standard weekday service call ${starts("service-call")} plus HST to diagnose one reported issue, for up to one hour. We then quote a flat-rate price for the repair. Drain cleaning ${starts("drain-cleaning")}. ${TRUCK_NOTE}` },
    { q: `How soon can a plumber get to ${city.name}?`, a: `Same-day or next-day appointments are often available. Emergencies are prioritized, and the arrival time depends on where our crews are, the weather and the calls already in progress.` },
    ...(rebate ? [{ q: `Does ${city.name} help pay for flood protection?`, a: `The ${rebate.name} offers ${rebate.limit.charAt(0).toLowerCase()}${rebate.limit.slice(1)}. The City decides who qualifies, so read its rules before any work starts.` }] : []),
  ];
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", "@id": `${BASE}${path}#service`, name: `Plumbing and heating in ${city.name}`, serviceType: "Plumbing and heating", description: `Plumbing and heating service for homes and businesses in ${city.name}, Ontario, from Ottr Plumr's shop in Welland.`, provider: { "@id": BUSINESS_ID }, areaServed: cityPlace(city.name), url: `${BASE}${path}` },
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Service Areas", path: "/service-areas" }, { name: city.name, path }]),
    faqPage(cityFaqs),
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="bg-gradient-hero py-16 md:py-24">
        <div className="container max-w-4xl text-center">
          <nav aria-label="Breadcrumb" className="text-sm text-foreground/70 flex flex-wrap justify-center items-center gap-1.5">
            <Link href="/" className="hover:underline">Home</Link><span>/</span>
            <Link href="/service-areas" className="hover:underline">Service Areas</Link><span>/</span>
            <span className="font-semibold text-primary">{city.name}</span>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl text-primary mt-5">Plumber in {city.name}, Ontario</h1>
          <p className="text-foreground/80 mt-5 text-lg">{city.blurb}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <Button asChild variant="hero" size="lg"><a href={`tel:${PHONE_TEL}`}><Phone /> Call {PHONE_DISPLAY}</a></Button>
            <Button asChild variant="deep" size="lg"><a href={JOBBER_BOOK_URL} target="_blank" rel="noopener noreferrer"><CalendarCheck /> Book Online</a></Button>
          </div>
        </div>
        <div className="water-band h-10 mt-12" aria-hidden="true" />
      </section>
      <UrgencyStrip />
      {(city.longDesc || city.commonIssues || city.localNotes) && (
        <section className="container py-16 md:py-20">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-5">
              <p className="font-script text-2xl text-accent">About {city.name}</p>
              <h2 className="font-display text-3xl md:text-4xl text-primary">Plumbing &amp; heating in {city.name}</h2>
              {city.longDesc && <p className="text-foreground/80 text-lg leading-relaxed">{city.longDesc}</p>}
              {city.localNotes && <div className="stamp-card p-5 flex items-start gap-3 bg-water/30"><Lightbulb className="h-5 w-5 text-accent shrink-0 mt-0.5" /><p className="text-sm text-foreground/85"><span className="font-semibold text-primary">Local tip:</span> {city.localNotes}</p></div>}
            </div>
            {city.commonIssues && city.commonIssues.length > 0 && (
              <aside className="stamp-card p-7 h-fit">
                <div className="flex items-center gap-2 mb-4"><AlertTriangle className="h-5 w-5 text-accent" /><h3 className="font-display text-xl text-primary">What we see in {city.name}</h3></div>
                <ul className="space-y-2.5">{city.commonIssues.map((issue) => <li key={issue} className="flex items-start gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" /><span className="text-foreground/80">{issue}</span></li>)}</ul>
              </aside>
            )}
          </div>
        </section>
      )}
      <section className="container py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12"><p className="font-script text-2xl text-accent">What we offer in {city.name}</p><h2 className="font-display text-4xl md:text-5xl text-primary mt-1">Plumbing and heating services</h2></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{SERVICES.map((s) => { const SI = s.icon; return <Link key={s.slug} href={`/services/${s.slug}/${city.slug}`} className="stamp-card p-6 group hover:shadow-soft transition-shadow"><div className="h-12 w-12 rounded-xl bg-primary text-primary-foreground grid place-items-center mb-4 shadow-soft group-hover:bg-accent transition-colors"><SI className="h-6 w-6" /></div><h3 className="font-display text-xl text-primary mb-1 group-hover:underline">{s.title}</h3><p className="text-sm text-foreground/75">{s.shortDesc}</p></Link>; })}</div>
      </section>
      <section className="container pb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-primary mb-6">Plumbing questions from {city.name}</h2>
          <div className="space-y-4">{cityFaqs.map((f) => <article key={f.q} className="stamp-card p-6"><h3 className="font-display text-lg text-primary">{f.q}</h3><p className="text-foreground/80 mt-2">{f.a}</p></article>)}</div>
          <p className="mt-5"><Link href="/pricing" className="font-semibold text-accent underline underline-offset-4">See all starting prices</Link></p>
        </div>
      </section>
      {rebate && (
        <section className="container pb-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl text-primary mb-6">Flood-protection rebates in {city.name}</h2>
            <RebateInfo citySlug={city.slug} />
          </div>
        </section>
      )}
      {city.neighbourhoods && city.neighbourhoods.length > 0 && (
        <section className="container pb-8">
          <div className="stamp-card p-8 md:p-10">
            <p className="font-script text-2xl text-accent">Neighbourhoods we serve</p>
            <h2 className="font-display text-3xl text-primary mt-1 mb-5">Across {city.name}</h2>
            <div className="flex flex-wrap gap-2">{city.neighbourhoods.map((n) => <span key={n} className="px-4 py-2 rounded-full bg-secondary text-sm font-semibold inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> {n}</span>)}</div>
          </div>
        </section>
      )}
      <section className="container py-8 md:py-12">
        <div className="text-center max-w-2xl mx-auto mb-8"><p className="font-script text-2xl text-accent">Where we work</p><h2 className="font-display text-3xl md:text-4xl text-primary mt-1">Serving every corner of {city.name}</h2></div>
        <CityMap cityName={city.name} />
      </section>
      <section className="container py-16">
        <div className="text-center max-w-2xl mx-auto mb-8"><p className="font-script text-2xl text-accent">Nearby cities</p><h2 className="font-display text-3xl text-primary mt-1">We also serve these Niagara communities</h2></div>
        <div className="flex flex-wrap justify-center gap-2">{CITIES.filter((c) => c.slug !== city.slug).map((c) => <Link key={c.slug} href={`/service-areas/${c.slug}`} className="px-4 py-2 rounded-full bg-card border-2 border-foreground/10 text-sm font-semibold hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-accent" />{c.name}</Link>)}</div>
      </section>
      <section className="bg-gradient-deep text-primary-foreground py-16">
        <div className="container text-center max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl">Need a {city.name} plumber today?</h2>
          <p className="opacity-85 mt-3">Call for anything urgent. For everything else, book online or ask for a quote.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Button asChild variant="hero" size="lg"><a href={`tel:${PHONE_TEL}`}><Phone /> {PHONE_DISPLAY}</a></Button>
            <Button asChild size="lg" className="bg-card text-primary hover:bg-card/90"><Link href="/contact">Request a Quote <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
