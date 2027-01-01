import { Building2, Droplets, Flame, Home as HomeIcon, ShieldCheck, Siren, Wrench, Wind, Waves, Thermometer, Search, Camera, type LucideIcon } from "lucide-react";
import { starts } from "@/lib/pricing";

export type ProsConsItem = {
  name: string;
  bestFor: string;
  pros: string[];
  cons: string[];
};

export type ProsCons = {
  title: string;
  intro: string;
  items: ProsConsItem[];
};

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  shortDesc: string;
  metaDescription: string;
  hero: string;
  longDesc: string[];
  points: string[];
  whatWeDo: { title: string; desc: string }[];
  whyUs: string[];
  faqs: { q: string; a: string }[];
  /** One direct, quotable answer. Used for featured snippets and AI answer engines. */
  quickAnswer?: string;
  prosCons?: ProsCons;
};

export const SERVICES: Service[] = [
  {
    slug: "residential-plumbing",
    icon: HomeIcon,
    title: "Residential Plumbing",
    shortDesc:
      "Whole-home plumbing service for Niagara families — drains, faucets, fixtures, leaks, re-pipes, and renovations.",
    metaDescription:
      "Trusted residential plumbing in the Niagara Region. Drain cleaning, leak repair, fixture install, re-pipes & renovations. Call Ottr Plumr at 289-488-1007.",
    hero: "Plumbing that just works — for the whole house.",
    quickAnswer:
      "Ottr Plumr provides residential plumbing throughout the Niagara Region, Ontario — leak repair, drain cleaning, fixture installation, re-pipes and renovation rough-ins. Same-day and next-day appointments are often available, the emergency line is open 24/7, and work is quoted in writing before it begins. Call 289-488-1007.",
    longDesc: [
      "Your home's plumbing should be the last thing on your mind. When something goes sideways — a slow drain, a dripping tap, a mystery leak behind a wall — you want a real local plumber who shows up when they said they would, explains what's actually wrong in plain English, and fixes it right the first time. That's the entire reason Ottr Plumr exists.",
      "We handle every residential plumbing job across the Niagara Region: from a single faucet swap on a Saturday morning to a full re-pipe during a basement renovation. Every job, big or small, gets the same treatment — shoes off at the door, drop cloths down, tools tidy, the work explained as we go, and the mess cleaned up before we leave. You'll know what we did, why we did it, and what to watch for going forward.",
      "Our crew lives in Niagara. We know the housing stock — from century homes in St. Catharines and Niagara-on-the-Lake to post-war bungalows in Welland and Port Colborne to brand-new builds in Grimsby and Lincoln. That matters. A galvanized steel supply line in a 1940s home asks for a different game plan than a PEX manifold in a 2022 build, and we bring the right experience to both.",
      "Most importantly: we quote before we work. Diagnostics first, then a clear upfront price, then your decision. If we open a wall and find something genuinely unexpected, we stop, show you, and give you a fresh quote before we touch it — you stay in control of the cost.",
    ],
    points: [
      "Leak detection & repair",
      "Drain cleaning & camera inspection",
      "Faucet, toilet & fixture install",
      "Kitchen & bath renovations",
      "Pipe repair & replacement",
      "Water line service",
      "Frozen pipe thawing & repair",
      "Water softener & filtration install",
    ],
    whatWeDo: [
      { title: "Drain Cleaning", desc: "Cabling, snaking, and in-pipe camera inspection to find the actual cause — tree roots, grease, scale, or a collapsed line — instead of just clearing the symptom for a week." },
      { title: "Leak Detection", desc: "Acoustic and thermal locating to track down hidden leaks behind walls, under slabs, and in ceilings — before they ruin drywall, flooring, or insulation." },
      { title: "Fixture Installation", desc: "Faucets, toilets, sinks, tubs, garbage disposals, bidet seats — installed clean, level, leak-free, and to manufacturer spec so warranties stay valid." },
      { title: "Re-Pipes & Renovations", desc: "Full or partial repipes in copper or PEX, plus rough-ins and finals for kitchen, bathroom, basement, and addition projects." },
      { title: "Water Line Service", desc: "Main water line repair and replacement — including from-the-curb work and coordination with municipal locates." },
      { title: "Water Quality", desc: "Whole-home filtration, softeners, and reverse-osmosis under-sink systems to handle Niagara's hard water and tannins." },
    ],
    whyUs: [
      "Upfront, transparent pricing",
      "Same-day appointments when you need one",
      "Workmanship coverage stated on your invoice",
      "Local, licensed, and insured Niagara plumbers",
      "Clean uniforms, drop cloths, and a tidy job site",
      "We diagnose first, then quote, then work — never the other way around",
    ],
    faqs: [
      {
        q: "How much does a plumber cost in Niagara?",
        a: `A standard weekday service call ${starts("service-call")} plus HST. It covers diagnosing and troubleshooting one reported issue, for up to one hour. We then quote a flat-rate price for the repair, and you decide whether to go ahead.`,
      },
      {
        q: "How quickly can you come out for a residential plumbing issue?",
        a: "Same-day or next-day appointments are often available. For active leaks, no water or sewage backups, call 289-488-1007. The emergency line is open 24/7, subject to availability.",
      },
      {
        q: "Do you give quotes before starting work?",
        a: "Always. We diagnose the issue, walk you through your options (often with a quick repair vs. replace breakdown), and provide a clear quote in writing before any work begins. You authorize, then we work.",
      },
      {
        q: "Do you handle bathroom and kitchen renovations?",
        a: "Yes. We do rough-in plumbing for renovations as well as final fixture installs — and we coordinate cleanly with your contractor, designer, or tile setter so the schedule doesn't fall apart waiting on the plumber.",
      },
      {
        q: "What's the most common cause of slow drains in Niagara homes?",
        a: "In older neighbourhoods, tree-root intrusion in clay sewer laterals is the #1 culprit. In newer builds it's almost always grease, hair, or so-called 'flushable' wipes (they aren't). A camera inspection tells us which one in about 20 minutes.",
      },
      {
        q: "Can you repair frozen or burst pipes?",
        a: "Yes — we thaw, repair, and reroute frozen and burst lines, and we'll show you why it happened (uninsulated rim joist, exterior wall plumbing, drafty crawlspace) so it doesn't happen next winter.",
      },
    ],
  },
  {
    slug: "commercial-plumbing",
    icon: Building2,
    title: "Commercial Plumbing",
    shortDesc:
      "Dependable service for retail, office, restaurant, and industrial clients. We work around your schedule, not the other way around.",
    metaDescription:
      "Commercial plumbing across Niagara — restaurants, retail, offices & industrial. Backflow, fixtures, emergency response & maintenance. Call 289-488-1007.",
    hero: "Plumbing built for business hours — and after hours.",
    quickAnswer:
      "Ottr Plumr handles commercial plumbing for restaurants, retail, offices, multi-tenant buildings and light industrial clients across the Niagara Region — backflow prevention and annual certification, grease traps, floor drains, commercial hot water, and tenant fit-outs. After-hours and weekend scheduling is available so work does not interrupt trading. Call 289-488-1007.",
    longDesc: [
      "Downtime costs money. When a commercial plumbing issue hits — a backed-up floor drain in a restaurant kitchen at peak service, a failed backflow on a retail unit blocking opening, a leaking riser above a tenant suite — you need a crew that responds fast, works clean, and understands that the building can't just shut down for three days.",
      "Ottr Plumr serves restaurants, retail, professional offices, multi-tenant buildings, and light industrial clients across Niagara. We schedule around your operations: early-morning visits before doors open, after-hours work when needed, and weekend emergency response with itemized invoicing your accounting team will actually thank you for.",
      "We become a single point of contact for property managers running multi-site portfolios — one number, one technician who knows your buildings, one set of records. Less time spent re-explaining the same boiler room to a new contractor every quarter.",
      "And we handle the paperwork side of commercial plumbing properly: backflow certifications filed with the municipality, code-compliant grease-trap sizing for food service, and clean documentation for landlord-tenant disputes when they pop up.",
    ],
    points: [
      "Backflow prevention & annual testing",
      "Commercial fixture install & repair",
      "Floor drains, grease traps & catch basins",
      "Emergency response 24/7",
      "Preventive maintenance plans",
      "Tenant fit-outs & rough-ins",
      "Hot water plant service & replacement",
      "Multi-site property management support",
    ],
    whatWeDo: [
      { title: "Backflow Prevention", desc: "Installation, certification, and annual testing of backflow preventers — keeping you compliant with municipal cross-connection control bylaws and avoiding fines." },
      { title: "Restaurant Plumbing", desc: "Grease traps, three-compartment sinks, dishwasher hookups, mop sinks, and floor drain service for food service operations of every size." },
      { title: "Property Management Support", desc: "On-call service for property managers — single point of contact across multiple buildings, consolidated invoicing, and documented service history." },
      { title: "Preventive Maintenance", desc: "Scheduled inspections, drain cleaning, water heater service, and backflow testing to prevent the after-hours emergency calls nobody wants." },
      { title: "Commercial Hot Water", desc: "Service, repair, and replacement of commercial-grade tank, tankless, and recirculating hot water systems." },
      { title: "Tenant Fit-Outs", desc: "Plumbing rough-ins and finals for new tenant build-outs — coffee shops, salons, dental offices, you name it." },
    ],
    whyUs: [
      "Insured for commercial work",
      "Off-hours and weekend service available",
      "Itemized invoicing for your accounting team",
      "Single point of contact for multi-site portfolios",
      "Documented service history per building",
      "Fast diagnosis to keep your operation moving",
    ],
    faqs: [
      {
        q: "Do you offer after-hours service for businesses?",
        a: "Yes. We schedule after-hours, evening, and weekend service for commercial clients so plumbing work doesn't disrupt your operations, customers, or tenants. Just tell us when works.",
      },
      {
        q: "Can you handle ongoing maintenance for multiple properties?",
        a: "Absolutely. We work with property managers across Niagara on multi-site portfolios with consolidated monthly invoicing, a single point of contact, and a full service history available on request.",
      },
      {
        q: "Do you do backflow testing and certification?",
        a: "Yes — installation, repair, and annual certified testing of backflow preventers, with documentation submitted to your municipality so you stay compliant with cross-connection control programs.",
      },
      {
        q: "How fast can you respond to a commercial emergency?",
        a: "Existing commercial maintenance clients get priority dispatch — typically within 1–2 hours during business hours and same-night for after-hours emergencies. New commercial calls are handled as fast as our schedule allows, often same-day.",
      },
      {
        q: "Do you provide quotes for commercial projects in writing?",
        a: "Always. Commercial work gets a detailed scope, line-item pricing, and clear assumptions in writing — so you (and your finance team) know exactly what you're approving.",
      },
    ],
  },
  {
    slug: "heating-systems",
    icon: Flame,
    title: "Heating Systems",
    shortDesc:
      "Stay warm all winter. Furnace, boiler, and radiant heat install, repair, and tune-ups across the Niagara Region.",
    metaDescription:
      "Furnace, boiler & radiant heating service across Niagara. Install, repair, and annual tune-ups by licensed local pros. Call Ottr Plumr at 289-488-1007.",
    hero: "Warm homes. Reliable systems. Niagara winters handled.",
    quickAnswer:
      "Ottr Plumr installs, repairs and services furnaces, boilers and radiant in-floor heating across the Niagara Region. No-heat calls are taken 24/7, subject to availability, and common ignition, blower and zone-valve parts are carried on the truck. Gas work is done by a licensed gas technician. Call 289-488-1007.",
    longDesc: [
      "When the temperature drops, your heating system has exactly one job — and it had better do it. Whether you run a high-efficiency forced-air furnace, a hot water boiler with cast-iron radiators, or radiant in-floor heat in a new build, Ottr Plumr keeps Niagara homes and businesses warm through every cold snap, polar vortex, and February deep freeze the lake throws at us.",
      "We install, repair, and maintain every major brand of residential and light-commercial heating equipment, and we'll give you straight talk about whether your existing system needs a small fix, a larger repair, or a full replacement. No fear-selling, no 'you have to replace it today' pressure — just the numbers laid out so you can decide on your timeline.",
      "An annual tune-up looks for problems early. We check for cracked heat exchangers, weak inducer motors, dirty burners, and failing zone valves before they become a no-heat call at 11pm on a Tuesday. Many manufacturers also require documented annual service to keep their warranty in effect, so check your paperwork.",
      "Our licensed gas technician handles the stuff that needs a license: gas line work, propane to natural gas conversions, and proper venting for high-efficiency equipment. And every install gets the permit pulled — because the inspection is your safety net, not an inconvenience.",
    ],
    points: [
      "Furnace install & repair",
      "Boiler service & install",
      "Radiant in-floor heating",
      "Annual tune-ups & safety inspections",
      "Smart thermostat upgrades",
      "Gas line & gas piping work",
      "Heat pump & dual-fuel systems",
      "Combustion analysis & venting",
    ],
    whatWeDo: [
      { title: "Furnace Service", desc: "Install, repair, and annual maintenance for high-efficiency forced-air furnaces — single-stage, two-stage, and modulating." },
      { title: "Boiler Service", desc: "Hot water and steam boiler diagnostics, repair, and replacement for cast-iron radiators, baseboard, and in-floor systems." },
      { title: "Radiant Heating", desc: "In-floor radiant heat design and installation for new builds, basement renos, additions, and bathroom comfort floors." },
      { title: "Tune-Ups", desc: "Annual safety inspections, combustion analysis, burner cleaning, and filter changes to keep your system running efficiently." },
      { title: "Smart Thermostats", desc: "Nest, ecobee, and Honeywell smart thermostat install and configuration — including with multi-stage and dual-fuel systems." },
      { title: "Gas Line Work", desc: "Licensed gas piping for new appliances, BBQ hookups, generator gas lines, and propane to natural gas conversions." },
    ],
    whyUs: [
      "Licensed gas technician on staff",
      "Emergency no-heat response, year-round",
      "Honest assessment: repair vs. replace, with the math",
      "Energy-efficient equipment options for every budget",
      "Permits pulled on every install",
      "Major residential brands serviced",
    ],
    faqs: [
      {
        q: "How much does a furnace tune-up cost?",
        a: `Furnace service and maintenance ${starts("furnace-service")} plus HST for standard servicing. Replacement parts and repairs are extra.`,
      },
      {
        q: "How often should I service my furnace or boiler?",
        a: "We recommend an annual tune-up before heating season — typically late summer or early fall. It catches small issues before they become no-heat emergencies, and keeps your equipment running at rated efficiency (so your gas bill doesn't creep up year over year).",
      },
      {
        q: "Should I repair or replace my old furnace?",
        a: "It depends on age, efficiency, and repair cost. As a rule of thumb: if your unit is over 15 years old and the repair is more than half the cost of replacement, replacement usually pays back quickly in efficiency gains and avoided future breakdowns. We'll do the math with you, no pressure.",
      },
      {
        q: "Do you handle no-heat emergencies?",
        a: "Yes — we respond to no-heat calls year-round, with priority dispatch during cold snaps. If you wake up to a freezing house, call 289-488-1007 — we'll triage over the phone and get someone moving.",
      },
      {
        q: "Furnace vs. boiler — which is better?",
        a: "Both are great when sized right. Forced-air furnaces heat fast, work with central A/C ductwork, and cost less to install. Boilers give quieter, more even heat with no forced air — better for allergy sufferers and homes with cast-iron radiators. We help you pick based on your house, not on what we have in the truck.",
      },
      {
        q: "Are smart thermostats worth it?",
        a: "Usually yes. A learning thermostat (Nest, ecobee) typically saves 10–15% on heating bills through smarter scheduling and away-mode detection — and the install is a one-hour job for most systems.",
      },
    ],
    prosCons: {
      title: "Furnace vs. Boiler — which suits your home?",
      intro:
        "Both heat your home well when properly sized and installed. Here's how they compare so you can pick the right system with confidence.",
      items: [
        {
          name: "High-Efficiency Furnace",
          bestFor: "Homes with existing ductwork or central A/C",
          pros: [
            "Lower upfront install cost",
            "Heats the home quickly",
            "Shares ductwork with central A/C",
            "Easier to add filtration & humidification",
          ],
          cons: [
            "Can stir up dust and dry the air",
            "Some hot/cold spots between cycles",
            "Noisier blower than radiant or boiler systems",
          ],
        },
        {
          name: "Hot Water Boiler",
          bestFor: "Older homes with radiators or new builds with in-floor heat",
          pros: [
            "Even, comfortable, draft-free heat",
            "Very quiet operation",
            "Works great with radiant in-floor systems",
            "Long equipment life (often 20+ years)",
          ],
          cons: [
            "Higher upfront install cost",
            "Slower to recover from setbacks",
            "Needs a separate system for central A/C",
          ],
        },
      ],
    },
  },
  {
    slug: "water-heaters",
    icon: Droplets,
    title: "Water Heaters",
    shortDesc:
      "Hot water, every time. Tank, tankless and Rheem Marathon systems — installed, replaced and serviced, sized properly for your home or business.",
    metaDescription:
      "Tank & tankless water heater install, replacement, and repair across Niagara. Starting prices online. Call Ottr Plumr at 289-488-1007.",
    hero: "Hot showers, on demand — sized right and installed right.",
    quickAnswer:
      "Ottr Plumr installs, replaces and repairs tank and tankless water heaters across the Niagara Region, and a failed tank can often be replaced the same day. Units are sized to your household's actual demand, and the old unit is hauled away. We also install the Rheem Marathon, whose non-metallic tank carries a limited lifetime tank warranty in residential use. Call 289-488-1007.",
    longDesc: [
      "A failing water heater is one of those problems you only notice the moment you're already standing in the shower. Ottr Plumr installs, replaces, and services tank and tankless water heaters across the Niagara Region — often the same day for a standard tank, because cold-shower-day is nobody's good day.",
      "We size and spec your unit based on how your household actually uses hot water — bedrooms, bathrooms, laundry habits, dishwasher cycles, simultaneous-fixture demand — not based on whatever's stacked highest at the warehouse. The result: you get hot water when you want it, your gas or hydro bill goes down, and the equipment lasts the full lifespan instead of cycling itself to death.",
      "Tank vs. tankless is the question we get most. The honest answer: it depends. Tankless gives you endless hot water, longer equipment life, and a smaller footprint, but it costs more up front and sometimes requires gas-line and venting upgrades. Tank is cheaper to install, simpler to service, and the right call for a lot of homes — especially if your existing setup works. We walk you through both options with real numbers before you decide.",
      "Installs are done to code and properly vented (a surprising number of older installs aren't), and permits are arranged where the work requires one. The manufacturer's warranty covers the unit, and our workmanship coverage is stated on your invoice.",
      "One option worth knowing about in a hard-water region like Niagara is the Rheem Marathon. Instead of a glass-lined steel tank, the Marathon uses a seamless blow-molded polybutene inner tank wrapped in filament-wound fiberglass — it cannot rust or corrode, which is exactly the failure mode that kills conventional tanks early here. Rheem backs the tank with a limited lifetime warranty for as long as you own the home, plus six years on parts, in residential applications. It is electric only and costs more up front, so it is not right for every house. We will give you the honest comparison against a conventional tank rather than steering you either way. Terms and conditions apply — see Rheem\'s warranty documentation for full coverage, exclusions and registration requirements.",
    ],
    points: [
      "Tankless install & service",
      "Conventional tank replacement",
      "Same-day emergency replacement",
      "Energy-efficient upgrades",
      "Anode rod replacement",
      "Recirculation systems",
      "Gas-line upgrades for tankless conversions",
      "Drain pan, expansion tank & T&P valve service",
    ],
    whatWeDo: [
      { title: "Tankless Water Heaters", desc: "On-demand hot water with a smaller footprint, longer life, and lower energy bills — sized to your peak simultaneous demand, not a guess." },
      { title: "Tank Water Heaters", desc: "Reliable conventional tanks in gas or electric, professionally installed to code with new shut-offs, expansion tanks, and proper venting." },
      { title: "Repair & Service", desc: "Pilot lights, thermocouples, gas valves, thermostats, anode rods, leaks, and pressure-relief valves — diagnosed and repaired without unnecessary upselling." },
      { title: "Same-Day Replacement", desc: "Emergency replacement when your tank fails — most jobs done the same day we get the call, with the old unit hauled away." },
      { title: "Recirculation Loops", desc: "Hot water at the tap in seconds instead of minutes — added to existing systems or built into new installs." },
      { title: "Annual Maintenance", desc: "Tank flush, anode rod inspection, T&P testing, and burner cleaning — extends life by years and keeps efficiency rated." },
    ],
    whyUs: [
      "Most replacements completed in a single visit",
      "Rheem Marathon installer — limited lifetime tank warranty (T&Cs apply)",
      "Right-sized for your household, not oversold",
      "Manufacturer-backed warranties",
      "Installed to code, with permits where required",
      "Old unit hauled away and disposed of properly",
      "Honest tank vs. tankless conversation, no pressure",
    ],
    faqs: [
      {
        q: "How much does a new water heater cost in Niagara?",
        a: `Supplied and installed, a standard electric tank ${starts("electric-tank")}, an atmospheric vent gas tank ${starts("gas-atmospheric")}, a power vent gas tank ${starts("gas-power-vent")} and a tankless unit ${starts("tankless")}, all plus HST. Changes to the gas line, venting or wiring can add to that.`,
      },
      {
        q: "Should I switch from a tank to tankless water heater?",
        a: "If you have high simultaneous hot-water demand (multiple bathrooms running at once), want to free up floor space, or want lower long-term energy bills, tankless is often worth it. We'll walk you through the upfront cost vs. long-term savings, including any gas-line or venting upgrades, before you decide.",
      },
      {
        q: "How long does a water heater installation take?",
        a: "A like-for-like tank swap is usually 2–4 hours. A first-time tankless install or a conversion (different fuel, new gas line, new vent path) typically takes a half to full day depending on the existing setup.",
      },
      {
        q: "What's the lifespan of a water heater?",
        a: "Conventional gas or electric tanks last about 8–12 years on average — longer with annual maintenance and an anode rod swap at year 5. Tankless units, properly maintained with annual descaling, can run 20+ years.",
      },
      {
        q: "Why does my water heater make popping or rumbling noises?",
        a: "Almost always sediment build-up at the bottom of the tank — common in Niagara because of our hard water. An annual flush usually fixes it; if the noise persists, the heat exchanger may be cracked and replacement is the smart move.",
      },
      {
        q: "What is the Rheem Marathon water heater?",
        a: "The Marathon is an electric water heater built around a seamless blow-molded polybutene inner tank with a filament-wound fiberglass outer shell, rather than glass-lined steel. Because there is no steel to rust and no glass lining to crack, the tank is not vulnerable to the corrosion that ends most conventional tanks early in hard-water areas like Niagara. Rheem backs the tank with a limited lifetime warranty for as long as you own your home, with six years on parts, in residential applications. Terms and conditions apply.",
      },
      {
        q: "Does the Marathon lifetime warranty cover the whole unit?",
        a: "No, and this is worth being clear about. The limited lifetime warranty covers the tank — the part that normally fails. Parts such as elements and thermostats carry a six-year warranty, and labour coverage depends on the installation. The lifetime term also applies to residential installations for as long as you own the home; commercial applications carry much shorter coverage. Ask us for the current warranty document before you decide.",
      },
      {
        q: "Is the Rheem Marathon worth the extra cost in Niagara?",
        a: "It depends on how long you plan to stay and whether you are on electric. If you have already replaced one or two tanks early because of hard-water corrosion, the Marathon changes that pattern — the tank is the component it protects, and that is the component that usually fails. If you are on natural gas and want to stay on gas, it is not an option, since the Marathon is electric only. We will do the arithmetic with you instead of guessing.",
      },
      {
        q: "Can you do same-day water heater replacement?",
        a: "Often, yes, for a standard tank. Call early in the day for the best chance. Tankless conversions usually need a day or two to source the right unit.",
      },
    ],
    prosCons: {
      title: "Tank vs. Tankless Water Heater",
      intro:
        "Both deliver reliable hot water — the right choice comes down to your household's demand, your budget, and your space. Here's the honest breakdown.",
      items: [
        {
          name: "Rheem Marathon (non-metallic tank)",
          bestFor: "Electric households staying long term in a hard-water area",
          pros: [
            "Limited lifetime tank warranty, residential (T&Cs apply)",
            "Polybutene tank cannot rust or corrode",
            "Well suited to Niagara's hard water",
            "No anode rod to monitor or replace",
          ],
          cons: [
            "Electric only — not available in gas",
            "Higher up-front cost than a conventional tank",
            "Warranty covers the tank; parts are six years",
            "Needs a 240V connection",
          ],
        },
        {
          name: "Conventional Tank",
          bestFor: "Smaller homes, predictable demand, tighter budgets",
          pros: [
            "Lower upfront cost",
            "Simple, well-understood technology",
            "Cheaper repairs and parts",
            "Works during a brief power outage (gas models)",
          ],
          cons: [
            "Limited hot water — runs out during heavy use",
            "Standby heat loss adds to energy bills",
            "Shorter lifespan (8–12 years on average)",
            "Takes up floor space",
          ],
        },
        {
          name: "Tankless (On-Demand)",
          bestFor: "Larger homes, multiple bathrooms, long-term owners",
          pros: [
            "Endless hot water on demand",
            "20+ year lifespan with maintenance",
            "Lower energy bills (no standby loss)",
            "Wall-mounted — frees up floor space",
          ],
          cons: [
            "Higher upfront cost",
            "May need gas-line or venting upgrade",
            "Annual descaling recommended in hard-water areas",
            "Slightly slower initial hot-water delivery",
          ],
        },
      ],
    },
  },
  {
    slug: "sump-pumps",
    icon: ShieldCheck,
    title: "Sump Pumps",
    shortDesc:
      "Don't wait for the next storm. Sump pumps and battery backups that reduce the risk of groundwater flooding.",
    metaDescription:
      "Sump pump install, replacement, and battery backup systems across Niagara. Lower your risk of basement flooding. Call 289-488-1007.",
    hero: "Be ready before the next Niagara storm.",
    quickAnswer:
      "Ottr Plumr installs and services sump pumps and battery backup systems across the Niagara Region. Pumps are sized to your basement footprint and local water table rather than sold off a shelf, and because the storms that fill a sump pit are the same ones that cut the power, battery backup is treated as part of the system. Call 289-488-1007.",
    longDesc: [
      "Niagara weather doesn't mess around. One spring storm, one summer downpour, or one fast snowmelt event is all it takes to flood a basement — and the cost of water damage (drywall, flooring, contents, mould remediation) can cost far more than a properly installed sump pump and battery backup.",
      "Ottr Plumr installs, replaces, and services sump pumps and battery backup units for homes across the region — from low-lying neighbourhoods near the canal in Welland to lakeside properties in Crystal Beach and Port Dalhousie where the water table is genuinely no joke. We test and tune existing systems annually, and we'll spec the right pump for your basement size, water table, and risk level — not the cheapest pump on the shelf.",
      "A few causes come up again and again. The pump was undersized, the discharge line was frozen or pitched wrong, the float switch had jammed, or — most often — the power went out during exactly the storm that needed the pump. A battery backup covers that last one, for as long as the battery holds its charge.",
      "And yes, we'll install a water alarm with a Wi-Fi sensor too, so your phone buzzes the second water touches the pit — even if you're at the cottage or on vacation.",
    ],
    points: [
      "New install & replacement",
      "Battery backup systems",
      "Discharge line service",
      "Annual testing & maintenance",
      "Pit cleaning & float adjustment",
      "Water alarm install (Wi-Fi enabled)",
      "Cast-iron & stainless pump options",
      "Sewage ejector pumps",
    ],
    whatWeDo: [
      { title: "Sump Pump Install", desc: "New installs and replacements with quality cast-iron and stainless pumps — sized to your basement footprint and water-table conditions, not just guessed at." },
      { title: "Battery Backup Systems", desc: "Backup pumps that keep working when the power goes out — exactly when you need them most. Storms cause both flooding and outages, and your primary pump is useless without electricity." },
      { title: "Discharge Line Service", desc: "Frozen, clogged, or wrongly-pitched discharge lines repaired or rerouted, with proper freeze-resistant terminations for Niagara winters." },
      { title: "Annual Testing", desc: "Pre-spring testing, pit cleaning, and float verification to make sure your pump is ready before storm season actually hits." },
      { title: "Sewage Ejector Pumps", desc: "Ejector pump install and service for basement bathrooms, laundry, and below-grade fixtures." },
      { title: "Water Alarms", desc: "Wi-Fi-enabled water sensors that ping your phone the moment water touches the pit, giving you a real chance to act before damage spreads." },
    ],
    whyUs: [
      "Pumps sized for your specific basement and water table",
      "Backup options for power outages",
      "Annual maintenance plans available",
      "Rapid response when pumps fail mid-storm",
      "Quality cast-iron & stainless pumps, not bargain-bin",
      "Honest advice on backup vs. no-backup — never a hard sell",
    ],
    faqs: [
      {
        q: "What does a sump pump replacement cost?",
        a: `A Liberty 457 primary pump, supplied and installed in a suitable existing pit, ${starts("sump-primary")} plus HST. A Liberty 441 battery backup, with pump, battery and installation, ${starts("sump-battery")}, and a new pit with a pump ${starts("sump-new-pit")}.`,
      },
      {
        q: "Do I need a battery backup sump pump?",
        a: "If your basement is finished, you have a sewage ejector pump, or you store anything valuable down there — yes. The biggest storms are exactly the ones that knock out power, and your primary pump is just an expensive paperweight without electricity. A backup runs for a limited time on its battery, so it lowers the risk rather than removing it.",
      },
      {
        q: "How often should a sump pump be replaced?",
        a: "Most sump pumps last 7–10 years. We recommend planned replacement at the 10-year mark even if it's still running — the cost of a planned swap is a small fraction of the cost of cleanup after a failure during a storm.",
      },
      {
        q: "How do I know if my sump pump is working?",
        a: "Pour a 5-gallon bucket of water slowly into the pit. The pump should kick on, drain it, and shut off cleanly without short-cycling. If it hesitates, runs rough, or doesn't shut off cleanly — call us before the next storm, not after.",
      },
      {
        q: "Why does my sump pump run constantly?",
        a: "Usually one of three things: a stuck float switch, a high water table after heavy rain, or a broken/missing check valve causing water to flow back into the pit. A short diagnostic visit tells us which.",
      },
      {
        q: "Can the discharge line freeze in winter?",
        a: "Yes — and it's a common cause of mid-winter basement floods in Niagara. We use freeze-resistant terminations, proper pitch, and discharge points placed where snow won't pile up against them.",
      },
    ],
    prosCons: {
      title: "Primary pump only vs. Primary + Battery Backup",
      intro:
        "A primary pump handles routine duty just fine — until the power goes out. Here's the honest case for adding a battery backup.",
      items: [
        {
          name: "Primary Pump Only",
          bestFor: "Unfinished basements with very low flood risk and reliable power",
          pros: [
            "Lower upfront cost",
            "Simpler system, fewer components",
            "Less maintenance to track",
          ],
          cons: [
            "Stops during a power outage",
            "Single point of failure",
            "No protection if the pump itself fails mid-storm",
            "Higher long-term risk of catastrophic flood damage",
          ],
        },
        {
          name: "Primary + Battery Backup",
          bestFor: "Finished basements, high water tables, lakeside or low-lying homes",
          pros: [
            "Keeps pumping through power outages",
            "Redundant protection if the primary pump fails",
            "Built-in alarms for high-water and low-battery alerts",
            "Covers the outages that often come with storms",
          ],
          cons: [
            "Higher upfront cost",
            "Battery needs replacement every 3–5 years",
            "More components to maintain annually",
          ],
        },
      ],
    },
  },
  {
    slug: "repairs-diagnostics",
    icon: Wrench,
    title: "Repairs & Diagnostics",
    shortDesc:
      "Honest diagnosis. Fair price. We fix what's broken without trying to sell you what isn't.",
    metaDescription:
      "Plumbing repairs and diagnostics across Niagara — honest assessments and upfront pricing. Call Ottr Plumr at 289-488-1007.",
    hero: "Honest diagnosis. Clear price. Your decision.",
    quickAnswer:
      "Ottr Plumr diagnoses plumbing problems properly before quoting — acoustic and thermal leak locating, in-pipe camera inspection, pressure and flow testing. You get the cause and the repair price in writing, and we give second opinions on other contractors' quotes. Call 289-488-1007.",
    longDesc: [
      "Some plumbers see a service call as a sales call. We don't. When you book Ottr Plumr for a repair or diagnostic, we tell you exactly what's wrong, what it'll cost to fix, and whether it's even worth fixing at all. If your 22-year-old water heater needs an expensive repair and is near the end of its life anyway, we'll say so — and let you decide.",
      "Whether it's a mystery leak under the kitchen sink, low water pressure that crept up over months, a noisy pipe that bangs every time the dishwasher runs, or a fixture that just won't behave — we diagnose it properly using the right tools (acoustic locators, in-pipe cameras, pressure gauges, combustion analyzers when heating is involved), explain it to you in plain English, and quote the fix in writing before we lift a wrench.",
      "We're also the people locals call for second opinions. If you've been quoted a full sewer-line replacement and your gut says something's off, we'll come out, run a camera, and give you an honest read on whether you really need a full replacement or whether a spot repair fixes it. You are free to take our findings to whoever you like.",
      `A standard weekday service call ${starts("service-call")} plus HST and covers diagnosing one reported issue, for up to one hour. Once we know what is wrong, we quote a flat-rate price for the repair, so you know the cost before we start.`,
    ],
    points: [
      "Upfront, transparent pricing",
      "Same-day appointments",
      "Written quote before repairs",
      "Clean, tidy job sites",
      "In-pipe camera inspections",
      "Pressure & flow testing",
      "Acoustic & thermal leak detection",
      "Second opinions",
    ],
    whatWeDo: [
      { title: "Diagnostic Visits", desc: "We find the actual root cause — not just the symptom — and walk you through every realistic repair option with pros, cons, and price." },
      { title: "Leak & Pressure Issues", desc: "Hidden leaks, low water pressure, water hammer, noisy pipes, and unexplained high water bills — diagnosed and resolved." },
      { title: "Camera Inspections", desc: "In-pipe video inspection for drains, sewer laterals, and main water lines — recorded so you can see exactly what's going on." },
      { title: "Second Opinions", desc: "Got a quote that feels off? We'll give you an honest second opinion. Sometimes the first quote is right; sometimes it isn't." },
      { title: "Pre-Purchase Inspections", desc: "Buying a home in Niagara? We'll do a focused plumbing inspection on top of the home inspector's general report — sewer scope included." },
      { title: "Repair vs. Replace Analysis", desc: "Old water heater? Aging furnace? Galvanized supply lines? We'll do the math with you so you can make a confident long-term decision." },
    ],
    whyUs: [
      "We never upsell what you don't need",
      "Written diagnosis and quote before work begins",
      "Workmanship coverage stated on your invoice",
      "Clean uniforms, drop cloths, and tidy job sites",
      "Starting prices posted online",
      "Plain-English explanations, no jargon walls",
    ],
    faqs: [
      {
        q: "Do you charge for diagnostics?",
        a: `Yes. A standard weekday service call ${starts("service-call")} plus HST and covers diagnosing one reported issue, for up to one hour. The repair is then quoted at a flat rate. If we uncover something hidden during the work, we pause, show you what we found, and quote it before continuing.`,
      },
      {
        q: "How fast can you come out for a repair?",
        a: "Same-day or next-day appointments are often available. Emergencies — active leaks, no water, no heat, sewage backups — get priority, 24/7 and subject to availability.",
      },
      {
        q: "Do you warranty your repair work?",
        a: "Our workmanship coverage varies with the repair and is stated on your invoice. Parts and equipment carry their manufacturer's warranty. If something we did is not right, call us.",
      },
      {
        q: "Will you give me a second opinion on someone else's quote?",
        a: "Absolutely. We get second-opinion calls every week. We'll do an honest diagnostic, give you our take, and let you decide who to hire — including if that ends up being the other contractor.",
      },
      {
        q: "Can you inspect plumbing on a house I'm buying?",
        a: "Yes — pre-purchase plumbing inspections are one of our most valuable services. We focus on the stuff a general home inspector doesn't (sewer-line camera scope, water heater age & condition, supply line material, drain slope) so you go in eyes wide open.",
      },
    ],
  },
  {
    slug: "drain-cleaning",
    icon: Droplets,
    title: "Drain Cleaning",
    shortDesc:
      "Slow sinks, gurgling toilets, sewer backups — cleared properly with snaking, cabling, and camera inspection across Niagara.",
    metaDescription:
      "Drain cleaning across the Niagara Region — snaking, cabling, camera scopes & root removal. Starting prices online. Call Ottr Plumr at 289-488-1007.",
    hero: "Clogged drains, cleared right — not just unblocked.",
    quickAnswer:
      "Ottr Plumr clears drains across the Niagara Region by finding the cause first, then using the right tool for the actual blockage — a hand auger for traps or a sectional cable machine for branch lines and main sewers. Call 289-488-1007.",
    longDesc: [
      "A clogged drain is more than an inconvenience — it's a warning. A slow kitchen sink, a gurgling toilet, water backing up in the basement floor drain when you run the washing machine: those are all symptoms of something specific, and the fix depends on what's actually causing it. The wrong tool on the wrong clog gets you a week of relief and another service call. We don't do that.",
      "Ottr Plumr clears drains the right way across the Niagara Region. We start with a real diagnosis — sometimes with a camera scope of the affected line — so we can see whether you're dealing with a grease plug under the kitchen sink, a hair-and-soap clog in a tub trap, tree roots in a clay sewer lateral, or a partial collapse in an aging line. Then we choose the tool that fixes the actual problem: a hand auger for a sink or tub trap, or a sectional cable machine with the right cutting head for a branch line or main sewer.",
      "Niagara has a lot of older housing stock — century homes in St. Catharines and Niagara-on-the-Lake, post-war neighbourhoods in Welland and Port Colborne — and a lot of those properties still have clay or Orangeburg sewer laterals fighting tree roots every spring. We deal with this every week. We can clear the roots, put you on a maintenance schedule so the line stays open, and quote a replacement when the pipe is past saving.",
      "And we leave the workspace cleaner than we found it. Drop cloths down, line cleared, and notes on what we found and what to watch for. Pricing is quoted in writing before we touch a thing.",
    ],
    points: [
      "Kitchen, bathroom & laundry drain clearing",
      "Main sewer line snaking & cabling",
      "Sewer camera inspection & locating",
      "Tree root removal from sewer laterals",
      "Floor drain & basement backup clearing",
      "Recurring-clog diagnosis & repair options",
      "Annual maintenance plans for root-prone lines",
      "Sewer repair & replacement quotes",
    ],
    whatWeDo: [
      { title: "Camera Inspection", desc: "When the cause isn't obvious, we scope the line so we know exactly what's down there — roots, grease, scale, or a broken section — instead of guessing. A camera inspection is priced separately from clearing." },
      { title: "Snaking & Augering", desc: "Hand augers for tub and sink traps; sectional cable machines for branch lines and main sewers. The right cable head for the right blockage — no shortcuts." },
      { title: "Main Line Cabling", desc: "Sectional cable machines sized for main sewer laterals, with the cutting head matched to what the camera found — roots, grease, or scale. Cleared and then camera-verified." },
      { title: "Root Removal", desc: "Root cutting heads for the clay-tile sewer laterals common in older Niagara neighbourhoods, plus a maintenance schedule so a root-prone line stays open instead of backing up every spring." },
      { title: "Sewer Locating", desc: "Sonde-and-receiver locating to mark the depth and path of your sewer lateral on the surface — essential before any repair, replacement, or landscaping work." },
      { title: "Recurring Clog Diagnosis", desc: "If a drain keeps clogging, the problem isn't the clog — it's the pipe. We find the underlying cause (belly, offset joint, partial collapse, undersized line) and quote a real fix." },
    ],
    whyUs: [
      "Camera inspection so you see the actual problem",
      "Pricing in writing before we work — no blank cheques",
      "Service across the Niagara Region",
      "Workmanship coverage stated on your invoice",
      "Clean job site — drop cloths down, mess cleaned up",
      "Honest repair-vs-replace advice with the camera footage to back it up",
    ],
    faqs: [
      {
        q: "How much does drain cleaning cost in Niagara?",
        a: `Drain cleaning ${starts("drain-cleaning")} plus HST for up to one hour of mechanical clearing through suitable existing access. Additional approved time ${starts("additional-drain")}. A camera inspection ${starts("sewer-camera")}.`,
      },
      {
        q: "Will clearing the drain fix it for good?",
        a: "It depends on why it clogged. A one-off grease plug or a hair clog in a tub trap is genuinely solved by clearing it. A line that backs up in the same place every few months has a pipe problem — roots, a sag, an offset joint — and clearing it only buys time. That is exactly what the camera tells us, and we will say which one you have.",
      },
      {
        q: "Why do my drains keep clogging in the same spot?",
        a: "Recurring clogs in the same place almost always mean the pipe itself has a problem — a belly (sag), an offset joint, a partial collapse, or root intrusion. Snaking it again won't fix that. We'll camera-scope the line, show you the footage, and quote a repair of the pipe itself.",
      },
      {
        q: "Can you clear tree roots from my sewer line?",
        a: "Yes — root cutting heads on a sectional cable machine clear the line, and we camera-verify it afterwards so you can see it is actually open. Roots do grow back, so if your lateral is prone to it (most clay-tile laterals in older Niagara neighbourhoods are) we will put you on a maintenance schedule rather than waiting for the next backup.",
      },
      {
        q: "Do I need a camera inspection?",
        a: "If it's a one-time slow sink, no. If you have repeat backups, a sewage smell, slow drains throughout the house, or you're buying an older home — yes, absolutely. A 20-minute camera scope tells us (and you) exactly what's going on inside the pipe, with no guesswork.",
      },
      {
        q: "Can cabling damage an old pipe?",
        a: "It can if the pipe is already failing, which is why we scope the line before we put a machine in it. On a clay or cast-iron lateral with cracked sections or offset joints, we will tell you what we are seeing and what the risk is before we start, not after. If the line is too far gone to cable safely, clearing it is not the answer and we will say so.",
      },
    ],
  },
  {
    slug: "emergency-plumber",
    icon: Siren,
    title: "Emergency Plumber",
    shortDesc:
      "24/7 emergency plumbing across Niagara — burst pipes, sewage backups, no hot water, flooding. Real local techs, fast dispatch.",
    metaDescription:
      "24/7 emergency plumber in the Niagara Region. Burst pipes, sewage backups, flooding & no-water emergencies — fast local response. Call 289-488-1007.",
    hero: "Plumbing emergency? We answer the phone. 24/7.",
    quickAnswer:
      "Ottr Plumr runs 24/7 emergency plumbing across all twelve Niagara Region municipalities. Call 289-488-1007 at any hour, including holidays. Service is subject to availability. We give you an arrival window and confirm the after-hours dispatch charge on the phone before anyone is sent.",
    longDesc: [
      "When a pipe bursts at 2am, a sewage line backs up into your basement, or you wake up to no hot water on the coldest morning of the year — you don't need a call centre in another province routing you to a sub-contractor who shows up tomorrow. You need a real Niagara plumber on the phone right now, and a truck headed to your house.",
      "Ottr Plumr runs 24/7 emergency dispatch for the entire Niagara Region — Welland, St. Catharines, Niagara Falls, Thorold, Fort Erie, Port Colborne, Lincoln, Grimsby, Pelham, Niagara-on-the-Lake, West Lincoln, and Wainfleet. Call 289-488-1007 any hour, any day, including holidays. A real local technician answers, takes your details, gives you an honest arrival window, and tells you exactly what to do in the meantime to limit damage (where to shut the water off, which valve to close, whether to power down the breaker).",
      "We carry common parts and tools for emergency work: burst-pipe repairs, frozen line thawing, water heater swap-outs, sewage ejector repair, sump pump replacement, main shut-off valve replacement, and emergency drain clearing. If we can't finish the job that night, we make it safe first, then arrange a return visit and tell you what it will cost.",
      "And here's what we won't do at 2am: pressure-sell you a system you don't need, or hide the price until the work is done. Pricing in writing before we work — same as a daytime call, with a clearly-disclosed after-hours surcharge. ",
    ],
    points: [
      "24/7 live dispatch — a real tech answers",
      "Burst & frozen pipe repair",
      "Sewage backup & flooding response",
      "No-hot-water emergency service",
      "Sump pump failure response",
      "Main water shut-off valve repair",
      "After-hours water heater replacement",
      "Holiday and weekend coverage",
    ],
    whatWeDo: [
      { title: "Burst Pipe Repair", desc: "Fast isolation, drain-down, and repair of burst supply lines — copper, PEX, or galvanized. We'll also tell you why it burst so it doesn't happen again next winter." },
      { title: "Sewage Backup Response", desc: "Sewage ejection from basements and crawlspaces, main-line clearing, and contamination cleanup coordination. We handle the plumbing fix; we'll refer trusted restoration partners for the cleanup." },
      { title: "Frozen Pipe Thawing", desc: "Safe, controlled thawing of frozen water lines using heat tape and warm-air methods — never an open flame. Plus immediate insulation recommendations for the source of the freeze." },
      { title: "No-Heat Emergency", desc: "After-hours furnace and boiler diagnosis and repair so your house isn't 5°C by morning. We carry common ignition, blower, and zone-valve parts on the truck." },
      { title: "Water Heater Failure", desc: "Tank failures, no-hot-water diagnosis, and emergency replacement — including after-hours replacement when a suitable tank is available." },
      { title: "Main Shut-Off & Valve Failure", desc: "If your main shut-off won't close (or is leaking), the whole house is at risk. We coordinate with the municipality if needed and replace the valve." },
    ],
    whyUs: [
      "A real local technician answers — not a national call centre",
      "24/7/365 dispatch — including holidays",
      "Pricing in writing before we work — no blank cheques",
      "After-hours surcharge clearly disclosed up front",
      "Common repair parts carried on the truck",
      "Workmanship coverage stated on your invoice",
    ],
    faqs: [
      {
        q: "Do you really answer the phone 24/7?",
        a: "Yes — 289-488-1007 rings to a real Ottr Plumr technician any hour of any day, including holidays. No call centre, no leave-a-message, no 'someone will call you back tomorrow.' Dispatch is subject to crew availability.",
      },
      {
        q: "How fast can you get to my house?",
        a: "It depends on where you are, the weather and the calls already in progress. We give you an arrival window when you call and update you if it changes. Arrival times are not guaranteed.",
      },
      {
        q: "How much does an emergency call cost?",
        a: "After-hours and emergency calls carry a dispatch charge on top of the price of the work. We tell you the amount on the phone before anyone is sent, and quote the repair once we have seen it.",
      },
      {
        q: "What should I do while I wait for the plumber?",
        a: "Step one: shut the water off. The main shut-off is usually in the basement near the water meter. For a burst pipe, also shut off the breaker for any electrical panel near the leak. For a sewage backup, stop using all drains and toilets in the house. Our dispatcher will walk you through exactly what to do for your situation.",
      },
      {
        q: "Do you cover my city after hours?",
        a: "Yes — we cover all 12 cities in the Niagara Region 24/7: Welland, St. Catharines, Niagara Falls, Thorold, Fort Erie, Port Colborne, Lincoln, Grimsby, Pelham, Niagara-on-the-Lake, West Lincoln, and Wainfleet.",
      },
      {
        q: "Do you offer 24-hour plumbing service in St. Catharines, Welland and Niagara Falls?",
        a: "Yes — 289-488-1007 is staffed 24 hours a day, 7 days a week, including holidays, for all twelve Niagara municipalities. Service is subject to crew availability.",
      },
      {
        q: "Can you fix a burst pipe at night?",
        a: "Yes. Burst pipe repair is one of the most common after-hours calls we take. We isolate the break, drain the affected section, repair or replace the line, and restore your water — often in a single visit, since common fittings are on the truck. While you wait, shut off your main valve if you can reach it safely.",
      },
      {
        q: "What should I do if sewage is backing up into my basement?",
        a: "Stop using every drain and toilet in the house immediately — each flush or sink full makes the backup worse. Call 289-488-1007 straight away. Do not walk into standing sewage without rubber boots and gloves; it is a biohazard, not just dirty water. If the backup is coming through a floor drain during heavy rain, that is often a sewer surcharge, which a backwater valve is designed to help block.",
      },
      {
        q: "Do you handle emergency furnace and no-heat calls?",
        a: "Yes. No-heat emergencies are part of our 24/7 dispatch, and in a Niagara winter they are urgent for more than comfort — an unheated building becomes a frozen-pipe risk within hours. We carry common ignition components, blower parts and zone valves.",
      },
      {
        q: "What counts as a real plumbing emergency?",
        a: "Active leaks you can't shut off, burst pipes, sewage backing up into the home, no water at all, no hot water in winter, no heat in winter, and any plumbing issue actively causing property damage. If you're unsure, call us — we'll help you decide whether it can wait until morning.",
      },
    ],
  },

  {
    slug: "backwater-valve",
    icon: Waves,
    title: "Backwater Valve Installation",
    shortDesc: "Protect your basement from sewer backup. A backwater valve is designed to stop municipal sewage flowing back into your home.",
    metaDescription: "Backwater valve installation across Niagara. Help protect your basement from sewer backup. Call Ottr Plumr at 289-488-1007.",
    hero: "Help keep municipal sewage out of your basement.",
    quickAnswer:
      "A backwater valve is a one-way gate on your main sewer line that closes automatically when municipal sewers back up, blocking sewage from entering your home. Ottr Plumr installs mainline backwater valves across the Niagara Region, permitted and inspected. Several Niagara municipalities offer rebates, but they require approval before work begins. Call 289-488-1007.",
    longDesc: [
      "A backwater valve is a one-way gate installed on your main sewer lateral. When municipal sewers get overwhelmed during heavy rain, sewage that cannot flow forward tries to flow backward into the nearest opening — your basement floor drain, toilet, or laundry tub. A backwater valve flap is designed to close when that happens and hold the sewage back.",
      "After Niagara recent flooding events that left hundreds of St. Catharines and Niagara-on-the-Lake homeowners dealing with sewage in their basements, backwater valve installation is one of the most common calls we get. Many homeowners do not know the valve exists until after their first flood.",
      "We install mainline backwater valves across the Niagara Region. Every installation is permitted and inspected. St. Catharines, Niagara Falls and Welland each run their own rebate program, with different amounts and rules. The details and official links are further down this page. Check with your city before you book any work.",
    ],
    points: [
      "Mainline backwater valve installation",
      "Branch valves for individual fixtures",
      "Permitted and inspected installs",
      "Municipal rebate program paperwork assistance",
      "Paired sump pump and valve flood packages",
      "Sewer camera inspection to confirm existing valves",
    ],
    whatWeDo: [
      { title: "Mainline Valve Install", desc: "One valve on your main sewer line serves the drains connected upstream of it." },
      { title: "Sewer Camera Inspection", desc: "We scope the lateral first to confirm condition, depth, and whether a valve already exists." },
      { title: "Permit and Inspection", desc: "Every install pulled with a municipal permit and inspected — required for insurance and resale." },
      { title: "Rebate Documentation", desc: "Itemized invoices on letterhead with our HST number, plus permit and inspection records — the paperwork these programs require." },
      { title: "Concrete Patch and Cleanup", desc: "Clean excavation, proper backfill, and a tidy concrete patch when the valve is in." },
      { title: "Combined Flood Protection", desc: "Combine with a sump pump and battery backup to address both groundwater and sewer backup." },
    ],
    whyUs: [
      "Permitted installation for insurance and resale",
      "Familiar with municipal rebate program paperwork",
      "Valve position chosen after checking your sewer line",
      "Can be paired with a sump pump to address groundwater too",
    ],
    faqs: [
      {
        q: "How often should a backwater valve be serviced?",
        a: `Check it at least once a year, and after any sewer backup, because debris can stop the flap from closing. Follow the manufacturer's instructions for your valve. Our servicing and cleaning of an accessible valve ${starts("backwater-service")} plus HST.`,
      },
      {
        q: "What is a backwater valve?",
        a: "A one-way valve on your main sewer line that is designed to stop sewage backing up into your home when the municipal sewer overflows. When the backup clears, the valve opens and drains work normally.",
      },
      {
        q: "Can I get a backwater valve rebate?",
        a: "Possibly. St. Catharines, Niagara Falls and Welland each run a program, and each city decides who qualifies. Most require a detached or semi-detached home, a licensed plumber, a permit and a passed inspection, and some require approval before any work starts. The current limits and official links are on this page.",
      },
      {
        q: "Is a backwater valve the same as a sump pump?",
        a: "No. A backwater valve stops sewer backup from the municipal system. A sump pump removes groundwater seeping through the foundation. Many homes benefit from both. Neither one guarantees that a basement will never flood.",
      },
      {
        q: "How long does installation take?",
        a: "Most installs take 4-6 hours. We excavate a small floor section, install the valve, and patch the concrete. Drains are back in service the same day.",
      },
    ],
  },
  {
    slug: "boiler-repair",
    icon: Thermometer,
    title: "Boiler Repair and Service",
    shortDesc: "Boiler not heating? Leaking? Making noise? We diagnose and repair gas boilers and hydronic systems across the Niagara Region.",
    metaDescription: "Boiler repair across Niagara — gas, combi and hydronic systems diagnosed and quoted before repair. 24/7 emergency line. Call 289-488-1007.",
    hero: "Boiler down? We know hydronic heating inside out.",
    quickAnswer:
      "Ottr Plumr repairs and services gas boilers across the Niagara Region, including combi, condensing and hydronic radiant systems. Gas work is done by a licensed gas technician. Common faults include pressure loss, ignition failure, pump and zone valve failure, and kettling from hard-water scale. No-heat calls are taken 24/7, subject to availability. Call 289-488-1007.",
    longDesc: [
      "Ottr Plumr services gas boilers, combination boilers and hydronic radiant heat systems across the Niagara Region. We diagnose the root cause and quote the repair in writing before any work begins.",
      "Common boiler problems we fix: no heat or hot water, pressure loss, pilot light or ignition failure, pump failures, zone valve issues, radiator not heating, kettling sounds, boiler leaking, and thermostat faults. ",
      "We also offer annual boiler servicing including heat exchanger cleaning, safety control testing, flue and venting checks, radiator bleeding, and pressure verification. For no-heat boiler emergencies call 289-488-1007 — we dispatch 24/7.",
    ],
    points: [
      "Gas, combi, and condensing boilers",
      "Hydronic radiant heat systems",
      "No-heat emergency repair 24/7",
      "Pressure loss and leak diagnosis",
      "Annual boiler servicing and tune-ups",
      "Zone valve, pump, and control repairs",
    ],
    whatWeDo: [
      { title: "No-Heat Diagnosis", desc: "We find the actual root cause — ignition, pump, control board, or pressure — before quoting." },
      { title: "Pressure and Leak Repair", desc: "Pressure loss means a leak somewhere. We locate it and fix it rather than just refilling." },
      { title: "Descaling and Power Flush", desc: "Kettling and banging in Niagara hard water usually means scale. A flush restores efficiency." },
      { title: "Pump and Zone Valve Service", desc: "Circulator pumps and zone valves replaced with common parts stocked on the truck." },
      { title: "Annual Boiler Service", desc: "Heat exchanger cleaning, safety control testing, flue check, and radiator bleeding." },
      { title: "24/7 Emergency Response", desc: "No-heat boiler calls dispatched any hour, any day, across the Niagara Region." },
    ],
    whyUs: [
      "Gas work done by a licensed gas technician",
      "24/7 emergency boiler repair across Niagara",
      "Diagnosis first, quote in writing before any work",
      "Annual service plans available",
      "Most residential boiler brands serviced",
    ],
    faqs: [
      {
        q: "Why is my boiler losing pressure?",
        a: "Usually caused by a leak in the system, a faulty pressure relief valve, or air in the system. We diagnose the source and fix the underlying cause — not just refill the pressure.",
      },
      {
        q: "Why is my boiler making a banging noise?",
        a: "That sound called kettling is usually limescale or sludge on the heat exchanger. Common in Niagara hard water. A power flush usually resolves it.",
      },
      {
        q: "Do you service oil boilers?",
        a: "No. We work on gas boilers, including combi and condensing models, and on hydronic heating systems.",
      },
      {
        q: "Can you repair a boiler for emergency heat at night?",
        a: "Yes — 289-488-1007 is staffed 24/7. We carry common ignition components, pumps, and zone valves on the truck where possible.",
      },
    ],
  },
  {
    slug: "heat-pumps-ac",
    icon: Wind,
    title: "Heat Pumps and Air Conditioning",
    shortDesc: "Heat pump installation, AC service, and cooling system repair across the Niagara Region. One system, all seasons.",
    metaDescription: "Heat pump installation and AC repair across the Niagara Region. Licensed install, pricing in writing before we work. Call 289-488-1007.",
    hero: "One system. Heat in winter, cool in summer. Done right.",
    quickAnswer:
      "Ottr Plumr installs cold-climate heat pumps, ductless mini-splits and central air conditioning across the Niagara Region, and repairs all makes of existing cooling equipment. Systems are sized from a proper heat load calculation, not a rule of thumb. Refrigerant work is done by licensed personnel. Call 289-488-1007.",
    longDesc: [
      "A heat pump is a single system providing both heating in winter and air conditioning in summer. Modern cold-climate heat pumps work effectively down to -25 degrees Celsius.",
      "We install and service air source heat pumps, mini-split heat pumps, and central air conditioning systems across Niagara. Whether replacing aging equipment, adding cooling to a heating-only home, or converting to a heat pump for better efficiency — we size and install the right system.",
      "Some heat pump installations qualify for federal or provincial efficiency rebates. These programs open, close, and change amounts regularly, so we check what is actually available at the time you are quoting rather than promising a number. We also handle AC repairs, refrigerant service, coil cleaning, and annual tune-ups for existing systems.",
    ],
    points: [
      "Cold-climate air source heat pump installation",
      "Ductless mini-split systems",
      "Central air conditioning install and replacement",
      "AC repair, refrigerant service, and coil cleaning",
      "Hybrid heat pump plus furnace systems",
      "Annual cooling season tune-ups",
    ],
    whatWeDo: [
      { title: "Heat Load Calculation", desc: "We size the system to your actual home, not a rule of thumb — oversized units short-cycle and fail early." },
      { title: "Heat Pump Installation", desc: "Air source and ductless mini-split systems installed, charged, and commissioned properly." },
      { title: "Central AC Install", desc: "Add cooling to an existing forced-air furnace with a matched coil and outdoor condenser." },
      { title: "AC Diagnosis and Repair", desc: "Low refrigerant, failed capacitors, dirty coils, and metering device faults — all makes and models." },
      { title: "Rebate Guidance", desc: "We check which efficiency programs are actually open and what you qualify for before you commit." },
      { title: "Annual Tune-Ups", desc: "Coil cleaning, refrigerant check, and electrical testing before cooling season starts." },
    ],
    whyUs: [
      "Licensed for refrigerant handling and heat pump installation",
      "Proper heat load calculation before sizing any system",
      "We check current federal and provincial rebate programs at quote time",
      "Mini-split and ducted systems installed",
      "AC repairs and annual tune-ups across Niagara",
    ],
    faqs: [
      {
        q: "Are heat pumps worth it in Niagara climate?",
        a: "Yes — modern cold-climate heat pumps work to -25 Celsius and are 2-3x more efficient than electric baseboard. Many homeowners pair a heat pump with gas furnace backup for the coldest nights.",
      },
      {
        q: "What rebates are available for heat pump installation in Ontario?",
        a: "The Canada Greener Homes Grant is closed. Ontario homeowners can check the Home Renovation Savings Program, run by Save on Energy and Enbridge Gas, at homerenovationsavings.ca. Amounts and rules change, so confirm there before you commit.",
      },
      {
        q: "Can you add AC to a home that only has a furnace?",
        a: "Yes — we add central air to most forced-air furnace systems. For homes without ductwork, a mini-split heat pump provides both heating and cooling without duct installation.",
      },
      {
        q: "How often should AC be serviced?",
        a: "Once a year before cooling season — typically April or May. Includes coil cleaning, refrigerant check, and electrical component testing.",
      },
    ],
  },
  {
    slug: "leak-detection",
    icon: Search,
    title: "Leak Detection",
    shortDesc:
      "Hidden leaks found without tearing your house apart — acoustic and thermal locating for walls, slabs, ceilings, and buried water lines across Niagara.",
    metaDescription:
      "Leak detection across Niagara — acoustic and thermal locating for hidden water leaks, residential and commercial. Call 289-488-1007.",
    hero: "Find the leak first. Then open the wall — once.",
    quickAnswer:
      "Ottr Plumr locates hidden water leaks across the Niagara Region using acoustic equipment and thermal imaging, so the leak is found before any wall, floor or slab is opened. That means one targeted repair instead of exploratory holes. Common on galvanized supply lines in pre-1970 Niagara homes and on slab and radiant-floor systems. Call 289-488-1007.",
    longDesc: [
      "A rising water bill with no visible cause. A damp patch on a ceiling that moves. The sound of water running when every tap in the house is off. Hidden leaks are expensive in two directions: the water you are paying for, and the damage happening inside a wall or under a slab while you look for it.",
      "The wrong approach is to start cutting. We locate first. Acoustic equipment picks up the sound signature of pressurised water escaping a pipe, through drywall, tile, and concrete. Thermal imaging shows the temperature difference where water is tracking behind a surface. Together they usually put us within a few inches of the leak before anything gets opened up — which means one small repair rather than a series of exploratory holes.",
      "We find and repair leaks in supply lines, drain lines, hot water recirculation loops, in-floor radiant heating, buried water services from the curb, and irrigation. For commercial clients we also do leak investigation across multi-tenant buildings, where the source is often nowhere near the unit reporting the damage.",
      "Niagara's housing stock makes this work common. Galvanized supply lines in pre-1970 homes corrode from the inside and fail at the threads. Copper in hard-water areas pits over decades. Slab-on-grade construction hides a failure until it surfaces somewhere unexpected. We have worked on all of it, and we will show you what we found before we quote the repair.",
    ],
    points: [
      "Acoustic leak locating through walls, tile and slab",
      "Thermal imaging for concealed water tracking",
      "Hidden supply and drain line leak repair",
      "Buried water service line locating",
      "Slab leak detection and repair",
      "In-floor radiant heating leak locating",
      "Unexplained high water bill investigation",
      "Commercial and multi-tenant leak investigation",
    ],
    whatWeDo: [
      { title: "Acoustic Locating", desc: "Ground microphones and pipe-contact sensors pick up the sound of pressurised water escaping, so we can trace a leak through drywall, tile, and concrete without opening anything." },
      { title: "Thermal Imaging", desc: "An infrared camera reveals the temperature difference where water is tracking behind a surface — particularly effective on hot water lines and radiant floor systems." },
      { title: "Pressure Testing", desc: "Isolating and pressure-testing sections of the system tells us which branch is losing water before we spend time looking in the wrong place." },
      { title: "Slab Leak Location", desc: "Slab-on-grade homes hide leaks until they surface somewhere unexpected. We locate the break point so the concrete gets opened once, in the right spot." },
      { title: "Water Service Locating", desc: "Buried service lines from the curb to the house fail without warning. We locate the run and the break, and coordinate with municipal locates where the work crosses the boundary." },
      { title: "High Water Bill Investigation", desc: "If your consumption jumped with no change in habits, something is running. We find it — a failed toilet flapper, a buried irrigation break, or a genuine supply leak." },
    ],
    whyUs: [
      "We locate before we cut — one repair, not a series of holes",
      "Acoustic and thermal equipment, not guesswork",
      "You see what we found before you approve the repair",
      "Experience with galvanized, copper, PEX and slab construction",
      "Serving the whole Niagara Region",
      "Workmanship coverage stated on your invoice",
    ],
    faqs: [
      {
        q: "How do you find a leak without breaking the wall?",
        a: "Two methods, usually together. Acoustic equipment listens for the specific sound pressurised water makes escaping a pipe — that sound travels through drywall, tile and concrete, and contact sensors on the pipework help us trace it. Thermal imaging shows where water is changing the temperature of a surface from behind. Between them we can normally put the leak within a few inches before anything is opened.",
      },
      {
        q: "What does leak detection cost in Niagara?",
        a: `Non-invasive leak detection ${starts("leak-detection")} plus HST. That covers the inspection and troubleshooting to find the source. The repair is quoted separately once we know what we are dealing with, and we show you the findings before you decide.`,
      },
      {
        q: "My water bill jumped but I cannot see any water. What now?",
        a: "Something is running. The most common culprits, in order, are a failed toilet flapper, a buried irrigation or outdoor line, a hot water recirculation loop, and an actual supply line break. A quick test: shut off every fixture and watch your water meter. If the dial still moves, you have a leak on the system and it is worth locating properly rather than guessing.",
      },
      {
        q: "Can you find a leak under a concrete slab?",
        a: "Yes. Slab leaks are one of the main reasons to locate rather than explore — opening concrete in the wrong place is expensive and does not get you any closer. Acoustic locating through the slab, combined with thermal imaging where a hot line is involved, normally identifies the break point closely enough to cut once.",
      },
      {
        q: "Do you find leaks in radiant in-floor heating?",
        a: "Yes, and thermal imaging is particularly effective on these systems because the circulating water creates a clear temperature pattern. A pressure drop in a radiant loop needs locating before anyone starts lifting floor, which is exactly the situation this equipment is for.",
      },
      {
        q: "Why do galvanized pipes leak in older Niagara homes?",
        a: "Galvanized steel was standard through the 1960s. The zinc coating protects the steel for decades, then stops. After that the interior rusts and the pipe narrows and fails, most often at a threaded joint where the wall is thinnest. If you have galvanized supply lines and you have had one leak, more are generally coming — which is worth factoring into a repair-versus-repipe decision.",
      },
    ],
  },
  {
    slug: "sewer-camera-inspection",
    icon: Camera,
    title: "Sewer Camera Inspection",
    shortDesc:
      "See inside your own sewer line. Recorded camera inspection for recurring backups, pre-purchase checks, and before you spend money on a repair.",
    metaDescription:
      "Sewer camera inspection across Niagara — recorded footage, sewer locating and honest repair-vs-replace advice. Call 289-488-1007.",
    hero: "Stop guessing what is in your sewer line. Look at it.",
    quickAnswer:
      "Ottr Plumr runs recorded in-pipe camera inspections of sewer laterals across the Niagara Region, with sonde locating to mark line path and depth. You receive the footage, so a repair-versus-replace decision is based on what is actually in the pipe. Recommended for recurring backups and before purchasing any pre-1980 Niagara home. Call 289-488-1007.",
    longDesc: [
      "A sewer camera inspection answers a question no amount of cabling can: what is actually wrong with the pipe. We push a self-levelling camera through the line from the cleanout and watch the inside of your sewer lateral in real time — roots, grease, scale, offset joints, bellies where the pipe has sagged, cracks, and partial collapses all look completely different on screen.",
      "You get the footage. That matters, because the gap between a cleaning and a full replacement is enormous, and you should not have to take a contractor's word for which one you need. If we tell you the line is failing, we will show you why.",
      "The three times this is worth doing: when a drain backs up repeatedly in the same place, because a recurring clog means the pipe has a defect rather than a blockage; before buying an older home, because a general home inspection does not include a sewer scope and a failed lateral is one of the most expensive surprises in Niagara real estate; and before any repair, so the work addresses the real problem.",
      "We also locate. A sonde in the camera head and a receiver above ground let us mark the depth and path of the line on the surface — essential before excavation, landscaping, or a fence post goes in where the lateral runs.",
    ],
    points: [
      "Recorded in-pipe video of your sewer lateral",
      "Sonde-and-receiver line locating with depth marking",
      "Pre-purchase sewer inspection for older homes",
      "Recurring backup diagnosis",
      "Root intrusion and offset joint identification",
      "Belly, crack and partial collapse assessment",
      "Honest repair-versus-replace advice with footage",
      "Residential and commercial lines",
    ],
    whatWeDo: [
      { title: "In-Pipe Video Inspection", desc: "A self-levelling camera travels the full length of the lateral while we watch and record. Most residential inspections take 20–30 minutes." },
      { title: "Line Locating & Depth", desc: "A transmitter in the camera head plus a surface receiver lets us mark exactly where your sewer runs and how deep — before anyone digs, landscapes, or sets a post." },
      { title: "Pre-Purchase Inspection", desc: "A standard home inspection does not scope the sewer. On a pre-1980 Niagara home, that is the single most expensive thing left unchecked. We scope it before you close." },
      { title: "Recurring Backup Diagnosis", desc: "If the same drain backs up every spring, the pipe has a defect. We find out which — roots, a sag, an offset joint, or a collapse — and what each option actually costs." },
      { title: "Post-Work Verification", desc: "After a cleaning or repair we re-scope so you can see the line is genuinely clear, rather than hoping it is." },
      { title: "Documentation for Claims", desc: "Footage and a written summary, which is what insurers and municipalities ask for when a sewer failure becomes a claim or a dispute." },
    ],
    whyUs: [
      "You get the footage — not just our opinion",
      "Locating and depth marking available, priced separately",
      "Honest repair-versus-replace advice backed by what is on screen",
      "Second opinions on someone else's quote",
      "Serving the whole Niagara Region",
      "Familiar with Niagara's clay and Orangeburg lateral failures",
    ],
    faqs: [
      {
        q: "How much does a sewer camera inspection cost in Niagara?",
        a: `A sewer camera inspection ${starts("sewer-camera")} plus HST through a suitable existing access point. Clearing the line, locating and depth marking, and repairs are priced separately.`,
      },
      {
        q: "Do I need a sewer inspection before buying a house?",
        a: "On an older Niagara home, yes. A general home inspection does not include a sewer scope, and a failed clay or Orangeburg lateral is one of the most expensive problems a buyer can inherit — replacement can run well into five figures. A 30-minute scope before closing is cheap relative to that risk.",
      },
      {
        q: "What can a sewer camera actually show?",
        a: "Root intrusion at joints, grease and scale buildup, offset joints where sections have shifted, bellies where the pipe has sagged and holds water, cracks, pipe material and condition, and partial or full collapses. It also shows what is not wrong, which is just as useful when you are weighing a large quote.",
      },
      {
        q: "Can you tell me where my sewer line runs?",
        a: "Yes. The camera head carries a sonde transmitter, and a receiver above ground picks it up so we can mark the path and depth on the surface. That is essential before excavating, landscaping, installing a fence, or pouring anything over the line.",
      },
      {
        q: "My drain keeps backing up after cleaning. Why?",
        a: "Because the problem is the pipe, not the clog. A recurring backup in the same location almost always means a structural defect — a belly holding water, an offset joint catching debris, root intrusion, or a partial collapse. Cabling reopens the channel temporarily. A camera scope shows you the underlying cause so you can fix it once.",
      },
      {
        q: "Will you give a second opinion on another contractor's quote?",
        a: "Yes, and we do it regularly. If you have been quoted a large sewer replacement and something feels off, we will scope the line, show you the footage, and give you our honest read — including when the original quote was right. You are free to take the footage anywhere.",
      },
    ],
  },
];

export const getServiceBySlug = (slug?: string) => SERVICES.find((s) => s.slug === slug);
