# Akaal Auto Hub v2 — Design Spec

Status: approved in conversation 2026-09-17 · Owner: Khushdeep Singh

> **Superseded in part (2026-11-04)** by `2026-11-04-pit-stop-redesign-design.md`:
> brand, design system, home layout and service structure. Content honesty rules,
> booking via GoHighLevel, legal pages and the engineering stack still apply.
Research: `docs/research/content-inventory.md`, `docs/research/maple-reference.md`

## 1. What this is

A ground-up rebuild of akaalautohub.ca as a marketing site for an independent auto
repair shop in Saskatoon, SK. Same owner as Maple Auto Studio (mapleauto.studio);
this site is Maple's **sibling brand** — same engineering conventions and quality
bar, its own visual identity.

The current site (Vite SPA, emoji icons, unverified claims, no SSR) is replaced.
It stays live until the rebuild is signed off; cutover is a DNS change on Vercel.

## 2. Decisions (locked)

| Decision | Choice | Why |
|---|---|---|
| Brand relation to Maple | **Sibling** — shared token architecture, rhythm, motion, RSC patterns; different palette, display face, imagery | Same owner, overlapping customers; must read as a pair, never be confused |
| Booking | **GoHighLevel stays.** Site is marketing-only; `/book` form posts into GHL | Working process, trained staff, SMS automation already live |
| Detailing overlap with Maple | **Akaal keeps its full detailing list** | Client's call. Mitigate by differentiating copy angle: Akaal = detailing alongside service work; Maple = specialist finish |
| Pricing | **None published.** Only the $110 diagnostic (waived on repair) from Terms | Client not ready; transparency policy carries the trust load instead |
| Framework | Next.js 16 App Router, TS, Tailwind v4, framer-motion, lucide-react, RHF+Zod | Maple parity; SSG for local SEO |
| Hosting | Vercel Hobby (already hosts both sites) | $0 |
| Repo | New app in `/Users/khusdeepsingh/docs/AkaalAutoHub-v2`; GitHub + deploy later | Build locally first |
| Claims | Every unsubstantiated claim is cut until the client signs off in writing | Bill C-59 greenwashing exposure; "mobile app" is false |

## 3. Positioning

Maple sells desire. Akaal sells **not getting ripped off.**

The centerpiece is the shop's own quoting policy, currently buried in Terms §2–3:
$110 diagnostic waived on repair · quotes are estimates until physical inspection ·
no work beyond the quote without authorization · final price before any work ·
typical turnaround 2–4 hours. This becomes a first-class homepage section
("How we quote") and does the work that pricing would have done.

Secondary audiences: fleet/commercial (semi truck + RV detailing) — own route.

## 4. Brand direction

| | Maple Auto Studio | Akaal Auto Hub |
|---|---|---|
| Feel | Cool clinical-luxury | **Warm industrial workshop** |
| Surface | Cool slate `#0f1418` | Warm graphite (exact values from design-system/MASTER.md) |
| Accent | Oxblood `#b8332e` | **Tungsten amber family — not red** |
| Display | Hanken Grotesk | Distinct grotesque with mechanical character (Archivo is the leading candidate) |
| Body | IBM Plex Sans | **IBM Plex Sans** — shared, the family tie |
| Mono | IBM Plex Mono | **IBM Plex Mono** — shared |
| Imagery | Studio finish, macro paint | Bays, hands, tools, real vehicles (client photos incoming) |

Dark is default; light mode opts in via `<html class="light">`, same as Maple.
The full token set, type scale, radii, motion and per-section layout live in
`design-system/MASTER.md` (produced by the design-exploration pass; source of truth
for all UI work).

Anti-AI-slop rules adopted verbatim from Maple's CLAUDE.md: no Inter/Geist/Roboto/
Poppins/Open Sans; no emoji icons; no three-equal-card grids as a whole section; no
centered-headline + two-pill-buttons + gradient-blob hero; no `text-muted-foreground`
everywhere; no `rounded-xl` everywhere; no default shadcn theming.

## 5. Routes

```
/                    home
/services            index — 4 categories, varied scale
/services/[slug]     one page per category, SSG via generateStaticParams
/fleet               semi truck + RV detailing — B2B pitch
/about               the shop and the people (fixes current dead nav anchor)
/contact             hours, map, directions, tap-to-call
/book                booking form → GoHighLevel
/privacy  /terms     ported from current site, corrected
sitemap.xml · robots.txt · opengraph-image · JSON-LD (AutoRepair + LocalBusiness)
```

Home section order: Hero → How we quote → Services → Process → Fleet band →
Reviews → Visit (hours, map) → CTA band → Footer.

Service slugs: `maintenance` (was "Basic"), `mechanical`, `performance` (was
"Aesthetic" — exhaust, lift kits, spacers, wheels), `detailing`. Category copy
rewritten to remove the Basic/Mechanical overlap.

## 6. Content rules

- Verified facts only: address, phone, email, service list, quoting policy, 2–4h
  turnaround. Hours and photos are placeholders until the client supplies them
  (placeholders must be visibly marked in code with `// TODO(client)`).
- No stats band (1000+ / 24/7 / 50+ / 99%) until substantiated.
- Reviews: render from a typed data file; ship with the two clean reviews (Emily
  Bishop, Cora Peters). The "One Auto Body" review is excluded pending client answer.
- Privacy + Terms: port existing copy; keep GHL/AppointWise disclosure and SMS
  consent language (it's correct and CASL-compliant).
- Phone number is tap-to-call everywhere it appears. The booking form asks for
  phone (the current site removed it; the CRM is SMS-first).

## 7. Architecture

- Server components by default; `"use client"` only on Nav (drawer state),
  BookingForm, HeroVideo/media, ThemeToggle, and any scroll-reveal wrapper.
- `app/globals.css` holds all tokens under `@theme`; components use semantic
  utilities only — never hex literals.
- `lib/content/` holds typed content: `services.ts`, `reviews.ts`, `business.ts`
  (NAP, hours). Pages render from these — one place to update when the client
  sends real data.
- `/book`: React Hook Form + Zod → `app/api/book/route.ts` → GHL inbound webhook
  (URL from env). Honeypot field. Until the GHL webhook URL exists, the route logs
  and returns success in dev — clearly marked.
- SEO: `generateMetadata` per route, JSON-LD in root layout from `business.ts`,
  `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`.
- No admin, no DB, no auth in this build.

## 8. Phases

| # | Scope | Gate |
|---|---|---|
| 0 | Client: photos, hours, claim sign-off, Google Business Profile | parallel |
| 1 | Scaffold, `design-system/MASTER.md`, tokens, fonts, Nav + Footer shell | — |
| 2 | Home: Hero, How-we-quote, Services, Process, Fleet band, Reviews, Visit, CTA | 1 |
| 3 | `/services`, `/services/[slug]`, `/fleet`, `/about`, `/contact`, `/book`, legal | 2 |
| 4 | SEO (metadata, JSON-LD, sitemap, OG), a11y pass, perf, reduced-motion | 3 |
| 5 | GitHub org repo, Vercel preview, client review, DNS cutover | client |

## 9. Out of scope

Pricing tables · admin dashboard · Supabase · customer accounts · SMS from the site ·
multilingual · loyalty · anything that changes how staff use GoHighLevel.
