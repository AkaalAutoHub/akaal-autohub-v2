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

const marketing = strings({ business, services, fleet, reviews, policy, policyFootnote, ticketStrip });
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
];

describe("claims", () => {
  it.each(BANNED.map((re) => [re]))("no marketing or legal copy matches %s", (re) => {
    expect([...marketing, ...legal].filter((s) => re.test(s))).toEqual([]);
  });
});

describe("pricing", () => {
  it("prints exactly one price figure: the $110 diagnostic on ledger row 01", () => {
    const figures = policy.filter((c) => c.figure);
    expect(figures.map((c) => [c.n, c.figure])).toEqual([["01", "$110.00"]]);
  });

  it("keeps dollar amounts out of every other marketing string", () => {
    const allowed = new Set([
      ...strings(policy.find((c) => c.n === "01")),
      policyFootnote, // $1,000 is the deposit threshold, not a price
    ]);
    const priced = marketing.filter((s) => /\$\s?\d/.test(s) && !allowed.has(s));
    expect(priced).toEqual([]);
  });

  it("has no price in the ticket strip", () => {
    expect(ticketStrip.filter((s) => /\$/.test(s))).toEqual([]);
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
