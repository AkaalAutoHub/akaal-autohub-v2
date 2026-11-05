/**
 * Home-page copy that isn't a service or a policy: hero, "why choose us",
 * how it works, and the FAQ. Every factual line traces to the shop's own
 * Terms of Service or service list (docs/research/content-inventory.md).
 */
import { business } from "./business";
import type { Faq } from "./services";

const { policies, address } = business;

export const hero = {
  eyebrow: `${address.city}, ${address.region} · ${address.street}`,
  /** Rendered one line per entry so the page-load reveal can stagger them. */
  headline: ["Cars, trucks,", "semis & RVs.", "One shop."],
  lead:
    "Repairs, tires and lift kits for cars and trucks, and detailing for everything up to semis and RVs. You get a clear quote before we start.",
  book: "Book an appointment",
} as const;

export type WhyPoint = { icon: "quote" | "truck" | "clock" | "sparkle"; title: string; body: string };

export const whyUs: { title: string; lead: string; points: ReadonlyArray<WhyPoint> } = {
  title: "Why Saskatoon drivers choose Akaal",
  lead: "An independent shop on 60th Street East that tells you the price first.",
  points: [
    {
      icon: "quote",
      title: "The price comes first",
      body: `A $${policies.diagnosticFee} diagnostic finds the problem, and it's waived if we do the repair the same visit. You get a written quote, and nothing extra is done without your OK.`,
    },
    {
      icon: "truck",
      title: "Cars to semis",
      body: "Daily drivers, pickups and work trucks in for repairs, and detailing for semis and RVs, all in one shop.",
    },
    {
      icon: "clock",
      title: "Back on the road fast",
      body: `Most jobs are done in ${policies.typicalTurnaround}. If parts change that, we tell you before you agree.`,
    },
    {
      icon: "sparkle",
      title: "Repair and detailing together",
      body: "Get the repair done and the vehicle cleaned up in the same visit, inside and out.",
    },
  ],
};

export type Step = { n: string; title: string; body: string };

export const howItWorks: { title: string; steps: ReadonlyArray<Step> } = {
  title: "Three simple steps.",
  steps: [
    {
      n: "Step 1",
      title: "Book or drop in",
      body: `Call, book online, or drop off your keys. After-hours drop-off ${policies.afterHoursDropOff}.`,
    },
    {
      n: "Step 2",
      title: "We find the problem",
      body: `A $${policies.diagnosticFee} diagnostic, waived if we do the repair the same visit. Then you get a written quote.`,
    },
    {
      n: "Step 3",
      title: "You approve, we fix it",
      body: `Nothing beyond the quote without your OK. Most jobs are done in ${policies.typicalTurnaround}.`,
    },
  ],
};

export const homeFaqs: ReadonlyArray<Faq> = [
  {
    q: "How much does a diagnostic cost?",
    a: `$${policies.diagnosticFee}. If we do the repair the same visit, the $${policies.diagnosticFee} is waived.`,
  },
  {
    q: "Will you do work I haven't approved?",
    a: "No. After we inspect your vehicle you get a written quote, and nothing beyond it is done without your OK.",
  },
  {
    q: "How long will my vehicle be in the shop?",
    a: `Most jobs are done in ${policies.typicalTurnaround}. If parts or the size of the job change that, we tell you before you agree.`,
  },
  {
    q: "Do I need an appointment?",
    a: "Yes, we work by appointment. Call us or book online and we'll confirm a time.",
  },
  {
    q: "Can I drop my vehicle off after hours?",
    a: `After-hours drop-off ${policies.afterHoursDropOff}.`,
  },
  {
    q: "Do you work on trucks, semis and RVs?",
    a: "We repair cars, pickups and work trucks, and we detail everything up to semis and RVs. Call us about your fleet.",
  },
  {
    q: "Do I need to pay a deposit?",
    a: `Quotes over $${policies.depositThreshold.toLocaleString("en-CA")} may need a deposit before work begins. Payment is due when the job is done, unless arranged in advance.`,
  },
  {
    q: "Where are you?",
    a: `${address.line}.`,
  },
];
