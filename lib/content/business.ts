/**
 * Single source of truth for NAP (name / address / phone), hours, policies and
 * external links. Every page, the footer, JSON-LD and the OG image read from here.
 * Values marked TODO(client) are pending confirmation and are rendered in their
 * "unconfirmed" state until replaced — never invent a value to fill them.
 */

export const business = {
  name: "Akaal Auto Hub",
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

  // TODO(client): confirm lat/lng for LocalBusiness JSON-LD `geo`. Omitted from
  // structured data while null.
  geo: null as null | { lat: number; lng: number },

  /**
   * Opening hours are NOT published anywhere on the current site.
   * TODO(client): replace `hours` with the confirmed weekly schedule and flip
   * `hoursConfirmed` to true. Until then the site says "by appointment — call to
   * book", which is what their Terms of Service actually state.
   */
  hoursConfirmed: false,
  hours: [] as ReadonlyArray<{
    days: string; // e.g. "Mon–Fri"
    open: string; // "08:00"
    close: string; // "18:00"
  }>,

  /** From the shop's own Terms of Service — verified, reusable copy. */
  policies: {
    byAppointment: true,
    afterHoursDropOff: "may be available — ask when booking",
    diagnosticFee: 110,
    diagnosticFeeWaivedOnRepair: true,
    depositThreshold: 1000,
    typicalTurnaround: "2–4 hours",
    quoteIsEstimateUntilInspected: true,
    noWorkBeyondQuoteWithoutAuthorization: true,
    finalPriceBeforeWork: true,
  },

  // TODO(client): verify these are the business accounts, then flip
  // `socialConfirmed` to true. Omitted from JSON-LD `sameAs` until then.
  socialConfirmed: false,
  social: {
    facebook: "https://www.facebook.com/61584107726823/",
    instagram: null as null | string,
    // TODO(client): Google Business Profile URL. The Reviews "All reviews on Google"
    // link renders once this is set.
    google: null as null | string,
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
