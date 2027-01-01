/**
 * Completed-project case studies.
 *
 * Add real Ottr Plumr jobs only. No stock photos, no illustrations, no invented
 * details, and get the customer's permission before publishing photos of their home.
 * While this list is empty, the homepage gallery and /projects stay hidden.
 *
 * To add one:
 *  1. Save photos to public/assets/projects/<slug>/ as before.webp and after.webp,
 *     about 1200px wide.
 *  2. Copy the template below into PROJECTS and fill in every field.
 *
 * {
 *   slug: "battery-backup-welland-2027",
 *   title: "",
 *   citySlug: "welland",
 *   serviceSlug: "sump-pumps",
 *   completedOn: "2027-01-15",
 *   issue: "",
 *   findings: "",
 *   scope: [""],
 *   equipment: [""],
 *   outcome: "",
 *   photos: [
 *     { src: "/assets/projects/battery-backup-welland-2027/before.webp", stage: "before", alt: "", width: 1200, height: 900 },
 *     { src: "/assets/projects/battery-backup-welland-2027/after.webp", stage: "after", alt: "", width: 1200, height: 900 },
 *   ],
 * }
 */
export type Project = {
  slug: string;
  title: string;
  citySlug: string;
  serviceSlug: string;
  completedOn: string;
  issue: string;
  findings: string;
  scope: string[];
  equipment: string[];
  outcome: string;
  photos: { src: string; stage: "before" | "during" | "after"; alt: string; width: number; height: number }[];
};

export const PROJECTS: Project[] = [];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const projectsFor = (q: { serviceSlug?: string; citySlug?: string }) =>
  PROJECTS.filter((p) => (!q.serviceSlug || p.serviceSlug === q.serviceSlug) && (!q.citySlug || p.citySlug === q.citySlug));
