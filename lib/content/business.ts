/**
 * Single source of truth for NAP (name / address / phone), hours, policies and
 * external links. Every page, the footer, JSON-LD and the OG image read from here.
 * Values marked TODO(client) are pending confirmation and are rendered in their
 * "unconfirmed" state until replaced — never invent a value to fill them.
 */

export const business = {
  name: "Akaal AutoHub", // One word, per the owner (and the Google listing).
  legalName: "Akaal Autohub",
  domain: "akaalautohub.ca",
  url: "https://akaalautohub.ca",

  phone: {
    display: "(639) 637-0009",
    e164: "+16396370009",
  },
  email: "info@akaalautohub.ca",

  address: {
    unit: "Unit 10",
    street: "331 60th St E",
    city: "Saskatoon",
    region: "SK",
    postal: "S7K 8C8",
    country: "CA",
    /** One-line form used in the footer and contact page. */
    line: "Unit 10, 331 60th St E, Saskatoon, SK S7K 8C8",
    mapsQuery: "Unit 10, 331 60th St E, Saskatoon, SK S7K 8C8",
  },

  /** From the shop's Google Business Profile pin. */
  geo: { lat: 52.1870393, lng: -106.6636332 } as null | { lat: number; lng: number },

  /**
   * Weekly hours from the shop's Google Business Profile (checked 2026-11-16).
   * The owner asked for them in the footer and for Saturdays to be emphasized.
   * `open`/`close` are 24-hour "HH:MM" (schema.org format); null means closed.
   */
  hoursConfirmed: true,
  hours: [
    {
      days: "Mon–Fri",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      open: "09:30",
      close: "18:30",
    },
    { days: "Saturday", dayOfWeek: ["Saturday"], open: "10:00", close: "16:30" },
    { days: "Sunday", dayOfWeek: ["Sunday"], open: null, close: null },
  ] as ReadonlyArray<{
    days: string;
    dayOfWeek: ReadonlyArray<string>;
    open: string | null;
    close: string | null;
  }>,

  /** From the shop's own Terms of Service — verified, reusable copy. */
  policies: {
    byAppointment: true,
    afterHoursDropOff: "may be available — ask when booking",
    diagnosticFee: 110,
    /** Hourly labour rate, per the owner ("what's the shop rate — $110"). */
    shopRate: 110,
    diagnosticFeeWaivedOnRepair: true,
    depositThreshold: 1000,
    /** Owner's wording. Replaces the old "most jobs in 2–4 hours" claim, which the owner struck. */
    turnaround: "Quick turnarounds, even same-day repairs",
    quoteIsEstimateUntilInspected: true,
    noWorkBeyondQuoteWithoutAuthorization: true,
    finalPriceBeforeWork: true,
  },

  /** Google rating snapshot (2026-11-16: 5.0 from 107 reviews). Say "100+" so it doesn't go stale. */
  googleRating: { stars: "5.0", count: "100+" },

  // TODO(client): verify these are the business accounts, then flip
  // `socialConfirmed` to true. Omitted from JSON-LD `sameAs` until then.
  socialConfirmed: false,
  social: {
    facebook: "https://www.facebook.com/61584107726823/",
    instagram: null as null | string,
    /** Google Business Profile (Maps listing "AKAAL AUTOHUB"). */
    google: "https://maps.google.com/?cid=8854082902096425867" as null | string,
  },

  /** Sibling brand — same owner. Cross-linked from the detailing page. */
  sibling: {
    name: "Maple Auto Studio",
    url: "https://mapleauto.studio",
    what: "detailing, ceramic coating, paint correction and tint",
  },

  /** Booking is handled by GoHighLevel; the site's form posts into it. */
  crm: {
    provider: "GoHighLevel",
    responseWindow: "within 2 hours", // TODO(client): confirm this SLA is real
  },
} as const;

export type Business = typeof business;
