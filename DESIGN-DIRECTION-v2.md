# DESIGN DIRECTION v2 — Replevy (SUPERSEDES `/DESIGN.md`)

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

Light/dark **hybrid by screen group** (see §9 for the map). Three canvases, one status ramp.

### Canvases & surfaces

| Token | Hex | Role |
|---|---|---|
| `obsidian` | `#0f1011` | Dark marketing canvas (Origin). Landing hero + feature bands. |
| `abyss` | `#090a0b` | Alternating dark section band; footer. |
| `graphite` (dark) | `#2e2e2e` | Elevated dark card / product panel. |
| `steel` (dark) | `#3f4041` | Dark hover/pressed surface. |
| `silver` | `#cacaca` | Inverted light card on dark (max 1–2 per page). |
| `void` | `#000000` | Atlas surfaces: public share + onboarding canvas. |
| `atlas-panel` | `#1e1e1e` / `#272727` | Atlas surface steps (share/onboarding only). |
| `linen` | `#f7f7f5` | Light app canvas (Duna — kept). |
| `paper` | `#ffffff` | Light cards, sheets. |
| `bone` | `#edece7` | Nested panels, table headers, fills. `surface-2`/`surface-hover`/`callout` roles from DESIGN.md §2.1 kept verbatim. |
| `linen-blush` | `#fdedea` | Jeton warm tint: highlighted light cards, input washes. |
| `sand-wash` | `#e7dcdb` | Light section differentiation. |

### Text

| Token | Hex | Role |
|---|---|---|
| `ink` | `#1b0624` | Light-mode headings/body (Aubergine Ink — kept). |
| `espresso` | `#160f0c` | Light-mode primary fill (app actions — kept, demoted from sole accent). |
| `ink-roast` | `#360802` | Jeton body text on warm-tint surfaces only. |
| `cloud` | `#f5f5f7` | Dark headings. |
| `ash-text` (dark) | `#9f9fa0` | Dark body (never pure white). |
| `paper-text` (Atlas) | `#f8f8f8` | Void-canvas body. |
| `muted` (light) | `#6b5f71` | Secondary text (kept). |
| `faint` | `#898683` | Tertiary/meta (kept). |
| `border` | `#e3e1dc` | Hairlines (kept). |
| `border-dark` | `rgba(255,255,255,0.12)` | Dark hairlines/glass borders. |

### Accents — which screen gets which (decisive)

| Hex | Name | Allowed where |
|---|---|---|
| `#ffffff` on `#000000` text | Origin primary | Landing dark primary CTA **only** (21:1). Pill or 8px. |
| `#f73b20` | **Signal Orange (Jeton)** — the brand accent | Pricing + marketing-light primary actions, links, key emphasis, `PAID` terminal stamp on light marketing surfaces. Never body text on white at <18px without AA check (orange on #ffffff ≈ 3.9:1 — large/bold/underline or it fails; use `#d92e14` darkened step for small text — token `--color-signal-orange-ink: #c9260e`). |
| `#847dff` Iris Gleam / `#dd90d8` Orchid / `#90b8f0` Periwinkle / `#d1c9ff` Pale Iris / `#4b49aa` Deep Iris | Origin chromatic tiles | Full-bleed landing feature tiles **only**, 30px radius, white text ≥18px. Never borders, icons standalone, or <18px text. |
| `#00b3dd` | Cyan Signal | Data only: chart lines, sparklines, forecast indicators on dark. Never fills, never text <18px, never buttons. |
| `#001391` | Sapphire Volt (Atlas) | Public share `/r/[token]` + onboarding primary actions + brand mark there. Rare. Never app chrome. |
| `#160f0c` | Espresso | App primary actions (member/admin/settings). Kept from DESIGN.md. |

### Status ramp (light app — kept from DESIGN.md, unchanged)

Draft `#898683` · Pending `#b58a3c` · Needs revision `#c2643c` · Accepted `#4a7a5e` · Rejected `#a03028` · Paid `#160f0c` (terminal, ink-filled badge). §2.1 `status-tint` pairing rule kept: dot + label, never colored badge fills, PAID exception. On dark marketing surfaces, statuses render as mono-labels with dots in the same hexes (dot only, text `#f5f5f7`).

### Gradients (exhaustive — these three, no others)

1. **Chrome-dark** (Origin): `linear-gradient(135deg, rgb(43,43,44), rgb(19,19,19))` — device frames, elevated dark panels.
2. **Image-to-void fade** (Atlas): `linear-gradient(#141414, #000000)` bottom 18% of hero imagery; same technique `#0f1011 → transparent` on landing hero photo.
3. **Sky atmosphere** (Origin): `linear-gradient(rgb(15,16,17), rgb(19,29,39) 18%, rgb(26,71,136) 37%, rgb(64,138,193) 69%)` behind the landing hero photograph only.
No gradient text, no radial/conic, no gradient buttons/cards.

### Shadows (reference-authentic only)

- Light cards: Jeton inverted `rgba(0,0,0,0.05) 0px -4px 16px 0px` **or** Duna 1px inset ring `rgba(0,0,0,0.05) 0 0 0 1px inset` — pick per surface, never both, never drop-shadow-down on light cards.
- Floating glass panel (marketing): `rgba(247,59,32,0.10) 0px 8px 24px, rgba(247,59,32,0.05) 0px 2px 8px` (Jeton) / nav glass `backdrop-filter: blur(24px)` + `rgba(255,255,255,0.10)` (Origin).
- Dark primary button: single Origin token `rgba(0,0,0,0.20) 0px 18px 20px`.
- App (tables, dialogs): inset ring only — DESIGN.md rule kept for app density.

## 4. Layout patterns

- **Container:** 1200px max, sections full-bleed. App shell keeps existing sidebar/max-width (no marketing widths leak in).
- **Dark marketing (landing):** full-bleed `#0f1011`, centered display stack, section gap 80–120px, 3-col tile grid gap 16px, product panel padding 90px (Origin phone-band → report preview panel).
- **Light marketing (pricing, about, tools):** `#ffffff` canvas, left-aligned oversized Inter headlines (72–106px, LH 0.95–1.0, tracking −0.02em), sections separated by whitespace + `#fdedea` washes, not hairline boxes everywhere. Section gap 80–160px (Jeton).
- **Atlas moments (share, onboarding):** single centered column, max-width 640px, centered text, section gap 88px, void black. App forms inside onboarding stay left-aligned fields — centering applies to narrative/hero blocks only.
- **App surfaces:** Duna calm kept: Linen canvas, Paper cards 16px radius, Bone panels, 20–32px card padding, hairline borders, generous 24–32px gaps. Density comes from tables/lists, not from shrinking type.
- **Radius:** pills 999px (buttons/badges/chips) · cards 16px light / 30px dark tiles · inputs 8px · dark nav items 8px · images 24px · Atlas pills 24px (128px hero CTA on share). Nested radius = outer − padding, min 4px.
- **Nav:** marketing nav becomes glass on dark (`blur(24px)`, `rgba(255,255,255,0.10)`, 1px `rgba(255,255,255,0.15)` border) and flat white blur(20px) on light. App sidebar unchanged in structure.

## 5. Motion plan

Richness: **medium**. References show: Origin 0.2s ease state transitions + 2.5s atmospheric reveals (`cubic-bezier(0.455,0.03,0.515,0.955)`) + `borderTurn` stroke trace; Jeton/Atlas/Duna document no scroll/cursor motion (flat, instant states). Honest ceiling: no parallax, no cursor-follow, no springs in any reference except Origin's slow reveals. Plan accordingly — depth via reveal + glass + color, not choreography.

- States: 200ms `ease` background/border/opacity (Origin prevalence-verified).
- Hero entrance: opacity + 12px rise, 900ms `cubic-bezier(0.22,1,0.36,1)`, headline words stagger 80ms (one italic word fades last). Replaces current 200ms `animate-in` hero.
- Scroll reveals: IntersectionObserver, 600ms ease-out, 8px rise, stagger 60ms per card, fires once. Landing + pricing only; app lists do not animate on scroll.
- Number tween: stat/amount counters ≤600ms on view (marketing only; app figures never tween — money must not appear to change).
- `borderTurn`: 1px stroke trace on the featured landing tile + pricing Growth card only, 1.8s linear infinite alternate, paused off-screen.
- Hover: chromatic tiles lift via the one Origin shadow token + brightness(1.04), 200ms. No scale, no tilt (no reference shows tilt; tilted device mockup is imagery, not interaction).
- Forbidden: parallax, cursor-follow glow, spring overshoot, animated width/height, `animate-pulse` on non-live elements, auto-launching tours (DESIGN.md bans kept).
- Reduced motion: existing global `prefers-reduced-motion` collapse in `globals.css` + `MotionConfig reducedMotion="user"` — kept, extended to cover new keyframes. All reveals become instant.

## 6. Interactive patterns

- Primary actions: white pill on dark (landing), Signal Orange pill on light marketing (pricing/tools), Espresso pill in app, Sapphire pill on void (share/onboarding). Every primary carries a trailing `→` (Origin) — new, consistent.
- Ghost: 1px border pill (dark: white border; light: `#360802`/`#e3e1dc`), transparent fill.
- Links: orange text + underline offset 2px on light marketing; inherited color on dark; never colored app links (Ink + underline — DESIGN.md kept).
- Focus: 2px ring, offset 2px, `#160f0c` in app, `#f73b20` on light marketing, `#ffffff` on dark. Never removed.
- Tactile: press = surface step (Graphite→Steel on dark, Bone→`surface-hover` on light), 120ms. No ripple, no scale.
- Tables: hover `surface-hover`, selected row persistent tint, sort buttons named, mono numbers right-aligned (kept).

## 7. Background treatments

| Where | Treatment |
|---|---|
| Landing | Solid `#0f1011` + sky-atmosphere gradient behind hero photo band; chrome-dark gradient on product panel; chromatic full-bleed tiles; one `#cacaca` inverted stat card. |
| Pricing / about / contact / tools / legal | `#ffffff` + `#fdedea` washes; photography-free. |
| Auth | Linen canvas, centered Paper card (app calm) + Sapphire mono-caption fine print. No dark auth — login must feel like the app. |
| App (dashboard/reports/admin/settings/pre-spend) | Linen/Paper/Bone flat, hairlines, tabular mono figures. No gradients, no imagery. |
| Share `/r/[token]` | Void `#000000`, atmospheric photo header with image-to-void fade, Atlas panel `#1e1e1e`. |
| Onboarding | Void hero block → Linen form sections (concierge entry, clerk's desk after). |

Photography: landing hero = atmospheric sky/cloud photo, cool-desaturated (Origin); share header = fog/cityscape, blue-gray (Atlas). No stock lifestyle, no people, no illustration. Product proof = live-styled report preview panel (existing mini-table, restyled dark), not screenshots-of-screenshots.

## 8. Comparison vs DESIGN.md

**Dropped:** light-only lock (dark marketing + void surfaces now allowed) · Espresso as *sole* accent (orange/chroma/sapphire per context) · gradient ban (three named gradients) · uppercase ban (mono-label voice only, ≤12px, labels not prose) · ≤200ms motion cap (reveals to 900ms, marketing only) · Inter-only display (Newsreader serif added) · "marketing hero must not leak into app" inverted — Origin/Jeton/Atlas DNA is now assigned per screen group in §9, still fenced: serif/dark/chroma never enter app tables or settings chrome.

**Kept verbatim:** §1 truth-copy (records, never moves money; banned words; per-role empty states) · §2.1 semantic roles (`surface-hover`, `surface-2`, `status-tint`, `callout`) · §6 status matrix + PAID terminal rule · §7 money rules (`formatMoney`, Decimal, tabular mono, FX sub-line) · §8 trust rules (audit trail, sealed snapshot copy, no decorative badges) · §10 accessibility (names, focus, AA, RTL logical props, ≥40px targets, table semantics) · radius language (999px pills, 16px cards, 8px inputs) · 1200px container · Geist Mono as data voice (now louder).

## 9. Screen-by-screen direction

1. **Landing (`/`) — Origin drives.** Full-bleed `#0f1011`. Centered Newsreader 96px/300, LH 0.95, one italic word ("trusts."), `#f5f5f7`; subhead Inter 18px/300 `#9f9fa0`, max 560px; white pill CTA `Start free →` + ghost `See pricing`. Below: chrome-dark product panel (90px padding) holding the restyled report preview; then 3-col chromatic tiles (Iris Gleam *File*, Orchid *Review*, Periwinkle *Record* — 30px radius, 32px padding, Newsreader 38px/300 titles); one `#cacaca` inverted stat card; Abyss footer band with mono-labels. Glass nav. Sky photo behind hero only. Motion: 900ms hero reveal, tile stagger, `borderTurn` on featured tile.
2. **Pricing (`/pricing`) — Jeton drives.** `#ffffff` canvas. Left-aligned Inter 72px/500 LH 1.0 "Pricing" (replaces current centered 72px), subhead 23px `#360802`. Four tier cards: 16px radius, Jeton inverted shadow, Growth card = Signal Orange top band + orange pill CTA (others outline pills), prices Inter 44px/500 (`#c9260e` for orange-ink small text), seat limits as mono-labels. `#fdedea` wash behind FAQ. No serif, no dark section. This is the one screen where orange is the loudest voice.
3. **Auth (`/auth`, `/auth/magic-link`) — Duna calm + Atlas fine print.** Linen canvas, centered Paper card (existing structure), Espresso pill primary, tabs unchanged. Legal line set in Geist Mono uppercase 10px `#898683` (Atlas annotation voice). Microsoft button (if present) = Paper card button with provider mark, same pill geometry. No serif, no orange, no dark. Note: password fields currently render locally despite the Microsoft-only product spec — flag for product decision, do not restyle around them.
4. **Dashboard (`/dashboard`) — Duna app calm, Origin data accent.** Linen shell, Paper stat cards with inverted-shadow replaced by inset rings (app rule), amounts Geist Mono tabular right-aligned, one Cyan Signal sparkline per stat card max (dark-on-light cyan must pass as a *line*, ≥3:1 graphical — `#007a99` darkened step for light surfaces, token `--color-cyan-signal-ink`). Status dots use §6 ramp. No serif, no tiles, no scroll animation.
5. **Reports list (`/reports`) — Atlas mono voice in app.** Paper table on Linen, header row Bone, row hover `surface-hover`. Report IDs, dates, amounts in Geist Mono; status = dot + label pill on `surface-2` (§2.1). Column eyebrows become mono-labels uppercase 11px here (the one app surface where the Atlas voice is loud) — filters stay sentence-case. Empty state per-role copy kept.
6. **Report detail (`/reports/[id]`) — ledger document.** Paper document card on Linen, Inter title 28px/500, audit-trail-list in Geist Mono 12px hairline-separated (§5 kept), banking snapshot disclosure as `callout` panel, PDF export button Espresso pill. Serif never. Amounts mono tabular; FX sub-lines mono 12px `#6b5f71`.
7. **Admin list (`/admin/reports`) — same ledger, reviewer rows.** Identical table language to member list (canonical review UI, no duplicate). Pending rows get Ochre dot emphasis only — no row fills, no orange. Bulk bar on `surface-hover`.
8. **Admin review (`/admin/reports/[id]`) — decision desk.** Two-column: expense ledger (Paper, mono amounts) + sticky decision panel (Bone) with Accept/Reject/Needs-revision actions; destructive = Madder pill, accept = Espresso pill, **no orange here** (orange is a marketing voice; an approval click must not feel like a checkout). Audit trail mandatory. Focus ring Espresso.
9. **Pre-spend (`/pre-spend`) — Jeton warmth, app density.** Linen canvas, headline Inter 44px/500, budget cards Paper with `#fdedea` wash for the active period only, usage bars in status-ramp hexes (single accent per chart rule kept), amounts mono. Request action Espresso pill. No serif/dark.
10. **Settings (`/settings/**`) — pure Duna calm.** Sidebar + Paper content cards, hairlines, sentence-case everything except mono-labels on codes/IDs (API keys, org IDs, cost-unit tags in Geist Mono). No new color, no motion beyond 200ms states. This is the control screen — if settings still look calm in v2, the system is disciplined.
11. **Onboarding (`/onboarding/**`) — Atlas entry, Duna desk.** First viewport: void `#000000`, centered Newsreader 72px italic-mixed line ("Your ledger, kept."), Sapphire pill CTA, mono-caption fine print, image-to-void fade photo band. Steps 2+: Linen form sections, Paper cards, Espresso actions, numbered `01–04` mono step indicators (Jeton scroll-indicator pattern). RTL: Arabic display line falls back to Inter 500 (Newsreader is Latin-only).
12. **Public share (`/r/[token]`) — Atlas drives, full-bleed.** Void canvas, fog-photo header fading `#141414→#000000`, centered 640px column, Paper-text `#f8f8f8` body, Sapphire `#001391` pill (e.g. "Download PDF"), all annotations Geist Mono uppercase 10–12px `#808080`. Report title in Newsreader 38px/300 (serif allowed here — it is a document cover, not app chrome). Revoked/expired states: same void, mono-caption only. No app nav, no footer links beyond legal.

## 10. Migration plan

1. **Tokens + fonts first:** add Newsreader (`next/font/google`, variable opsz/ital), new tokens (`obsidian`, `signal-orange` + ink step, chromatic tiles, sapphire, `linen-blush`, cyan-ink step) to `globals.css` + `packages/ui` tokens.css; mono-label utility. Verify `/` renders unchanged (additive only).
2. **Landing** (Origin) → 3. **Pricing + Auth** (Jeton/Duna) → 4. **Dashboard** → 5. **Reports list + detail** → 6. **Admin list + review** → 7. **Pre-spend + Settings** → 8. **Onboarding + Share + MCP connect** → 9. **Motion polish** (reveals, borderTurn, glass nav) last, behind reduced-motion checks at each step.

Each step: component APIs additive only; business logic, tRPC contracts, routes untouched; screenshots before/after per screen group.

## 11. Open decisions (user approval before Phase 1)

1. **Display serif:** Newsreader 300 (recommended — light, italic, variable) vs Playfair Display 400 (Refero's named substitute, heavier/fashion) vs DM Serif Display (rejected above). Pick one; it sets the landing's entire character.
2. **Orange as brand accent:** approve Signal Orange `#f73b20` (+ `#c9260e` small-text step) as the marketing primary, demoting Espresso to app-only? This is the single biggest identity change.
3. **Dark at launch:** approve dark marketing surfaces (landing) + void (share/onboarding) while app stays light. No system dark-mode toggle proposed.
4. **Photography:** approve sourcing 2 atmospheric images (sky hero, fog header) — self-hosted, no stock-person imagery. Alternatively ship gradient-only heroes (weaker, more slop-prone).
5. **Arabic display:** Newsreader has no Arabic; approve Inter 500 fallback for Arabic headlines at identical sizes (RTL layout otherwise unchanged).

## 12. Honest 3D finding

No reference ships literal 3D / Three.js / WebGL scenes in its extracted system. Jeton's page imagery includes a "3D particle brain" visual (collective-intelligence hero art) and Origin uses tilted iPhone renders; Atlas floats a metallic card photograph. These are **images**, not interactive 3D. Depth instead comes from: color-blocked tiles (Origin), glass blur panels (Origin/Jeton), atmospheric photo + gradient fades (Origin/Atlas/sky), hairline/inset elevation (Duna), inverted-shadow lift (Jeton), oversized type as composition (Origin/Jeton). v2 plans exactly those treatments and **no fabricated 3D**. If interactive 3D is wanted later, it is a new dependency decision (Open Decision, not in v2 scope).
