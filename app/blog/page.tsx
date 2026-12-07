import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  openGraph: { title: "Niagara Plumbing & Heating Tips | Ottr Plumr Blog", description: "Expert plumbing & heating advice for Niagara homeowners — frozen pipes, water heater life, sump pump prep, furnace tune-ups & emergency tips from local licensed pros.", url: "https://www.plumr.ca/blog", type: "website", images: [{ url: "/assets/hero-otter-plumber.webp", width: 1200, height: 630, alt: "Ottr Plumr — Niagara Region Plumbers" }] },
  twitter: { card: "summary_large_image", title: "Niagara Plumbing & Heating Tips | Ottr Plumr Blog", description: "Expert plumbing & heating advice for Niagara homeowners — frozen pipes, water heater life, sump pump prep, furnace tune-ups & emergency tips from local licensed pros.", images: ["/assets/hero-otter-plumber.webp"] },
  title: "Niagara Plumbing & Heating Tips | Ottr Plumr Blog",
  description: "Expert plumbing & heating advice for Niagara homeowners — frozen pipes, water heater life, sump pump prep, furnace tune-ups & emergency tips from local licensed pros.",
  alternates: { canonical: "/blog" },
};

const ld = { "@context": "https://schema.org", "@type": "Blog", name: "Ottr Plumr — Niagara Plumbing & Heating Blog", url: "https://www.plumr.ca/blog", blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `https://www.plumr.ca/blog/${p.slug}`, datePublished: p.publishedAt, author: { "@type": "Organization", name: "Ottr Plumr Plumbing & Heating" } })) };

export default function BlogPage() {
  return (
    <div className="container py-16 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="max-w-3xl mb-12">
        <p className="font-script text-2xl text-accent">From the field</p>
        <h1 className="font-display text-4xl md:text-5xl text-primary mt-1">Plumbing &amp; heating advice for Niagara homeowners</h1>
        <p className="text-foreground/80 mt-4 text-lg">Honest, local, no-fluff guides written by working plumbers in the Niagara Region.</p>
      </header>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...POSTS].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).map((p) => (
          <article key={p.slug} className="stamp-card overflow-hidden flex flex-col group">
            <Link href={`/blog/${p.slug}`} className="p-7 flex flex-col h-full">
              <div className="flex items-center gap-3 text-xs text-foreground/60 mb-3">
                <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {new Date(p.publishedAt).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" })}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {p.readMinutes} min</span>
              </div>
              <h2 className="font-display text-xl text-primary mb-2 group-hover:text-accent transition-colors leading-tight">{p.title}</h2>
              <p className="text-sm text-foreground/75 flex-1">{p.excerpt}</p>
              <div className="mt-5 pt-5 border-t border-foreground/10 flex items-center justify-between">
                {p.city && <span className="inline-flex items-center gap-1 text-xs text-foreground/60"><MapPin className="h-3.5 w-3.5" /> {p.city}</span>}
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">Read <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-14 pt-10 border-t border-foreground/10 flex flex-wrap gap-6 items-center justify-between">
        <div>
          <p className="font-display text-lg text-primary">Looking for a specific service?</p>
          <p className="text-sm text-foreground/70 mt-1">Browse our full range of plumbing & heating services across Niagara.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/services" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-accent transition-colors">All services <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/service-areas" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-card border-2 border-foreground/10 font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-colors">Service areas <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}
