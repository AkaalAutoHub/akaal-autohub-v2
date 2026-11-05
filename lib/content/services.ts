/**
 * Services, named the way people search for them (see
 * docs/research/saskatoon-competitors.md). Every item in `items` comes from the
 * shop's own service list on the old site; nothing here is invented. Warning
 * signs are general automotive knowledge, not claims about the shop.
 * No prices except the $110 diagnostic (client decision).
 */

export type ServiceSlug =
  | "diagnostics"
  | "brakes"
  | "tires-wheels"
  | "oil-fluids"
  | "suspension"
  | "heating-ac"
  | "cooling"
  | "starters-alternators"
  | "exhaust"
  | "lift-kits"
  | "remote-starters"
  | "detailing";

export type Faq = { q: string; a: string };

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** One line for the services grid and the nav. */
  summary: string;
  /** Two sentences for the top of the service page. */
  intro: string;
  /** What the shop does under this service (verified). */
  items: ReadonlyArray<string>;
  /** "Signs it needs attention", or a "why owners do it" list for upgrades. */
  checklist: { title: string; items: ReadonlyArray<string> };
  faqs: ReadonlyArray<Faq>;
  /** Vehicle types served beyond cars and pickups. */
  alsoServes?: ReadonlyArray<string>;
  /** Caption for the photo slot until the client's photo arrives. */
  photo: string;
  seo: { title: string; description: string };
};

const QUOTE_FIRST: Faq = {
  q: "Will you tell me the price first?",
  a: "Yes. After we inspect the vehicle you get a written quote, and nothing beyond it is done without your OK.",
};

export const services: ReadonlyArray<Service> = [
  {
    slug: "diagnostics",
    name: "Diagnostics",
    summary: "$110 to find the problem, waived if we fix it the same visit.",
    intro:
      "Warning light on, a new noise, or something just feels off? A diagnostic finds the real cause, so you know exactly what you're paying for before any repair.",
    items: [
      "Full diagnostic for $110",
      "Fee waived when we do the repair the same visit",
      "Written quote before any work",
    ],
    checklist: {
      title: "Signs it needs a look",
      items: [
        "A warning light on the dash",
        "A new noise, smell or vibration",
        "The vehicle doesn't drive the way it used to",
      ],
    },
    faqs: [
      {
        q: "How much is a diagnostic?",
        a: "$110. If you have us do the repair the same visit, the $110 is waived.",
      },
      {
        q: "What happens after the diagnostic?",
        a: "We tell you what we found and give you a written quote. You decide. Nothing extra is done without your OK.",
      },
    ],
    photo: "Lift 1 — diagnostics",
    seo: {
      title: "Car Diagnostics in Saskatoon | Akaal Auto Hub",
      description:
        "$110 diagnostic, waived when we do the repair the same visit. Find the real problem first, then get a written quote. Saskatoon, SK.",
    },
  },
  {
    slug: "brakes",
    name: "Brakes",
    summary: "Brake pads and rotors replaced and checked, done right.",
    intro:
      "Squealing, grinding or a soft pedal? We find out why, show you the quote, and replace only what your brakes actually need.",
    items: ["Brake pad replacement", "Rotor replacement", "Brake checks as part of a diagnostic"],
    checklist: {
      title: "Signs your brakes need attention",
      items: [
        "Squealing or grinding when you brake",
        "A soft or spongy pedal",
        "The vehicle pulls to one side when braking",
        "Vibration through the pedal or steering wheel",
        "A brake warning light on the dash",
      ],
    },
    faqs: [
      {
        q: "How do I know if I need new brakes?",
        a: "If you hear squealing or grinding, the pedal feels soft, or the vehicle pulls when you brake, bring it in. We'll check it and tell you what it needs before any work starts.",
      },
      QUOTE_FIRST,
    ],
    photo: "Lift 2 — brakes",
    seo: {
      title: "Brake Repair in Saskatoon | Akaal Auto Hub",
      description:
        "Brake pad and rotor replacement in Saskatoon. Written quote before any work, and most jobs are done in 2–4 hours. Book online or call.",
    },
  },
  {
    slug: "tires-wheels",
    name: "Tires & wheels",
    summary: "Tire sales, installation and balancing, plus alloy wheels and spacers.",
    intro:
      "New tires, a seasonal changeover or a vibration at highway speed: we install and balance tires and fit wheels for cars and trucks.",
    items: ["Tire sales and installation", "Wheel balancing", "Alloy wheels", "Wheel spacers"],
    checklist: {
      title: "Signs it's time",
      items: [
        "Tread worn low, or wearing unevenly",
        "Vibration at highway speeds",
        "A tire that keeps losing air",
        "Time for your seasonal changeover",
      ],
    },
    faqs: [
      {
        q: "Do you work on trucks?",
        a: "Yes. Tires, wheels and spacers for cars, pickups and work trucks.",
      },
      QUOTE_FIRST,
    ],
    photo: "Lift 2 — tires",
    seo: {
      title: "Tires & Wheel Balancing in Saskatoon | Akaal Auto Hub",
      description:
        "Tire sales and installation, wheel balancing, alloy wheels and spacers in Saskatoon, for cars, pickups and work trucks. Book or call today.",
    },
  },
  {
    slug: "oil-fluids",
    name: "Oil & fluid changes",
    summary: "Regular oil and fluid changes to keep your vehicle running smoothly.",
    intro:
      "Regular oil and fluid changes are the cheapest way to avoid bigger repairs. Book one in and we'll get you back on the road quickly.",
    items: ["Oil changes", "Fluid changes"],
    checklist: {
      title: "Signs it's due",
      items: [
        "Your oil change reminder is on",
        "Oil looks dark or low on the dipstick",
        "It's been a while since your last service",
      ],
    },
    faqs: [
      {
        q: "How often should I change my oil?",
        a: "It depends on the vehicle and how you drive, so check your owner's manual. If you're not sure, call us and we'll tell you what yours needs.",
      },
      {
        q: "How long does it take?",
        a: "Most jobs are done in 2–4 hours, depending on how busy the shop is and what else the vehicle needs.",
      },
    ],
    photo: "Bay 1 — oil change",
    seo: {
      title: "Oil Changes in Saskatoon | Akaal Auto Hub",
      description:
        "Oil and fluid changes in Saskatoon, by appointment. Most jobs are done in 2–4 hours, with a clear quote before we start. Book or call.",
    },
  },
  {
    slug: "suspension",
    name: "Suspension",
    summary: "Suspension repairs for a smoother, safer ride.",
    intro:
      "Saskatoon roads are hard on suspension. If your ride feels rough, bouncy or noisy, we'll find the worn parts and quote the repair before we start.",
    items: ["Suspension repair", "Suspension work for cars and trucks"],
    checklist: {
      title: "Signs your suspension needs attention",
      items: [
        "Clunking over bumps",
        "A bouncy or rough ride",
        "The vehicle pulls or drifts",
        "Tires wearing unevenly",
      ],
    },
    faqs: [
      {
        q: "Is it safe to drive with worn suspension?",
        a: "Worn suspension affects steering and braking, so it's worth getting checked soon. Bring it in and we'll tell you what we find before anything is replaced.",
      },
      QUOTE_FIRST,
    ],
    photo: "Lift 1 — suspension",
    seo: {
      title: "Suspension Repair in Saskatoon | Akaal Auto Hub",
      description:
        "Suspension repair for cars, pickups and work trucks in Saskatoon. We inspect first and quote before any work. Book online or call.",
    },
  },
  {
    slug: "heating-ac",
    name: "Heating & A/C",
    summary: "Heat that works in January, A/C that works in July.",
    intro:
      "From a heater blowing cold to A/C that's lost its chill, we diagnose and repair your vehicle's heating and air-conditioning system.",
    items: ["Heating system repair", "Air-conditioning repair", "HVAC diagnostics"],
    checklist: {
      title: "Signs it needs a look",
      items: [
        "The heater blows cold air",
        "The A/C isn't cooling",
        "Weak airflow from the vents",
        "A strange smell from the vents",
      ],
    },
    faqs: [
      {
        q: "Can you fix my heater before winter?",
        a: "Yes. Book a diagnostic and we'll find the cause and quote the repair. Most jobs are done in 2–4 hours, depending on parts.",
      },
      QUOTE_FIRST,
    ],
    photo: "Bay 1 — HVAC",
    seo: {
      title: "Heating & A/C Repair in Saskatoon | Akaal Auto Hub",
      description:
        "Car and truck heating and air-conditioning repair in Saskatoon. Diagnostic first, written quote before any work. Book online or call.",
    },
  },
  {
    slug: "cooling",
    name: "Radiator & cooling",
    summary: "Radiator service to stop overheating before it starts.",
    intro:
      "An overheating engine can do serious damage. We check your cooling system and service the radiator so it keeps your engine at the right temperature.",
    items: ["Radiator service", "Cooling system checks as part of a diagnostic"],
    checklist: {
      title: "Signs it needs attention",
      items: [
        "The temperature gauge runs hot",
        "Coolant leaking under the vehicle",
        "Steam from under the hood",
        "A low-coolant warning",
      ],
    },
    faqs: [
      {
        q: "What should I do if my engine is overheating?",
        a: "Pull over safely and turn the engine off, because driving while it overheats can cause expensive damage. Then call us to book it in.",
      },
      QUOTE_FIRST,
    ],
    photo: "Bay 1 — cooling",
    seo: {
      title: "Radiator & Cooling Repair in Saskatoon | Akaal Auto Hub",
      description:
        "Radiator service and cooling system checks in Saskatoon. Stop overheating before it causes damage. Written quote before any work.",
    },
  },
  {
    slug: "starters-alternators",
    name: "Starters & alternators",
    summary: "Won't start, or the battery keeps dying? We find out why.",
    intro:
      "A vehicle that won't start isn't always a dead battery. We find the real cause, then replace the starter or repair or replace the alternator.",
    items: ["Starter replacement", "Alternator repair and replacement"],
    checklist: {
      title: "Signs of trouble",
      items: [
        "Clicking when you turn the key",
        "The engine cranks slowly",
        "A battery warning light",
        "Dim or flickering lights",
      ],
    },
    faqs: [
      {
        q: "Is it my battery or my alternator?",
        a: "It can be hard to tell, because a weak alternator can drain a good battery. A diagnostic finds the real cause, so you only pay for the part you need.",
      },
      QUOTE_FIRST,
    ],
    photo: "Bay 1 — electrical",
    seo: {
      title: "Starter & Alternator Repair in Saskatoon | Akaal Auto Hub",
      description:
        "Starter replacement and alternator repair in Saskatoon. We find the real cause first, so you only replace what failed. Book or call.",
    },
  },
  {
    slug: "exhaust",
    name: "Exhaust",
    summary: "Exhaust replacement for cars and trucks.",
    intro:
      "A loud, rattling or leaking exhaust is more than noise. We replace worn exhaust parts and complete systems on cars and trucks.",
    items: ["Exhaust replacement"],
    checklist: {
      title: "Signs it needs attention",
      items: [
        "The engine sounds louder than usual",
        "Rattling under the vehicle",
        "An exhaust smell inside the cab",
      ],
    },
    faqs: [
      {
        q: "Can you replace my whole exhaust?",
        a: "Yes. Tell us what you're after and we'll quote it before we start.",
      },
      QUOTE_FIRST,
    ],
    photo: "Bay 2 — exhaust",
    seo: {
      title: "Exhaust Replacement in Saskatoon | Akaal Auto Hub",
      description:
        "Exhaust replacement for cars, pickups and work trucks in Saskatoon, with a clear quote before we start. Book online or call.",
    },
  },
  {
    slug: "lift-kits",
    name: "Lift & levelling kits",
    summary: "Lift and levelling kits fitted properly on your truck.",
    intro:
      "Want more clearance or a level stance? We install lift kits and levelling kits on pickups and trucks, and fit wheel spacers to match.",
    items: ["Lift kit installation", "Levelling kit installation", "Wheel spacers"],
    checklist: {
      title: "Why owners do it",
      items: ["More ground clearance", "Room for bigger tires", "A level stance, front to back"],
    },
    faqs: [
      {
        q: "How long does a lift kit install take?",
        a: "It depends on the kit and the truck. We'll give you a time and a written quote before we start.",
      },
      QUOTE_FIRST,
    ],
    photo: "Bay 2 — lift kit",
    seo: {
      title: "Lift & Levelling Kits in Saskatoon | Akaal Auto Hub",
      description:
        "Lift kit and levelling kit installation for pickups and trucks in Saskatoon, plus wheel spacers. Written quote before we start.",
    },
  },
  {
    slug: "remote-starters",
    name: "Remote starters",
    summary: "A warm vehicle on cold Saskatoon mornings.",
    intro:
      "A remote starter means a warm cab and clear windows before you head out. We install remote starters on cars and trucks.",
    items: ["Remote starter installation"],
    checklist: {
      title: "Why get one",
      items: [
        "Warm up the engine and cab before you leave",
        "Clear, defrosted windows on cold mornings",
      ],
    },
    faqs: [
      {
        q: "Can you install a remote starter on my vehicle?",
        a: "Most cars and trucks can take one. Call or book with your year, make and model, and we'll confirm and quote it.",
      },
    ],
    photo: "Bay 1 — remote starter",
    seo: {
      title: "Remote Starter Installation in Saskatoon | Akaal Auto Hub",
      description:
        "Remote starter installation for cars and trucks in Saskatoon. Warm up before you head out. Call or book online for a quote.",
    },
  },
  {
    slug: "detailing",
    name: "Detailing",
    summary: "Interior and exterior detailing for cars, trucks, semis and RVs.",
    intro:
      "Full interior and exterior detailing for daily drivers, work trucks, semis and RVs, plus undercoating and rust proofing for Saskatchewan roads. For ceramic coating as a specialty, see our sister shop Maple Auto Studio.",
    items: [
      "Interior and exterior detailing",
      "Semi truck detailing",
      "RV detailing and wheel polish",
      "Engine bay detailing",
      "Headlight restoration",
      "Paint correction and sealant",
      "2-step polishing",
      "Trim dressing",
      "Undercarriage cleaning",
      "Undercoating and rust proofing",
      "Odour removal",
      "Headliner cleaning, stain removal and pet hair removal",
    ],
    checklist: {
      title: "Popular for",
      items: [
        "Getting a vehicle ready to sell or trade in",
        "A spring clean-up after winter salt",
        "Work trucks, semis and RVs",
      ],
    },
    faqs: [
      {
        q: "Do you detail semis and RVs?",
        a: "Yes. Semi truck detailing, and RV detailing with wheel polish.",
      },
      {
        q: "Do you do paint correction?",
        a: "Yes: paint correction and sealant, and 2-step polishing. For ceramic coating, our sister shop Maple Auto Studio specializes in it.",
      },
    ],
    alsoServes: ["Semi trucks", "RVs"],
    photo: "Detail bay",
    seo: {
      title: "Car, Truck, Semi & RV Detailing in Saskatoon | Akaal Auto Hub",
      description:
        "Interior and exterior detailing, engine bay, headlight restoration, undercoating and rust proofing in Saskatoon. Cars, trucks, semis and RVs.",
    },
  },
];

export const serviceBySlug = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);

/** Trucks, semis and RVs (own route). Items are the verified detailing work. */
export const fleet = {
  eyebrow: "Trucks, semis & RVs",
  name: "Semi truck and RV detailing",
  summary: "Detailing for working trucks, semis and RVs, inside and out.",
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
      "Detailing for semi trucks and RVs in Saskatoon: interior, exterior, engine bay, undercarriage, undercoating and rust proofing. By appointment.",
  },
} as const;
