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

Brand: **Akaal AutoHub** — "AutoHub" is one word (owner, 2026-11-16; a test blocks
"Auto Hub"). The legal name stays `business.legalName`.

Positioning: a plain-spoken **one-stop auto shop** in Saskatoon, open Saturdays
(mentioned once on the home page, in the hours band; not in the hero), written in the style and section order of the Saskatoon
shops in `docs/research/saskatoon-competitors.md`: hero → why us → services → how it
works → Saturday hours band → reviews → visit → FAQ → call/book. The quoting policy
(diagnostic fee waived if we fix it in the same visit · written quote · nothing beyond
it without OK · quick turnarounds, even same-day repairs) is the "How it works"
section, said plainly — no legal framing ("TERMS §", ledger wording). No stats band.
No unverified claims. All copy lives in `lib/content/` (`home.ts`, `services.ts`,
`policy.ts`, `business.ts`); hours formatting lives in `lib/hours.ts`.

## Stack (locked)

Next.js 16 App Router · React 19 · TypeScript · Tailwind v4 (`@theme` tokens in
`app/globals.css`) · framer-motion · lucide-react (1.5px stroke) · React Hook Form +
Zod · `next/font/google`. Hosting: Cloudflare Workers via OpenNext (`wrangler.jsonc`; no filesystem at runtime). Booking: form → **Maple Auto Studio's
backend** (client, 2026-12-02): saved to Maple's Supabase `bookings` table with `brand = 'akaal'`,
so the owner manages both shops in Maple's admin and phone app; Resend email to the shop;
optional GoHighLevel forward. No admin, auth or database of our own. See `lib/supabase.ts`.

## Structure

```
app/                      routes (RSC by default)
  globals.css             ALL design tokens — never hex literals in components
  layout.tsx              fonts, metadata, JSON-LD, theme init, Google Tag Manager (gtmId in lib/site.ts)
  page.tsx                home
  services/               index + [slug] (SSG via generateStaticParams)
  about/  contact/  book/  privacy/  terms/   (/fleet redirects to /services)
  api/book/route.ts       validate → rate limit → save to Maple's DB → email shop (+ GHL); ok if any one succeeds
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

## Theme & booking page (client, 2026-11-29)

- **Red and black**, replacing the amber palette; tokens in `app/globals.css` override
  the colours in MASTER. Black is the default for everyone; light is opt-in from the
  footer toggle. Small red text: `--color-accent`. Display-size red: `--color-accent-line`.
- `/book` mirrors Maple's booking page (layout, four numbered sections, field set).
  Kept different on purpose: SMS consent box (CASL/GHL), Canadian-only phone, no
  "within the hour" promise (unconfirmed), time windows built from `business.hours`.
- Never read the clock at module scope in `lib/booking.ts`: Workers report 1970 until a
  request runs, and UTC is a day ahead of the shop after 6 pm. Use `shopToday()`.

## Booking backend (Maple's)

- The table, its brand column and the shared `register_rate_hit` function live in Maple's
  repo (autoshop-app, `apps/web/supabase/migrations`). `lib/bookings.ts` mirrors that table;
  change both together. Maple's `lib/brands.ts` holds Akaal's service names and contact
  details for its admin and customer emails: keep it in step with `lib/content/`.
- Confirm/decline emails to Akaal customers are sent by Maple's admin, under Akaal's name.
- The service-role key is server-only (`lib/supabase.ts`). Phones are saved as
  "(306) 555-0123", like Maple's own rows.
- On a unique clash, look the booking up by `idempotency_key`; Postgres names only the
  first constraint a retry breaks (it's `reference`).

## Photos & home hero

- Home hero follows the Maple site: full-bleed photo with the copy bottom-left
  on a scrim, dark in both themes (`.on-band`); the nav goes clear over it on
  `/` until the page scrolls. The Saturday band is the same pattern.
- Photos live in `lib/content/photos.ts`. The current four are **Pexels stock**
  (not this shop): captions describe what is shown, never a bay or address.
  Swap in the shop's own photos when they arrive.
- Workers can't resize images, so each photo is pre-exported to
  `public/photos/<name>-{640,960,1280,1920,2560}.webp` and `lib/image-loader.ts`
  (next.config `images.loaderFile`) picks the size. `src` is the extension-less
  base path, e.g. `/photos/tire`. New photos need the same five exports.
  `sparks-red` is the hero photo recoloured (red sparks, rest black and white).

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
than $110 (diagnostic fee and hourly shop rate) and the $1,000 deposit threshold
(enforced by the tests).

**Required:** a dominant element per section, supporting elements, breathing room ·
typographic contrast (confident display, quiet body) · neutral near-black surfaces,
never pure `#000` on `#fff` · atmosphere (grain / hairlines) over flat fills ·
the design must look finished with zero photos and get better when they arrive.

## Content rules

- Verified facts only (see `docs/research/content-inventory.md` §1–2). The old
  site's claims (1000+ customers, 24/7, mobile app, carbon-neutral, 99%) are
  **cut** until the client signs off in writing — do not reintroduce them.
- Hours come from the Google Business Profile (Mon–Fri 9:30–6:30, Sat 10–4:30,
  Sun closed, checked 2026-11-16). Only the hours band highlights Saturday.
- Reviews: only `lib/content/reviews.ts`. The "One Auto Body" review stays out.
- Legal: already ported from the old site into `lib/content/legal.ts` (source of
  truth now); keep the GHL/AppointWise disclosure and SMS consent language.
- Owner removed (2026-11-16): the trucks/semis/RVs positioning and fleet page,
  remote starters, and the "most jobs in 2–4 hours" claim. Tests block all three.
- Detailing overlaps Maple on purpose (client decision). Differentiate by angle:
  Akaal = detailing alongside service work; Maple = specialist finish.
  Cross-link to Maple from the detailing page.

## Local dev

```bash
npm run dev      # http://localhost:3000
npm test         # Vitest: booking schema, /api/book, booking email, content guard rails
npm run build    # must pass before any "done" claim
npm run lint
```

`lib/content/content.test.ts` encodes the content rules above (no banned claims,
one price figure, no hard-coded phone, no hex outside globals.css, no emoji). If it
fails, fix the content — don't loosen the test without the user's say-so.

## Deploy (2026-12-05)

- akaalautohub.ca is served by **Vercel** (the client's free Hobby account) from
  `AkaalAutoHub/akaal-autohub-v2` `main` (remote `v2`): `git push v2 main` deploys.
  The repo is public, like Maple's, because Hobby blocks deploys of other people's
  commits on private repos. So never commit secrets; env vars live in Vercel.
- `prairiesites/akaal-autohub` (remote `origin`) also builds to a workers.dev copy
  through Cloudflare Workers Builds. Push to both.
- `.github/workflows/ci.yml` runs lint, tests and build on every push. It doesn't
  gate Vercel, so fix a red `main` promptly.
- akaalautohub.com is still the old site; email (Google Workspace MX) is untouched.

## Google Ads tracking (2026-12-05)

GTM (`gtmId` in `lib/site.ts`) loads the Google tag for AW-17751753509. Since
2026-12-07 (owner's decision) the **site code sends the Ads conversions itself**
(`lib/analytics.ts`): `gtag('event','conversion')` with the "Website – Phone Click"
label on any `tel:` tap (one inline listener in the layout), and with the
"Website – Booking Request" label after `/api/book` succeeds, `booking_ref` as the
transaction ID. **Do not add Google Ads conversion tags in GTM** — every
conversion would count twice. The `phone_click` / `booking_submitted` dataLayer
events are still pushed for other GTM use. No personal data.
