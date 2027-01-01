import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { POLICIES_APPROVED } from "@/lib/policies";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Ottr Plumr" },
  description: "What information plumr.ca collects, how Ottr Plumr uses it and how to ask about it.",
  alternates: { canonical: "/privacy" },
  robots: { index: POLICIES_APPROVED, follow: true },
};

export default function Page() {
  return (
    <PolicyPage
      title="Privacy policy"
      intro="Ottr Plumr Plumbing & Heating is operated by Canalside Mechanical Ltd. This page explains what happens to the information you share through plumr.ca."
      sections={[
        { h: "What you send us", p: ["When you call, email, request a quote or book online, you give us details such as your name, contact information, address and a description of the job. We use them to answer you, schedule and carry out the work, invoice you and keep service records."] },
        { h: "Services that help us", p: ["Our quote form, online booking and customer portal run on FieldR (fieldr.ca), which stores what you enter there. The site is hosted by Netlify, and maps are embedded from Google. These providers may receive technical information such as your IP address when a page loads."] },
        { h: "Website measurement", p: ["If measurement tools are switched on, we record visits and actions such as tapping the phone number, so we know which pages help people reach us. We do not send your name, address or message to those tools."] },
        { h: "Your choices", p: ["You can ask what personal information we hold about you, ask us to correct it, or withdraw your consent, by emailing or calling us."] },
      ]}
    />
  );
}
