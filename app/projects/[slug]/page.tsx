import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CITIES } from "@/lib/cities";
import { PROJECTS, getProject } from "@/lib/projects";
import { BASE, BUSINESS_ID, breadcrumbs } from "@/lib/schema";
import { getServiceBySlug } from "@/lib/services";

export function generateStaticParams() { return PROJECTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = getProject(params.slug);
  if (!p) return { title: "Project Not Found", robots: { index: false } };
  return { title: { absolute: `${p.title} | Ottr Plumr` }, description: p.issue.slice(0, 155), alternates: { canonical: `/projects/${p.slug}` } };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const city = CITIES.find((c) => c.slug === p.citySlug);
  const service = getServiceBySlug(p.serviceSlug);
  const ld = [
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }, { name: p.title, path: `/projects/${p.slug}` }]),
    { "@context": "https://schema.org", "@type": "Article", headline: p.title, datePublished: p.completedOn, author: { "@id": BUSINESS_ID }, image: p.photos.map((x) => ({ "@type": "ImageObject", url: `${BASE}${x.src}`, caption: x.alt, width: x.width, height: x.height })) },
  ];
  return (
    <article className="container max-w-4xl py-12 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1 className="font-display text-4xl md:text-5xl text-primary">{p.title}</h1>
      <p className="mt-3 text-foreground/75">{service?.title}, {city?.name}</p>
      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        {p.photos.map((x) => (
          <figure key={x.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.src} alt={x.alt} width={x.width} height={x.height} loading="lazy" decoding="async" className="w-full rounded-2xl" />
            <figcaption className="mt-1 text-sm capitalize text-foreground/70">{x.stage}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 space-y-6 text-lg text-foreground/85">
        <section><h2 className="font-display text-2xl text-primary">The problem</h2><p className="mt-1">{p.issue}</p></section>
        <section><h2 className="font-display text-2xl text-primary">What we found</h2><p className="mt-1">{p.findings}</p></section>
        <section><h2 className="font-display text-2xl text-primary">The work</h2><ul className="mt-1 list-disc pl-6">{p.scope.map((s) => <li key={s}>{s}</li>)}</ul></section>
        {p.equipment.length > 0 && <section><h2 className="font-display text-2xl text-primary">Equipment installed</h2><ul className="mt-1 list-disc pl-6">{p.equipment.map((s) => <li key={s}>{s}</li>)}</ul></section>}
        <section><h2 className="font-display text-2xl text-primary">The result</h2><p className="mt-1">{p.outcome}</p></section>
      </div>
      {service && city && <p className="mt-10"><Link href={`/services/${service.slug}/${city.slug}`} className="font-semibold text-accent underline underline-offset-4">{service.title} in {city.name}</Link></p>}
    </article>
  );
}
