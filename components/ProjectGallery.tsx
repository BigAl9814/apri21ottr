import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CITIES } from "@/lib/cities";
import { PROJECTS, type Project } from "@/lib/projects";
import { getServiceBySlug } from "@/lib/services";

export function ProjectCard({ p }: { p: Project }) {
  const shots = [p.photos.find((x) => x.stage === "before"), p.photos.find((x) => x.stage === "after")].filter((x) => x !== undefined);
  return (
    <article className="stamp-card overflow-hidden">
      <Link href={`/projects/${p.slug}`} className="block group">
        <div className={`grid ${shots.length > 1 ? "grid-cols-2" : ""}`}>
          {shots.map((s) => (
            <div key={s.src} className="relative aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              <span className="absolute top-2 left-2 rounded-full bg-foreground/85 px-2.5 py-0.5 text-xs font-semibold capitalize text-card">{s.stage}</span>
            </div>
          ))}
        </div>
        <div className="p-5">
          <p className="text-sm text-foreground/75">{getServiceBySlug(p.serviceSlug)?.title}, {CITIES.find((c) => c.slug === p.citySlug)?.name}</p>
          <h3 className="font-display text-lg text-primary mt-1 leading-tight group-hover:underline">{p.title}</h3>
        </div>
      </Link>
    </article>
  );
}

/** Renders nothing until real projects exist in lib/projects.ts. */
export default function ProjectGallery({ projects = PROJECTS, heading = "Real jobs across Niagara" }: { projects?: Project[]; heading?: string }) {
  if (!projects.length) return null;
  return (
    <section className="container py-16 md:py-20">
      <h2 className="font-display text-3xl md:text-4xl text-primary mb-8">{heading}</h2>
      <div className="grid md:grid-cols-3 gap-6">{projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      <Link href="/projects" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent">All projects <ArrowRight className="h-4 w-4" /></Link>
    </section>
  );
}
