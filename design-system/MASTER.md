# Akaal Auto Hub v2 — Design System MASTER

Status: source of truth · 2026-09-17 · Direction: **The Written Estimate**
Inputs: `docs/superpowers/specs/2026-09-17-akaal-v2-design.md` · `docs/research/content-inventory.md` · `docs/research/maple-reference.md` · Maple `apps/web/app/globals.css`
Scope: every token, type rule, texture, motion rule, component and page composition for akaalautohub.ca. Components use semantic tokens only. No hex literal leaves this file.

---

## 1. Concept

**Name:** The Written Estimate.

**Thesis.** A repair customer is anxious about paying for work they cannot evaluate. Maple sells desire; Akaal sells not getting ripped off. So the site is typeset as the one document that customer is afraid they will never be handed: a ruled, numbered, dated written estimate. Clarity is the aesthetic. The quoting policy is the brand. Every rule, figure, plate and animation exists to say "you will see it in writing first."

**The one thing a visitor remembers.** In "How we quote", ledger row 01 reads `Diagnostic ......... $110.00`. As the row scrolls into view a 2px amber line is drawn through the figure and `waived on repair` is written beside it, in the same mono at the same size. The site performs its own policy instead of describing it. This is the only price figure on the entire site and the only bespoke animation.

**Tone words.** Competent. Unhurried. Plain-spoken. A mechanic explaining the invoice.

**Touchstones (real things, not moods).**
1. A carbonless NCR repair-order pad: numbered clauses, one figure per line, a red margin rule, "customer copy" at the foot. Akaal's margin rule is amber, its ledger rows are the clauses, its ticket strip is the tear-off.
2. The door-jamb data plate on any car (VIN, GVWR, tyre pressures): stamped wide-set capitals, an engineering grid, crop marks. Akaal's `<Plate>` component in its pending state is exactly this, filled with the shop's real NAP.
3. teenage.engineering product specification pages: monospaced spec ledgers, generous negative space, no marketing fill, a single accent used as a control colour. Akaal's mono `.value` column and `.meta` lines take this discipline.

---

## 2. Relationship to Maple

Same method, different material. They read as a pair; they cannot be confused.

| Aspect | Shared (identical value) | Different (Akaal value) |
|---|---|---|
| Token architecture | Tailwind v4 `@theme`, semantic names, `:root.light` opt-in, `color-scheme` | — |
| Rhythm | `--section-y: clamp(96px, 14vw, 192px)` · `--gutter: max(24px, 4vw)` · `--container: 1280px` · `--container-tight: 960px` | `.band` adds `padding-block: clamp(56px, 7vw, 96px)` |
| Radii | `--radius-card: 6px` · `--radius-control: 4px` · `--radius-chip: 2px` | adds `--radius-plate: 2px` (photo/spec plates are sharper than cards) |
| Motion | `--ease-precise: cubic-bezier(0.22,1,0.36,1)` · 200 / 400 / 600 / 900ms · `--stagger: 100ms` · no autoplay loops · `.reveal` keyframes | one bespoke animation (the strike); Maple has none |
| Type tokens | `--lh-display: 0.96` · `--lh-tight: 1.04` · `--lh-snug: 1.18` · `--lh-body: 1.5` · `--lh-loose: 1.65` · `--tr-eyebrow: 0.16em` · `--tr-tight: -0.02em` · `--tr-tighter: -0.03em` · `--tr-body: -0.005em` | adds `--wdth-plate: 116` · `--wdth-display: 104` · `--wdth-label: 88` (Archivo width axis) |
| Body / mono | IBM Plex Sans 400/500/600 · IBM Plex Mono 400/500 | — |
| Display face | — | **Archivo** variable (`wdth` axis). Maple: Hanken Grotesk with italic. Akaal never italicises display type. |
| Display weight | — | 500 for `.display`/`.h1`, 400 for `.h2`/`.h3`. Maple runs 300. |
| Surface | — | warm graphite `#1b1916`. Maple: cool slate `#0f1418`. |
| Accent | — | tungsten amber `#e3a23f` (light: burnt tungsten `#8a5a12`). Maple: oxblood `#b8332e` in both modes. |
| CTA text on accent | — | ink `#1b1916` on amber. Maple: white on oxblood. **Rule: text on amber is always `--color-cta-fg`, never `--color-fg-1`.** |
| Light island | Maple: cream dropdown panel over dark | Akaal: **dark band** (`--color-band`) that stays dark in light mode — CTA band + footer. Inverse of Maple's trick. |
| Structural motif | — | ledger rules, amber margin line, engineering-grid plates, ticket strip. Maple: studio photography and video. |
| Hero media | Maple: `HeroVideo` + `--hero-video-filter` | Akaal: `<Plate>` spec plate + `--photo-filter`. No video. |
| Buttons | `.btn` block verbatim (44px, 4px radius, 14px/500) | `.btn--primary` is the tap-to-call; adds `.btn--ghost` on `--color-control-border` |
| Icons | lucide-react, `strokeWidth={1.5}`, 16px in text / 20px in controls | — |
| Cards | `.card` block verbatim | `.card--hover` lift is **not used** on marketing surfaces (no hover lift anywhere) |

---

## 3. Tokens

> **Superseded 2026-11-29 (client):** the palette is now **red and black**. Colour
> values in `app/globals.css` win over every colour below; wherever this document
> says amber, tungsten or warm graphite, read red and neutral black. Dark is the
> default for every visitor (system preference is ignored); light stays opt-in.
> Small red text uses `--color-accent` (≥4.5:1); display-size text and lines use
> the truer red `--color-accent-line` (≥3:1). Type, spacing, motion and layout
> rules are unchanged. `/book` follows Maple's booking page instead of §10.7.

Paste-ready. `@theme` is the dark default; `:root.light` is the opt-in override. Every Maple token exists here. `--color-cream` / `--color-cream-edge` are kept for token parity and are **unused** by any Akaal component (the island is dark, not cream).

### 3.1 Dark (default)

```css
@import "tailwindcss";

/* =================================================================
   Akaal Auto Hub — Design Tokens
   Default: dark (warm industrial workshop).
   Light mode opted in via <html class="light">.
   ================================================================= */

@theme {
  /* Surfaces — warm graphite, four steps. Never #000. */
  --color-surface: #1b1916;
  --color-surface-deep: #131110;
  --color-elevated: #242120;
  --color-elevated-2: #2d2a28;

  /* Text — warm off-white down to warm stone */
  --color-fg-1: #efe7da;
  --color-fg-2: #b5ac9f;
  --color-fg-3: #9b9284;
  --color-fg-disabled: #5a544c;

  /* Lines */
  --color-hairline: #302c29;        /* decorative only */
  --color-hairline-2: #403b36;      /* decorative only */
  --color-rule: #3a3531;            /* ledger rules, section rules — decorative */
  --color-control-border: #746c60;  /* any border that must be perceived (3:1) */
  --color-chrome: #c9c1b4;
  --color-chrome-bright: #e0d9cd;

  /* Accent — tungsten amber */
  --color-accent: #e3a23f;          /* text + icons on graphite */
  --color-accent-deep: #b47a22;     /* link underlines, pressed states */
  --color-accent-soft: rgba(227, 162, 63, 0.12);
  --color-accent-line: #e3a23f;     /* non-text lines: strike, margin, markers (3:1 rule) */
  --color-margin-line: rgba(227, 162, 63, 0.55);

  /* Primary CTA — the only amber fill on the site */
  --color-cta: #e3a23f;
  --color-cta-hover: #f0b657;
  --color-cta-fg: #1b1916;

  /* Dark band — CTA band + footer. Identical in both modes.
     One step below surface-deep so the island reads in dark mode too. Warm, never #000. */
  --color-band: #0f0d0c;
  --color-band-fg: #efe7da;
  --color-band-fg-2: #b5ac9f;
  --color-band-fg-3: #9b9284;
  --color-band-accent: #e3a23f;
  --color-band-rule: #3a3531;
  --color-band-control-border: #746c60;

  /* Parity with Maple — unused in Akaal components */
  --color-cream: #f3eee6;
  --color-cream-edge: #ddd5c9;

  /* Nav translucent background */
  --color-nav-bg: rgba(27, 25, 22, 0.84);

  /* Semantic — forms only, never marketing */
  --color-success: #7fb48f;
  --color-warning: #d4b36a;
  --color-danger: #d08a6c;         /* hue 18°, held ≥16° so it is never red */
  --color-info: #9aa8b8;

  /* Type families — wired by next/font in layout.tsx */
  --font-display: var(--font-archivo), "Archivo", "Helvetica Neue", Arial, sans-serif;
  --font-body: var(--font-plex-sans), "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: var(--font-plex-mono), "IBM Plex Mono", ui-monospace, Menlo, monospace;

  /* Motion */
  --ease-precise: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-precise: cubic-bezier(0.4, 0, 1, 1);
  --ease-out-precise: cubic-bezier(0, 0, 0.22, 1);
}

:root {
  /* Tracking */
  --tr-eyebrow: 0.16em;
  --tr-tight: -0.02em;
  --tr-tighter: -0.03em;
  --tr-body: -0.005em;

  /* Leading */
  --lh-display: 0.96;
  --lh-tight: 1.04;
  --lh-snug: 1.18;
  --lh-body: 1.5;
  --lh-loose: 1.65;

  /* Archivo width axis */
  --wdth-plate: 116;     /* stamped plates, wordmark, ledger numbers */
  --wdth-display: 104;   /* hero display ≥1024 */
  --wdth-label: 88;      /* narrow Archivo labels inside plates (.plate__label) */

  /* Durations */
  --dur-fast: 200ms;
  --dur: 400ms;
  --dur-slow: 600ms;
  --dur-cinema: 900ms;
  --stagger: 100ms;

  /* Rhythm */
  --container: 1280px;
  --container-tight: 960px;
  --gutter: max(24px, 4vw);
  --section-y: clamp(96px, 14vw, 192px);
  --band-y: clamp(56px, 7vw, 96px);
  --ledger-pitch: 56px;

  /* Radii */
  --radius-card: 6px;
  --radius-control: 4px;
  --radius-chip: 2px;
  --radius-plate: 2px;

  /* Texture */
  --grain-opacity: 0.07;
  --photo-filter: saturate(0.9) contrast(1.04);

  /* Layers */
  --z-grain: 30;
  --z-nav: 50;
  --z-drawer-backdrop: 60;
  --z-drawer: 70;

  color-scheme: dark;
}
```

### 3.2 Light (opt-in via `<html class="light">`)

```css
/* =================================================================
   LIGHT MODE — warm paper. Never pure white.
   Amber darkens to burnt tungsten for text; --color-accent-line stays
   warmer for non-text lines. The band tokens do NOT change.
   ================================================================= */
:root.light {
  --color-surface: #f3eee6;
  --color-surface-deep: #e8e1d6;
  --color-elevated: #faf7f1;
  --color-elevated-2: #fdfbf7;

  --color-fg-1: #1f1c19;
  --color-fg-2: #57504a;
  --color-fg-3: #69625b;
  --color-fg-disabled: #b3aba1;

  --color-hairline: #ddd5c9;
  --color-hairline-2: #c8bfb2;
  --color-rule: #bfb3a3;            /* 1.59 on surface-deep — matches dark's 1.55 so the ledger survives the theme swap */
  --color-control-border: #857d73;
  --color-chrome: #4a443e;
  --color-chrome-bright: #2b2723;

  --color-accent: #8a5a12;
  --color-accent-deep: #6b4409;
  --color-accent-soft: rgba(138, 90, 18, 0.10);
  --color-accent-line: #a8661a;
  --color-margin-line: rgba(168, 102, 26, 0.55);

  --color-cta: #8a5a12;
  --color-cta-hover: #6b4409;
  --color-cta-fg: #faf7f1;

  /* band tokens intentionally unchanged */

  --color-cream: #f3eee6;
  --color-cream-edge: #ddd5c9;

  --color-nav-bg: rgba(243, 238, 230, 0.86);

  --color-success: #2f6a44;
  --color-warning: #7a5d18;
  --color-danger: #984728;          /* hue 17°, held ≥16° so it is never red */
  --color-info: #4f6a86;

  --grain-opacity: 0.05;
  --photo-filter: saturate(0.92) contrast(1.02);

  color-scheme: light;
}
```

### 3.3 Base, selection, focus (paste after tokens)

```css
html { transition: background-color 240ms var(--ease-precise), color 240ms var(--ease-precise); }

html, body {
  background: var(--color-surface);
  color: var(--color-fg-1);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: var(--lh-body);
  letter-spacing: var(--tr-body);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::selection { background: var(--color-accent); color: var(--color-cta-fg); }

a { color: inherit; text-decoration: none; transition: color var(--dur-fast) var(--ease-precise); }
.legal-prose a:hover { color: var(--color-chrome); } /* scoped: .band-phone, .wordmark, nav links and footer links declare their own hover */

:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
input:focus-visible, select:focus-visible, textarea:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
  border-color: var(--color-accent);
}

/* The band scope: remaps the semantic tokens so any component dropped inside
   a dark band renders correctly in both modes with no special casing. */
.on-band {
  --color-surface: var(--color-band);
  --color-surface-deep: var(--color-band);
  --color-elevated: #1b1916;        /* 1.11 vs band — grouping only */
  --color-elevated-2: #242120;      /* 1.21 vs band — plates on band use elevated-2 + control-border */
  --color-fg-disabled: #5a544c;
  --color-margin-line: rgba(227, 162, 63, 0.55);
  --color-nav-bg: rgba(15, 13, 12, 0.84);
  --color-success: #7fb48f;         /* 8.15 on band */
  --color-warning: #d4b36a;         /* 9.65 on band */
  --color-danger: #d08a6c;          /* 6.96 on band */
  --color-info: #9aa8b8;            /* 8.00 on band */
  --color-fg-1: var(--color-band-fg);
  --color-fg-2: var(--color-band-fg-2);
  --color-fg-3: var(--color-band-fg-3);
  --color-accent: var(--color-band-accent);
  --color-accent-line: var(--color-band-accent);
  --color-accent-deep: #b47a22;
  --color-accent-soft: rgba(227, 162, 63, 0.12);
  --color-rule: var(--color-band-rule);
  --color-hairline: #302c29;
  --color-hairline-2: #403b36;
  --color-control-border: var(--color-band-control-border);
  --color-chrome: #c9c1b4;
  --color-chrome-bright: #e0d9cd;
  --color-cta: #e3a23f;
  --color-cta-hover: #f0b657;
  --color-cta-fg: #1b1916;
  background: var(--color-band);
  color: var(--color-fg-1);
  color-scheme: dark;
}
```

---

## 4. Contrast table

Computed with WCAG 2.x relative luminance (script run 2026-09-17; not copied from the proposal). Text pairs need ≥4.5:1; large text and UI boundaries need ≥3:1. Every pair a component can produce is listed.

### 4.1 Dark

| Pair | surface | surface-deep | elevated | elevated-2 | Result |
|---|---|---|---|---|---|
| fg-1 | 14.29 | 15.34 | 13.03 | 11.61 | pass |
| fg-2 | 7.82 | 8.40 | 7.13 | 6.36 | pass |
| fg-3 (mono ≥11px) | 5.71 | 6.13 | 5.21 | 4.64 | pass |
| accent (text) | 7.94 | 8.52 | 7.24 | 6.45 | pass |
| accent-deep (text) | 4.80 | 5.15 | 4.38 | 3.90 | pass on surface/deep; **large text or lines only on elevated/elevated-2** |
| chrome (icons, text) | 9.83 | 10.55 | 8.96 | 7.99 | pass |
| chrome-bright | 12.51 | — | — | — | pass |
| danger (13px error text) | 6.29 | 6.75 | 5.74 | 5.11 | pass (`#d08a6c`, hue 18°) |
| success | 7.37 | 7.91 | 6.72 | 5.99 | pass |
| warning | 8.73 | 9.37 | 7.96 | 7.10 | pass |
| info | 7.24 | 7.77 | 6.60 | 5.88 | pass |
| control-border (UI 3:1) | 3.39 | 3.64 | 3.09 | **2.75 FAIL** | pass on surface/deep/elevated; **no perceivable edge may sit on elevated-2** |
| accent-line (UI 3:1) | 7.94 | 8.52 | 7.24 | 6.45 | pass |
| cta fill vs ground (UI 3:1) | 7.94 | — | 7.24 | — | pass |

| Pair | ratio | Result |
|---|---|---|
| cta-fg on cta | 7.94 | pass |
| cta-fg on cta-hover | 9.63 | pass |
| **fg-1 on accent** | **1.80** | **FAIL — forbidden. Text on amber is `--color-cta-fg`.** |
| hairline vs surface | 1.27 | decorative only |
| hairline-2 vs surface | 1.58 | decorative only |
| rule vs surface-deep | 1.55 | decorative only |
| margin-line (0.55 α, blended `#89642d`) vs surface | 3.28 | decorative; passes 3:1 anyway |
| fg-disabled vs surface | 2.34 | exempt (disabled controls); never carries content |

### 4.2 Light

| Pair | surface | surface-deep | elevated | elevated-2 | Result |
|---|---|---|---|---|---|
| fg-1 | 14.68 | 13.06 | 15.86 | 16.41 | pass |
| fg-2 | 6.86 | 6.10 | 7.41 | 7.66 | pass |
| fg-3 | 5.20 | 4.62 | 5.61 | 5.81 | pass |
| accent (text) | 5.12 | 4.55 | 5.53 | 5.72 | pass |
| accent-deep (text) | 7.40 | 6.58 | 8.00 | 8.27 | pass |
| chrome | 8.31 | 7.39 | 8.98 | 9.29 | pass |
| chrome-bright | 12.83 | — | — | — | pass |
| danger | 5.57 | 4.95 | 6.01 | 6.22 | pass (`#984728`, hue 17°) |
| success | 5.57 | 4.95 | 6.01 | 6.22 | pass (was `#3f7d52` = 4.26 fail; fixed) |
| warning | 5.34 | 4.75 | 5.77 | 5.96 | pass (was `#8a6a1e` = 4.37 fail; fixed) |
| info | 4.86 | 4.33 | 5.25 | 5.44 | pass on surface/elevated; **not on surface-deep as text** |
| control-border (UI 3:1) | 3.51 | 3.12 | 3.79 | — | pass |
| accent-line (UI 3:1) | 3.97 | 3.53 | 4.29 | 4.44 | pass |
| cta fill vs ground (UI 3:1) | 5.12 | — | 5.53 | — | pass |

| Pair | ratio | Result |
|---|---|---|
| cta-fg on cta | 5.53 | pass |
| cta-fg on cta-hover | 8.00 | pass |
| fg-1 on accent | 2.87 | **FAIL — forbidden, same rule** |
| hairline / hairline-2 / rule vs surface | 1.26 / 1.57 / 1.78 | decorative only (rule vs surface-deep 1.59, vs elevated 1.93) |
| margin-line (0.55 α, blended `#caa376`) vs surface | 2.02 | decorative only |
| fg-disabled vs surface | 1.96 | exempt |

### 4.3 Band (identical in both modes; band = `#0f0d0c`)

| Pair | ratio | Result |
|---|---|---|
| band-fg on band | 15.80 | pass |
| band-fg-2 on band | 8.65 | pass |
| band-fg-3 on band | 6.31 | pass |
| band-accent on band (display phone number) | 8.78 | pass |
| band-control-border vs band (ghost button, UI 3:1) | 3.74 | pass |
| cta-fg on band-accent | 7.94 | pass |
| chrome on band | 10.87 | pass |
| success / warning / danger / info on band (`.on-band` remap) | 8.15 / 9.65 / 6.96 / 8.00 | pass |
| band-rule vs band | 1.60 | decorative only |
| hairline / hairline-2 vs band | 1.40 / 1.75 | decorative only |
| elevated / elevated-2 vs band (`.on-band` remap) | 1.11 / 1.21 | grouping only — never the sole boundary; plates on band take control-border |
| band vs surface-deep (dark mode, the island's edge) | 1.10 | decorative; the band is one step below deep, plus its 1px band-rule |

**Boundary rule.** Hairlines and rules are texture. Anything that must be perceived as an edge (inputs, ghost buttons, plates, the NAP plate) uses `--color-control-border`. A fill step (surface → elevated, 1.10:1) is a grouping or hover cue only and never the sole boundary of a control. Inside `.on-band` the fill step is 1.11:1 — use the border. Never rely on `--color-hairline` alone for a control. `--color-control-border` is never drawn on `--color-elevated-2` in dark mode (2.75:1); if a bordered control must sit on elevated-2, use `--color-chrome` for the border (7.99:1).

---

## 5. Typography

### 5.1 Families and loading

```ts
// app/layout.tsx
import { Archivo, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],            // variable: wght 100–900, wdth 62–125
  variable: "--font-archivo",
  display: "swap",
});
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal"],
  variable: "--font-plex-sans",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal"],
  variable: "--font-plex-mono",
  display: "swap",
});

<html lang="en-CA" className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable}`}>
```

**Why Archivo.** Drawn from late-19th-century American grotesques cut for print and hard use: flat terminals, large x-height, no startup mannerisms. The width axis lets one family do stamped-plate capitals (wdth 116) and narrow ledger labels (wdth 88) the way a work order is typeset. Not on the forbidden list. Not Barlow (the licence-plate cliché). Reads as Hanken Grotesk's sibling without being confusable. Display type is never all-caps (except `.wordmark` and `.plate-*` stamps) and never italic.

### 5.2 Type scale

Sizes at four viewports (375 / 768 / 1024 / 1440). Line-height and tracking are tokens.

| Role | Class | Family · wdth · weight | 375 | 768 | 1024 | 1440 | lh | tracking |
|---|---|---|---|---|---|---|---|---|
| Display (hero) | `.display` | Archivo · 100 (<1024) / 104 (≥1024) · 500 | 41 | 56 | 57 | 80 | 0.96 | -0.03em |
| H1 (inner heroes) | `.h1` | Archivo · 104 · 500 | 36 | 38 | 51 | 60 | 1.04 | -0.03em |
| H2 (section) | `.h2` | Archivo · 100 · 400 | 30 | 30 | 35 | 46 | 1.04 | -0.02em |
| H3 (panel) | `.h3` | Archivo · 100 · 400 | 24 | 24 | 25 | 32 | 1.18 | -0.02em |
| H4 (clause, step) | `.h4` | Archivo · 100 · 500 | 22 | 22 | 22 | 22 | 1.18 | -0.02em |
| Ledger number | `.plate-num` | Archivo · 116 · 600 · tabular | 36 | 36 | 41 | 56 | 1 | -0.02em |
| Wordmark | `.wordmark` | Archivo · 116 · 600 · caps | 14 | 14 | 14 | 14 | 1 | 0.12em |
| Eyebrow | `.eyebrow` | Plex Mono · 500 · caps | 11 | 11 | 11 | 11 | 1.4 | 0.16em |
| Lead | `.body-lg` | Plex Sans · 400 | 17 | 18 | 18 | 18 | 1.65 | -0.005em |
| Body | (base) | Plex Sans · 400 | 16 | 16 | 16 | 16 | 1.5 | -0.005em |
| Body small | `.small` | Plex Sans · 400 | 15 | 15 | 15 | 15 | 1.6 | -0.005em |
| Caption | `.caption` | Plex Sans · 400 | 13 | 13 | 13 | 13 | 1.5 | 0 |
| Meta | `.meta` | Plex Mono · 400 | 13 | 13 | 13 | 13 | 1.5 | 0 |
| Value | `.value` | Plex Mono · 400 · caps | 13 | 13 | 13 | 13 | 1 | 0.08em |
| Ledger figure | `.ledger-figure` | Plex Mono · 500 · tabular | 18 | 18 | 18 | 18 | 1 | 0 |
| Band phone | `.band-phone` | Archivo · 104 · 600 · tabular | 40 | 46 | 61 | 72 | 1 | -0.02em |

### 5.3 Semantic classes (paste-ready)

```css
.display  { font-family: var(--font-display); font-variation-settings: "wdth" 100; font-weight: 500; font-size: clamp(40px, 11vw, 56px); line-height: var(--lh-display); letter-spacing: var(--tr-tighter); color: var(--color-fg-1); text-wrap: balance; }
@media (min-width: 1024px) { .display { font-variation-settings: "wdth" var(--wdth-display); font-size: clamp(44px, 5.6vw, 80px); } }
.h1       { font-family: var(--font-display); font-variation-settings: "wdth" var(--wdth-display); font-weight: 500; font-size: clamp(36px, 5vw, 60px); line-height: var(--lh-tight); letter-spacing: var(--tr-tighter); color: var(--color-fg-1); }
.h2       { font-family: var(--font-display); font-variation-settings: "wdth" 100; font-weight: 400; font-size: clamp(30px, 3.4vw, 46px); line-height: var(--lh-tight); letter-spacing: var(--tr-tight); color: var(--color-fg-1); }
.h3       { font-family: var(--font-display); font-variation-settings: "wdth" 100; font-weight: 400; font-size: clamp(24px, 2.4vw, 32px); line-height: var(--lh-snug); letter-spacing: var(--tr-tight); color: var(--color-fg-1); }
.h4       { font-family: var(--font-display); font-variation-settings: "wdth" 100; font-weight: 500; font-size: 22px; line-height: var(--lh-snug); letter-spacing: var(--tr-tight); color: var(--color-fg-1); }
.plate-num{ font-family: var(--font-display); font-variation-settings: "wdth" var(--wdth-plate); font-weight: 600; font-variant-numeric: tabular-nums; line-height: 1; letter-spacing: var(--tr-tight); }
.wordmark { font-family: var(--font-display); font-variation-settings: "wdth" var(--wdth-plate); font-weight: 600; font-size: 14px; line-height: 1; letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-fg-1); }
.eyebrow  { font-family: var(--font-mono); font-size: 11px; font-weight: 500; line-height: 1.4; text-transform: uppercase; letter-spacing: var(--tr-eyebrow); color: var(--color-accent); display: inline-flex; align-items: center; gap: 12px; }
.eyebrow::before { content: ""; width: 24px; height: 1px; background: var(--color-accent-line); flex: none; }
.eyebrow--muted { color: var(--color-fg-3); }
.eyebrow--muted::before { background: var(--color-fg-3); }
.eyebrow--bare::before { display: none; }
.body-lg  { font-size: clamp(17px, 1.2vw, 18px); line-height: var(--lh-loose); color: var(--color-fg-2); }
.small    { font-size: 15px; line-height: 1.6; color: var(--color-fg-2); }
.meta     { font-family: var(--font-mono); font-size: 13px; line-height: 1.5; color: var(--color-fg-3); letter-spacing: 0; }
.value    { font-family: var(--font-mono); font-size: 13px; line-height: 1; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-fg-3); }
.caption  { font-size: 13px; color: var(--color-fg-3); }
.ledger-figure { font-family: var(--font-mono); font-size: 18px; font-weight: 500; font-variant-numeric: tabular-nums; line-height: 1; }
.band-phone { font-family: var(--font-display); font-variation-settings: "wdth" var(--wdth-display); font-weight: 600; font-variant-numeric: tabular-nums; font-size: clamp(40px, 6vw, 72px); line-height: 1; letter-spacing: var(--tr-tight); color: var(--color-accent); }
.band-phone:hover, .band-phone:focus-visible { color: var(--color-accent); } /* stays amber; the underline is the hover (7.4) */
.wordmark:hover { color: var(--color-fg-1); }
.text-accent { color: var(--color-accent); }
```

### 5.4 Pairing rules

- Archivo for anything ≥22px and for stamps. Plex Sans for everything the reader reads. Plex Mono for anything the reader scans: eyebrows, values, meta, NAP, captions, tags, the ticket strip.
- Colour by role: `fg-1` for headlines, list items, and anything the reader must act on. `fg-2` for supporting paragraphs. `fg-3` only in mono or captions, never for a paragraph.
- Display headlines are one colour (`fg-1`). Amber appears in the hero only as the plate lamp and the eyebrow rule; the strike in How we quote is the headline-adjacent amber moment. No italic, no second colour word, no accent-coloured `<em>` (that is Maple's device).
- Numbers are numerals ("2–4 hours", "$110"). Ranges use an en dash. Times use "H" in mono values (`TYPICAL 2–4 H`) and "hours" in prose.
- Max line lengths: display 14ch per line, h2 22ch, lead 44ch, body 60ch, ledger clause 52ch.
- `.ledger-strike` is 23ch at 18px mono = 264px; any container narrower than 280px must give it a full-width row (9.7 does this on phones).

---

## 6. Texture and atmosphere

Depth comes from four graphite steps, hairlines and grain. No gradient blobs, radial glows, blur cards or drop shadows on any marketing surface.

### 6.1 Grain — site-wide, below the nav

```css
body::after {
  content: ""; position: fixed; inset: 0; z-index: var(--z-grain); pointer-events: none;
  opacity: var(--grain-opacity); mix-blend-mode: soft-light; background-size: 160px 160px;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.94 0 0 0 0 0.90 0 0 0 0 0.85 0 0 0 0.9 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>");
}
```
Applied: every page, both modes. The nav (z 50) and drawer (z 60/70) sit above it and are grain-free; that is intended — chrome is clean, paper is grained. Applied over everything below the nav, plates included (0.07 soft-light on a photo is invisible in practice). Photos are not double-grained by any other rule.

### 6.2 Ledger rules — How we quote, Visit, legal pages

```css
.ledger-bg {
  position: absolute; inset: 0; pointer-events: none; z-index: 0;
  background-image: repeating-linear-gradient(180deg, var(--color-rule) 0 1px, transparent 1px var(--ledger-pitch));
  background-position: 0 24px;
  -webkit-mask-image: radial-gradient(120% 80% at 50% 40%, #000 30%, transparent 85%);
          mask-image: radial-gradient(120% 80% at 50% 40%, #000 30%, transparent 85%);
}
```
The parent section is `position: relative; isolation: isolate` and its content wrapper is `position: relative; z-index: 1`. Not applied on Hero, Services, Process, Reviews, band or footer.

### 6.3 Amber margin line — Hero, How we quote, Visit, every inner-page hero

```css
.margin-line { position: relative; }
@media (min-width: 1024px) {
  .margin-line::before {
    content: ""; position: absolute; top: 0; bottom: 0; width: 1px; pointer-events: none;
    background: var(--color-margin-line);
    left: clamp(8px, calc(50% - min(var(--container), 100%) / 2 + var(--gutter) - 24px), 50%);
  }
}
```
Rendered at ≥1024 only. At 1024 it resolves to 17px from the viewport edge; at ≥1382 it locks 24px left of the text column. Below 1024 it is not rendered — the section's `.section-rule` (6.5) carries the cue instead.

### 6.4 Engineering grid — plates and the map slot

```css
.plate { position: relative; overflow: hidden; border: 1px solid var(--color-control-border); border-radius: var(--radius-plate); background: var(--color-surface-deep); }
.plate--pending {
  background-image:
    linear-gradient(var(--color-hairline-2) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline-2) 1px, transparent 1px),
    linear-gradient(var(--color-hairline) 1px, transparent 1px),   linear-gradient(90deg, var(--color-hairline) 1px, transparent 1px);
  background-size: 96px 96px, 96px 96px, 24px 24px, 24px 24px;
}
.plate__mark { position: absolute; width: 12px; height: 12px; border-color: var(--color-chrome); border-style: solid; border-width: 0; }
.plate__mark--tl { top: 8px; left: 8px; border-top-width: 1px; border-left-width: 1px; }
.plate__mark--tr { top: 8px; right: 8px; border-top-width: 1px; border-right-width: 1px; }
.plate__mark--bl { bottom: 8px; left: 8px; border-bottom-width: 1px; border-left-width: 1px; }
.plate__mark--br { bottom: 8px; right: 8px; border-bottom-width: 1px; border-right-width: 1px; }
.plate__lamp { position: absolute; top: 16px; left: 16px; width: 8px; height: 8px; background: var(--color-accent-line); }
.plate__label { font-family: var(--font-display); font-variation-settings: "wdth" var(--wdth-label); font-size: 11px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: var(--color-fg-3); }
.plate__stamp { position: absolute; right: 16px; top: 16px; writing-mode: vertical-rl; transform: rotate(180deg); font-family: var(--font-display); font-variation-settings: "wdth" var(--wdth-plate); font-weight: 600; font-size: clamp(40px, 5vw, 64px); letter-spacing: -0.02em; color: var(--color-fg-2); opacity: 0.22; white-space: nowrap; user-select: none; }
.plate__caption { position: absolute; left: 12px; bottom: 12px; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-fg-1); background: color-mix(in srgb, var(--color-surface-deep) 80%, transparent); padding: 6px 8px; border-radius: var(--radius-chip); }
.plate__img { position: absolute; inset: 0; object-fit: cover; filter: var(--photo-filter); transition: filter var(--dur-fast) var(--ease-precise); }
.plate:hover .plate__img { filter: saturate(1) contrast(1.04); }
```
Stamp, marks and lamp are `aria-hidden`. Every pending plate has `role="img"` and an `aria-label` equal to its caption.

### 6.5 Section-opening rule with running label and citation

```css
.section-rule { display: flex; justify-content: space-between; align-items: baseline; gap: 24px; padding-bottom: 12px; border-bottom: 1px solid var(--color-rule); margin-bottom: 40px; }
.section-rule .value { color: var(--color-fg-3); }
.section-rule .value--cite { text-align: right; }
.section-rule { flex-wrap: wrap; row-gap: 8px; }
@media (max-width: 767px) { .section-rule .value--cite { flex-basis: 100%; text-align: left; } .section-rule .value { line-height: 1.4; } }
```
Used at the top of How we quote (`HOW WE QUOTE` left · `SOURCE: TERMS OF SERVICE §2–3 · UPDATED 2026-06-30` right), Services (`SERVICES` · `04 CATEGORIES`), Process (`PROCESS` · `TYPICAL VISIT`), Reviews (`REVIEWS` · `02 ON FILE`), Visit (`FIND US` · `BY APPOINTMENT`), and on every inner page under the hero. This replaces the bare `.eyebrow` as the section opener; the `.eyebrow` class is still used inside plates and lists.

### 6.6 Ticket strip — under the hero and under every inner-page hero

```css
.ticket { position: relative; display: flex; flex-wrap: wrap; column-gap: 20px; row-gap: 6px; align-items: center; min-height: 48px; padding-block: 12px; border: 0; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-fg-3); }
.ticket::before, .ticket::after { content: ""; position: absolute; left: 0; right: 0; height: 1px; background: var(--color-rule); }
.ticket::before { top: 0; } .ticket::after { bottom: 0; }
/* The two lines draw once on the home hero (7.1 row 0); elsewhere they are static. */
.hero .ticket::before, .hero .ticket::after { transform-origin: left; animation: reveal-rule var(--dur-slow) var(--ease-precise) forwards; }
.ticket__sep { color: var(--color-accent); }
.ticket__item--desktop { display: none; }
@media (min-width: 768px) { .ticket__item--desktop { display: inline; } }
```
Content never animates; on the home hero the strip's two lines draw once on page load per 7.1 row 0 (the keyframe runs on `::before`/`::after`, not on the text). Content in 10.1.

---

## 7. Motion

Easing `--ease-precise` for everything. Durations: 200 hover · 400 state · 600 reveal · 900 cinema. Stagger 100ms. Transforms and opacity only. No autoplay loops, marquee, parallax, hover scale or hover lift.

### 7.1 Page load — hero only, CSS keyframes (no JS)

| Order | Element | Delay | Duration | Property |
|---|---|---|---|---|
| 0 | the `.section-rule` under an inner-page hero (border via `::after`; the home hero has none), hero margin line (`.hero.margin-line::before` → `transform-origin: top; animation: reveal-rule-y`), ticket strip lines (`.ticket::before/::after`, 6.6) | 0 | 600 | rules `scaleX 0→1` (origin left); margin line `scaleY 0→1` (origin top) |
| 1 | eyebrow | 80 | 600 | `opacity 0→1`, `y 14→0` |
| 2–5 | headline lines 1–4 | 180 / 280 / 380 / 480 | 600 | same |
| 6 | supporting paragraph | 580 | 600 | same |
| 7 | actions row | 680 | 600 | same |
| 8 | spec plate | 300 | 900 | `opacity 0→1` only |
| — | nav | static | — | — |

```css
.reveal { opacity: 0; transform: translateY(14px); animation: reveal var(--dur-slow) var(--ease-precise) forwards; }
.reveal-1 { animation-delay: 80ms; }  .reveal-2 { animation-delay: 180ms; } .reveal-3 { animation-delay: 280ms; }
.reveal-4 { animation-delay: 380ms; } .reveal-5 { animation-delay: 480ms; } .reveal-6 { animation-delay: 580ms; }
.reveal-7 { animation-delay: 680ms; }
.reveal-plate { opacity: 0; animation: reveal-opacity var(--dur-cinema) var(--ease-precise) 300ms forwards; }
.reveal-rule { transform: scaleX(0); transform-origin: left; animation: reveal-rule var(--dur-slow) var(--ease-precise) forwards; }
/* The margin line is a vertical ::before (6.3), so a class cannot be applied to it and scaleX on a 1px-wide line is invisible:
   the keyframe is attached to the pseudo-element itself and scales on Y from the top. */
.hero.margin-line::before { transform-origin: top; animation: reveal-rule-y var(--dur-slow) var(--ease-precise) forwards; }
/* inner-page heroes only: the section rule that follows the hero draws in; the home hero opens with .eyebrow--muted */
.hero .section-rule { border-bottom: 0; position: relative; }
.hero .section-rule::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--color-rule); transform-origin: left; animation: reveal-rule var(--dur-slow) var(--ease-precise) forwards; }
@keyframes reveal { to { opacity: 1; transform: translateY(0); } }
@keyframes reveal-opacity { to { opacity: 1; } }
@keyframes reveal-rule { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes reveal-rule-y { from { transform: scaleY(0); } to { transform: scaleY(1); } }
```

### 7.2 Scroll reveal — one client wrapper

The wrapper emits no inline motion styles and identical markup on server and client; the hidden state lives in CSS and is gated on the `html.js` class that the pre-hydration script stamps (9.12). No-JS users never see a hidden element; reduced-motion users get the final state from CSS.

```tsx
// components/ui/Reveal.tsx
"use client";
import { useInView } from "framer-motion";
import { useRef, type ElementType, type ReactNode } from "react";

type Props = { children: ReactNode; delay?: number; as?: ElementType; className?: string };

export function Reveal({ children, delay = 0, as: Tag = "div", className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <Tag ref={ref} data-reveal={inView ? "in" : "out"} className={className}
         style={{ transitionDelay: `${delay}s` }}>
      {children}
    </Tag>
  );
}
```
```css
/* hidden only when the pre-hydration script has stamped html.js */
html.js [data-reveal="out"] { opacity: 0; transform: translateY(14px); }
[data-reveal] { transition: opacity var(--dur-slow) var(--ease-precise), transform var(--dur-slow) var(--ease-precise); }
@media (prefers-reduced-motion: reduce) { [data-reveal] { opacity: 1 !important; transform: none !important; transition: none !important; } }
```
Used on section headers and on repeated items with `delay={i * 0.1}`. Nothing re-hides. Not used on the hero (CSS handles it) or on the nav. `useInView` returns `false` on the server and on the first client render, so both trees carry `data-reveal="out"` — no hydration mismatch.

### 7.3 The strike — the only bespoke animation

Server HTML is the final, visible state (`initial={false}`). The hidden state is applied only after mount, only when `useReducedMotion()` is false, and only while the row is not yet in view. The accessible text is real content (`.sr-only`), not an `aria-label` on a role-less span.

```tsx
// components/marketing/LedgerStrike.tsx
"use client";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
const EASE = [0.22, 1, 0.36, 1] as const;

export function LedgerStrike({ figure, label }: { figure: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (!reduce) setArmed(true); }, [reduce]);
  const hidden = armed && !inView;
  return (
    <span ref={ref} className="ledger-strike">
      <span className="sr-only">{figure}, {label}</span>
      <span className="ledger-figure strike" aria-hidden>
        {figure}
        <motion.i className="strike__line"
          initial={false}
          animate={hidden ? { scaleX: 0 } : { scaleX: 1 }}
          transition={hidden ? { duration: 0 } : { duration: 0.4, ease: EASE }} />
      </span>
      <motion.span className="ledger-figure waived" aria-hidden
        initial={false}
        animate={hidden ? { opacity: 0, x: -6 } : { opacity: 1, x: 0 }}
        transition={hidden ? { duration: 0 } : { duration: 0.4, ease: EASE, delay: 0.25 }}>
        {label}
      </motion.span>
    </span>
  );
}
```
`layout.tsx` also carries `<noscript><style>.strike__line{transform:scaleX(1)!important}.waived{opacity:1!important;transform:none!important}</style></noscript>` so the final state is forced even if framer's inline styles are ever present without JS.
```css
.ledger-strike { display: inline-flex; align-items: baseline; gap: 16px; white-space: nowrap; }
@media (max-width: 767px) { .ledger-strike { gap: 12px; } }
.strike { position: relative; color: var(--color-fg-1); }
.strike__line { position: absolute; left: -2px; right: -2px; top: 50%; height: 2px; margin-top: -1px; background: var(--color-accent-line); transform-origin: left; display: block; }
.waived { color: var(--color-accent); }
@media (prefers-reduced-motion: reduce) { .strike__line { transform: scaleX(1) !important; } .waived { opacity: 1 !important; transform: none !important; } }
```
Figure and label are the same face, weight and size (mono 18px/500). The strike is never used anywhere else on the site — not on inner pages, not in the ticket strip, not in legal. The hand-rolled IntersectionObserver variant is dropped; framer's `useInView` + `animate` is the single mechanism.

> **Amended 2026-09-18.** The strike is armed by `useInView` (once, amount 0.6) but drawn by CSS transitions on `.strike__line` (transform, `--dur-slow`) and `.waived` (opacity + transform, `--dur`, 450ms delay), with the hidden start state gated on `html.js`. It is no longer a framer-motion animation: framer 13 runs transforms through WAAPI, and a finished fill-forwards animation keeps the element on its own compositor layer for the life of the page. `.ledger-bg` likewise fades with a surface-coloured overlay gradient (`--ledger-surface`, set to `surface-deep` under `#how-we-quote`) instead of `mask-image`, so it never needs a layer of its own. Both changes are compositing hygiene; rendering was verified correct in an independent headless Chromium after the change.

### 7.4 Hover and focus (200ms)

| Element | Rest | Hover | Active |
|---|---|---|---|
| `.btn--primary` | cta / cta-fg | cta-hover | `translateY(1px)` |
| `.btn--ghost` | border control-border, fg-1 | border chrome | `translateY(1px)` |
| `.link-mono` | fg-1, underline accent-deep, offset 4px | accent, offset 6px | — |
| Nav link | fg-2 | fg-1 + underline `scaleX 0→1` from left in accent-line | — |
| Ledger row | transparent | bg elevated; number → accent | — |
| Service panel | surface | elevated; index → accent | — |
| Plate | caption α .8, `saturate(.9)` | caption α 1, `saturate(1)` | — |
| Band phone | accent, no underline | 2px underline `scaleX 0→1` in band-accent | — |

Focus-visible: 2px accent outline, 2px offset. Inputs: 2px accent outline at 2px offset, border switches to accent (7.94:1 dark / 5.12:1 light against surface; 8.52 / 4.55 against surface-deep). No accent-soft ring — at 3px it blends to 1.2:1 and is not perceivable; `--color-accent-soft` is for hover tints only. Theme swap: `html` 240ms background/colour.

### 7.5 Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
  .reveal, .reveal-plate { opacity: 1; transform: none; }
  .reveal-rule, .hero.margin-line::before, .hero .section-rule::after, .ticket::before, .ticket::after { animation: none; transform: none; }
  html { transition: none; }
}
```
Server HTML carries no inline motion styles; `<Reveal>` content is hidden only after `html.js` is stamped and shown again by `useInView`. `<LedgerStrike>` renders visible on the server (`initial={false}`) and hides only after mount, only when `useReducedMotion()` is false, and only while not yet in view. No-JS and reduced-motion users get the final state. The nav drawer and services panel are CSS transitions on a `data-open` attribute (9.1), so the block above covers them.

---

## 8. Layout system

### 8.1 Primitives

```css
.container-x     { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); }
.container-tight { width: 100%; max-width: var(--container-tight); margin-inline: auto; padding-inline: var(--gutter); }
.section { padding-block: var(--section-y); }
.band    { padding-block: var(--band-y); }
.hairline { border: 0; border-top: 1px solid var(--color-hairline); margin: 0; }
.grid-12 { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; }
```

Column arithmetic (the numbers the hero depends on): at 1280 the gutter is 51px, the inner width 1178px, a column 76.2px; cols 1–8 = 778px, cols 9–12 = 377px. At 1024 the gutter is 41px, a column 56.5px; cols 1–8 = 620px. At 768 the gutter is 31px, a column 32.8px.

### 8.2 Breakpoints

| Name | Range | Rules |
|---|---|---|
| Phone | <768 (design at 375) | Single column. `.grid-12` collapses to `grid-template-columns: 1fr`. Plates go full-bleed to the gutter. Hero display at wdth 100. Ticket strip shows 3 items. Margin line hidden. Process ruler vertical. |
| Tablet | 768–1023 (design at 768) | 12 columns stay but compositions compress: hero text cols 1–12 then plate cols 1–8; ledger columns 1–12 with the sticky block on top; services grid 2-up. Margin line hidden. |
| Desktop | 1024–1439 (design at 1024) | Full compositions. Sticky columns engage. Margin line renders. |
| Wide | ≥1440 | Container locks at 1280; only gutters grow. Plates may bleed 40px past the container edge. |

### 8.3 Asymmetry rules

- Columns are never equal. Hero: text 8 / plate 4. How we quote: sticky text 4 / ledger 8, because the ledger is the content and the headline is its caption.
- One element per home section breaks the grid: hero plate bleeds right 40px; the ledger's clause numbers hang in their own 72px column; the Maintenance panel spans two rows; the process step 2 is the largest; review 2 is indented to cols 7–12; the fleet plate (with a real photo) overlaps 32px into Reviews; the band phone number overpowers its headline.
- Negative space is a material: `--section-y` is never reduced to fit; sections that feel empty get a section rule and a citation, not filler.

---

## 9. Components

Every component uses tokens only. Icons: lucide-react, `strokeWidth={1.5}`, `size={16}` in text and `size={20}` in nav/controls, colour `chrome` or `fg-3`.

### 9.1 Nav — `components/marketing/Nav.tsx` (`"use client"` for drawer state only)

- Anatomy: 72px tall (64 on phone), `sticky top-0`, `z-index: var(--z-nav)`, `background: var(--color-nav-bg)`, `backdrop-filter: blur(12px) saturate(1.1)`, `border-bottom: 1px solid var(--color-hairline)`. No shadow.
- Left: `.wordmark` `AKAAL AUTO HUB` linking `/`. The existing `logo.png` is not used until the client confirms it (`// TODO(client)`).
- Centre (≥1024): links 14px/500 fg-2, each `min-height: 44px; display: inline-flex; align-items: center; padding-inline: 8px` (touch target): `Services` (opens panel) · `How we quote` (`/#how-we-quote`) · `Fleet` · `About` · `Contact`. Hover/focus/aria-current: fg-1 with a 1px underline in accent-line growing `scaleX 0→1` from left, 200ms.
- Services panel: elevated, 1px control-border, radius 6, 320px wide, four rows `index (mono 11 fg-3) · name (15 fg-1) · one-liner (13 fg-2)`, opens on hover and focus, 200ms opacity + y 6→0, closes on Escape and outside click.
- Right (≥1024): `.btn--primary .btn--sm .btn--tel` `Call (639) 637-0009` with `Phone` 16 → `tel:+16396370009`; 12px gap; `.btn--ghost .btn--sm` `Book` → `/book`. Between 1024 and 1279 (a touch viewport on iPad landscape) the primary collapses to `.btn--primary .btn--square` (44px, icon only, `aria-label="Call (639) 637-0009"`) and `.btn--sm` becomes 44px tall in that range (9.3) so the row aligns. The number is never printed twice in the cluster: no `.link-mono` in the nav.
- Phone (<1024): wordmark left; right: 44px ghost square `Phone` (tel:) and 44px ghost square `Menu`. Drawer from the right: surface-deep, `max-width: 320px`, `z-index: var(--z-drawer)`, 400ms `translateX(100% → 0)`; backdrop `rgba(19,17,16,.6)` at `--z-drawer-backdrop`. Drawer content top to bottom: `.eyebrow--muted` `CALL NOW`; the phone number as `.h1`-scale Archivo 600 accent tel: link (the dominant element); a 1px rule; link stack Archivo wdth 100 28px/400 with hairline dividers; `.btn--ghost .btn--block` `Book a diagnostic`; footer row with ThemeToggle. Escape closes, focus trapped, `aria-expanded` and `aria-controls` wired, body scroll locked.
- Motion: the drawer and the services panel animate with CSS transitions on a `data-open` attribute (covered by 7.5). If framer is used instead, both must short-circuit on `useReducedMotion()` exactly as `<LedgerStrike>` does.

### 9.2 Footer — `components/marketing/Footer.tsx` (server)

- Wrapper `<footer class="on-band">`, `border-top: 1px solid var(--color-band-rule)`, `padding: 64px 0 32px`. Dark in both modes.
- Row 1 (`.grid-12`, `row-gap: 32px`): cols 1–4 `.wordmark` + 15px fg-2 "Independent auto repair in Saskatoon. Diagnostic first, written estimate, no surprises."; cols 6–7 `.value` `PAGES` over 14px fg-2 links (`.footer__link`, `min-height: 44px` on touch; `.footer__link:hover { color: var(--color-fg-1); }`) Services · Fleet · About · Contact · Book; cols 8–9 `POLICY` → How we quote · Privacy · Terms; cols 10–12 `VISIT` → `.meta` fg-2 address (2 lines), phone (tel:), email (mailto:), "By appointment — call to confirm" `// TODO(client)`.
- Row 2 after a `.hairline`: `.meta` 12px `© 2026 Akaal Autohub` left; right: `.link-mono` `Sibling shop for detailing: Maple Auto Studio` + `ArrowUpRight` (→ `https://mapleauto.studio`, `rel="noopener"`) and the ThemeToggle.
- No social icons, newsletter, back-to-top. Phone order: wordmark → Visit → Pages → Policy.

### 9.3 Button — `.btn`

```css
.btn { display: inline-flex; align-items: center; gap: 10px; height: 44px; padding: 0 22px; border-radius: var(--radius-control); font-family: var(--font-body); font-size: 14px; font-weight: 500; letter-spacing: var(--tr-body); cursor: pointer; white-space: nowrap; border: 1px solid transparent;
  transition: background var(--dur-fast) var(--ease-precise), border-color var(--dur-fast) var(--ease-precise), color var(--dur-fast) var(--ease-precise), transform var(--dur-fast) var(--ease-precise); }
.btn--primary { background: var(--color-cta); color: var(--color-cta-fg); }
.btn--primary:hover { background: var(--color-cta-hover); color: var(--color-cta-fg); }
.btn--primary:active { transform: translateY(1px); }
.btn--ghost { background: transparent; color: var(--color-fg-1); border-color: var(--color-control-border); }
.btn--ghost:hover { border-color: var(--color-chrome); color: var(--color-fg-1); }
.btn--ghost:active { transform: translateY(1px); }
.btn--sm { height: 36px; padding: 0 16px; font-size: 13px; }
/* Touch: every small control meets the 44px target. Also 1024–1279 so the collapsed nav Call square and Book align. */
@media (pointer: coarse), (min-width: 1024px) and (max-width: 1279px) { .btn--sm { height: 44px; padding: 0 18px; } }
.btn--lg { height: 56px; padding: 0 28px; font-size: 15px; }
.btn--block { width: 100%; justify-content: center; }
.btn--square { width: 44px; height: 44px; padding: 0; justify-content: center; }
.btn--tel { font-variant-numeric: tabular-nums; }
.link-mono { font-family: var(--font-mono); font-size: 13px; color: var(--color-fg-1); text-decoration: underline; text-decoration-color: var(--color-accent-deep); text-underline-offset: 4px; display: inline-flex; align-items: center; gap: 8px;
  transition: text-underline-offset var(--dur-fast) var(--ease-precise), color var(--dur-fast) var(--ease-precise); }
.link-mono:hover { text-underline-offset: 6px; color: var(--color-accent); }
```

| Variant | Use | Tokens |
|---|---|---|
| Primary (`.btn--primary .btn--tel`) | **Tap-to-call is the primary action everywhere.** Label `Call (639) 637-0009` with `Phone` 16. `href="tel:+16396370009"`. | cta, cta-hover, cta-fg |
| Secondary (`.btn--ghost`) | `Book a diagnostic` → `/book`; `Fleet & commercial`; `Open in Google Maps` | fg-1, control-border → chrome |
| Ghost square (`.btn--ghost .btn--square`, 44px) | nav phone/menu, ThemeToggle, collapsed nav Call (primary) | as ghost |
| Text (`.link-mono`) | inline navigational links | fg-1, accent-deep underline |

There is no `.btn--ink` and no secondary amber variant. The only amber fill on the site is `.btn--primary`.

### 9.4 Eyebrow — `.eyebrow`

Mono 11/500 caps, 0.16em, 24px leading rule in accent-line. `--muted` for the hero (fg-3 rule and text). `--bare` inside plates. Never centred.

### 9.5 SectionHeading — `components/ui/SectionHeading.tsx` (server)

Anatomy: `.section-rule` (running label left, citation right) → `.h2` (max 22ch, cols 1–7) → optional lead 16px fg-2 (cols 9–12, `align-self: end`, max 38ch). Props: `label`, `cite`, `title`, `lead`, `id`. The lead sits baseline-aligned to the last line of the title at ≥1024; below it stacks 16px under the title. Wrapped in `<Reveal>`.

### 9.6 ServiceCard — `components/marketing/ServicePanel.tsx` (server)

The services section is a ruled table, not a card grid: `.grid-12` with `gap: 1px; background: var(--color-hairline)` so the hairline gaps read as table rules; each panel `background: var(--color-surface); padding: 32px`. Panels are unequal by design: Maintenance spans cols 1–7 rows 1–2 and carries a plate; Mechanical and Performance are cols 8–12 rows 1 and 2; Detailing is a full-width strip in row 3 with its inventory set as one running mono line. Anatomy per panel: index `.meta` 12px top-left → `.h3` (28px in the two small panels) → one sentence 15px fg-2 → list (15px fg-1, 8px gap, no bullets; two columns in Maintenance) → `.link-mono` `See <category>` + `ArrowRight`. Hover: panel → elevated, index → accent. No icons, no lift, no shadow. Tablet 768–1023: Maintenance cols 1–6 rows 1–2 (plate stays, aspect 4/3); Mechanical cols 7–12 row 1; Performance cols 7–12 row 2; Detailing cols 1–12 row 3 unchanged; panel padding 24px; small-panel `.h3` at 24px. Phone: single column, Maintenance first, Detailing strip last, hairline gaps persist.

### 9.7 QuoteStep (ledger row) — `components/marketing/LedgerRow.tsx` (server) + `LedgerStrike` (client, row 01 only)

```css
.ledger-row { display: grid; grid-template-columns: 72px 1fr auto; column-gap: 24px; align-items: baseline; padding-block: 28px; border-top: 1px solid var(--color-rule); transition: background var(--dur-fast) var(--ease-precise); }
.ledger-row:last-of-type { border-bottom: 1px solid var(--color-rule); }
.ledger-row:hover, .ledger-row:focus-within { background: var(--color-elevated); }
.ledger-row:hover .ledger-row__num { color: var(--color-accent); }
.ledger-row__num { font-size: clamp(36px, 4vw, 56px); color: var(--color-fg-3); transition: color var(--dur-fast) var(--ease-precise); }
.ledger-row__tag { margin-top: 12px; }
.ledger-row__value { text-align: right; justify-self: end; }
.ledger-sig { height: 2px; background: var(--color-accent-line); margin-top: 40px; width: 96px; }
@media (max-width: 767px) { .ledger-row { grid-template-columns: 48px 1fr; row-gap: 16px; } .ledger-row__num { font-size: 36px; } .ledger-row__value { grid-column: 1 / -1; justify-self: start; text-align: left; } }
/* Phone value spans the full 327px row: the strike (23ch at 18px mono = 264px, 5.4) does not fit the 255px second column. */
```
Anatomy: number (`.plate-num .ledger-row__num`) · clause (`.h4` fg-1 + 15px/1.6 fg-2 max 52ch + `.value .ledger-row__tag` `TERMS §N`) · value (`.value` right-aligned; row 01 uses `<LedgerStrike>` instead). No fill, no radius, no shadow. The ledger closes with `.ledger-sig`, a 96px × 2px amber signature line.

### 9.8 ReviewCard — `components/marketing/Review.tsx` (server)

Not a card. Anatomy: 24px × 2px rule in accent-line → quote → `.meta` attribution `Name · Service`. Two sizes: `--lead` (Archivo wdth 100/400, `clamp(26px, 3vw, 40px)`, lh 1.18, fg-1) and `--follow` (Plex Sans 18px, lh 1.65, fg-2, 1px `--color-rule` top with 24px padding). No quotation glyph, no stars, no avatars, no job titles. Content only from `lib/content/reviews.ts`, cut at the last complete sentence.

### 9.9 HoursBlock / NAP plate — `components/marketing/NapPlate.tsx` (server)

`background: var(--color-elevated); border: 1px solid var(--color-control-border); border-radius: var(--radius-plate); padding: 32px`. Rows separated by 1px `--color-rule`, each row `.value` label (11px, fg-3) over its value: `ADDRESS` → "Unit 10, 331 60th St E" / "Saskatoon, SK S7K 8C8" (fg-1 16px) · `PHONE` → `(639) 637-0009` as Archivo wdth 100 20px/500 fg-1 tel: link · `EMAIL` → `info@akaalautohub.ca` `.link-mono` · `HOURS` → fg-2 "By appointment — call or text to confirm today's hours." `// TODO(client): real hours` · `DROP-OFF` → "After-hours drop-off may be available — ask when you book." The hours row renders from `business.hours`; while `null` it prints the appointment line. Never invents hours.

### 9.10 PhotoSlot — `components/ui/Plate.tsx` (server)

Props: `aspect` (e.g. `"4/5"`), `src?`, `alt`, `caption`, `stamp`, `variant?: "photo" | "spec" | "map"`, `priority?`.
- With `src`: `next/image` `fill`, `sizes` per slot, `.plate__img` with `--photo-filter`; caption bottom-left; crop marks stay. `.plate--pending` is off.
- Without `src` (`variant="photo"`): `.plate--pending` grid + four crop marks + rotated `.plate__stamp` (real shop data) + caption suffixed ` · PENDING`. Never a grey box, never an icon.
- `variant="spec"` (hero, and About's shop plate): the plate is content, not a stand-in. Anatomy over the grid: `.plate__lamp` (8px amber square) → `.wordmark` → mono 13 fg-1 lines `UNIT 10 · 331 60TH ST E` / `SASKATOON SK · S7K 8C8` → 1px accent-line rule → `TEL (639) 637-0009` (tel:) / `INFO@AKAALAUTOHUB.CA` (mailto:) → rule → `.value` rows `DIAGNOSTIC · WAIVED ON REPAIR` / `ESTIMATE · IN WRITING FIRST` / `TURNAROUND · 2–4 H`. Padding 32px, rows 12px apart; the row labels (`DIAGNOSTIC`, `ESTIMATE`, `TURNAROUND`) are `.plate__label` (Archivo, wdth 88 — 6.4) and the values stay `.value` mono. No price figure appears here. When `src` is supplied the same data collapses into a 240px `.plate__chip` (surface-deep 90%, 1px control-border, 16px padding: wordmark, address line, phone) pinned bottom-left over the photo, and the caption moves bottom-right. Both states built now; `src` is the only switch.
- `variant="map"`: renders exactly like `variant="photo"` pending (grid, four crop marks, rotated stamp `UNIT 10`, caption `331 60TH ST E · PENDING`) — no lamp, no pin, no centred marker of any kind — plus a `.btn--ghost` `Open in Google Maps` + `ArrowUpRight` overlay (44px; never `--sm` on a plate, it is the only way to open the map on phones) pinned bottom-right (not bottom-left, so it does not sit where Maple's chip sits). No coordinates are printed anywhere. When shot #5 (11) exists it is the `src`; when a Google Business Profile exists the embed iframe replaces the image and the button stays.
- Every pending plate carries `// TODO(client): photo` in the JSX and `data-pending` on the element; the build fails CI (`scripts/check-pending.ts`) if `data-pending` is present when `NEXT_PUBLIC_RELEASE=1`.

### 9.11 FormField — `components/ui/FormField.tsx` (client, RHF)

Anatomy: `.value` label (11px caps fg-3, `for` wired) → control → optional hint `.caption` → error 13px `--color-danger` with `role="alert"`. Control: 48px tall (textarea 144px), `background: var(--color-surface-deep)`, `border: 1px solid var(--color-control-border)`, radius 4, 15px fg-1 Plex Sans, padding 0 14px, placeholder fg-3. Focus: 2px accent outline at 2px offset, border → accent (3.3). Invalid: border danger. Disabled: fg-disabled text, hairline-2 border. Select uses a lucide `ChevronDown` 16 chrome, native menu. Phone field present and required (`inputmode="tel"`, `autocomplete="tel"`). Honeypot `website` field is visually hidden, `tabindex="-1"`, `autocomplete="off"`.

### 9.12 ThemeToggle — `components/ui/ThemeToggle.tsx` (client)

44px `.btn--ghost .btn--square`, lucide `Sun`/`Moon` 16/1.5 chrome, `aria-label="Switch to light mode"` / dark. Toggles `class="light"` on `<html>`, persists in `localStorage` (`akaal-theme`), reads `prefers-color-scheme` only when nothing stored. Inline pre-hydration script in `layout.tsx` sets the class before paint to avoid a flash; the same script runs `document.documentElement.classList.add('js')`, which is the gate for the `<Reveal>` hidden state (7.2).

---

## 10. Page specs

### 10.1 Home

Order (locked): Hero → How we quote → Services → Process → Fleet band → Reviews → Visit → CTA band → Footer.

Section surfaces: surface → surface-deep → surface → surface-deep → elevated → surface → **surface** → band → band. Visit sits on surface so the page ends surface → band → band, not deep → deep → deep; the band is its own step below deep (3.1).

**Hero** — `<section class="hero margin-line">`, surface, `min-height: calc(100svh - 72px)`, `padding-block: clamp(64px, 10vw, 128px)`, content vertically centred, `overflow-x: clip`. `.grid-12`.
- Cols 1–8: `.eyebrow--muted` `SASKATOON, SK · INDEPENDENT REPAIR` (the wordmark already says Akaal Auto Hub 20px above it; `line-height: 1.4` so a wrapped eyebrow at 375 stays legible); 20px; `.display` in four hard lines, one colour (fg-1, no accent glyph): `Repairs quoted` / `in writing,` / `before we` / `touch the car.` (wdth 104, weight 500, `clamp(44px, 5.6vw, 80px)` at ≥1024 — "Repairs quoted" measures ≈650px at 80px and cols 1–8 are 778px at 1280, 620px at 1024 where the size is 57px ≈ 480px; no fifth line at any width); 28px; `.body-lg` max 44ch "Diagnostic, then a written estimate you approve. Nothing is done to your vehicle that you haven't said yes to."; 40px; actions row: `.btn--primary .btn--lg .btn--tel` `Call (639) 637-0009` with `Phone`, 16px gap, `.btn--ghost .btn--lg` `Book a diagnostic` → `/book`. Two buttons, left-aligned, never pills, never centred.
- Cols 9–12: `<Plate variant="spec" aspect="4/5" stamp="S7K 8C8" caption="BAY 1 — 331 60TH ST E" />` bleeding 40px past the container's right edge at ≥1280 (`margin-right: -40px`). It is content (the NAP spec plate) until the client photo arrives; then it is the photo with the 240px chip.
- Ticket strip, full container width, 64px below the taller column: `DIAGNOSTIC WAIVED ON REPAIR · ESTIMATE IN WRITING BEFORE WORK · NOTHING BEYOND THE QUOTE WITHOUT YOUR OK · TYPICAL 2–4 H · UNIT 10, 331 60TH ST E`. No figure. Phone shows the first, second and fourth items only.
- Motion: 7.1. Phone: single column; buttons `.btn--block` stacked call-first with 12px gap; plate after actions at 3:2 full-bleed to the gutter; display at `clamp(40px, 11vw, 56px)` wdth 100.

**How we quote** — `id="how-we-quote"`, surface-deep, `.section .margin-line`, `.ledger-bg`, `overflow-x: clip`. `.section-rule`: `HOW WE QUOTE` · `SOURCE: TERMS OF SERVICE §2–3 · UPDATED 2026-06-30`. `.grid-12`.
- Cols 1–4, `sticky top-24` at ≥1024: `.h2` "Nothing happens to your car that you haven't approved in writing."; 16px; 16px fg-2 max 38ch "These five clauses are our quoting policy, taken from our Terms of Service. They exist so you never pay for a surprise."; `.link-mono` + `ArrowUpRight` `Read the Terms` → `/terms#quotes`.
- Cols 5–12: five `.ledger-row`s from `lib/content/policy.ts`:

| # | Clause (`.h4`) | Body (15px fg-2) | Tag | Value |
|---|---|---|---|---|
| 01 | Diagnostic | We charge $110 to find the fault. If you have us fix it in the same visit, that $110 comes off — you don't pay to be told and then pay again. | `TERMS §2` | `<LedgerStrike figure="$110.00" label="waived on repair" />` |
| 02 | Estimate | A quote by phone, text or the booking form is an estimate. We confirm it in writing once we've physically inspected the vehicle. | `TERMS §2` | `ESTIMATE UNTIL INSPECTED` |
| 03 | Authorization | If we find something the quote didn't cover, we stop and ask. No extra work goes on the invoice without you authorizing it. | `TERMS §3` | `YOUR SAY-SO REQUIRED` |
| 04 | Final price | You see the final number before a tool is picked up. What you approve is what you pay. | `TERMS §3` | `PRICE BEFORE WORK` |
| 05 | Turnaround | Most jobs are done in two to four hours. If parts change that, we tell you before you agree, not after. | `TERMS §3` | `TYPICAL 2–4 H` |

  `// TODO(client): confirm § numbers against terms.html before release.` Then `.ledger-sig`. Then 24px and `.meta` "Quotes over $1,000 may require a deposit. Payment is due on completion unless arranged in advance." (The $1,000 threshold is a policy condition from the Terms, not a price; it stays.)
- Motion: row 01 strike per 7.3; rows 02–05 `<Reveal delay={i*0.1}>`. Phone: sticky block stacks on top; rows per 9.7.
- $110 appears on the home page exactly once, here. The body copy of row 01 repeats it in prose; the strike is the figure.

**Services** — surface, `.section`. `.section-rule`: `SERVICES` · `04 CATEGORIES`. `SectionHeading` title "Four kinds of work. One way of quoting." lead "Maintenance, mechanical, performance hardware and detailing — every job starts with a diagnostic and a written estimate." Then the ruled table per 9.6:
- 01 Maintenance (cols 1–7, rows 1–2): "Wear items and the things that keep a car on the road." list Tires & installation · Fluid change · Brake change · HVAC · Suspension · Remote starter; `<Plate aspect="16/10" stamp="MAINTENANCE — 01" caption="LIFT 2 — TIRES & BRAKES" />` at the bottom; `See maintenance` → `/services/maintenance`.
- 02 Mechanical (cols 8–12, row 1): "When something has failed and needs diagnosing." Wheel balance · Radiator · Starter · Alternator · Suspension repair.
- 03 Performance (cols 8–12, row 2): "Hardware you choose, fitted properly." Exhaust · Lift & levelling kits · Spacers · Alloy wheels.
- 04 Detailing (cols 1–12, row 3): `.h3` "Detailing" + "Done alongside service work — book it with your repair, or on its own." + the ten-item inventory as one running mono 13px fg-2 line with accent `·` separators: Interior/exterior · Semi truck · RV & wheel polish · Engine bay · Headlight restoration · Paint correction & sealant · Trim dressing & HVAC · Undercarriage & odour · Headliner, stain & pet hair · 2-step polish, undercoating & rust proofing. `See detailing` → `/services/detailing`.

**Process** — surface-deep, `.section`, no ledger texture. `.section-rule`: `PROCESS` · `TYPICAL VISIT`. `.h2` "Three points on the clock." max 16ch.
- Ruler, 56px below the header: full-width 1px `--color-rule`; ticks `repeating-linear-gradient(90deg, var(--color-chrome) 0 1px, transparent 1px 2.5%)` 8px tall, second layer every 10% at 16px tall, both at 0.6 opacity; three 6px squares in accent-line on the line at 0%, `calc((100% + 24px) * 4 / 12)` and 100%.
- Steps sit on a `.grid-12` under the ruler: step 1 cols 1–3 (left-aligned), step 2 cols 5–8 (left-aligned, the largest), step 3 cols 10–12 (`text-align: right`). Markers on the ruler sit at 0%, `calc((100% + 24px) * 4 / 12)` (the start of col 5) and 100% so each step's first character hangs directly under its marker. Body max-widths are `max-width: 100%` inside their columns (no 30ch/40ch caps — absolutely positioned 30ch/40ch blocks collide by ≈54px at 1024). Content: `T+0` `.value` / `.h4` "Drop off or call" / 15px fg-2 "Book online, call, or drop the keys. After-hours drop-off may be available — ask." · `T+~1 H` / `.h4` at 26px "Diagnostic + written estimate" / 16px "We find the fault, write the estimate, and send it to you. You say yes, no, or ask questions." · `T+2–4 H` / `.h4` "Pick up, pay what you approved" / 15px "Most jobs finish the same visit. The invoice matches the estimate you approved." Step 2 is the largest — deliberate. Tablet 768–1023: same grid; step 2 spans cols 5–8 at 15px body. The ruler tells time; the ledger tells money; they do not repeat each other's copy.
- Phone: ruler rotates vertical along the left gutter (1px rule, ticks to the right, markers at each step); steps stack to its right with 24px padding-left.

**Fleet band** — elevated, `.band`, full-bleed. `.grid-12`.
- Cols 1–5: `.eyebrow` `FLEET & COMMERCIAL`; `.h2` "Semi trucks and RVs, detailed in the bay."; 16px fg-2 "Exterior and interior detailing, wheel polish and undercarriage cleaning for working vehicles — quoted per unit, scheduled around your routes."; `.btn--ghost` `Fleet & commercial` + `ArrowRight` → `/fleet`.
- Cols 7–12: `<Plate aspect="21/9" stamp="FLEET — RV / SEMI" caption="FLEET BAY" />`. **Overlap is gated on the photo:** with `src`, `margin-right: -40px; margin-bottom: -32px` and Reviews gets `padding-top: calc(var(--section-y) + 32px)`; without `src` the plate sits inside the band with no overlap. A placeholder is never the most prominent object in two sections.
- Phone: stack; plate 16:9, no overflow.

**Reviews** — surface, `.section`. `.section-rule`: `REVIEWS` · `02 ON FILE` (`VERIFIED` only once reviews render from the Google Business Profile). Stepped two-row editorial.
- Row 1: cols 1–3 `.meta` "Two reviews from customers. More as they come in."; cols 4–12 `<Review size="lead">` Cora Peters — "Worked after hours to ensure my car was good to go! Found issues that other mechanics did not catch or misdiagnosed." · attribution `Cora Peters · Brake repair`.
- Row 2, 56px below: cols 7–12 `<Review size="follow">` Emily Bishop — "Quick service, was able to get me in last minute for tire repairs and reasonable prices" · `Emily Bishop · Tire repair`.
- When a Google Business Profile exists: `.link-mono` `All reviews on Google` + `ArrowUpRight`, right-aligned under review 2. The "One Auto Body" review is excluded. `lib/content/reviews.ts` carries `// TODO(client): confirm source of each review before release`. Reveal: review 1, then review 2 at +200ms.

**Visit** — surface (not deep: the section before the band must contrast with it), `.section .margin-line`, `.ledger-bg` (rule vs surface 1.45 dark / 1.78 light, decorative). `.section-rule`: `FIND US` · `BY APPOINTMENT`. `.grid-12`: cols 1–5 `<NapPlate />`; cols 6–12 `<Plate variant="map" aspect="4/3" stamp="UNIT 10" caption="331 60TH ST E" />` with the bottom-right Google Maps button → `https://www.google.com/maps/search/?api=1&query=Unit+10,+331+60th+St+E,+Saskatoon,+SK+S7K+8C8`. Phone: NAP plate then map at 16:9.

**CTA band** — `<section class="on-band band">`. Dark in both modes. No amber fill. `.grid-12`, `align-items: end`.
- Cols 1–5: `.eyebrow` `CALL OR BOOK`; `.h3` "Bring it in. Leave with a written estimate."; 16px `.meta`-coloured fg-2 "Either way, the quote comes first."; 24px; `.btn--ghost` `Book a diagnostic` → `/book`.
- Cols 6–12: `<a class="band-phone" href="tel:+16396370009">(639) 637-0009</a>` right-aligned; a 2px underline in band-accent draws `scaleX 0→1` on hover/focus. Under it, `.meta` "Tap to call · Saskatoon, SK". The number is the loudest thing on the page; the band is never a marketing block.
- Phone: stack, left-aligned; phone number at 40px above the ghost button (`.btn--block`).

**Footer** — 9.2.

### 10.2 `/services`

Hero (`.margin-line`, surface): `.eyebrow--muted` `SERVICES`; `.h1` "What we work on, and how it gets quoted."; lead; ticket strip. Then the same ruled table as home (9.6) at full height with each panel's plate; then the How-we-quote sticky block (cols 1–4) beside a condensed three-row ledger (rows 01, 03, 04, no strike animation — the value column is static mono; the strike never animates outside the home page) ; then CTA band.

### 10.3 `/services/[slug]`

Hero: `.margin-line`; `.value` breadcrumb `SERVICES / MAINTENANCE`; `.h1` category name; lead from `services.ts`; `<Plate aspect="21/9">` full container width below the text with slot-specific stamp; ticket strip. Body (`.container-tight`): `.h2` "What's included" → the item list as a two-column ledger (`.ledger-row` without numbers: item name `.h4` 20px + one-line note 15px fg-2 + `.value` `QUOTED ON INSPECTION`); `.h3` "How it's quoted" → three sentences of policy in prose with a `.link-mono` to `/#how-we-quote`; `.h3` "Related" → the other three categories as a single mono line. CTA band. `generateStaticParams` over the four slugs.

### 10.4 `/fleet`

Hero: `.eyebrow--muted` `FLEET & COMMERCIAL`; `.h1` "Working vehicles, cleaned on your schedule."; lead "Semi truck and RV detailing, wheel polish and undercarriage cleaning. Quoted per unit, in writing, before we start."; primary call button + ghost "Request a fleet quote" → `/book?type=fleet`; `<Plate aspect="21/9" stamp="FLEET — RV / SEMI">`. Body: ledger of what's covered (Exterior wash & decontamination · Interior cab · Wheel polish · Undercarriage cleaning · Engine bay · Odour removal) with `.value` `PER UNIT`; a `.h3` "How fleet work is scheduled" with three short paragraphs (routes, drop-off, invoicing per unit); NAP plate; CTA band. No fleet pricing, no "trusted by" logos.

### 10.5 `/about`

Hero: `.h1` "An independent shop on 60th Street East."; lead about who the shop is (client-supplied, `// TODO(client)` until signed off); `<Plate variant="spec" aspect="4/5">` right. Body: `.h2` "The people" → a 2-up of `<Plate aspect="3/4">` portraits (stamps `TECH — 01`, `TECH — 02`) with `.h4` name and `.meta` role — names and roles only when the client confirms; until then the section renders the shop plate alone with "Meet the team when you drop by." Certifications render only from `business.certifications` (empty array ships nothing). No founding year, no "years of experience" until confirmed. CTA band.

### 10.6 `/contact`

Hero: `.h1` "Call, text, or come by."; the phone number as `.band-phone`-scale tel: link in accent directly under the h1 (the page's dominant element); lead "By appointment. After-hours drop-off may be available — ask when you book." Body `.grid-12`: cols 1–5 `<NapPlate />`; cols 6–12 map plate. Under: `.h3` "Directions" with two sentences (`// TODO(client)`). No contact form on this page; the form lives at `/book`. CTA band.

### 10.7 `/book`

Hero: `.h1` "Book a diagnostic."; lead "Tell us what's wrong. We'll confirm a time by text, then quote in writing once we've seen the vehicle." Body `.grid-12`: cols 1–7 the form (`FormField` 9.11): Name · Phone (required) · Email · Vehicle (year / make / model, one text field) · Service (select: Maintenance · Mechanical · Performance · Detailing · Fleet & commercial · Not sure) · Preferred date (date input) · What's going on (textarea) · SMS consent checkbox with the CASL line from the existing Privacy Policy · honeypot · `.btn--primary .btn--block` "Send booking request". Submit posts to `/api/book` → GHL webhook. Success state replaces the form with a plate-styled panel: `.h3` "Got it." + "We'll text you at (phone) to confirm. Nothing is done to your vehicle until you approve a written estimate." Cols 9–12 sticky: a condensed three-row ledger (Diagnostic · Estimate · Authorization, static values) and the NAP plate. No pricing on this page. Ticket strip under the hero.

### 10.8 Legal — `/privacy`, `/terms`

`.container-tight`, `.legal-prose` block from Maple verbatim, `.ledger-bg` behind the article at 0.5 opacity. `.h1` title, `.meta` "Last updated 2026-06-30". Terms gets `id="quotes"` on the quoting section so `/terms#quotes` lands there, and a `.legal-callout` (elevated, hairline, 3px accent-line left border) that restates the five clauses as a list. GHL/AppointWise disclosure and SMS consent language ported unchanged. Correct the current site's errors (mobile app mention, "100% guarantee" vs §7) during the port.

---

## 11. Photography direction

Real photography of this shop, taken in this shop. No stock, no renders, no other shop's bays. Ten shots maximum; each maps to a slot. Shoot in the afternoon with bay doors open, work lights on; no strobes.

| # | Shot | Frame | Slots |
|---|---|---|---|
| 1 | Bay 1 from the roll-up door, one vehicle on the lift, a tech in frame mid-task, unit number visible if it exists on the wall | landscape, 4:5 crop safe | Home hero (4:5), About spec plate |
| 2 | Hands on a brake assembly or tyre, tool in hand, no face | tight, 16:10 | Services / Maintenance panel; `/services/maintenance` hero (21:9 crop) |
| 3 | A written estimate on the counter, pen beside it, shop stamp or letterhead visible; customer details out of frame or blurred by focus | top-down, 4:3 | `/services/[slug]` "How it's quoted", `/book` sidebar (optional) |
| 4 | Semi truck or RV in the wash bay, foam or water visible | wide, 21:9 | Fleet band; `/fleet` hero |
| 5 | Exterior: unit door with "10" and street signage, in daylight | landscape, 4:3 | Visit map plate (until GBP embed), `/contact` |
| 6 | Diagnostic scan tool plugged into a vehicle, screen lit | tight, 16:10 | `/services/mechanical` hero |
| 7 | Exhaust / lift kit install in progress under a truck | 21:9 | `/services/performance` hero |
| 8 | Interior detailing: a seat or dash mid-clean, no product branding | 16:10 | `/services/detailing` hero |
| 9 | Portrait of each technician at their bay, three-quarter, work clothes, no smile required | 3:4 | `/about` portraits |
| 10 | The shop at closing: doors half down, bay lights on | wide, 21:9 | `/about` closing image, OG image fallback |

**Treatment.** `object-fit: cover`, crop to the slot aspect from the client's original. Grade in CSS only: `--photo-filter: saturate(0.9) contrast(1.04)` (light mode 0.92 / 1.02). No duotone, no amber wash, no vignette, no blur. Photos keep their crop marks and mono caption; the caption states place and bay (`BAY 1 — 331 60TH ST E`), never a slogan. Faces appear only with the person's written consent recorded in `docs/research/content-inventory.md`.

**Swap-in rule.** Drop the file into `public/photos/<slot>.jpg`, set `src` on the `<Plate>`, delete the `// TODO(client)` line and the `data-pending` attribute. Nothing else changes.

---

## 12. Do / Don't

**Do**
- Make tap-to-call the primary action on every page; booking is the ghost secondary.
- Cite the source: every policy statement carries `TERMS §N` and the section rule carries the dated citation.
- Set text on amber in `--color-cta-fg` only; the only amber fill is `.btn--primary`.
- Keep `.on-band` surfaces dark in both modes; remap tokens via the scope, never special-case components.
- Use `--color-control-border` for any edge that must be perceived; hairlines are texture.
- Use `--color-accent-line` for non-text amber (strike, margin line, ruler markers, eyebrow rule, lamp square); `--color-accent` for amber text.
- Put every image in `<Plate>`; every pending plate has `// TODO(client)` and `data-pending`.
- Render hours, certifications, team names and founding year only from `lib/content/business.ts`, and ship nothing for `null` or `[]`.
- Cut review quotes at the last complete sentence; render from `lib/content/reviews.ts`.
- Write numbers as numerals, ranges with an en dash, second person, short declaratives.
- Check every new fg/bg pair against §4 before using it.

**Don't**
- No red or red-adjacent colour on any marketing surface; the form-only danger token is held at hue ≥16° (`#d08a6c` dark / `#984728` light) and is never a CTA.
- No `#000` or `#fff` surfaces; no `fg-1` on amber; no white-on-amber.
- No price figure other than the single `$110.00` in the home ledger; the ticket strip, spec plate and inner pages say "waived on repair" without the number.
- No stats band, counters, star ratings, star icons, avatars, job titles, logos of "partners".
- No invented hours, certifications, founding year, eco claims, insurance claims, guarantees, "mobile app".
- No emoji, no icon fonts; lucide only, 1.5px stroke.
- No three-equal-card section; no pill buttons; no `rounded-xl`; no default shadcn theming; no `text-muted-foreground` habit.
- No gradient blobs, glows, glass cards, drop shadows, hover lift, hover scale, parallax, marquee, autoplay video.
- No animated strike outside home row 01; no coordinates on the map plate; no map pin, accent dot, or street-label drawing on the map plate — the stamp is the address; no fleet-plate overlap without a photo.
- No forbidden display faces (Inter, Geist, Roboto, Poppins, Open Sans, Montserrat, Space Grotesk, Bebas Neue, Oswald, Anton, Lexend, Outfit, DM Sans, Plus Jakarta) and no Barlow; no italic display type; no all-caps headlines.
- No hex literals in components; no luxury vocabulary ("premium", "elevate", "experience", "showroom", "transform", "exceed expectations", "trusted partner").

---

## 13. Grafts log

**Adopted**
- D2 — phone-first CTA. Primary is `Call (639) 637-0009` everywhere; `Book a diagnostic` is the ghost secondary. Addresses the spec's urgency finding.
- D2 — the CTA band spends its amber on the phone number, not on a fill: `.band-phone` at `clamp(40px, 6vw, 72px)` in band-accent on a dark band, 2px underline drawing on hover. The full-bleed amber band is gone.
- D2 — the mobile drawer opens with the phone number at `.h1` scale above the links.
- D3 — the section-opening rule with running label left and dated citation right (`SOURCE: TERMS OF SERVICE §2–3 · UPDATED 2026-06-30`), plus `TERMS §N` tags on each ledger row and a 2px accent signature line closing the ledger. Replaces the "word for word" claim, which was false because the clauses are paraphrased.
- D3 — `--color-band*` tokens that keep the CTA band and footer dark in light mode, so amber-on-paper never has to be re-solved for a fill and the tungsten identity survives light mode.
- D4 — the hero spec plate: the shop's verified NAP, diagnostic policy and turnaround stamped as a data plate with an 8px amber lamp square, shrinking to a 240px chip when the photo arrives, both states behind `src`. The hero placeholder is content, not a promise.
- D4 — the scoped token override, applied as `.on-band` (remaps fg/accent/rule/control tokens inside any dark band). Making "text on a band" a place instead of a rule builders must remember.
- D1 — the ticket strip, kept but without the figure (`DIAGNOSTIC WAIVED ON REPAIR …`), capped at three items on phones so it is a receipt line, not a ticker or a mono wall.
- D1 — the ledger strike as the memorable moment, kept with the judges' conditions: label same size as the figure, only on home row 01, single framer mechanism.
- D1 — `--color-control-border` verified at 3:1 on surface, deep and elevated in both modes; hairlines demoted to texture.

**Rejected**
- D4's `DIAG $110` line on the spec plate: it would print the figure in the hero and pre-empt the ledger's reveal; the plate says `DIAGNOSTIC · WAIVED ON REPAIR` instead.
- D3's per-clause verbatim Terms quotes in the ledger: the Terms wording is legal prose; the ledger paraphrases and cites, which is more honest than pretending to quote.
- D2's dark-band idea extended to the whole light mode: rejected; light mode stays warm paper, with only the band and footer as the ink island — the inverse of Maple's cream island, which keeps the sibling logic legible.
- D4's inset-ring remedy for an amber CTA band in light mode: moot once the band is dark.
- The 96px amber quotation glyph on Reviews (D1's own): replaced by a 24px × 2px accent rule per D2's stepped editorial.
- Map coordinates (D1's own `52.16° N · 106.63° W`): unverified; dropped rather than flagged. The stamp is the address.
- D1's fleet-plate overlap into Reviews while pending: gated on `src`.
- D1's `.btn--ink` and `--color-accent-fg-2`: no amber band, no need.

**Judge findings resolved in this file**
Headline width → cols 1–8, wdth 104, `clamp(44px, 5.6vw, 80px)` (10.1 arithmetic). Two animation systems → framer only (7.3). Grain above nav → `--z-grain: 30` under nav 50 and drawer 60/70 (3.1, 6.1). Margin-line calc → `clamp(8px, …, 50%)` and ≥1024 only (6.3). Process step 3 overflow → right-anchored (10.1). Cora Peters truncation → cut at last complete sentence (10.1). Light-mode `.btn--ink` → removed. Light-mode success/warning failing 4.5:1 → recoloured (4.2). Info on light surface-deep → flagged, forbidden as text there (4.2). Rotated stamp and crop marks → `aria-hidden`, plate carries `role="img"` + `aria-label` (6.4). Pending plate shipping → `data-pending` CI check (9.10).

**Adversarial review 2026-09-17 resolved in this file**
Touch targets → all squares and `.btn--sm` on coarse pointers 44px (9.3). SSR-hidden reveals → `<Reveal>` is a CSS-class reveal gated on `html.js`, `<LedgerStrike>` uses `initial={false}` + `useInView` + armed state (7.2, 7.3, 7.5). `.on-band` scope → remaps every token incl. semantic colours and elevated-2 (3.3). Band = surface-deep → band is `#0f0d0c`, Visit moves to surface (3.1, 4.3, 10.1). Map plate resembled Maple's → pending photo slot, button bottom-right, no marker (9.10). Process steps collided → grid placement (10.1). Strike overflow at 375 → full-width value row, 12px gap, `overflow-x: clip` (9.7, 5.4). Global `a:hover` recolouring the band phone → scoped to `.legal-prose` (3.3, 5.3). Input focus ring imperceptible → 2px outline + accent border (3.3, 7.4, 9.11). Light rule vanishing → `#bfb3a3` (3.2, 4.2). Danger hue 5° → 18°/17° (3.1, 3.2, 12). Accent `<em>` in the hero (Maple's device) → monochrome headline (5.4, 10.1). Unbuildable row-0 rule animation → pseudo-element keyframes (6.6, 7.1). Section-rule cite wrapping on phones → wrap rule, shorter hero eyebrow (6.5, 10.1). `02 VERIFIED` unsubstantiated → `02 ON FILE` (10.1). `--wdth-label` on a mono element → `.plate__label` in Archivo (6.4, 9.10).

---

## 14. Logo mark

The shop's existing mark (live site, `public/logo.png`) is a tire-tread infinity loop in a single colour, `#5b061f`. That hue is oxblood — the same family as Maple's accent. **Decision: the mark carries the family resemblance to Maple; the UI never does.** `#5b061f` is not a token and never appears as a UI colour. The mark is confirmed as the current brand identity by its use on the live site; no client TODO.

**Assets.** `public/logo-mark.png` (349×180, transparent, native colour) · `public/logo-mark-512.png` (512 square, transparent) · `app/icon.png` (512) and `app/apple-icon.png` (180): mark in `#efe7da` on `#1b1916`, mark width 70% of canvas.

**Rendering.** Always through a CSS mask so it takes a token colour from `currentColor`:

```css
.mark {
  display: inline-block;
  aspect-ratio: 349 / 180;
  background: currentColor;
  -webkit-mask: url(/logo-mark.png) center / contain no-repeat;
  mask: url(/logo-mark.png) center / contain no-repeat;
}
```

`components/ui/Mark.tsx` (server): props `height` (px, sets `height` and lets `aspect-ratio` derive width) and `className`; renders `<span className="mark" role="img" aria-label="Akaal Auto Hub" />`. Colour is inherited from the parent's `color`.

**Where it appears — and only here.**
- Nav: **not used.** The `.wordmark` is the nav identity (§9.1 stands).
- Footer row 1: `<Mark height={28} />` in `--color-band-fg-2`, left of the wordmark, 12px gap, vertically centred on the wordmark's cap height.
- Favicon / app icon: `app/icon.png`, `app/apple-icon.png` as above. The scaffold's `app/favicon.ico` is deleted.
- OG image (`app/opengraph-image.tsx`, 1200×630, `next/og` ImageResponse): surface `#1b1916`; a 2px `#e3a23f` margin line at x=56 full height; mark in `#efe7da` 120px tall at (96, 80); `AKAAL AUTO HUB` in Archivo 600 at 20px, letter-spacing 0.12em, `#efe7da`, 24px under the mark; headline "Repairs quoted in writing before we touch the car." Archivo 500 at 64px, `#efe7da`, max width 900px, two lines; foot line at y=560 in IBM Plex Mono 20px `#b5ac9f`: `DIAGNOSTIC WAIVED ON REPAIR · ESTIMATE IN WRITING FIRST · SASKATOON, SK` with the separators in `#e3a23f`. Fonts are loaded in the route from Google Fonts CSS at build time (fetch the woff2 for the exact weights) or from TTFs committed under `public/fonts/og/` — either must succeed inside `next build` with no network assumption at runtime.
- Nowhere else. Never on amber. Never in its native `#5b061f` on any UI surface.
