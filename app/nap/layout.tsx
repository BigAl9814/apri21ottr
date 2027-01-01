import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: { absolute: "Internal: Business Listing Checklist" },
  description: "Internal checklist for keeping Ottr Plumr business listings consistent.",
  robots: { index: false, follow: false },
};

export default function NapLayout({ children }: { children: React.ReactNode }) {
  return <>{children}<Toaster /></>;
}
