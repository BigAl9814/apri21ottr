import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { MECHANICAL_NOTE } from "@/components/RebateInfo";
import { POLICIES_APPROVED } from "@/lib/policies";
import { AFTER_HOURS_NOTE, FLAT_RATE_NOTE, PRICING_DISCLAIMER, TRUCK_NOTE } from "@/lib/pricing";

export const metadata: Metadata = {
  title: { absolute: "Service Terms | Ottr Plumr" },
  description: "How Ottr Plumr prices, schedules and approves plumbing and heating work in the Niagara Region.",
  alternates: { canonical: "/service-terms" },
  robots: { index: POLICIES_APPROVED, follow: true },
};

export default function Page() {
  return (
    <PolicyPage
      title="Service terms"
      intro="How we price, schedule and carry out work. Your written quote or invoice sets out the terms for your specific job."
      sections={[
        { h: "Prices", p: [FLAT_RATE_NOTE, PRICING_DISCLAIMER, TRUCK_NOTE, AFTER_HOURS_NOTE] },
        { h: "Quotes and extra work", p: ["We explain the work and its price before we start. If we find something unexpected, we stop, show you, and get your approval before doing anything that adds to the cost."] },
        { h: "Arrival times and emergencies", p: ["We give you an arrival window when you book. Traffic, weather and earlier jobs can change it, and we let you know if they do. Emergency service is offered 24/7, subject to availability."] },
        { h: "Access and existing conditions", p: ["Starting prices assume safe, suitable access and existing connections in workable condition. Old or corroded pipe, hidden damage and restricted access can change the scope and the price."] },
        { h: "Flood-protection equipment", p: [MECHANICAL_NOTE] },
        { h: "Permits and rebates", p: ["Where a permit is required, we tell you before the work starts. Rebate decisions are made by the municipality or program, and we cannot guarantee funding or eligibility."] },
      ]}
    />
  );
}
