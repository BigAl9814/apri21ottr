/**
 * PUBLIC PRICING: the single source of truth for every price on plumr.ca.
 *
 * Change a price here and it updates on /pricing, the homepage, service pages,
 * city pages, FAQs, blog posts, structured data and llms.txt. Never type a
 * dollar figure for our own services anywhere else.
 *
 * Only approved public starting prices belong in this file. This repository is
 * not the place for markups, supplier costs, labour costs, contract rates,
 * formulas, margins, or customer-specific pricing.
 */

export type PriceGroup = "general" | "drains" | "fixtures" | "flood" | "water-heaters" | "heating";

export type PriceItem = {
  id: string;
  group: PriceGroup;
  name: string;
  /** CAD, before HST. */
  price: number;
  /** e.g. "per 30 minutes". Omit for a per-job starting price. */
  unit?: string;
  scope: string;
  labourOnly?: boolean;
  /** How the service reads at the start of a sentence, when the name does not work. */
  subject?: string;
  /** Service page slugs this price is shown on, including their city pages. */
  services: readonly string[];
};

export const PRICES = [
  {
    id: "service-call", subject: "A standard weekday service call", group: "general", name: "Standard service call (diagnosis)", price: 175,
    scope: "Diagnosis and troubleshooting of one reported issue, for up to one hour. We then quote a flat-rate price for the repair. Repairs and parts are priced separately.",
    services: ["residential-plumbing", "repairs-diagnostics"],
  },
  {
    id: "additional-labour", group: "general", name: "Additional general plumbing labour", price: 75, unit: "per 30 minutes",
    scope: "Additional approved work beyond the first hour.",
    services: ["residential-plumbing", "repairs-diagnostics"],
  },
  {
    id: "leak-detection", subject: "Non-invasive leak detection", group: "general", name: "Non-invasive leak detection", price: 245,
    scope: "Inspection and troubleshooting to identify the source of a leak. Repairs are separate.",
    services: ["leak-detection", "repairs-diagnostics"],
  },
  {
    id: "drain-cleaning", group: "drains", name: "Drain cleaning", price: 250,
    scope: "Mechanical drain clearing for up to one hour through suitable existing access.",
    services: ["drain-cleaning", "sewer-camera-inspection"],
  },
  {
    id: "additional-drain", group: "drains", name: "Additional drain cleaning", price: 200, unit: "per hour",
    scope: "Additional approved mechanical drain cleaning time.",
    services: ["drain-cleaning"],
  },
  {
    id: "sewer-camera", subject: "A sewer camera inspection", group: "drains", name: "Sewer camera inspection", price: 250,
    scope: "Inspection through a suitable existing access point. Clearing, locating and repairs are separate.",
    services: ["sewer-camera-inspection", "drain-cleaning"],
  },
  {
    id: "toilet-fill-valve", group: "fixtures", name: "Toilet fill valve replacement", price: 250,
    scope: "Replacement of a defective fill valve and operational testing.",
    services: ["residential-plumbing"],
  },
  {
    id: "toilet-shutoff", group: "fixtures", name: "Toilet shut-off valve replacement", price: 185, labourOnly: true,
    scope: "Replacement of the shut-off valve serving one toilet.",
    services: ["residential-plumbing"],
  },
  {
    id: "sink-shutoff", group: "fixtures", name: "Kitchen or bathroom sink shut-off valve replacement", price: 275, labourOnly: true,
    scope: "Replacement of the shut-off valves serving a kitchen or bathroom sink.",
    services: ["residential-plumbing"],
  },
  {
    id: "tub-spout-slip", group: "fixtures", name: "Slip-on tub spout replacement", price: 175, labourOnly: true,
    scope: "Replacement of a slip-on tub spout.",
    services: ["residential-plumbing"],
  },
  {
    id: "tub-spout-solder", group: "fixtures", name: "Tub spout replacement requiring soldering", price: 225, labourOnly: true,
    scope: "Replacement of a tub spout where the connection has to be soldered.",
    services: ["residential-plumbing"],
  },
  {
    id: "sump-primary", subject: "A new primary pump (Liberty 457), supplied and installed in a suitable existing pit,", group: "flood", name: "Liberty 457 primary sump pump, supplied and installed", price: 1100,
    scope: "Supply and installation in a suitable existing sump pit with compatible discharge piping.",
    services: ["sump-pumps"],
  },
  {
    id: "sump-battery", group: "flood", name: "Liberty 441 battery backup sump pump, supplied and installed", price: 1600,
    scope: "Backup pump, battery and installation in a suitable existing sump pit. Additional equipment or modifications are quoted where necessary.",
    services: ["sump-pumps"],
  },
  {
    id: "sump-new-pit", group: "flood", name: "New sump pit and pump installation", price: 4500,
    scope: "Concrete opening, excavation, sump basin, primary pump and agreed discharge piping. Site-specific extras are quoted separately.",
    services: ["sump-pumps"],
  },
  {
    id: "backwater-service", subject: "Servicing and cleaning an accessible backwater valve", group: "flood", name: "Backwater valve servicing and cleaning", price: 300,
    scope: "Inspection, cleaning and servicing of an accessible valve. Repairs and replacement components are additional.",
    services: ["backwater-valve"],
  },
  {
    id: "electric-tank", subject: "A standard electric water heater, supplied and installed,", group: "water-heaters", name: "Standard electric water heater, supplied and installed", price: 1800,
    scope: "Standard replacement using suitable existing connections. Electrical upgrades and non-standard modifications are extra.",
    services: ["water-heaters"],
  },
  {
    id: "gas-atmospheric", group: "water-heaters", name: "Atmospheric vent gas water heater, supplied and installed", price: 2500,
    scope: "Standard tank replacement using suitable existing gas, water and venting connections. Gas line, venting and other modifications are extra.",
    services: ["water-heaters"],
  },
  {
    id: "gas-power-vent", group: "water-heaters", name: "Power vent gas water heater, supplied and installed", price: 3000,
    scope: "Standard tank replacement using suitable existing gas, water, electrical and venting connections. Modifications are extra.",
    services: ["water-heaters"],
  },
  {
    id: "tankless", group: "water-heaters", name: "Tankless water heater, supplied and installed", price: 4500,
    scope: "Supply and installation of a tankless unit. Gas line, venting and electrical upgrades can add to the price.",
    services: ["water-heaters"],
  },
  {
    id: "furnace-service", subject: "Furnace service and maintenance", group: "heating", name: "Furnace service and maintenance", price: 175,
    scope: "Standard servicing by appropriately qualified personnel. Replacement parts and additional repairs are extra.",
    services: ["heating-systems"],
  },
] as const satisfies readonly PriceItem[];

export type PriceId = (typeof PRICES)[number]["id"];

/** Work that needs an assessment. Shown as "Request a Quote", never as $0. */
export const QUOTE_ONLY: { group: PriceGroup; name: string; note: string; services: string[] }[] = [
  { group: "general", name: "Re-pipes, renovations and rough-ins", note: "Priced after we see the layout, access and materials.", services: ["residential-plumbing"] },
  { group: "general", name: "Commercial plumbing", note: "Quoted to the building, scope and schedule.", services: ["commercial-plumbing"] },
  { group: "drains", name: "Sewer line repair or replacement", note: "Priced after a camera inspection shows condition, depth and access.", services: ["sewer-camera-inspection", "drain-cleaning"] },
  { group: "flood", name: "Backwater valve installation", note: "Depends on the depth and location of your sewer line, the concrete work and the permit.", services: ["backwater-valve"] },
  { group: "water-heaters", name: "Rheem Marathon water heaters and fuel conversions", note: "Depends on the unit, gas supply, venting and electrical.", services: ["water-heaters"] },
  { group: "heating", name: "Furnace and boiler repair or replacement", note: "Quoted once the fault, or the size of the home, is known.", services: ["heating-systems", "boiler-repair"] },
  { group: "heating", name: "Heat pumps and air conditioning", note: "Quoted after the system is sized to your home.", services: ["heat-pumps-ac"] },
];

export const PRICE_GROUPS: { id: PriceGroup; title: string; intro: string; serviceSlug: string; linkLabel: string }[] = [
  { id: "general", title: "General plumbing", intro: "For repairs, troubleshooting and leaks.", serviceSlug: "repairs-diagnostics", linkLabel: "Plumbing repairs and diagnostics" },
  { id: "drains", title: "Drain cleaning and inspections", intro: "For blocked drains and finding out what is happening inside the pipe.", serviceSlug: "drain-cleaning", linkLabel: "Drain cleaning" },
  { id: "fixtures", title: "Bathroom and kitchen plumbing", intro: "Common valve and fixture replacements.", serviceSlug: "residential-plumbing", linkLabel: "Residential plumbing" },
  { id: "flood", title: "Sump pumps and flood protection", intro: "Pumps, battery backups and backwater valve care.", serviceSlug: "sump-pumps", linkLabel: "Sump pumps" },
  { id: "water-heaters", title: "Water heaters", intro: "Electric, gas and tankless water heaters, supplied and installed.", serviceSlug: "water-heaters", linkLabel: "Water heaters" },
  { id: "heating", title: "Heating services", intro: "Furnace maintenance, with repairs and installations quoted.", serviceSlug: "heating-systems", linkLabel: "Heating systems" },
];

/**
 * Travel. Confirmed by Alex, January 1, 2027: the truck charge applies when the
 * drive to the job is over 30 minutes from where the crew is that day.
 */
export const TRUCK_CHARGE = { amount: 75, minutes: 30 };
export const TRUCK_NOTE = `A $${TRUCK_CHARGE.amount} truck charge is added when the drive to your address is more than ${TRUCK_CHARGE.minutes} minutes from where our crew is working. We tell you before you book.`;

/** After-hours and emergency dispatch amounts are deliberately not published. */
export const AFTER_HOURS_NOTE =
  "Starting prices are for regular weekday appointments, Monday to Friday, 8 AM to 4 PM. After-hours and emergency calls carry an additional dispatch charge, which we confirm on the phone before anyone is sent.";

/** Confirmed by Alex, January 1, 2027. */
export const FLAT_RATE_NOTE =
  "Our standard service call covers finding the problem. Once we know what is wrong, we quote a flat-rate price for the repair, based on the work involved. You approve it before we start.";

export const PRICING_DISCLAIMER =
  "All prices are starting prices in Canadian dollars and are subject to applicable HST. Final pricing depends on the scope of work, accessibility, site conditions, required materials and applicable service or dispatch charges. Additional work requires customer approval. Prices are subject to change based on market conditions.";

const money = (n: number) => `$${n.toLocaleString("en-CA")}`;

export function getPrice(id: PriceId): PriceItem {
  return PRICES.find((p) => p.id === id)!;
}
/** "$250" or "$200 per hour" */
export function amount(item: PriceItem): string {
  return item.unit ? `${money(item.price)} ${item.unit}` : money(item.price);
}
/** "Starting at $250" */
export function startingAt(item: PriceItem): string {
  return `Starting at ${amount(item)}`;
}
/** "starting at $250", for use mid-sentence. */
export function from(id: PriceId): string {
  return `starting at ${amount(getPrice(id))}`;
}
/** "starts at $250", for use mid-sentence. */
export function starts(id: PriceId): string {
  return `starts at ${amount(getPrice(id))}`;
}
/** "A sewer camera inspection starts at $250 plus HST." */
export function leadSentence(item: PriceItem): string {
  return `${item.subject ?? item.name} starts at ${amount(item)} plus HST.`;
}
export function pricesForService(slug: string): PriceItem[] {
  return (PRICES as readonly PriceItem[])
    .filter((p) => p.services.includes(slug))
    // The price a page leads with is the one that lists this service first.
    .sort((a, b) => Number(b.services[0] === slug) - Number(a.services[0] === slug));
}
export function quoteOnlyForService(slug: string) {
  return QUOTE_ONLY.filter((q) => q.services.includes(slug));
}

/** schema.org Offer. minPrice says "from", so a starting price is never stated as a fixed total. */
export function offerSchema(item: PriceItem) {
  return {
    "@type": "Offer",
    name: item.name,
    description: `${startingAt(item)}, plus HST. ${item.labourOnly ? "Labour only; parts are additional. " : ""}${item.scope}`,
    url: "https://www.plumr.ca/pricing",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: item.price,
      priceCurrency: "CAD",
      valueAddedTaxIncluded: false,
      ...(item.unit ? { description: `Starting price ${item.unit}` } : {}),
    },
    seller: { "@id": "https://www.plumr.ca/#business" },
  };
}

export const PRICING_FAQS: { q: string; a: string }[] = [
  {
    q: "How much does a plumber cost in Niagara?",
    a: `A standard weekday service call with Ottr Plumr ${starts("service-call")} plus HST. That covers diagnosing and troubleshooting one reported issue, for up to one hour. We then quote a flat-rate price for the repair, and you decide whether to go ahead.`,
  },
  {
    q: "Do you charge a flat rate or by the hour for repairs?",
    a: "Repairs are quoted at a flat rate based on the work involved. We diagnose the problem first, give you the repair price, and start only after you approve it.",
  },
  {
    q: "How much does drain cleaning cost?",
    a: `Drain cleaning ${starts("drain-cleaning")} plus HST for up to one hour of mechanical clearing through suitable existing access. Additional approved time ${starts("additional-drain")}.`,
  },
  {
    q: "How much does a sewer camera inspection cost?",
    a: `A sewer camera inspection ${starts("sewer-camera")} plus HST through a suitable existing access point. Clearing the line, locating it and repairing it are priced separately.`,
  },
  {
    q: "What does a sump pump replacement cost?",
    a: `A Liberty 457 primary pump, supplied and installed in a suitable existing pit, ${starts("sump-primary")} plus HST. A Liberty 441 battery backup, with pump, battery and installation, ${starts("sump-battery")}, and a new pit with a pump ${starts("sump-new-pit")}.`,
  },
  {
    q: "How much does a new water heater cost?",
    a: `Supplied and installed, a standard electric tank ${starts("electric-tank")}, an atmospheric vent gas tank ${starts("gas-atmospheric")}, a power vent gas tank ${starts("gas-power-vent")} and a tankless unit ${starts("tankless")}, all plus HST.`,
  },
  {
    q: "Do you charge for travel?",
    a: `Not for most calls. ${TRUCK_NOTE}`,
  },
  {
    q: "What does an emergency or after-hours call cost?",
    a: "Evening, weekend and emergency calls carry a dispatch charge on top of the price of the work. We tell you the amount on the phone, and nobody is sent until you agree.",
  },
  {
    q: "Is the starting price what I will pay?",
    a: "It can be, when the job matches the scope listed. The final price depends on access, site conditions, parts and how much work is needed. You approve any additional work before we do it.",
  },
  {
    q: "Are parts included?",
    a: "Only where the listing says supplied and installed. Services marked labour only do not include parts, and a standard service call covers diagnosis only.",
  },
];
