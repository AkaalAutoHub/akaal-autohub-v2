# Akaal Auto Hub — Pit Stop Redesign Spec

Status: approved in conversation 2026-11-04 · Owner: Khushdeep Singh
Supersedes the brand, design and information-architecture parts of
`2026-09-17-akaal-v2-design.md` (the "Written Estimate" direction). Its content
honesty rules, GoHighLevel booking, legal pages and engineering stack still apply
unless changed below.
Research: `docs/research/saskatoon-competitors.md`, `docs/research/content-inventory.md`

## 1. Why

The v2 site worked technically but read like a legal document: ledger rows,
"TERMS §2", monospace labels, abstract service names. Ten Saskatoon shop sites
(see research) share a plain, warm set of basics that v2 lacked. The owner wants a
full redesign: new look, new content, and a cinematic scroll experience in the
style of the SOLIDA reference (camera moves through one scene as you scroll,
headline changes per chapter, telemetry-style overlay).

## 2. Decisions (locked)

| Decision | Choice |
|---|---|
| Scope | Full redesign: new look, layout and all copy. Keep the Next.js codebase, content-file pattern, booking logic, tests, SEO plumbing |
| Positioning | **Cars to semis specialist**: one shop for cars, pickups, semis and RVs; repair, tires, lift kits, detailing |
| Relation to Maple Auto Studio | **Fully independent** look. Maple appears only as a sister-shop link on Detailing |
| Scroll concept | **Pit Stop**: an Akaal-liveried race car comes into the pits; each chapter is a service; telemetry overlay |
| Footage | **AI-generated clips, made by Claude via Figma Weave**, every paid run cost-confirmed by the user first |
| Structure | **Story opens the home page**, then normal sections with the local basics; inner pages are normal pages with a short cinematic header |
| Look | **Akaal Livery**: carbon-black story, warm off-white sections, logo burgundy as brand colour, Archivo + Instrument Serif italic |
| Scroll technique | **Frame sequence drawn on `<canvas>`, scrubbed by scroll** |
| Theme toggle | Removed. One committed look |
| Hosting | On hold (see conversation 2026-11-03). Nothing in this spec deploys |
| Booking | Unchanged: `/book` form → `/api/book` → GoHighLevel webhook |
| Pricing | Still none published beyond the $110 diagnostic |
| Claims | Still verified facts only; client-dependent sections hidden until confirmed |

## 3. The pit-stop story

### 3.1 Chapters

| # | ID | Scene (footage) | Headline (italic part in *asterisks*) | Supporting line | HUD "Stop" value |
|---|---|---|---|---|---|
| 01 | lights-out | Akaal car flat out down the main straight at dusk, motion blur | Cars, trucks, semis & *RVs.* | Saskatoon's pit crew for everything you drive. | On track |
| 02 | pit-lane | Hard braking into the pit lane; crew waiting at the box | Pull in. *We've got it.* | Book online or call. After-hours drop-off may be available. | Pit lane |
| 03 | the-stop | On the marks: wheel guns, tires off, brakes checked | Tires, brakes, *fluids.* | Maintenance, repairs, lift kits and detailing. Done right, not rushed. | Tires & brakes |
| 04 | telemetry | Engineer's screen with diagnostics overlaid on the car | We find it. *You approve it.* | $110 diagnostic, waived when we do the repair the same visit. Nothing beyond the quote without your OK. | Diagnostics |
| 05 | release | Car launches out of the pit lane into the sunset | Back on the *road.* | Most jobs are done in 2–4 hours. + Call and Book buttons | Released |

Every factual line maps to the shop's own Terms (diagnostic fee and same-visit
waiver, quote approval, 2–4 h typical turnaround, after-hours drop-off "may be
available"). Copy lives in `lib/content/story.ts`, not in components.

### 3.2 Overlay (HUD)

Always visible over the footage while the story is pinned:

- **Top bar**: logo mark + wordmark (left); `Call (639) 637-0009` and `Book` (right). Same bar continues as the site nav after the story.
- **Bottom-left readouts**: `Lap 03 / 05` · `Stop: Tires & brakes` · `Typical time: 2–4 h`.
- **Bottom-centre chapter rail**: the five chapter names; current one underlined; each is a button that scrolls to its chapter.
- **Bottom-right track map**: an SVG circuit outline with a dot whose position follows overall progress (0 → 1 along the path).
- **Skip link**: "Skip the intro" (visible on focus, and as a small text link in the top bar) jumps to the Services section.

### 3.3 Scroll mechanics

- A wrapper of height `(chapters + 1) × 100svh` contains a `position: sticky` full-viewport stage.
- Overall progress `p ∈ [0, 1]` comes from framer-motion `useScroll` on the wrapper, smoothed with `useSpring` (no scroll hijacking; native scrolling stays).
- Frame index = `round(p × (frameCount − 1))`; drawn to a DPR-aware `<canvas>` with object-fit "cover" maths on `requestAnimationFrame`, only when the index changes.
- Chapter `c = floor(p × chapters)` (clamped). Headline/supporting copy cross-fade over ~250 ms when `c` changes. Readouts update instantly.
- All five chapter headlines are server-rendered in the DOM in order (SEO, screen readers); only the active one is visible. The first headline is the page's `<h1>`; the others are `<h2>`.

### 3.4 Frames, loading and fallbacks

| Set | Frames | Size | Format | Budget |
|---|---|---|---|---|
| Desktop (≥ 768 px) | 32 per chapter = 160 | 1440 px wide | WebP q≈70 | ≤ 10 MB total |
| Mobile (< 768 px) | 16 per chapter = 80 | 828 px wide | WebP q≈65 | ≤ 3 MB total |

- Paths: `public/sequences/pitstop/{desktop,mobile}/0001.webp …`, plus a `manifest.json` (frame count per chapter, dimensions).
- Load order: chapter 1 frames first (the first frame is also rendered as a `priority` `next/image` poster so LCP never waits on JS), then the remaining chapters in the background, nearest-first from the current position.
- Until a frame is loaded, draw the nearest loaded frame (never a blank canvas).
- **Reduced motion** (`prefers-reduced-motion: reduce`) or **data saver** (`navigator.connection.saveData`): no sequence download. Each chapter shows its single keyframe still with the same text, stacked as normal sections.
- No-JS: the poster image plus all chapter text, readable top to bottom.

### 3.5 Placeholder sequence

Until the AI footage exists, a script (`scripts/make-placeholder-frames.py`, PIL)
generates the full desktop and mobile sets in the same paths: graded
backgrounds per chapter, a simple burgundy car silhouette moving along a path, and
the frame number. The engine, HUD and fallbacks are built and tested against it.
Swapping in real footage changes files only, not code.

## 4. Footage production (Figma Weave)

- **Shot list**: six keyframes K0–K5 (start of ch.1 … end of ch.5) and five clips C1–C5, each animating Kn → Kn+1 so the cuts are invisible.
- **Car**: a generic open-wheel race car in Akaal burgundy with the tire-infinity logo. No real F1 teams, sponsors, liveries, circuits or series marks. Crew in plain burgundy/black overalls with the Akaal mark at most.
- **Pipeline**: image model for K0–K5 → video model for C1–C5 with start/end frame conditioning → `ffmpeg` extraction → resample to the frame budgets in §3.4 → WebP.
- **Cost gate**: before every paid Weave run, Claude states the model, the estimated cost from Weave, and what the run produces, then waits for the user's OK. Drafts at low resolution first; full quality only after approval.
- **Honesty**: the footage is an illustrative motorsport metaphor. It never depicts or implies the actual shop premises, staff or customers.
- **Prerequisite (user)**: link the Figma account to Weave at app.weavy.ai → profile settings.

## 5. Home page after the story

In order:

1. **Services** (`#services`): grid of the services in §6 with plain names and a one-line description each; links to their pages.
2. **How we work**: three steps. Diagnose ($110, waived when repaired the same visit) → Approve (written quote; nothing extra without your OK) → Fix (most jobs 2–4 hours).
3. **Trucks, semis & fleet**: band linking to `/fleet`.
4. **Trust stack**: warranty, certifications, years in business, affiliations, SGI. **Hidden** until each fact exists in `business.ts`.
5. **Reviews**: the two verified reviews; Google rating and link once `business.social.google` and the rating are set.
6. **Conveniences**: after-hours drop-off (verified as "may be available"); others hidden until confirmed.
7. **Hours & location**: address, map link, hours when confirmed (otherwise "by appointment — call to book").
8. **FAQ**: 6–8 questions answered only from verified facts (e.g. what the diagnostic costs, how quotes work, typical turnaround, semis/RVs, after-hours drop-off, where we are).
9. **Call / Book band**.

## 6. Pages and services

Routes:

```
/                       story + sections (§3, §5)
/services               index of all services
/services/[slug]        one page per service (SSG)
/fleet                  semi trucks, RVs, fleet scheduling
/detailing              detailing (with Maple sister-shop link)
/about                  placeholder until the owner's story arrives
/contact  /book         as today, restyled
/privacy  /terms        ported legal copy, restyled
404 / error             restyled
```

Service pages, all drawn from the shop's verified service list:

| Slug | Name | Covers (verified items) |
|---|---|---|
| brakes | Brakes | Brake change and repair |
| tires-wheels | Tires & wheels | Tires and installation, wheel balancing, alloy wheels, spacers |
| oil-fluids | Oil & fluids | Fluid changes |
| suspension | Suspension | Suspension work and repair |
| heating-ac | Heating & A/C | HVAC systems |
| cooling | Radiator & cooling | Radiator service |
| starters-alternators | Starters & alternators | Starter replacement, alternator change and repair |
| exhaust | Exhaust | Exhaust replacement |
| lift-kits | Lift & levelling kits | Lift kits, levelling kits |
| remote-starters | Remote starters | Remote starter installation |
| diagnostics | Diagnostics | $110 diagnostic, waived when repaired the same visit |

Each service page: short cinematic header (a still from the story) → what it is
→ warning signs (general, factual) → what's included (verified items only) → how
it's quoted (link to How we work) → FAQ (2–4 Qs) → Call/Book. Target 400–700 words,
written for people, keyword-aware (service + "Saskatoon") without stuffing.
SGI inspections get a page only if the client confirms accreditation.

## 7. Visual system

A new `design-system/MASTER.md` replaces the Written Estimate one. Starting values:

| Token | Value | Use |
|---|---|---|
| carbon | `#0e0d0d` | Story stage, footer |
| paddock | `#f5f1ec` | Section background |
| ink | `#161414` | Text on paddock |
| burgundy | `#8e1236` | Brand: buttons, links and accents on paddock (8.2:1 on paddock) |
| burgundy-bright | `#c2234f` | Logo mark and large display accents on carbon only (3.4:1, so never small text) |
| blush | `#e9b8c6` | Italic accent words and small accents on carbon |
| white | `#ffffff` | Cards on paddock, text on carbon |

Every text/background pair must be checked and recorded in MASTER.md with its
computed WCAG ratio (AA: 4.5:1 body, 3:1 large text and UI).

Type: **Archivo** (variable width axis; bold headlines, wide caps for HUD labels)
and **Instrument Serif italic** for the accent word in headlines. Body in Archivo
regular. Buttons are pills; cards 8 px radius; the HUD uses small wide-tracked caps.

## 8. Architecture

```
lib/content/story.ts          chapters (§3.1), HUD labels
lib/content/services.ts       rewritten to the §6 table
lib/content/faq.ts            home + per-service FAQs (verified facts only)
lib/content/business.ts       + optional fields: warranty, certifications,
                                yearFounded, affiliations, sgi, conveniences,
                                googleRating — each hidden in the UI while null
lib/story/frames.ts           pure helpers: progress → frame/chapter, cover-fit maths
components/story/PitStopStory.tsx    client: sticky stage, scroll wiring
components/story/FrameCanvas.tsx     client: preload + draw
components/story/StoryHud.tsx        readouts, chapter rail, track map
components/story/StoryFallback.tsx   server: stacked stills (reduced motion / no JS)
components/sections/*                home sections (§5)
scripts/make-placeholder-frames.py   §3.5
scripts/extract-frames.sh            ffmpeg → WebP sets + manifest
```

No new runtime dependencies: framer-motion (already installed) drives scroll
progress. Server components by default; only the story components and the
existing booking form are client components.

**Removed**: the Written Estimate components and styles (ledger rows, strike,
ticket strip, plates, monospace label system), the theme toggle, the old MASTER.md,
the old home sections. `CLAUDE.md` is rewritten to describe the new system.

## 9. Testing

- Unit (Vitest): `lib/story/frames.ts` (progress → frame/chapter at the boundaries, cover-fit maths); existing booking and API tests unchanged.
- Content guard rails updated for the new copy: banned claims, one price figure, no hard-coded phone, no hex outside the stylesheet, no emoji, plus: every chapter's factual line is one of the verified statements; no client-dependent section renders while its fact is null.
- Browser checks (Playwright) at 1440 and 375: correct chapter text at each scroll position, HUD updates, no horizontal overflow, reduced-motion fallback renders stills, skip link works.
- `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build` all pass.
- Performance: home LCP element is the poster image; total sequence sizes within §3.4 budgets (checked by a script).

## 10. Out of scope

Hosting and DNS · real shop photography (slots are kept) · the client
questionnaire answers (sections stay hidden until they arrive) · changes to Maple ·
pricing tables · multilingual · customer accounts.

## 11. Needed from the user / client

1. Link Figma to Weave (before footage generation).
2. Questionnaire answers (`docs/research/saskatoon-competitors.md`), priority: hours, warranty, certifications/SGI, Google Business Profile.
3. Real photos when available.
