/**
 * Guard rails for the content rules in CLAUDE.md. The site sells honesty, so the
 * cheapest regression is a claim or a price creeping back in. These fail loudly
 * when that happens, wherever the change was made.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { formatPhone } from "../booking";
import { business } from "./business";
import { hero, homeFaqs, howItWorks, whyUs } from "./home";
import { privacy, terms } from "./legal";
import { policy, policyFootnote, policySource, ticketStrip } from "./policy";
import { reviews } from "./reviews";
import { fleet, services } from "./services";

/** Every string reachable from a value, so new fields are covered automatically. */
const strings = (value: unknown): string[] => {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
};

const marketing = strings({
  business,
  services,
  fleet,
  reviews,
  policy,
  policyFootnote,
  ticketStrip,
  hero,
  whyUs,
  howItWorks,
  homeFaqs,
});
const legal = strings({ privacy, terms });

// Claims from the old site that are cut until the client substantiates them in writing.
const BANNED = [
  /24\s*\/\s*7/i,
  /mobile app/i,
  /carbon[-\s]?neutral/i,
  /eco[-\s]?friendly/i,
  /biodegradable/i,
  /water recycling/i,
  /\b1,?000\+/,
  /\b50\+/,
  /\b99\s?%/,
  /100\s?% satisfaction/i,
  /one auto body/i,
  // Semis and RVs are verified for detailing only. Don't imply repairs until the owner confirms.
  /repair\w*\s+(?:for\s+|on\s+)?(?:semis?|semi[-\s]trucks?|rvs?)\b/i,
  /\b(?:semi[-\s]?trucks?|semis|rvs?)\s+repairs?\b/i,
];

describe("claims", () => {
  it.each(BANNED.map((re) => [re]))("no marketing or legal copy matches %s", (re) => {
    expect([...marketing, ...legal].filter((s) => re.test(s))).toEqual([]);
  });
});

// The shop publishes one price ($110 diagnostic) and one policy threshold
// ($1,000 deposit). Any other dollar amount is a price the client hasn't approved.
const ALLOWED_AMOUNTS = new Set(["$110", "$110.00", "$1,000"]);
const amountsIn = (text: string) => text.match(/\$\s?\d[\d,]*(?:\.\d{2})?/g) ?? [];

describe("pricing", () => {
  it("only ever prints the $110 diagnostic and the $1,000 deposit threshold", () => {
    const stray = marketing.flatMap(amountsIn).filter((a) => !ALLOWED_AMOUNTS.has(a));
    expect(stray).toEqual([]);
  });

  it("uses the same figure everywhere the diagnostic is mentioned", () => {
    expect(business.policies.diagnosticFee).toBe(110);
    expect(business.policies.depositThreshold).toBe(1000);
  });
});

describe("business facts", () => {
  it("keeps the displayed phone number in step with the dialled one", () => {
    expect(formatPhone(business.phone.e164)).toBe(business.phone.display);
  });

  it("publishes no hours until they are confirmed", () => {
    if (!business.hoursConfirmed) expect(business.hours).toEqual([]);
  });

  it("dates the Terms from the quoting policy's source", () => {
    expect(terms.updated).toBe(policySource.updated);
  });
});

describe("services", () => {
  it("has unique slugs", () => {
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  // Google cuts titles at roughly 600px (~60 characters) and descriptions near 160.
  it("gives every category items and SEO copy within search-result limits", () => {
    for (const s of services) {
      expect(s.items.length, s.slug).toBeGreaterThan(0);
      expect(s.seo.title.length, `${s.slug} title`).toBeLessThanOrEqual(65);
      expect(s.seo.description.length, `${s.slug} description`).toBeLessThanOrEqual(160);
    }
  });

  it("gives every service page a checklist and at least one FAQ", () => {
    for (const s of services) {
      expect(s.checklist.items.length, s.slug).toBeGreaterThan(0);
      expect(s.faqs.length, s.slug).toBeGreaterThan(0);
      for (const f of s.faqs) expect(f.a.trim().length, `${s.slug}: ${f.q}`).toBeGreaterThan(0);
    }
  });

  it("puts 'Saskatoon' in every service page's search title", () => {
    for (const s of services) expect(s.seo.title, s.slug).toMatch(/Saskatoon/);
  });
});

describe("home page", () => {
  it("answers every FAQ", () => {
    for (const f of homeFaqs) expect(f.a.trim().length, f.q).toBeGreaterThan(0);
  });
});

describe("reviews", () => {
  it("only ships complete, five-field reviews with unique ids", () => {
    const ids = reviews.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of reviews) {
      expect(r.quote.trim(), r.id).not.toMatch(/\.\.\.$|…$/);
    }
  });
});

// Source rules: facts live in lib/content, colours live in app/globals.css.
const ROOT = join(__dirname, "..", "..");
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const sources = ["app", "components"]
  .flatMap((d) => walk(join(ROOT, d)))
  .filter((f) => /\.(tsx?|css)$/.test(f) && !/\.test\.tsx?$/.test(f));
const rel = (f: string) => f.slice(ROOT.length + 1);

describe("source rules", () => {
  it("never hard-codes the phone number outside lib/content", () => {
    const hits = sources.filter((f) => /637[-.\s]?0009|6396370009/.test(readFileSync(f, "utf8")));
    expect(hits.map(rel)).toEqual([]);
  });

  it("keeps hex colours in app/globals.css (plus the documented exceptions)", () => {
    // ImageResponse and the theme-color meta tag cannot read CSS variables.
    const exceptions = new Set(["app/globals.css", "app/opengraph-image.tsx", "app/layout.tsx"]);
    const hex = /(?<![\w&/-])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})\b/i;
    const hits = sources
      .filter((f) => !exceptions.has(rel(f)))
      .filter((f) => hex.test(readFileSync(f, "utf8").replace(/["'`]#[a-z][\w-]*["'`]/gi, "")));
    expect(hits.map(rel)).toEqual([]);
  });

  it("uses no emoji", () => {
    // ©, ® and ™ are "pictographic" in Unicode but are ordinary text here.
    const emoji = /(?![\u00A9\u00AE\u2122])\p{Extended_Pictographic}/u;
    const hits = sources.filter((f) => emoji.test(readFileSync(f, "utf8")));
    expect(hits.map(rel)).toEqual([]);
  });
});
