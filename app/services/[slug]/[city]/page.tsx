import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import UrgencyStrip from "@/components/UrgencyStrip";
import CityMap from "@/components/CityMap";
import ProjectGallery from "@/components/ProjectGallery";
import RebateInfo, { MECHANICAL_NOTE } from "@/components/RebateInfo";
import ServicePricing from "@/components/ServicePricing";
import { getServiceBySlug, SERVICES, type Service } from "@/lib/services";
import { CITIES } from "@/lib/cities";
import { getCityServiceNote } from "@/lib/city-service-notes";
import { AFTER_HOURS_NOTE, TRUCK_NOTE, amount, leadSentence, offerSchema, pricesForService } from "@/lib/pricing";
import { projectsFor } from "@/lib/projects";
import { getRebateForCity } from "@/lib/rebates";
import { BASE, BUSINESS_ID, OG_IMAGE, breadcrumbs, cityPlace, faqPage, serviceId } from "@/lib/schema";
import { relatedServices, serviceH1, serviceNoun } from "@/lib/service-seo";
import { ADDRESS_LINE, JOBBER_BOOK_URL, LEGAL_NAME, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

type Params = { params: { slug: string; city: string } };

export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICES.flatMap((s) => CITIES.map((c) => ({ slug: s.slug, city: c.slug })));
}

/** Installation is quoted here. The only public price is for servicing, so it must never read as the install price. */
const INSTALL_QUOTED = "backwater-valve";
const FLOOD = ["sump-pumps", "backwater-valve"];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);
  const city = CITIES.find((c) => c.slug === params.city);
  if (!service || !city) return { title: "Not Found", robots: { index: false } };
  const lead = pricesForService(service.slug)[0];
  const title = `${service.title} ${city.name} | Ottr Plumr`;
  const terms = !lead || service.slug === INSTALL_QUOTED ? ", quoted in writing before work begins" : lead.id === "service-call" ? `, service calls starting at ${amount(lead)} plus HST` : `, starting at ${amount(lead)} plus HST`;
  const description = `${serviceH1(service.slug, service.title)} in ${city.name}${terms}. Based in Welland, 24/7 emergency line. Call ${PHONE_DISPLAY}.`;
  const path = `/services/${service.slug}/${city.slug}`;
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    openGraph: { title, description, url: `${BASE}${path}`, type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

/** Licensing differs by trade, so a plumbing certificate is never offered as proof for gas or refrigerant work. */
function credentials(slug: string, city: string) {
  const base = `Ottr Plumr Plumbing & Heating is operated by ${LEGAL_NAME} and owned by Alex Malkaya, a Red Seal Interprovincial Journeyperson Plumber.`;
  const trade = slug === "heat-pumps-ac"
    ? "Refrigerant work is done by personnel licensed for it, which is separate from a plumbing certificate."
    : ["heating-systems", "boiler-repair", "water-heaters"].includes(slug)
      ? "Gas work is done by a licensed gas technician, which is separate from a plumbing certificate."
      : "The crew that attends varies by job, and permits are arranged where the work requires them.";
  return `${base} ${trade} We are insured for the work we do in ${city}.`;
}

export default function ServiceCityPage({ params }: Params) {
  const service = getServiceBySlug(params.slug);
  const city = CITIES.find((c) => c.slug === params.city);
  if (!service || !city) notFound();
  const Icon = service.icon;
  const name = serviceNoun(service.slug, service.title);
  const Name = name.charAt(0).toUpperCase() + name.slice(1);
  const fromShop = city.slug === "welland" ? "Our shop is at 187 King St." : "We work out of our shop in Welland.";
  const path = `/services/${service.slug}/${city.slug}`;
  const related = relatedServices(service.slug).map(getServiceBySlug).filter((s): s is Service => Boolean(s));
  const localNote = getCityServiceNote(city.slug, service.slug);
  const prices = pricesForService(service.slug);
  const lead = prices[0];
  const isFlood = FLOOD.includes(service.slug);
  const isEmergency = service.slug === "emergency-plumber";
  const rebate = isFlood ? getRebateForCity(city.slug) : undefined;
  const h1 = `${serviceH1(service.slug, service.title)} in ${city.name}, Ontario`;

  const answer = isEmergency
    ? `Ottr Plumr takes emergency plumbing calls in ${city.name} 24 hours a day, subject to availability. Call ${PHONE_DISPLAY} for burst pipes, sewage backups, no water or no heat. We confirm the dispatch charge and an arrival window on the phone before anyone is sent.`
    : `Ottr Plumr provides ${name} in ${city.name}, Ontario. ${fromShop} ${lead && service.slug === INSTALL_QUOTED ? `Installation is quoted after we check your sewer line. ${leadSentence(lead)}` : lead ? leadSentence(lead) : "We look at the job first and quote it in writing before work begins."} Regular appointments are Monday to Friday, 8 AM to 4 PM. Call ${PHONE_DISPLAY}.`;

  const cityFaqs: { q: string; a: string }[] = [
    lead && service.slug === INSTALL_QUOTED
      ? { q: `How much does ${name} cost in ${city.name}?`, a: `Installation is quoted in writing, because the depth and location of your sewer line, the concrete work and the permit all affect it. ${leadSentence(lead)} ${TRUCK_NOTE}` }
      : lead
      ? { q: `How much does ${name} cost in ${city.name}?`, a: `${leadSentence(lead)} ${lead.scope}${lead.labourOnly ? " Labour only; parts are additional." : ""} ${TRUCK_NOTE}` }
      : isEmergency
        ? { q: `What does an emergency plumber cost in ${city.name}?`, a: `${AFTER_HOURS_NOTE} ${TRUCK_NOTE}` }
        : { q: `How much does ${name} cost in ${city.name}?`, a: `It depends on the building and the scope, so we quote this work in writing after we understand the job. ${TRUCK_NOTE}` },
    {
      q: `How soon can you get to ${city.name}?`,
      a: `We work out of ${ADDRESS_LINE}. Timing depends on the day's schedule and where our crews are, so we give you an arrival window when you call. Emergencies are prioritized, but arrival times are not guaranteed.`,
    },
    ...(rebate ? [{ q: `Is there a flood-protection rebate in ${city.name}?`, a: `The ${rebate.name} offers ${rebate.limit.charAt(0).toLowerCase()}${rebate.limit.slice(1)}. The City decides who qualifies. Check its rules, including what must be approved before work starts, before you hire anyone.` }] : []),
    { q: `Who does the work in ${city.name}?`, a: credentials(service.slug, city.name) },
  ];

  const ld = [
    {
      "@context": "https://schema.org", "@type": "Service", "@id": `${BASE}${path}#service`,
      name: `${service.title} in ${city.name}`, serviceType: service.title, description: answer,
      isRelatedTo: { "@id": serviceId(service.slug) }, provider: { "@id": BUSINESS_ID },
      areaServed: cityPlace(city.name), url: `${BASE}${path}`,
      ...(prices.length ? { offers: prices.map(offerSchema) } : {}),
    },
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }, { name: city.name, path }]),
    faqPage(cityFaqs),
  ];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="bg-gradient-hero py-12 md:py-20">
        <div className="container max-w-4xl text-center">
          <nav aria-label="Breadcrumb" className="text-sm text-foreground/75 flex flex-wrap justify-center items-center gap-1.5">
            <Link href="/" className="hover:underline">Home</Link><span>/</span>
            <Link href="/services" className="hover:underline">Services</Link><span>/</span>
            <Link href={`/services/${service.slug}`} className="hover:underline">{service.title}</Link><span>/</span>
            <span className="font-semibold text-primary">{city.name}</span>
          </nav>
          <div className="h-16 w-16 rounded-2xl bg-primary text-primary-foreground grid place-items-center shadow-soft mx-auto mt-6"><Icon className="h-8 w-8" /></div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mt-5">{h1}</h1>
          <p className="text-foreground/85 mt-5 text-lg text-left sm:text-center">{answer}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <Button asChild variant="hero" size="lg"><a href={`tel:${PHONE_TEL}`}><Phone /> Call {PHONE_DISPLAY}</a></Button>
            {!isEmergency && <Button asChild variant="deep" size="lg"><a href={JOBBER_BOOK_URL} target="_blank" rel="noopener noreferrer"><CalendarCheck /> Book Online</a></Button>}
            <Button asChild variant="outline" size="lg"><Link href="/contact">Request a Quote <ArrowRight /></Link></Button>
          </div>
        </div>
        <div className="water-band h-10 mt-12" aria-hidden="true" />
      </section>
      <UrgencyStrip />

      <section className="container py-14 md:py-20">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl text-primary">What matters for {name} in {city.name}</h2>
            <p className="text-foreground/85 text-lg leading-relaxed">{localNote ?? city.localNotes}</p>
            {city.commonIssues && (
              <div className="pt-2">
                <h3 className="font-display text-2xl text-primary mb-3">Common plumbing and heating issues in {city.name}</h3>
                <ul className="space-y-2.5">
                  {city.commonIssues.map((issue) => <li key={issue} className="flex items-start gap-2.5 text-foreground/85"><CheckCircle2 className="h-4 w-4 text-accent mt-1 shrink-0" /><span>{issue}</span></li>)}
                </ul>
              </div>
            )}
            {city.neighbourhoods && <p className="text-foreground/85 leading-relaxed">We cover all of {city.name}, including {city.neighbourhoods.slice(0, -1).join(", ")} and {city.neighbourhoods[city.neighbourhoods.length - 1]}.</p>}
            {isFlood && <p className="text-sm text-foreground/80">{MECHANICAL_NOTE}</p>}
            <p><Link href={`/services/${service.slug}`} className="font-semibold text-accent underline underline-offset-4">More about {name}</Link></p>
          </div>
          <aside className="stamp-card p-7 h-fit">
            <h2 className="font-display text-xl text-primary mb-4">What we do</h2>
            <ul className="space-y-2.5">{service.points.map((p) => <li key={p} className="flex items-start gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" /><span>{p}</span></li>)}</ul>
          </aside>
        </div>
      </section>

      <ServicePricing slug={service.slug} heading={isEmergency ? "What emergency calls cost" : `${Name} prices`} />

      {rebate && (
        <section className="container py-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl text-primary mb-6">Flood-protection rebates in {city.name}</h2>
            <RebateInfo citySlug={city.slug} />
          </div>
        </section>
      )}

      <ProjectGallery projects={projectsFor({ serviceSlug: service.slug, citySlug: city.slug })} heading={`Recent jobs in ${city.name}`} />

      <section className="bg-secondary/40 py-16">
        <div className="container max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl text-primary mb-8">Questions about {name} in {city.name}</h2>
          <div className="space-y-4">{cityFaqs.map((f) => <article key={f.q} className="stamp-card p-6"><h3 className="font-display text-lg text-primary">{f.q}</h3><p className="text-foreground/80 mt-2">{f.a}</p></article>)}</div>
        </div>
      </section>

      <section className="container py-16">
        <h2 className="font-display text-3xl text-primary mb-8 text-center">Related services in {city.name}</h2>
        <div className="grid md:grid-cols-3 gap-5">{related.map((s) => { const OI = s.icon; return <Link key={s.slug} href={`/services/${s.slug}/${city.slug}`} className="stamp-card p-6 hover:shadow-soft transition-shadow group"><div className="h-12 w-12 rounded-xl bg-primary text-primary-foreground grid place-items-center mb-4 shadow-soft"><OI className="h-6 w-6" /></div><h3 className="font-display text-xl text-primary mb-1 group-hover:underline">{s.title}</h3><p className="text-sm text-foreground/80">{s.shortDesc}</p></Link>; })}</div>
        <p className="mt-8 text-center"><Link href={`/service-areas/${city.slug}`} className="font-semibold text-accent underline underline-offset-4">All plumbing and heating services in {city.name}</Link></p>
      </section>

      <section className="container pb-12">
        <h2 className="font-display text-3xl text-primary mb-6 text-center">{Name} elsewhere in Niagara</h2>
        <div className="flex flex-wrap justify-center gap-2 mb-10">{CITIES.filter((c) => c.slug !== city.slug).map((c) => <Link key={c.slug} href={`/services/${service.slug}/${c.slug}`} className="px-4 py-2 rounded-full bg-card border-2 border-foreground/10 text-sm font-semibold hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />{c.name}</Link>)}</div>
        <CityMap cityName={city.name} title={`Map of ${city.name}, Ontario`} />
      </section>

      <section className="bg-gradient-deep text-primary-foreground py-16">
        <div className="container text-center max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl">Need {name} in {city.name}?</h2>
          <p className="opacity-90 mt-3">Call for anything urgent. For everything else, book online or send us the details.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Button asChild variant="hero" size="lg"><a href={`tel:${PHONE_TEL}`}><Phone /> {PHONE_DISPLAY}</a></Button>
            <Button asChild size="lg" className="bg-card text-primary hover:bg-card/90"><Link href="/contact">Request a Quote <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
