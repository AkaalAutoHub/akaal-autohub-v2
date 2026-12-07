/**
 * Services, named the way people search for them (see
 * docs/research/saskatoon-competitors.md). Items come from the shop's own
 * service list on the old site, plus the owner's 2026-11-16 notes (engine work,
 * transmission swaps added; remote starters removed; brake pads and rotors named).
 * Warning signs are general automotive knowledge, not claims about the shop.
 * No prices except the $110 diagnostic and $110 shop rate (owner's figures).
 */

export type ServiceSlug =
  | "diagnostics"
  | "engine"
  | "transmission"
  | "brakes"
  | "tires-wheels"
  | "oil-fluids"
  | "suspension"
  | "wheel-alignment"
  | "heating-ac"
  | "cooling"
  | "starters-alternators"
  | "exhaust"
  | "lift-kits"
  | "detailing";

import { type Photo, photos } from "./photos";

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
  /** Caption for the photo slot until the client's photo arrives. */
  photo: string;
  /** Stock photo for the page until the shop's own arrives (see photos.ts). */
  image?: Photo;
  seo: { title: string; description: string };
  /**
   * false keeps the service out of the booking form. Bookings go to Maple's
   * admin, which names services from its own lib/brands.ts: add the slug there
   * before making a new service bookable.
   */
  bookable?: false;
};

const QUOTE_FIRST: Faq = {
  q: "Will you tell me the price first?",
  a: "Yes. After we inspect the vehicle you get a written quote, and nothing beyond it is done without your OK.",
};

export const services: ReadonlyArray<Service> = [
  {
    slug: "diagnostics",
    name: "Diagnostics",
    summary: "$110 to find the problem. Fee waived if we fix it in the same visit.",
    intro:
      "Warning light on, a new noise, or something just feels off? A diagnostic finds the real cause, so you know exactly what you're paying for before any repair.",
    items: [
      "Full diagnostic for $110",
      "Diagnostic fee waived if we fix it in the same visit",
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
        a: "$110, and the diagnostic fee is waived if we fix it in the same visit.",
      },
      {
        q: "What happens after the diagnostic?",
        a: "We tell you what we found and give you a written quote. You decide. Nothing extra is done without your OK.",
      },
    ],
    photo: "Lift 1 — diagnostics",
    seo: {
      title: "Car Diagnostics in Saskatoon | Akaal AutoHub",
      description:
        "$110 diagnostic, and the fee is waived if we fix it in the same visit. Find the real problem first, then get a written quote. Saskatoon, SK.",
    },
  },
  {
    slug: "engine",
    name: "Engine work",
    summary: "Engine trouble diagnosed and repaired, with the price up front.",
    intro:
      "Check-engine light, rough running, a knock or a loss of power? We find the cause and quote the repair before we start.",
    items: ["Engine repair", "Check-engine light diagnosis", "Written quote before any work"],
    checklist: {
      title: "Signs your engine needs a look",
      items: [
        "The check-engine light is on",
        "Rough idle, misfires or stalling",
        "Knocking or ticking noises",
        "A loss of power",
        "Oil or coolant leaks",
      ],
    },
    faqs: [
      {
        q: "Is it safe to drive with the check-engine light on?",
        a: "If it's flashing, stop driving and call us, because that usually means a misfire that can cause damage. If it's steady, book a diagnostic soon so a small problem doesn't become a big one.",
      },
      QUOTE_FIRST,
    ],
    photo: "Bay 1 — engine",
    image: photos.tools,
    seo: {
      title: "Engine Repair in Saskatoon | Akaal AutoHub",
      description:
        "Engine diagnosis and repair in Saskatoon. $110 diagnostic, waived if we fix it in the same visit. Written quote before any work.",
    },
  },
  {
    slug: "transmission",
    name: "Transmission swaps",
    summary: "Transmission swaps, quoted in writing before we start.",
    intro:
      "When a transmission is past saving, a swap gets you back on the road. We diagnose it first, then quote the swap before any work starts.",
    items: ["Transmission swaps", "Transmission diagnosis", "Written quote before any work"],
    checklist: {
      title: "Signs of transmission trouble",
      items: [
        "Slipping or delayed shifts",
        "Grinding or clunking when it shifts",
        "A burning smell or leaking fluid",
        "A transmission warning light",
      ],
    },
    faqs: [
      {
        q: "Do I need a new transmission?",
        a: "Not always. A diagnostic tells you what's wrong first. If a swap is the right fix, you get a written quote before we start.",
      },
      QUOTE_FIRST,
    ],
    photo: "Bay 2 — transmission",
    seo: {
      title: "Transmission Swaps in Saskatoon | Akaal AutoHub",
      description:
        "Transmission swaps in Saskatoon. We diagnose first, then quote the swap in writing before any work starts. Book online or call.",
    },
  },
  {
    slug: "brakes",
    name: "Brakes",
    summary: "Brake pads and rotors replaced, with the price up front.",
    intro:
      "Squealing, grinding or a soft pedal? We check your brake pads and rotors, show you the quote, and replace only what your brakes actually need.",
    items: ["Brake pad replacement", "Brake rotor replacement", "Brake checks as part of a diagnostic"],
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
      {
        q: "Do I need new rotors with my brake pads?",
        a: "Not always. We check the rotors when we replace your pads, and only quote new rotors if they need it.",
      },
    ],
    photo: "Lift 2 — brakes",
    seo: {
      title: "Brake Repair in Saskatoon | Akaal AutoHub",
      description:
        "Brake pad and rotor replacement in Saskatoon. Written quote before any work, with quick turnarounds. Book online or call.",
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
        q: "Do you do seasonal tire changeovers?",
        a: "Yes. Book a time and we'll install and balance your tires.",
      },
      QUOTE_FIRST,
    ],
    photo: "Lift 2 — tires",
    image: photos.tire,
    seo: {
      title: "Tires & Wheel Balancing in Saskatoon | Akaal AutoHub",
      description:
        "Tire sales and installation, wheel balancing, alloy wheels and spacers in Saskatoon. Book online or call today.",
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
        a: "We turn jobs around quickly, often the same day, depending on how busy the shop is and what else the vehicle needs.",
      },
    ],
    photo: "Bay 1 — oil change",
    seo: {
      title: "Oil Changes in Saskatoon | Akaal AutoHub",
      description:
        "Oil and fluid changes in Saskatoon, by appointment, with quick turnarounds and a clear quote before we start. Book or call.",
    },
  },
  {
    slug: "suspension",
    name: "Suspension & wheel alignment",
    summary: "Suspension repairs and wheel alignments for a smoother, straighter ride.",
    intro:
      "Saskatoon roads are hard on suspension and alignment. If your ride feels rough or bouncy, or the vehicle pulls to one side, we'll find the cause and quote the repair before we start.",
    items: ["Suspension repair", "Wheel alignment", "Suspension work for cars and trucks"],
    checklist: {
      title: "Signs your suspension or alignment needs attention",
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
      {
        q: "Do you do wheel alignments?",
        a: "Yes. We align the wheels on their own or after suspension and steering work, which is when an alignment is usually needed.",
      },
      QUOTE_FIRST,
    ],
    photo: "Lift 1 — suspension",
    seo: {
      title: "Suspension & Wheel Alignment in Saskatoon | Akaal AutoHub",
      description:
        "Suspension repair and wheel alignment for cars, SUVs and pickups in Saskatoon. We inspect first and quote before any work. Book online or call.",
    },
  },
  {
    slug: "wheel-alignment",
    name: "Wheel alignment",
    summary: "Wheel alignments for cars, SUVs and pickups, on their own or after suspension work.",
    intro:
      "Pulling to one side, a crooked steering wheel or tires wearing on one edge usually point to alignment. We check it, give you a written quote, and set it straight.",
    items: [
      "Wheel alignment",
      "Alignment after suspension and steering work",
      "Alignment checks for cars, SUVs and pickups",
    ],
    checklist: {
      title: "Signs your alignment needs attention",
      items: [
        "The vehicle pulls or drifts on a straight road",
        "The steering wheel sits off-center when you drive straight",
        "Tires wearing on the inside or outside edge",
        "You hit a hard pothole or curb",
        "New suspension or steering parts were just installed",
      ],
    },
    faqs: [
      {
        q: "How do I know if I need an alignment?",
        a: "If the vehicle pulls, the steering wheel isn't straight, or your tires are wearing on one edge, bring it in. We'll check the alignment and tell you what it needs before any work starts.",
      },
      {
        q: "Should I get an alignment with new tires?",
        a: "It's worth checking. A vehicle that's out of alignment wears new tires unevenly, so ask for an alignment check when you book your tires.",
      },
      {
        q: "Do I need an alignment after suspension work?",
        a: "Usually, yes. Replacing suspension or steering parts changes the angles, so we align the wheels after that work.",
      },
      QUOTE_FIRST,
    ],
    photo: "Wheel alignment",
    image: photos.tire,
    seo: {
      title: "Wheel Alignment in Saskatoon | Akaal AutoHub",
      description:
        "Wheel alignment in Saskatoon for cars, SUVs and pickups. We check it first and give you a written quote before any work. Book online or call.",
    },
    bookable: false,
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
        a: "Yes. Book a diagnostic and we'll find the cause and quote the repair. Many repairs are done the same day, depending on parts.",
      },
      QUOTE_FIRST,
    ],
    photo: "Bay 1 — HVAC",
    seo: {
      title: "Heating & A/C Repair in Saskatoon | Akaal AutoHub",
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
      title: "Radiator & Cooling Repair in Saskatoon | Akaal AutoHub",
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
      title: "Starter & Alternator Repair in Saskatoon | Akaal AutoHub",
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
    image: photos.sparks,
    seo: {
      title: "Exhaust Replacement in Saskatoon | Akaal AutoHub",
      description:
        "Exhaust replacement for cars, SUVs and pickups in Saskatoon, with a clear quote before we start. Book online or call.",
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
      title: "Lift & Levelling Kits in Saskatoon | Akaal AutoHub",
      description:
        "Lift kit and levelling kit installation for pickups and trucks in Saskatoon, plus wheel spacers. Written quote before we start.",
    },
  },
  {
    slug: "detailing",
    name: "Detailing",
    summary: "Interior and exterior detailing, plus undercoating and rust proofing.",
    intro:
      "Full interior and exterior detailing, plus undercoating and rust proofing for Saskatchewan roads. For ceramic coating as a specialty, see our sister shop Maple Auto Studio.",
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
    ],
    checklist: {
      title: "Popular for",
      items: [
        "Getting a vehicle ready to sell or trade in",
        "A spring clean-up after winter salt",
        "Freshening up while it's in for a repair",
      ],
    },
    faqs: [
      {
        q: "Can you detail my vehicle while it's in for repairs?",
        a: "Yes. Ask when you book and we'll do the repair and the detailing in the same visit.",
      },
      {
        q: "Do you do paint correction?",
        a: "Yes: paint correction and sealant, and 2-step polishing. For ceramic coating, our sister shop Maple Auto Studio specializes in it.",
      },
    ],
    photo: "Detail bay",
    seo: {
      title: "Car Detailing in Saskatoon | Akaal AutoHub",
      description:
        "Interior and exterior detailing, engine bay, headlight restoration, undercoating and rust proofing in Saskatoon. Book online or call.",
    },
  },
];

export const serviceBySlug = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);
