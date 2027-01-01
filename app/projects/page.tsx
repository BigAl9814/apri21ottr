import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/ProjectGallery";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: { absolute: "Completed Plumbing Projects in Niagara | Ottr Plumr" },
  description: "Plumbing and heating jobs completed by Ottr Plumr across the Niagara Region, with photos, findings and the work done.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  if (!PROJECTS.length) notFound();
  return (
    <div className="container py-16 md:py-20">
      <h1 className="font-display text-4xl md:text-5xl text-primary">Completed projects in Niagara</h1>
      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">{PROJECTS.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
    </div>
  );
}
