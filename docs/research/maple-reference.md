# Maple Auto Studio — reference analysis

Source: `/Users/khusdeepsingh/docs/Learning/Autoshop` (repo `autoshop-app`, live at mapleauto.studio)
Read: 2026-09-17

This is the quality bar Akaal is being measured against. Notes on what to reuse
verbatim, what to adapt, and what must differ.

---

## The awkward fact

Maple's own `CLAUDE.md` says:

> "Marketing + booking site for a new auto repair shop opening in partnership with
> the owner of Akaal Auto Hub. **The existing partner site is the anti-reference** —
> the new site differentiates on a dramatically more premium, animated, modern feel."

So Maple was explicitly designed by *inverting* the current Akaal site. Akaal v2 is
that decision coming back around. Worth naming openly rather than pretending the
two projects are unrelated.

Maple's `<meta description>` calls it: *"Independent detailing partner of Akaal Auto
Hub."* The cross-link already exists in one direction only.

---

## Stack (proven in production, same owner, same hosting account)

| Layer | Choice | Reuse for Akaal? |
|---|---|---|
| Framework | Next.js 16, App Router, RSC by default | **Yes — copy** |
| Language | TypeScript 5 | **Yes** |
| Styling | Tailwind v4, `@theme` design tokens in `globals.css` | **Yes — same method, different values** |
| Icons | lucide-react, 1.5px stroke convention | **Yes** |
| Animation | framer-motion, easing `[0.22, 1, 0.36, 1]`, no autoplay loops | **Yes** |
| Forms | React Hook Form + Zod | **Yes** |
| DB/Auth | Supabase (Postgres + Auth) | **Decide** — Akaal already runs GoHighLevel |
| Email | Resend (free 3k/mo) | **Decide** — ditto |
| Hosting | Vercel Hobby, auto-deploy on push to main | **Yes — Akaal is already on Vercel** |
| Chat | GoHighLevel / LeadConnector widget | Already on Akaal too |

Recurring cost of the whole Maple stack: **~$15/year** (domain only).
Akaal already owns its domain, so marginal recurring cost of a rebuild is **$0**.

---

## Architecture patterns worth copying

- **Server components by default.** Only `Nav`, `BookingForm`, `HeroVideo`,
  `LoginForm`, `ThemeToggle` are `"use client"`.
- **DB-then-email.** Write the booking to Postgres first, then send mail. Email
  failure logs but never rolls back the save; `email_sent_at` stays null and the
  admin UI flags it.
- **Idempotency via DB unique constraint.** Form mints a UUID on mount, submits it
  as `idempotency_key`, unique index rejects duplicate POSTs with 409. Survives
  serverless cold starts.
- **Honeypot field.** Hidden `website` input; if filled, API returns a fake success
  reference and inserts nothing.
- **Booking status state machine.** `new → confirmed | declined → completed | no_show`
  with a reset path. Customer emails fire only on the *first* `new → confirmed` /
  `new → declined` transition, guarded server-side.
- **Admin auth = email allowlist**, not RLS roles. `ADMIN_EMAILS` env var checked in
  `lib/admin/guard.ts`; API route uses service-role key. Deliberately simpler than a
  roles table for a single-owner shop.
- **Apex canonical domain**, www 30x-redirects to apex.
- **Customer owns every account** — Vercel, Supabase, Resend, GitHub org and domain
  were all created under the shop's own email so legal ownership never sits with the
  developer. **Do the same for Akaal.**

## Route map (Maple)

```
/                     home
/about
/process
/photos
/services/[slug]      SSG via generateStaticParams
/book                 booking form + sidebar
/privacy  /terms
/admin                bookings list + filters + search      (gated)
/admin/[id]           booking detail + status sidebar       (gated)
/admin/pricing        editable pricing content              (gated)
/admin/login
/api/book             POST: validate → insert → email
```

## Component structure (Maple)

```
components/
├── marketing/   Hero HeroVideo Nav Services ServiceHero ServiceDetailPage
│                Pillars Reviews PhotoTile PackagesPricing Visit CtaBand
│                Footer LegalDoc
├── booking/     BookingForm BookingSuccess
├── admin/       AdminHeader StatusBadge PricingEditor
└── ui/          Logo ThemeToggle LoadingState EmptyState ErrorState
```

---

## Design system (Maple) — the *method* to copy, the *values* to change

Tokens live in `app/globals.css` under Tailwind v4's `@theme`. Semantic names only;
never hex literals in components. Dark is default, light opts in via `<html class="light">`.

**Maple's identity: cool clinical-luxury, deep oxblood accent.**

| Token | Dark | Light |
|---|---|---|
| surface | `#0f1418` | `#f2f4f6` |
| surface-deep | `#0a0e11` | `#e6eaee` |
| elevated | `#1a2027` | `#ffffff` |
| fg-1 / fg-2 / fg-3 | `#f4ece2` / `#b3aea4` / `#7a7269` | `#1a2027` / `#54606b` / `#737b85` |
| accent + CTA | `#b8332e` oxblood (both modes) | same |
| hairline | `#2a323b` | `#dde2e7` |

Type: **Hanken Grotesk** (display, italic loaded) · **IBM Plex Sans** (body) ·
**IBM Plex Mono** (eyebrow + meta). Loaded via `next/font/google`.

Scale/rhythm tokens worth lifting wholesale:
`--lh-display: 0.96` · `--tr-eyebrow: 0.16em` · `--tr-tighter: -0.03em`
`--section-y: clamp(96px, 14vw, 192px)` · `--gutter: max(24px, 4vw)` · `--container: 1280px`
`--radius-card: 6px` / `--radius-control: 4px` / `--radius-chip: 2px` — deliberately tight, not `rounded-xl`
`--ease-precise: cubic-bezier(0.22, 1, 0.36, 1)` · durations 200/400/600/900ms, `--stagger: 100ms`

> Akaal must NOT reuse the oxblood palette or it becomes a clone. Same token
> architecture, same rhythm, same restraint — different chroma and different type
> pairing. See the open question on brand relationship.

## Anti-AI-slop rules (from Maple's CLAUDE.md — adopt verbatim)

**Forbidden:** Inter/Geist/Roboto/Poppins/Open Sans · emoji icons in UI chrome ·
three-equal-card grids as an entire section · centered-headline + two-pill-buttons +
gradient-blob hero · `text-muted-foreground` everywhere · `rounded-xl` on everything ·
default shadcn theming as shipped.

**Required:** real hierarchy per section (dominant → supporting → breathing room) ·
typographic contrast · warm neutrals, never `#000` on `#fff` · motion triggered by
intent only · real photography over stock.

> The current Akaal site violates nearly every one of these: emoji icons everywhere
> (🔧 ✨ ⚙️ 🧽 🏆 ⚡ 🌍 💎 📱 🛡️ 📍 📞 ✉️ 🗺️ 📋 🎉), equal-card grids in three
> consecutive sections, centered hero with two pill buttons, emoji avatars on
> testimonials (👩‍💼 👨‍💼 👩‍🎨).

---

## Where Akaal genuinely differs from Maple

These are not style choices — they change what the site has to do.

1. **Different buyer, different anxiety.** Maple sells discretionary finish work; the
   emotion is desire. Akaal sells repairs people did not want to need; the emotion is
   *fear of being ripped off*. Trust, transparency and price honesty do the work that
   luxury imagery does on Maple.
2. **Urgency.** A brake failure is a today problem. Call/tap-to-call and "can you see
   me now" matter more than a considered booking flow.
3. **Local SEO is the whole game.** Repair intent is searched as "brake repair
   saskatoon", "mechanic near me". Maple can live on referral and Instagram; Akaal
   cannot. Needs LocalBusiness/AutoRepair JSON-LD, per-service landing pages, a real
   Google Business Profile, NAP consistency.
4. **Already has a booking stack.** GoHighLevel + AppointWise are live and the staff
   are trained on them. Maple built its own Supabase flow because it started from
   nothing. Rebuilding Akaal's booking on Supabase means migrating a working process.
5. **Fleet / commercial work.** Semi truck and RV detailing are in the service list —
   that is a B2B audience Maple does not serve, and it has its own page and pitch.
