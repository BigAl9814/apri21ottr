/** Search-facing names and related links for each service slug. */
type Seo = { h1: string; /** Reads naturally mid-sentence, singular. */ noun: string; related: string[] };

const SEO: Record<string, Seo> = {
  "residential-plumbing": { h1: "Residential Plumbing", noun: "residential plumbing", related: ["repairs-diagnostics", "drain-cleaning", "water-heaters"] },
  "commercial-plumbing": { h1: "Commercial Plumbing", noun: "commercial plumbing", related: ["drain-cleaning", "emergency-plumber", "sewer-camera-inspection"] },
  "heating-systems": { h1: "Furnace & Heating Service", noun: "furnace and heating service", related: ["boiler-repair", "heat-pumps-ac", "emergency-plumber"] },
  "water-heaters": { h1: "Water Heater Installation & Repair", noun: "water heater installation and repair", related: ["residential-plumbing", "repairs-diagnostics", "emergency-plumber"] },
  "sump-pumps": { h1: "Sump Pump Installation & Repair", noun: "sump pump installation and repair", related: ["backwater-valve", "sewer-camera-inspection", "emergency-plumber"] },
  "repairs-diagnostics": { h1: "Plumbing Repairs & Diagnostics", noun: "plumbing repair", related: ["leak-detection", "residential-plumbing", "emergency-plumber"] },
  "drain-cleaning": { h1: "Drain Cleaning", noun: "drain cleaning", related: ["sewer-camera-inspection", "backwater-valve", "emergency-plumber"] },
  "emergency-plumber": { h1: "Emergency Plumber", noun: "emergency plumbing", related: ["drain-cleaning", "repairs-diagnostics", "sump-pumps"] },
  "backwater-valve": { h1: "Backwater Valve Installation", noun: "backwater valve installation", related: ["sump-pumps", "sewer-camera-inspection", "drain-cleaning"] },
  "boiler-repair": { h1: "Boiler Repair & Service", noun: "boiler repair", related: ["heating-systems", "heat-pumps-ac", "emergency-plumber"] },
  "heat-pumps-ac": { h1: "Heat Pump & Air Conditioning Service", noun: "heat pump and AC service", related: ["heating-systems", "boiler-repair", "water-heaters"] },
  "leak-detection": { h1: "Leak Detection", noun: "leak detection", related: ["repairs-diagnostics", "residential-plumbing", "emergency-plumber"] },
  "sewer-camera-inspection": { h1: "Sewer Camera Inspection", noun: "sewer camera inspection", related: ["drain-cleaning", "backwater-valve", "repairs-diagnostics"] },
};

export const serviceH1 = (slug: string, fallback: string) => SEO[slug]?.h1 ?? fallback;
export const relatedServices = (slug: string) => SEO[slug]?.related ?? [];
export const serviceNoun = (slug: string, fallback: string) => SEO[slug]?.noun ?? fallback.toLowerCase();
