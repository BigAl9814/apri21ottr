/**
 * Flood-protection and efficiency programs, checked against the official pages
 * linked in each entry. Re-check every entry before changing VERIFIED_ON.
 * Never state or imply that a homeowner will be approved.
 */
export const VERIFIED_ON = "2027-01-01";

export type Rebate = {
  id: string;
  city?: string;
  citySlug?: string;
  name: string;
  limit: string;
  covers: string;
  eligibility: string;
  process: string;
  sources: { label: string; url: string }[];
};

export const REBATES: Rebate[] = [
  {
    id: "st-catharines",
    city: "St. Catharines", citySlug: "st-catharines",
    name: "Emergency Flood Alleviation Program (Emergency FLAP)",
    limit: "90% of eligible costs, to a maximum of $5,000",
    covers: "A normally open mainline backwater valve, and disconnecting weeping tile from the sanitary sewer and reconnecting it to a sump pit and pump. Related backup pumps, discharge piping and the permit can count when they are part of that work.",
    eligibility: "Single-detached and semi-detached homes built before 2012, inside City limits, connected to the City's sanitary sewer, that have not already been through FLAP.",
    process: "Apply online, get a contractor assessment and quote, obtain a City Plumbing-Only permit, complete the work, pass the final inspection, then submit the paid invoice. The City created this program after the July and August 2026 storms. Its regular Flood Alleviation Program lists the same maximum.",
    sources: [
      { label: "City of St. Catharines: Emergency FLAP", url: "https://www.stcatharines.ca/water-utilities-and-services/emergency-flood-alleviation-program/" },
      { label: "City of St. Catharines: Basement flooding", url: "https://www.stcatharines.ca/water-utilities-and-services/basement-flooding/" },
    ],
  },
  {
    id: "niagara-falls",
    city: "Niagara Falls", citySlug: "niagara-falls",
    name: "Weeping Tile Removal Assistance Program (WRAP)",
    limit: "Up to $4,000 for weeping tile disconnection with a sump pump, and up to $1,200 for a backwater valve, taxes included",
    covers: "Weeping tile disconnection with a new sump pump, and a first backwater valve. Replacing existing equipment and restoring finishes are not covered.",
    eligibility: "Detached and semi-detached homes in the urban area on the municipal sanitary sewer. One rebate per property, and only the owner can apply.",
    process: "Apply first. City staff inspect the property and confirm approval by email, and approval expires after six months. A licensed plumber, a building permit and a passed inspection are required. Funding is first come, first served.",
    sources: [{ label: "City of Niagara Falls: WRAP", url: "https://niagarafalls.ca/property-home-and-environment/water-and-sewer-services/weeping-tile-removal-assistance-program/" }],
  },
  {
    id: "welland",
    city: "Welland", citySlug: "welland",
    name: "Sewage Water Alleviation Program (SWAP)",
    limit: "Up to $7,500 per home: up to $1,500 for a backwater valve and up to $6,000 for disconnecting storm drainage and installing a sump system",
    covers: "A normally open backwater valve, foundation drain and downspout disconnection from the sanitary sewer, and a sump pit with pump and discharge piping.",
    eligibility: "Welland homeowners, confirmed by a City site inspection before the work. Repairing blocked drains, tile or laterals is not covered.",
    process: "Contact the SWAP coordinator at 905-735-1700 x2257. You need at least two written quotes, and funding is based on the lower one. Approval and a building permit must be in place before work starts.",
    sources: [{ label: "City of Welland: SWAP", url: "https://www.welland.ca/Building/SWAP.asp" }],
  },
];

export const PROVINCIAL: Rebate = {
  id: "home-renovation-savings",
  name: "Home Renovation Savings Program (Ontario)",
  limit: "Varies by upgrade. Heat pump water heaters are listed at $500 when bundled with another upgrade.",
  covers: "Energy-efficiency upgrades including heat pumps, heat pump water heaters, insulation, and windows and doors.",
  eligibility: "Ontario homes that meet the heating and equipment rules on the program site.",
  process: "Heat pump water heaters need a home energy assessment before any work, plus at least one more eligible upgrade. Equipment must be on the program's qualified list.",
  sources: [{ label: "Home Renovation Savings: official site", url: "https://homerenovationsavings.ca" }],
};

export const getRebateForCity = (slug: string) => REBATES.find((r) => r.citySlug === slug);
export const verifiedOnText = new Date(`${VERIFIED_ON}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
