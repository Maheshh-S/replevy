# DESIGN DIRECTION v2b — Replevy (SUPERSEDES `/DESIGN.md`)

> **v2b — direction corrected to LIGHT (Jeton white + orange). Prior v2 dark direction (Obsidian/Void) is retired.** No dark surfaces at launch, on any screen. Where this file still mentions dark tokens below, they are retired rows kept only for history; the light rules in each section win.

> **SUPERSEDES `/DESIGN.md` (LOCKED v1.0, Duna-primary) in full where they conflict. Do not delete DESIGN.md; this file wins.** Where DESIGN.md §2.1 semantic roles, §6 status matrix, §7 money rules, §10 accessibility, and §1 truth-copy survive below, they are kept explicitly. Everything else — light-only, Espresso sole accent, no gradients, no uppercase, ≤200ms motion, Inter-only display — is dropped. References win over DESIGN.md on every conflict.
>
> Sources (Refero Styles, fetched in full, Dec 2026): Origin Financial `c60f05ff`, Jeton `1f32d914`, Atlas Card `3f6ef3c1`, Duna `8cf4a580` (background treatment only).

## 1. Brand voice

Replevy is a ledger kept in a quiet, expensive room: a treasurer's record, not a growth dashboard. Marketing speaks like a private bank presenting one exact promise at gallery scale (Origin whisper serif, Atlas concierge restraint); the product speaks like a clerk's annotation on the record itself (Atlas/Origin monospace metadata, Duna editorial calm). Orange and chroma appear only where money-meaning is at stake — a tile, a primary action, a data line — never as decoration. Copy stays plain, exact, sentence-case in prose, uppercase only in the mono metadata voice. Replevy records; the organisation pays. Never claim otherwise.

## 2. Type system

Three voices, never blended. Hierarchy by **size and leading**, never by bolding display.

| Voice | Font (next/font) | Weights | Use |
|---|---|---|---|
| Display serif | **Newsreader** (`next/font/google`, variable, `opsz` + italic axes) | 300 roman + 300 italic | Marketing display only: landing hero, section headlines, pricing headline, stat numerals. Origin's Lyon Display has no free webfont; Newsreader at 300 with italic mixing is the closest Google-available equivalent. Fallback if rejected: Playfair Display 400 (heavier, more fashion — see Open Decisions). DM Serif Display is rejected: 400-only, too sturdy for the whisper effect. |
| UI sans | **Inter** (`next/font/google`, already loaded) | 400 / 500 (600 rare, app headings only) | All app UI, body, marketing body/UI. Jeton's Sequel Sans substitute per Refero is Inter/Manrope/DM Sans; Inter stays because Arabic/Indic coverage and `tabular-nums` already work. Do not swap UI sans in v2. |
| Mono (metadata voice) | **Geist Mono** (`next/font/google`, already loaded) | 400 / 500 | Amounts, dates, IDs, audit trail, cost-unit codes **and** the Atlas/Origin label voice: uppercase 10–12px, tracking +0.08em (11px) to +0.16em (10px), 500 for 12px, 400 for 10–11px. Sentence-case mono is for inline figures; uppercase mono is for labels/eyebrows/badges only. |

Scale (marketing):

| Role | Font | Size | Weight | LH | Tracking |
|---|---|---|---|---|---|
| display-xl | Newsreader | 96px (clamp 56–96) | 300 | 0.95 | −0.01em |
| display-lg | Newsreader | 72px | 300 | 1.0 | −0.01em |
| display italic word | Newsreader italic | same as line | 300 italic | — | one italic word per headline max |
| heading-lg | Inter | 44px | 500 | 1.05 | −0.02em |
| heading | Inter | 32px | 500 | 1.15 | −0.01em |
| subheading | Inter | 23px | 400 | 1.3 | 0 |
| body | Inter | 16–18px | 400 | 1.5 | 0 |
| mono-label | Geist Mono uppercase | 11px | 500 | 1.5 | +0.08em |
| mono-caption | Geist Mono uppercase | 10px | 400 | 1.5 | +0.16em |

Scale (app, denser): h1 28px/500/1.2, h2 20px/500/1.3, body 15px/400/1.5, small 13px, caption 12px, mono-label 11px uppercase (new — replaces DESIGN.md's sentence-case mono-label). Display serif **never** appears in app chrome; app headings stay Inter. Serif in app only for the public-share title and onboarding hero line (see §9).

Rules: never bold Newsreader past 400. Never set body copy below 14px. Numbers always `tabular-nums`. Arabic (RTL) falls back to Inter/Noto for serif contexts — Newsreader is Latin-only; the Arabic display treatment is Inter 500 at the same sizes (flagged in Open Decisions).

## 3. Color system

**Light everywhere at launch (v2b).** One canvas family, one status ramp. No dark mode, no Obsidian/Void surfaces.

### Canvases & surfaces

| Token | Hex | Role |
|---|---|---|
| `paper` | `#ffffff` | Marketing canvas (Jeton). Landing, pricing, share, onboarding entry. |
| `linen` | `#f7f7f5` | App + auth canvas (Duna — kept). |
| `bone` | `#edece7` | Nested panels, table headers, fills, light footer. `surface-2`/`surface-hover`/`callout` roles from DESIGN.md §2.1 kept verbatim. |
| `linen-blush` | `#fdedea` | Jeton warm tint: hero visual card, highlighted cards, input washes. |
| `citrus-wash` | `#f5ffbb` | Pale wash for feature section backgrounds (large areas only). |
| `sand-wash` | `#e7dcdb` | Light section differentiation, hairline-adjacent panels. |

Retired in v2b (do not use): `obsidian #0f1011`, `abyss #090a0b`, dark graphite/steel steps, `silver #cacaca` inverted cards, `void #000000`, Atlas dark panels.

### Text

| Token | Hex | Role |
|---|---|---|
| `ink` | `#1b0624` | Headings/body everywhere (Aubergine Ink — kept). |
| `espresso` | `#160f0c` | App primary fill only (kept, demoted from sole accent). |
| `ink-roast` | `#360802` | Jeton body text on warm-tint surfaces only. |
| `muted` | `#6b5f71` | Secondary text + ALL small mono/meta text (6.0:1 on white — AA pass). **Use this, not Stone, below 18px.** |
| `faint` (Stone) | `#898683` | Large/decorative only (3.62:1 on white — fails AA for small text; never body or 10px mono). |
| `border` | `#e3e1dc` | Hairlines (kept). |

Retired in v2b: `cloud`, dark `ash-text`, Atlas `paper-text`, `border-dark`.

### Accents — which screen gets which (decisive)

| Hex | Name | Allowed where |
|---|---|---|
| `#f73b20` | **Signal Orange (Jeton)** — THE marketing primary (v2b) | Landing hero CTA, pricing CTAs, marketing nav CTA, CTA-band background. White text on orange = 3.75:1 (AA-large pass; AA-normal fail — accepted brand trade-off for large/button contexts, flagged in Prompt #1b report). Small orange text/links use the ink step `--color-signal-orange-ink: #c9260e` (5.57:1 on white — AA pass). |
| `#847dff` Iris Gleam / `#dd90d8` Orchid / `#90b8f0` Periwinkle | Origin chromatic tiles | Full-bleed landing feature tiles **on white**, 30px radius, **Ink `#1b0624` text** (verified: Iris 5.79:1, Orchid 8.25:1, Periwinkle 9.38:1 — white on Iris is only 3.30:1, do not use). Never borders or <16px text on tiles. |
| `#00b3dd` / ink step `#007a99` | Cyan Signal | Data only: chart lines/sparklines. On light surfaces use the ink step `#007a99` (graphical ≥3:1). Never fills, never text, never buttons. |
| `#160f0c` | Espresso | App primary actions only (member/admin/settings/auth). Kept from DESIGN.md. |

Retired in v2b: white-on-black Origin primary, Sapphire `#001391` (share/onboarding now use Signal Orange on white/Linen).

### Status ramp (light app — kept from DESIGN.md, unchanged)

Draft `#898683` · Pending `#b58a3c` · Needs revision `#c2643c` · Accepted `#4a7a5e` · Rejected `#a03028` · Paid `#160f0c` (terminal, ink-filled badge). §2.1 `status-tint` pairing rule kept: dot + label, never colored badge fills, PAID exception. Marketing surfaces use the same default light badge (the `tone="on-dark"` variant remains in the API, unused at launch).

### Gradients & washes (v2b, exhaustive)

1. **Photo-to-white fade**: hero photograph (≤15% opacity) fading to `#ffffff` — the only photographic gradient at launch.
2. **Warm washes are solid tints, not gradients**: `#fdedea`, `#f5ffbb`, `#e7dcdb` section/card backgrounds.
No chrome-dark gradient, no sky-atmosphere dark gradient, no gradient text, no radial/conic, no gradient buttons/cards.

### Shadows (reference-authentic only)

- Light cards: Jeton inverted `rgba(0,0,0,0.05) 0px -4px 16px 0px` **or** Duna 1px inset ring `rgba(0,0,0,0.05) 0 0 0 1px inset` — pick per surface, never both, never drop-shadow-down on light cards.
- Floating panel (marketing, sparingly): `rgba(247,59,32,0.10) 0px 8px 24px, rgba(247,59,32,0.05) 0px 2px 8px` (Jeton). Nav: flat white + `backdrop-filter: blur(20px)`.
- App (tables, dialogs): inset ring only — DESIGN.md rule kept for app density.
- Retired in v2b: Origin dark button shadow, dark glass nav.

## 4. Layout patterns

- **Container:** 1200px max, sections full-bleed. App shell keeps existing sidebar/max-width (no marketing widths leak in).
- **Light marketing (landing, pricing, about, tools):** `#ffffff` canvas. Landing keeps the asymmetric 5/7 hero split (Newsreader display left, product visual right on a `#fdedea` warm-wash card); pricing uses left-aligned oversized Inter headlines (72–106px, LH 0.95–1.0, tracking −0.02em). Sections separated by whitespace + warm washes (`#fdedea`/`#f5ffbb`), not hairline boxes everywhere. Section gap 80–160px (Jeton). Chroma tiles (30px radius) sit on white.
- **Atlas moments (share, onboarding):** single centered column, max-width 640px, centered narrative text, section gap 88px — on white/Linen (v2b: no void black). App forms inside onboarding stay left-aligned fields — centering applies to narrative/hero blocks only.
- **App surfaces:** Duna calm kept: Linen canvas, Paper cards 16px radius, Bone panels, 20–32px card padding, hairline borders, generous 24–32px gaps. Density comes from tables/lists, not from shrinking type.
- **Radius:** pills 999px (buttons/badges/chips) · cards 16px · chroma tiles 30px · inputs 8px · images 24px. Nested radius = outer − padding, min 4px. (Chrome-dark panels and dark-nav radii retired in v2b.)
- **Nav:** flat white + `backdrop-filter: blur(20px)`, Ink wordmark/links, Signal Orange Sign-in pill on marketing. App sidebar unchanged in structure.

## 5. Motion plan

Richness: **medium**. References show: Origin 0.2s ease state transitions + 2.5s atmospheric reveals (`cubic-bezier(0.455,0.03,0.515,0.955)`) + `borderTurn` stroke trace; Jeton/Atlas/Duna document no scroll/cursor motion (flat, instant states). Honest ceiling: no parallax, no cursor-follow, no springs in any reference except Origin's slow reveals. Plan accordingly — depth via reveal + color + hairlines, not choreography. (v2b: motion vocabulary unchanged from v2; dark-specific treatments — dark glass, chrome sheen — removed.)

- States: 200ms `ease` background/border/opacity (Origin prevalence-verified).
- Hero entrance: opacity + 12px rise, 900ms `cubic-bezier(0.22,1,0.36,1)`, headline words stagger 80ms (one italic word fades last). Replaces current 200ms `animate-in` hero.
- Scroll reveals: IntersectionObserver, 600ms ease-out, 8px rise, stagger 60ms per card, fires once. Landing + pricing only; app lists do not animate on scroll.
- Number tween: stat/amount counters ≤600ms on view (marketing only; app figures never tween — money must not appear to change).
- `borderTurn`: 1px stroke trace on the featured landing tile + pricing Growth card only, 1.8s linear infinite alternate, paused off-screen.
- Hover: chromatic tiles lift via the Jeton inverted shadow + brightness(1.04), 200ms. No scale, no tilt (no reference shows tilt; tilted device mockup is imagery, not interaction).
- Forbidden: parallax, cursor-follow glow, spring overshoot, animated width/height, `animate-pulse` on non-live elements, auto-launching tours (DESIGN.md bans kept).
- Reduced motion: existing global `prefers-reduced-motion` collapse in `globals.css` + `MotionConfig reducedMotion="user"` — kept, extended to cover new keyframes. All reveals become instant.

## 6. Interactive patterns

- Primary actions: Signal Orange pill on all light marketing (landing hero, pricing, nav, share/onboarding CTAs), Espresso pill in app/auth. Every primary carries a trailing `→` (Origin) — new, consistent.
- Ghost: 1px border pill (`#360802`/`#e3e1dc`), transparent fill.
- Links: orange-ink (`#c9260e`, AA) + underline offset 2px on light marketing; never colored app links (Ink + underline — DESIGN.md kept).
- Focus: 2px ring, offset 2px, `#160f0c` in app, `#f73b20` on light marketing. Never removed.
- Tactile: press = surface step (Bone→`surface-hover` on light), 120ms. No ripple, no scale.
- Tables: hover `surface-hover`, selected row persistent tint, sort buttons named, mono numbers right-aligned (kept).

## 7. Background treatments

| Where | Treatment |
|---|---|
| Landing | `#ffffff` canvas; optional atmospheric photo ≤15% opacity fading to white under the headline block; `#fdedea` warm-wash card behind the product visual; chromatic full-bleed tiles on white. |
| Pricing / about / contact / tools / legal | `#ffffff` + `#fdedea`/`#f5ffbb` washes; photography-free. |
| Auth | Linen canvas, centered Paper card (app calm) + mono-caption fine print in `#6b5f71`. Login must feel like the app. |
| App (dashboard/reports/admin/settings/pre-spend) | Linen/Paper/Bone flat, hairlines, tabular mono figures. No gradients, no imagery. |
| Share `/r/[token]` | White/Linen document canvas, centered 640px column, warm-wash header band (no photo-to-void fade), Signal Orange pill. |
| Onboarding | White hero block → Linen form sections (concierge entry, clerk's desk after). |

Photography (v2b, optional): landing hero may carry one atmospheric photo at ≤15% opacity under a white fade; otherwise plain white. No stock lifestyle, no people, no illustration. Product proof = live-styled report preview (existing mini-table on warm wash), not screenshots-of-screenshots.

## 8. Comparison vs DESIGN.md

**Dropped (v2, kept in v2b unless noted):** Espresso as *sole* accent (Signal Orange is the marketing primary; Espresso app-only) · gradient ban (photo-to-white fade + solid warm washes only) · uppercase ban (mono-label voice only, ≤12px, labels not prose) · ≤200ms motion cap (reveals to 900ms, marketing only) · Inter-only display (Newsreader serif added) · "marketing hero must not leak into app" inverted — Origin/Jeton/Atlas DNA is now assigned per screen group in §9, still fenced: serif/chroma never enter app tables or settings chrome. **v2b additionally drops:** dark marketing + void surfaces (retired — light at launch on every screen) and Sapphire as an accent.

**Kept verbatim:** §1 truth-copy (records, never moves money; banned words; per-role empty states) · §2.1 semantic roles (`surface-hover`, `surface-2`, `status-tint`, `callout`) · §6 status matrix + PAID terminal rule · §7 money rules (`formatMoney`, Decimal, tabular mono, FX sub-line) · §8 trust rules (audit trail, sealed snapshot copy, no decorative badges) · §10 accessibility (names, focus, AA, RTL logical props, ≥40px targets, table semantics) · radius language (999px pills, 16px cards, 8px inputs) · 1200px container · Geist Mono as data voice (now louder).

## 9. Screen-by-screen direction

1. **Landing (`/`) — Origin tiles/type on Jeton white (v2b).** `#ffffff` canvas. Asymmetric 5/7 split: Newsreader 96px/300 LH 0.95, one italic word ("*reimbursement*"), Ink `#1b0624`; subhead Inter 18px Ink/muted (`#6b5f71` small text), max 560px; Signal Orange pill CTA `Start free workspace →` (white text) + underlined `See pricing`. Trust line Geist Mono uppercase 10px tracking +0.16em in `#6b5f71`. Product visual (cols 6–12) = reports table on `#fdedea` warm-wash card, 2px Ink top rule, default light StatusBadge. Optional photo ≤15% fading to white behind headline. Below: 3-col chromatic tiles (Iris featured w/ borderTurn, Orchid, Periwinkle — 30px radius, Ink text, mono 01/02/03); alternating feature sections on white/warm washes; pricing preview (Growth in Signal Orange); FAQ hairline accordion; Signal Orange CTA band (white pill, orange-ink text); light Bone/white footer with mono tagline. Light nav (white blur20, Orange Sign-in). Motion unchanged: 900ms hero reveal, 600ms scroll reveals.
2. **Pricing (`/pricing`) — Jeton drives.** `#ffffff` canvas. Left-aligned Inter 72px/500 LH 1.0 "Pricing" (replaces current centered 72px), subhead 23px `#360802`. Four tier cards: 16px radius, Jeton inverted shadow, Growth card = Signal Orange top band + orange pill CTA (others outline pills), prices Inter 44px/500 (`#c9260e` for orange-ink small text), seat limits as mono-labels. `#fdedea` wash behind FAQ. No serif, no dark section. This is the one screen where orange is the loudest voice.
3. **Auth (`/auth`, `/auth/magic-link`) — Duna calm + Atlas fine print.** Linen canvas, centered Paper card (existing structure), Espresso pill primary, tabs unchanged. Legal line set in Geist Mono uppercase 10px `#6b5f71` (Atlas annotation voice; Stone `#898683` fails AA at 10px). Microsoft button (if present) = Paper card button with provider mark, same pill geometry. No serif, no orange, no dark. Note: password fields currently render locally despite the Microsoft-only product spec — flag for product decision, do not restyle around them.
4. **Dashboard (`/dashboard`) — Duna app calm, Origin data accent.** Linen shell, Paper stat cards with inverted-shadow replaced by inset rings (app rule), amounts Geist Mono tabular right-aligned, one Cyan Signal sparkline per stat card max (dark-on-light cyan must pass as a *line*, ≥3:1 graphical — `#007a99` darkened step for light surfaces, token `--color-cyan-signal-ink`). Status dots use §6 ramp. No serif, no tiles, no scroll animation.
5. **Reports list (`/reports`) — Atlas mono voice in app.** Paper table on Linen, header row Bone, row hover `surface-hover`. Report IDs, dates, amounts in Geist Mono; status = dot + label pill on `surface-2` (§2.1). Column eyebrows become mono-labels uppercase 11px here (the one app surface where the Atlas voice is loud) — filters stay sentence-case. Empty state per-role copy kept.
6. **Report detail (`/reports/[id]`) — ledger document.** Paper document card on Linen, Inter title 28px/500, audit-trail-list in Geist Mono 12px hairline-separated (§5 kept), banking snapshot disclosure as `callout` panel, PDF export button Espresso pill. Serif never. Amounts mono tabular; FX sub-lines mono 12px `#6b5f71`.
7. **Admin list (`/admin/reports`) — same ledger, reviewer rows.** Identical table language to member list (canonical review UI, no duplicate). Pending rows get Ochre dot emphasis only — no row fills, no orange. Bulk bar on `surface-hover`.
8. **Admin review (`/admin/reports/[id]`) — decision desk.** Two-column: expense ledger (Paper, mono amounts) + sticky decision panel (Bone) with Accept/Reject/Needs-revision actions; destructive = Madder pill, accept = Espresso pill, **no orange here** (orange is a marketing voice; an approval click must not feel like a checkout). Audit trail mandatory. Focus ring Espresso.
9. **Pre-spend (`/pre-spend`) — Jeton warmth, app density.** Linen canvas, headline Inter 44px/500, budget cards Paper with `#fdedea` wash for the active period only, usage bars in status-ramp hexes (single accent per chart rule kept), amounts mono. Request action Espresso pill. No serif/dark.
10. **Settings (`/settings/**`) — pure Duna calm.** Sidebar + Paper content cards, hairlines, sentence-case everything except mono-labels on codes/IDs (API keys, org IDs, cost-unit tags in Geist Mono). No new color, no motion beyond 200ms states. This is the control screen — if settings still look calm in v2, the system is disciplined.
11. **Onboarding (`/onboarding/**`) — Atlas entry, Duna desk (v2b light).** First viewport: white, centered Newsreader 72px italic-mixed line ("Your ledger, kept."), Signal Orange pill CTA, mono-caption fine print in `#6b5f71`. Steps 2+: Linen form sections, Paper cards, Espresso actions, numbered `01–04` mono step indicators (Jeton scroll-indicator pattern). RTL: Arabic display line falls back to Inter 500 (Newsreader is Latin-only).
12. **Public share (`/r/[token]`) — Atlas structure on light (v2b).** White/Linen document canvas, centered 640px column, Ink body, Signal Orange pill (e.g. "Download PDF"), all annotations Geist Mono uppercase 10–12px `#6b5f71`, warm-wash header band. Report title in Newsreader 38px/300 (serif allowed here — it is a document cover, not app chrome). Revoked/expired states: same light canvas, mono-caption only. No app nav, no footer links beyond legal.

## 10. Migration plan

1. **Tokens + fonts first:** add Newsreader (`next/font/google`, variable opsz/ital), new tokens (`obsidian`, `signal-orange` + ink step, chromatic tiles, sapphire, `linen-blush`, cyan-ink step) to `globals.css` + `packages/ui` tokens.css; mono-label utility. Verify `/` renders unchanged (additive only).
2. **Landing** (Origin) → 3. **Pricing + Auth** (Jeton/Duna) → 4. **Dashboard** → 5. **Reports list + detail** → 6. **Admin list + review** → 7. **Pre-spend + Settings** → 8. **Onboarding + Share + MCP connect** → 9. **Motion polish** (reveals, borderTurn, glass nav) last, behind reduced-motion checks at each step.

Each step: component APIs additive only; business logic, tRPC contracts, routes untouched; screenshots before/after per screen group.

## 11. Open decisions (user approval before Phase 1)

1. **Display serif:** Newsreader 300 (recommended — light, italic, variable) vs Playfair Display 400 (Refero's named substitute, heavier/fashion) vs DM Serif Display (rejected above). Pick one; it sets the landing's entire character.
2. **Orange as brand accent:** approve Signal Orange `#f73b20` (+ `#c9260e` small-text step) as the marketing primary, demoting Espresso to app-only? This is the single biggest identity change.
3. **Dark at launch:** **RESOLVED by v2b — no.** Light everywhere at launch (Jeton white marketing, Linen app); no system dark-mode toggle. Prior v2 dark approval is retired.
4. **Photography:** approve sourcing 2 atmospheric images (sky hero, fog header) — self-hosted, no stock-person imagery. Alternatively ship gradient-only heroes (weaker, more slop-prone).
5. **Arabic display:** Newsreader has no Arabic; approve Inter 500 fallback for Arabic headlines at identical sizes (RTL layout otherwise unchanged).

## 12. Honest 3D finding

No reference ships literal 3D / Three.js / WebGL scenes in its extracted system. Jeton's page imagery includes a "3D particle brain" visual (collective-intelligence hero art) and Origin uses tilted iPhone renders; Atlas floats a metallic card photograph. These are **images**, not interactive 3D. Depth instead comes from: color-blocked tiles (Origin), glass blur panels (Origin/Jeton), atmospheric photo + gradient fades (Origin/Atlas/sky), hairline/inset elevation (Duna), inverted-shadow lift (Jeton), oversized type as composition (Origin/Jeton). v2 plans exactly those treatments and **no fabricated 3D**. If interactive 3D is wanted later, it is a new dependency decision (Open Decision, not in v2 scope).
