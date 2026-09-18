/**
 * Service taxonomy. Reworked from the live site's four categories to remove the
 * Basic / Mechanical overlap (brakes, tires and suspension appeared in both).
 * Every item below exists on the current site — nothing has been invented.
 * No prices: the client is not publishing pricing (see spec §2).
 */

export type ServiceSlug = "maintenance" | "mechanical" | "performance" | "detailing";

export type Service = {
  slug: ServiceSlug;
  /** Short nav / card label. */
  name: string;
  /** Mono eyebrow above the heading, e.g. "01 — Routine service". */
  eyebrow: string;
  /** One-line promise used on cards and as the meta description. */
  summary: string;
  /** 2–3 sentence intro for the detail page. Plain, no marketing-speak. */
  intro: string;
  items: ReadonlyArray<string>;
  /** Vehicle types this category explicitly serves beyond cars/light trucks. */
  alsoServes?: ReadonlyArray<string>;
  seo: { title: string; description: string };
};

export const services: ReadonlyArray<Service> = [
  {
    slug: "maintenance",
    name: "Routine service",
    eyebrow: "01 — Maintenance",
    summary: "The scheduled work that keeps a vehicle out of the repair bay.",
    intro:
      "Oil and fluids, tires, brakes, heating and cooling — the jobs every vehicle needs on a schedule. Booked by appointment, most are finished the same visit.",
    items: [
      "Oil and fluid changes",
      "Tire sales, installation and wheel balancing",
      "Brake pads and rotors",
      "HVAC and A/C service",
      "Remote starter installation",
    ],
    seo: {
      title: "Routine Maintenance — Oil, Tires, Brakes, HVAC | Akaal Auto Hub Saskatoon",
      description:
        "Oil and fluid changes, tire installation and balancing, brake service, HVAC and remote starters. By appointment in Saskatoon. Typical turnaround 2–4 hours.",
    },
  },
  {
    slug: "mechanical",
    name: "Repair & diagnostics",
    eyebrow: "02 — Mechanical",
    summary: "When something's wrong: find it, quote it, fix only what you approve.",
    intro:
      "Diagnostics start at a flat $110 fee, waived if we do the repair. You get the finding and a written estimate before any work begins, and nothing beyond the quote happens without your say-so.",
    items: [
      "Diagnostics — $110, waived when repaired with us",
      "Suspension repair",
      "Radiator and cooling system service",
      "Starter replacement",
      "Alternator repair and replacement",
    ],
    seo: {
      title: "Mechanical Repair & Diagnostics | Akaal Auto Hub Saskatoon",
      description:
        "Suspension, radiator, starter and alternator repair in Saskatoon. $110 diagnostic, waived on repair. Written estimate before any work — no surprises.",
    },
  },
  {
    slug: "performance",
    name: "Performance & fitment",
    eyebrow: "03 — Performance",
    summary: "Exhaust, lift and leveling kits, spacers and wheels — fitted properly.",
    intro:
      "Hardware upgrades for trucks and cars: exhaust systems, lift and leveling kits, wheel spacers and alloy wheels. Installed to spec so it drives the way it should.",
    items: [
      "Exhaust replacement",
      "Lift kits and leveling kits",
      "Wheel spacers",
      "Alloy wheels",
    ],
    seo: {
      title: "Exhaust, Lift Kits, Wheels & Fitment | Akaal Auto Hub Saskatoon",
      description:
        "Exhaust replacement, lift and leveling kits, wheel spacers and alloy wheel fitment in Saskatoon. Installed to spec, by appointment.",
    },
  },
  {
    slug: "detailing",
    name: "Detailing",
    eyebrow: "04 — Detailing",
    summary: "Interior, exterior, engine bay and underbody — cars, semis and RVs.",
    intro:
      "Full interior and exterior detailing for daily drivers, work trucks, semis and RVs, plus the protective work Saskatchewan roads demand: undercoating and rust proofing. For paint correction and ceramic coating as a specialty, see our sister shop Maple Auto Studio.",
    items: [
      "Interior and exterior detailing",
      "Engine bay detailing",
      "Headlight restoration",
      "Paint correction and sealant",
      "2-step polishing",
      "Trim dressing",
      "Undercarriage cleaning",
      "Undercoating and rust proofing",
      "Odour removal",
      "Headliner cleaning, stain removal and pet hair removal",
      "Wheel polish",
    ],
    alsoServes: ["Semi trucks", "RVs"],
    seo: {
      title: "Car, Truck, Semi & RV Detailing | Akaal Auto Hub Saskatoon",
      description:
        "Interior and exterior detailing, engine bay, headlight restoration, undercoating and rust proofing in Saskatoon. Cars, work trucks, semi trucks and RVs.",
    },
  },
];

export const serviceBySlug = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);

/** Fleet / commercial pitch (own route). Pulled from the detailing list. */
export const fleet = {
  eyebrow: "Fleet & commercial",
  name: "Semi truck and RV detailing",
  summary: "Cab, sleeper and exterior for working trucks; full interior and exterior for RVs.",
  items: [
    "Semi truck interior and exterior detailing",
    "RV detailing and wheel polish",
    "Engine bay detailing",
    "Undercarriage cleaning",
    "Undercoating and rust proofing",
  ],
  seo: {
    title: "Semi Truck & RV Detailing | Akaal Auto Hub Saskatoon",
    description:
      "Commercial detailing for semi trucks and RVs in Saskatoon — interior, exterior, engine bay, undercarriage, undercoating and rust proofing. By appointment.",
  },
} as const;
