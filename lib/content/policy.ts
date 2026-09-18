/**
 * The quoting policy — the five clauses that make up "How we quote".
 * Every line is taken from the shop's own Terms of Service (§2 Quotes & Pricing,
 * §3 Appointments & Scheduling, last updated 2026-06-30). This is the only place
 * on the site a price figure appears, and it appears once: the $110 diagnostic.
 *
 * TODO(client): confirm the § numbers against public/terms.html before release.
 */

export type PolicyClause = {
  /** Two-digit ledger number, rendered in Archivo wdth 116. */
  n: "01" | "02" | "03" | "04" | "05";
  title: string;
  body: string;
  /** Row 01 only: the same clause without the figure, for condensed ledgers on inner pages (MASTER §12: only the home ledger carries $110). */
  bodyCondensed?: string;
  /** Citation chip, e.g. "TERMS §2". */
  cite: string;
  /** Static mono value column. Row 01 uses `figure` + `figureLabel` instead. */
  value: string;
  /** Row 01 only: the figure that gets struck through. */
  figure?: string;
  /** Row 01 only: written beside the struck figure. */
  figureLabel?: string;
};

export const policySource = {
  label: "SOURCE: TERMS OF SERVICE §2–3",
  updated: "2026-06-30",
  href: "/terms#quotes",
} as const;

export const policy: ReadonlyArray<PolicyClause> = [
  {
    n: "01",
    title: "Diagnostic",
    body:
      "We charge $110 to find the fault. If you have us fix it in the same visit, that $110 comes off — you don't pay to be told and then pay again.",
    bodyCondensed:
      "We charge a diagnostic fee to find the fault. If you have us fix it in the same visit, that fee comes off — you don't pay to be told and then pay again.",
    cite: "TERMS §2",
    value: "WAIVED ON REPAIR",
    figure: "$110.00",
    figureLabel: "waived on repair",
  },
  {
    n: "02",
    title: "Estimate",
    body:
      "A quote by phone, text or the booking form is an estimate. We confirm it in writing once we've physically inspected the vehicle.",
    cite: "TERMS §2",
    value: "ESTIMATE UNTIL INSPECTED",
  },
  {
    n: "03",
    title: "Authorization",
    body:
      "If we find something the quote didn't cover, we stop and ask. No extra work goes on the invoice without you authorizing it.",
    cite: "TERMS §3",
    value: "YOUR SAY-SO REQUIRED",
  },
  {
    n: "04",
    title: "Final price",
    body:
      "You see the final number before a tool is picked up. What you approve is what you pay.",
    cite: "TERMS §3",
    value: "PRICE BEFORE WORK",
  },
  {
    n: "05",
    title: "Turnaround",
    body:
      "Most jobs are done in two to four hours. If parts change that, we tell you before you agree, not after.",
    cite: "TERMS §3",
    value: "TYPICAL 2–4 H",
  },
];

/** Footnote under the ledger. The $1,000 figure is a policy threshold, not a price. */
export const policyFootnote =
  "Quotes over $1,000 may require a deposit. Payment is due on completion unless arranged in advance.";

/** Ticket strip items (hero + inner-page heroes). No figure appears here. */
export const ticketStrip = [
  "DIAGNOSTIC WAIVED ON REPAIR",
  "ESTIMATE IN WRITING BEFORE WORK",
  "NOTHING BEYOND THE QUOTE WITHOUT YOUR OK",
  "TYPICAL 2–4 H",
  "UNIT 10, 331 60TH ST E",
] as const;

/** Indices of `ticketStrip` shown on phones (<768). */
export const ticketStripPhone = [0, 1, 3] as const;
