import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/schema";

export const metadata: Metadata = {
  openGraph: { title: "Contact Ottr Plumr | 24/7 Niagara Plumber", description: "Book a Niagara plumber or request a quote for plumbing, heating, drains and water heaters. 187 King St, Welland. 24/7 emergency line: 289-488-1007.", url: "https://www.plumr.ca/contact", type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: "Contact Ottr Plumr | 24/7 Niagara Plumber", description: "Book a Niagara plumber or request a quote for plumbing, heating, drains and water heaters. 187 King St, Welland. 24/7 emergency line: 289-488-1007.", images: [OG_IMAGE.url] },
  title: { absolute: "Contact Ottr Plumr | 24/7 Niagara Plumber" },
  description: "Book a Niagara plumber or request a quote for plumbing, heating, drains and water heaters. 187 King St, Welland. 24/7 emergency line: 289-488-1007.",
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
