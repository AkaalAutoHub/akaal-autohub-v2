@AGENTS.md

# CLAUDE.md — Akaal Auto Hub v2

> Read this, then `docs/superpowers/specs/2026-09-17-akaal-v2-design.md` (locked
> decisions) and `design-system/MASTER.md` (every token, type, motion and layout
> value — the source of truth for all UI work). Research that produced them lives
> in `docs/research/`.

## What this is

Marketing site for **Akaal Auto Hub**, an independent auto repair shop at Unit 10,
331 60th St E, Saskatoon, SK. Sibling brand of **Maple Auto Studio**
(mapleauto.studio; its conventions are distilled in `docs/research/maple-reference.md`
— the Maple source is not in this repo) — same owner, same engineering conventions
and quality bar, its own visual identity.

Positioning: a plain-spoken local shop for **cars, trucks, semis and RVs**, written
in the style and section order of the Saskatoon shops in
`docs/research/saskatoon-competitors.md`: hero → why us → services → how it works →
trucks & fleet → reviews → visit → FAQ → call/book. The quoting policy ($110
diagnostic waived when repaired the same visit · written quote · nothing beyond it
without OK · most jobs 2–4 h) is the "How it works" section, said plainly — no
legal framing ("TERMS §", ledger wording). No stats band. No unverified claims.
All copy lives in `lib/content/` (`home.ts`, `services.ts`, `policy.ts`, `business.ts`).

## Stack (locked)

Next.js 16 App Router · React 19 · TypeScript · Tailwind v4 (`@theme` tokens in
`app/globals.css`) · framer-motion · lucide-react (1.5px stroke) · React Hook Form +
Zod · `next/font/google`. Hosting: Vercel Hobby. Booking: form → GoHighLevel inbound
webhook. **No Supabase, no admin, no auth, no DB in this build.**

## Structure

```
app/                      routes (RSC by default)
  globals.css             ALL design tokens — never hex literals in components
  layout.tsx              fonts, metadata, JSON-LD, theme init
  page.tsx                home
  services/               index + [slug] (SSG via generateStaticParams)
  fleet/  about/  contact/  book/  privacy/  terms/
  api/book/route.ts       validate → forward to GHL (env GHL_WEBHOOK_URL)
  sitemap.ts  robots.ts  opengraph-image.png (static; regenerate from git history if copy changes)
components/
  ui/                     primitives (Button, Eyebrow, SectionHeading, PhotoSlot…)
  marketing/              composed sections (Hero, WhyUs, Services, Faq…)
  booking/                BookingForm
lib/content/              business.ts · services.ts · reviews.ts · policy.ts — typed content,
                          the only place facts live. TODO(client) marks placeholders.
lib/                      utilities, zod schemas
design-system/MASTER.md   design source of truth
public/                   logo, fonts if self-hosted, static assets
```

## Code conventions

- Server components by default. `"use client"` only where interactivity requires
  it: Nav (drawer), BookingForm, media players, ThemeToggle, scroll-reveal wrappers.
- Semantic Tailwind utilities from the `@theme` tokens (`bg-surface`, `text-fg-1`,
  `text-accent`) — never hex, never `text-gray-*`, never `text-muted-foreground`.
- Content comes from `lib/content/*`; pages never hard-code the phone, address,
  hours or service list. Phone renders as `tel:` everywhere.
- Icons: lucide-react only, sized intentionally. **Never emoji.**
- Forms: RHF + Zod; honeypot field; disabled state during submit; errors next to
  the field.
- Motion: framer-motion with `--ease-precise` `[0.22, 1, 0.36, 1]`; one orchestrated
  page-load reveal, scroll-into-view fades on intent, respect
  `prefers-reduced-motion`. No autoplay loops, no floating blobs, no shimmer.
- Accessibility: WCAG AA contrast on every pair (ratios in MASTER.md), visible
  focus rings, 44px touch targets, labels on every input, alt on every image.
- Comments only for *why*; no restating code. No speculative abstractions.

## Anti-AI-slop rules (hard)

**Forbidden:** Inter, Geist, Roboto, Poppins, Open Sans, Montserrat, Space Grotesk ·
emoji icons · three-equal-card grids as an entire section · centered headline + two
pill buttons + gradient blob hero · `rounded-xl` on everything · default shadcn
theming · "premium car care" marketing-speak · stat bands · any dollar amount other
than the $110 diagnostic and the $1,000 deposit threshold (enforced by the tests).

**Required:** a dominant element per section, supporting elements, breathing room ·
typographic contrast (confident display, quiet body) · warm graphite surfaces,
never pure `#000` on `#fff` · atmosphere (grain / hairlines) over flat fills ·
the design must look finished with zero photos and get better when they arrive.

## Content rules

- Verified facts only (see `docs/research/content-inventory.md` §1–2). The old
  site's claims (1000+ customers, 24/7, mobile app, carbon-neutral, 99%) are
  **cut** until the client signs off in writing — do not reintroduce them.
- Hours are unconfirmed → render "by appointment, call to book" until
  `business.hoursConfirmed` is true.
- Reviews: only `lib/content/reviews.ts`. The "One Auto Body" review stays out.
- Legal: already ported from the old site into `lib/content/legal.ts` (source of
  truth now); keep the GHL/AppointWise disclosure and SMS consent language.
- Semis and RVs are verified for **detailing only**. Say "repairs for cars and
  trucks, detailing up to semis and RVs" — never imply semi/RV mechanical repair
  until the owner confirms it (a test blocks "semi repair" phrasing).
- Detailing overlaps Maple on purpose (client decision). Differentiate by angle:
  Akaal = detailing alongside service work + fleet; Maple = specialist finish.
  Cross-link to Maple from the detailing page.

## Local dev

```bash
npm run dev      # http://localhost:3000
npm test         # Vitest: booking schema, /api/book, content guard rails
npm run build    # must pass before any "done" claim
npm run lint
```

`lib/content/content.test.ts` encodes the content rules above (no banned claims,
one price figure, no hard-coded phone, no hex outside globals.css, no emoji). If it
fails, fix the content — don't loosen the test without the user's say-so.
