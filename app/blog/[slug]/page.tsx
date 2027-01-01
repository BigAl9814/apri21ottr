import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { POSTS, getPostBySlug } from "@/lib/posts";
import { JOBBER_BOOK_URL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { PricingTerms } from "@/components/PriceTable";
import RebateInfo from "@/components/RebateInfo";
import { BASE, BUSINESS_ID, OG_IMAGE, OWNER_ID, breadcrumbs } from "@/lib/schema";

const date = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found", robots: { index: false } };
  const t = `${post.seoTitle ?? post.title} | Ottr Plumr`;
  const url = `https://www.plumr.ca/blog/${post.slug}`;
  return {
    title: { absolute: t },
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: t,
      description: post.metaDescription,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: t, description: post.metaDescription, images: [OG_IMAGE.url] },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();
  const related = [...POSTS].filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.serviceSlug === post.serviceSlug) - Number(a.serviceSlug === post.serviceSlug)).slice(0, 3);
  const modified = post.updatedAt ?? post.publishedAt;
  const ld = [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${BASE}/blog/${post.slug}#article`, headline: post.title, description: post.metaDescription, abstract: post.summary, datePublished: post.publishedAt, dateModified: modified, inLanguage: "en-CA", image: { "@type": "ImageObject", url: `${BASE}${OG_IMAGE.url}`, width: OG_IMAGE.width, height: OG_IMAGE.height }, author: { "@type": "Person", "@id": OWNER_ID, name: "Alex Malkaya", url: `${BASE}/about` }, publisher: { "@id": BUSINESS_ID }, mainEntityOfPage: `${BASE}/blog/${post.slug}`, ...(post.references ? { citation: post.references.map((r) => r.url) } : {}) },
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]),
  ];
  return (
    <article className="container py-12 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-foreground/60 mb-6">
        <Link href="/" className="hover:underline">Home</Link><span className="mx-2">/</span>
        <Link href="/blog" className="hover:underline">Blog</Link><span className="mx-2">/</span>
        <span className="text-foreground/80">{post.title}</span>
      </nav>
      <header className="max-w-3xl mb-10">
        <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/60 mb-4">
          <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{date(post.publishedAt)}</span>
          {post.updatedAt && <span>Updated {date(post.updatedAt)}</span>}
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readMinutes} min read</span>
          {post.city && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {post.city}</span>}
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-primary leading-tight">{post.title}</h1>
        <p className="mt-4 text-foreground/80">By <Link href="/about#alex-malkaya" className="font-semibold text-primary underline underline-offset-4">Alex Malkaya</Link>, Red Seal plumber and owner of Ottr Plumr</p>
        <div className="stamp-card p-5 md:p-6 mt-6"><p className="text-lg text-foreground/90"><strong className="font-semibold">Short answer: </strong>{post.summary}</p></div>
      </header>
      <div className="grid lg:grid-cols-[1fr_320px] gap-10 max-w-5xl">
        <div className="prose-content space-y-5 text-foreground/85 leading-relaxed">
          {post.body.map((b: any, i: number) => {
            if (b.type === "h2") return <h2 key={i} className="font-display text-2xl md:text-3xl text-primary mt-8 mb-2">{b.text}</h2>;
            if (b.type === "h3") return <h3 key={i} className="font-display text-xl text-primary mt-6 mb-1">{b.text}</h3>;
            if (b.type === "ul") return <ul key={i} className="list-disc pl-6 space-y-2">{b.items.map((it: string, j: number) => <li key={j}>{it}</li>)}</ul>;
            return <p key={i} className="text-base md:text-lg">{b.text}</p>;
          })}
          {(post.slug.includes("-cost-") || post.slug.startsWith("tankless-vs-tank")) && <PricingTerms className="pt-4" />}
          {post.showRebates && <section className="pt-6"><h2 className="font-display text-2xl md:text-3xl text-primary mb-5">Current programs</h2><RebateInfo provincial={post.slug.includes("rebates")} /></section>}
          {post.references && (
            <section className="pt-4">
              <h2 className="font-display text-xl text-primary">Sources</h2>
              <ul className="mt-2 list-disc pl-6 space-y-1">{post.references.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">{r.label}</a></li>)}</ul>
            </section>
          )}
          {(post.serviceSlug || post.citySlug) && (
            <div className="mt-10 p-6 rounded-2xl bg-secondary/60 border-2 border-foreground/10">
              <p className="font-display text-lg text-primary mb-3">Need a hand?</p>
              <div className="flex flex-wrap gap-3 text-sm">
                <Link href="/pricing" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-card border-2 border-foreground/10 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">Starting prices <ArrowRight className="h-3.5 w-3.5" /></Link>
                {post.serviceSlug && post.service && <Link href={`/services/${post.serviceSlug}`} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-card border-2 border-foreground/10 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">{post.service} <ArrowRight className="h-3.5 w-3.5" /></Link>}
                {post.citySlug && post.city && <Link href={`/service-areas/${post.citySlug}`} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-card border-2 border-foreground/10 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">Service in {post.city} <ArrowRight className="h-3.5 w-3.5" /></Link>}
                {post.serviceSlug && post.citySlug && <Link href={`/services/${post.serviceSlug}/${post.citySlug}`} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary text-primary-foreground hover:bg-accent transition-colors">{post.service} in {post.city} <ArrowRight className="h-3.5 w-3.5" /></Link>}
              </div>
            </div>
          )}
        </div>
        <aside className="space-y-6">
          <div className="stamp-card p-6 bg-gradient-deep text-primary-foreground border-0">
            <p className="font-script text-2xl text-primary-glow">Need help now?</p>
            <p className="font-display text-xl mt-1">24/7 emergency line</p>
            <div className="mt-4 space-y-2">
              <Button asChild variant="hero" className="w-full"><a href={`tel:${PHONE_TEL}`}><Phone /> {PHONE_DISPLAY}</a></Button>
              <Button asChild variant="outline" className="w-full bg-card/10 border-primary-foreground/30 text-primary-foreground hover:bg-card/20 hover:text-primary-foreground"><a href={JOBBER_BOOK_URL} target="_blank" rel="noopener noreferrer">Book Online</a></Button>
            </div>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"><ArrowLeft className="h-4 w-4" /> Back to all posts</Link>
        </aside>
      </div>
      <section className="mt-16 pt-12 border-t border-foreground/10">
        <h2 className="font-display text-2xl text-primary mb-6">More from the blog</h2>
        <div className="grid md:grid-cols-3 gap-5">{related.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="stamp-card p-5 hover:-translate-y-1 transition-transform"><h3 className="font-display text-lg text-primary mb-2 leading-tight">{p.title}</h3><p className="text-sm text-foreground/70 line-clamp-3">{p.excerpt}</p></Link>)}</div>
      </section>
    </article>
  );
}
