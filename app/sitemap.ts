import { MetadataRoute } from "next";
import { CITIES } from "@/lib/cities";
import { CONTENT_UPDATED as D } from "@/lib/content-dates";
import { POLICIES_APPROVED } from "@/lib/policies";
import { POSTS } from "@/lib/posts";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";

const BASE = "https://www.plumr.ca";

/** Canonical, indexable pages only. Dates come from lib/content-dates.ts, never the build time. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified: string) => ({ url: `${BASE}${path}`, lastModified });
  const newestPost = POSTS.map((p) => p.updatedAt ?? p.publishedAt).sort().at(-1)!;
  return [
    page("/", D.home),
    page("/pricing", D.pricing),
    page("/services", D.services),
    page("/service-areas", D.serviceAreas),
    page("/about", D.about),
    page("/contact", D.contact),
    page("/blog", newestPost),
    ...SERVICES.map((s) => page(`/services/${s.slug}`, D.servicePages)),
    ...CITIES.map((c) => page(`/service-areas/${c.slug}`, D.cityPages)),
    ...SERVICES.flatMap((s) => CITIES.map((c) => page(`/services/${s.slug}/${c.slug}`, D.serviceCityPages))),
    ...POSTS.map((p) => page(`/blog/${p.slug}`, p.updatedAt ?? p.publishedAt)),
    ...(PROJECTS.length ? [page("/projects", PROJECTS.map((p) => p.completedOn).sort().at(-1)!)] : []),
    ...PROJECTS.map((p) => page(`/projects/${p.slug}`, p.completedOn)),
    ...(POLICIES_APPROVED ? ["/service-terms", "/warranty", "/privacy"].map((p) => page(p, D.pricing)) : []),
  ];
}
