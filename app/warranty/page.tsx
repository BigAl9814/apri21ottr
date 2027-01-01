import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { MECHANICAL_NOTE } from "@/components/RebateInfo";
import { POLICIES_APPROVED } from "@/lib/policies";

export const metadata: Metadata = {
  title: { absolute: "Workmanship Warranty | Ottr Plumr" },
  description: "How warranty coverage works on Ottr Plumr plumbing and heating jobs: workmanship, manufacturer coverage and customer-supplied materials.",
  alternates: { canonical: "/warranty" },
  robots: { index: POLICIES_APPROVED, follow: true },
};

export default function Page() {
  return (
    <PolicyPage
      title="Warranty"
      intro="Workmanship coverage varies with the type of work. The coverage that applies to your job is stated on your invoice."
      sections={[
        { h: "Our workmanship", p: ["Workmanship coverage is about how we did the work. If you think something we did is not right, contact us with your invoice and we will review it with you."] },
        { h: "Manufacturer warranties", p: ["Equipment such as pumps, water heaters, furnaces and faucets is covered by its manufacturer, not by our workmanship coverage. The manufacturer sets the length, the conditions and any registration or maintenance requirements."] },
        { h: "Customer-supplied materials", p: ["Parts or fixtures you supply yourself are separate from both. Ask us how this affects your job before we install them."] },
        { h: "Flood-protection equipment", p: [MECHANICAL_NOTE] },
      ]}
    />
  );
}
