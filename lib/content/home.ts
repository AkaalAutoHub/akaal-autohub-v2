/**
 * Home-page copy that isn't a service or a policy: hero, "why choose us",
 * how it works, and the FAQ. Facts trace to the shop's own Terms of Service,
 * its Google Business Profile (hours) or the owner's written notes (2026-11-16:
 * one-stop shop, quick/same-day turnarounds, open Saturdays, $110 shop rate).
 */
import { formatRange, saturdayHours } from "../hours";
import { business } from "./business";
import type { Faq } from "./services";

const { policies, address, hours } = business;

export const hero = {
  eyebrow: `${address.city}, ${address.region} · ${address.street}`,
  /** Rendered one line per entry so the page-load reveal can stagger them. */
  headline: ["Your one-stop", "auto shop in", "Saskatoon."],
  lead:
    "Engine work, transmission swaps, brakes, tires, lift kits and detailing, all under one roof. You get a clear quote before we start.",
  /** The owner's top ask: make Saturday opening impossible to miss. */
  saturday: saturdayHours ? `Open Saturdays · ${saturdayHours}` : "Open Saturdays",
  book: "Book an appointment",
} as const;

export type WhyPoint = { icon: "quote" | "wrench" | "clock" | "calendar"; title: string; body: string };

export const whyUs: { title: string; lead: string; points: ReadonlyArray<WhyPoint> } = {
  title: "Why Saskatoon drivers choose Akaal",
  lead: "An independent one-stop shop on 60th Street East that tells you the price first.",
  points: [
    {
      icon: "wrench",
      title: "One-stop shop",
      body: "Engine work, transmission swaps, brakes, tires, suspension, lift kits and detailing, all in one place.",
    },
    {
      icon: "quote",
      title: "The price comes first",
      body: `Our $${policies.diagnosticFee} diagnostic fee is waived if we fix it in the same visit. You get a written quote, and nothing extra is done without your OK.`,
    },
    {
      icon: "clock",
      title: "Quick turnarounds",
      body: "Even same-day repairs. If parts change the timing, we tell you before you agree.",
    },
    {
      icon: "calendar",
      title: "Open Saturdays",
      body: saturdayHours
        ? `We're open Saturdays, ${saturdayHours}, so you don't have to miss work to get your vehicle fixed.`
        : "We're open Saturdays, so you don't have to miss work to get your vehicle fixed.",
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
      body: `A $${policies.diagnosticFee} diagnostic, and the fee is waived if we fix it in the same visit. Then you get a written quote.`,
    },
    {
      n: "Step 3",
      title: "You approve, we fix it",
      body: `Nothing beyond the quote without your OK. ${policies.turnaround}.`,
    },
  ],
};

const weekHours = hours.map((h) => `${h.days} ${formatRange(h)}`).join(", ");

export const homeFaqs: ReadonlyArray<Faq> = [
  {
    q: "What's your shop rate?",
    a: `Our shop rate is $${policies.shopRate} an hour. You get a written quote before any work starts.`,
  },
  {
    q: "How much does a diagnostic cost?",
    a: `$${policies.diagnosticFee}, and the diagnostic fee is waived if we fix it in the same visit.`,
  },
  {
    q: "Are you open on Saturdays?",
    a: saturdayHours
      ? `Yes. We're open Saturdays ${saturdayHours}. Our full hours: ${weekHours}.`
      : "Yes, we're open Saturdays. Call us to confirm today's hours.",
  },
  {
    q: "Will you do work I haven't approved?",
    a: "No. After we inspect your vehicle you get a written quote, and nothing beyond it is done without your OK.",
  },
  {
    q: "How long will my vehicle be in the shop?",
    a: "We turn jobs around quickly, and many repairs are done the same day. If parts or the size of the job change that, we tell you before you agree.",
  },
  {
    q: "What can you work on?",
    a: "We're a one-stop shop: diagnostics, engine work, transmission swaps, brakes, tires and wheels, oil changes, suspension, heating and A/C, cooling, starters and alternators, exhaust, lift kits and detailing.",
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
    q: "Do I need to pay a deposit?",
    a: `Quotes over $${policies.depositThreshold.toLocaleString("en-CA")} may need a deposit before work begins. Payment is due when the job is done, unless arranged in advance.`,
  },
  {
    q: "Where are you?",
    a: `${address.line}.`,
  },
];
