/** Search-facing names and related links for each service slug. */
type Seo = { h1: string; related: string[] };

const SEO: Record<string, Seo> = {
  "residential-plumbing": { h1: "Residential Plumbing", related: ["repairs-diagnostics", "drain-cleaning", "water-heaters"] },
  "commercial-plumbing": { h1: "Commercial Plumbing", related: ["drain-cleaning", "emergency-plumber", "sewer-camera-inspection"] },
  "heating-systems": { h1: "Furnace & Heating Service", related: ["boiler-repair", "heat-pumps-ac", "emergency-plumber"] },
  "water-heaters": { h1: "Water Heater Installation & Repair", related: ["residential-plumbing", "repairs-diagnostics", "emergency-plumber"] },
  "sump-pumps": { h1: "Sump Pump Installation & Repair", related: ["backwater-valve", "sewer-camera-inspection", "emergency-plumber"] },
  "repairs-diagnostics": { h1: "Plumbing Repairs & Diagnostics", related: ["leak-detection", "residential-plumbing", "emergency-plumber"] },
  "drain-cleaning": { h1: "Drain Cleaning", related: ["sewer-camera-inspection", "backwater-valve", "emergency-plumber"] },
  "emergency-plumber": { h1: "Emergency Plumber", related: ["drain-cleaning", "repairs-diagnostics", "sump-pumps"] },
  "backwater-valve": { h1: "Backwater Valve Installation", related: ["sump-pumps", "sewer-camera-inspection", "drain-cleaning"] },
  "boiler-repair": { h1: "Boiler Repair & Service", related: ["heating-systems", "heat-pumps-ac", "emergency-plumber"] },
  "heat-pumps-ac": { h1: "Heat Pump & Air Conditioning Service", related: ["heating-systems", "boiler-repair", "water-heaters"] },
  "leak-detection": { h1: "Leak Detection", related: ["repairs-diagnostics", "residential-plumbing", "emergency-plumber"] },
  "sewer-camera-inspection": { h1: "Sewer Camera Inspection", related: ["drain-cleaning", "backwater-valve", "repairs-diagnostics"] },
};

export const serviceH1 = (slug: string, fallback: string) => SEO[slug]?.h1 ?? fallback;
export const relatedServices = (slug: string) => SEO[slug]?.related ?? [];
