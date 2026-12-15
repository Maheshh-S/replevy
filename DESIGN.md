---
name: Replevy Design System (LOCKED v1.0)
brand: Replevy
domain: replevy.in
theme: light-only
colors:
  background: "#f7f7f5"
  surface: "#ffffff"
  surface-2: "#edece7"
  foreground: "#1b0624"
  foreground-muted: "#6b5f71"
  foreground-faint: "#898683"
  border: "#e3e1dc"
  ring: "#160f0c"
  primary: "#160f0c"
  on-primary: "#ffffff"
  success: "#4a7a5e"
  warning: "#b58a3c"
  danger: "#a03028"
  info: "#6b5f71"
  status-draft: "#898683"
  status-pending: "#b58a3c"
  status-revision: "#c2643c"
  status-accepted: "#4a7a5e"
  status-rejected: "#a03028"
  status-paid: "#160f0c"
---

# Design System: Replevy (LOCKED)

> Primary source: **Duna** (styles.refero.design `8cf4a580` — warm editorial compliance, aubergine-black, pill buttons, hairline elevation). Detail borrows: Mercury `3172cd4d` (one-accent discipline), Jeton `1f32d914` (tight editorial heading rhythm), Atlas Card `3f6ef3c1` (monospace metadata voice). Marketing-hero composition borrows Origin Financial `c60f05ff` and must not leak into app UI.
>
> LOCKED. Pre-launch replacement: nothing is preserved for legacy reasons. The purple accent, Inter-only type discipline, shadcn defaults, the "Replevy/Replevy" name and every audit-flagged copy pattern are replaced.

## 1. Brand

- **Name:** Replevy. Canonical spelling: **Replevy** (capital R only). The spellings "Replevy" and "Replevy" are **deprecated** — zero occurrences are permitted in any customer-facing string, email, legal page, metadata or locale file (grep: `/Reimburse[xX]/` must return nothing in customer-facing files).
- **Domain:** replevy.in. All product URLs, email senders and legal references point at replevy.in.
- **Wordmark:** flat wordmark in Inter 500, no pictogram, no icon, no gradient, no tile, no sparkles. The product name set as type IS the logo.
- **Positioning (one line):** Replevy — the reimbursement record-keeper for finance teams. You submit, your organization reviews and pays, Replevy keeps the record.
- **Truth the whole product must say:** Replevy records expenses and approvals. The organization pays through its own bank. We never move money. Payout confirmation is an organization action, not a transfer we made.
- **Voice:** plain, exact, unhurried — like a well-kept ledger. Sentence case everywhere. No exclamation marks. No greeting headlines; screens are titled by context ("October 2026", "Pending approval", never "Welcome back, …! 👋").
  - **Errors:** name what failed and what to do next. "We couldn't save your report. Check your connection and try again." Never "Oops!" or "Something went wrong."
  - **Confirmations:** state the fact and the next actor. "Report #42 submitted. Your treasurer will review it."
  - **Empty states:** state the fact, offer one action; copy is written **per role** (a member sees what they can start; an admin sees what is waiting on them; an owner sees org-level guidance).
  - **Trust copy:** explain mechanisms in customer language ("Your bank details are encrypted and copied into a sealed snapshot when you submit" — never "AES-256-GCM").
- **Browser title rule (product-first):** every page title names the product and the screen — "Replevy — Reports", "Replevy — Pricing". Never sell an integration in the title; "…on Claude MCP" and similar are banned.
- **Commercial tiers (customer-facing, locked):** Starter / Growth / Business / Scale. "Campus / Beta" is dropped. S/M/L/XL is internal shorthand only and never appears in UI or copy. (CONTEXT.md and ADR-0003 updates are engineering work, out of scope here.)
- **Banned words:** supercharge, seamless, unlock, magic, AI-powered, game-changing, revolutionize, "settle"/"settlement"/"payout" (until money actually moves), "Instant UPI QR settlement", "UTR", and all internal jargon (Hono, PDFKit, Upstash, tRPC, MCP, presigned, AES, HMAC, "request_pre_spend", "Streamable HTTP") in customer-facing copy. No public demo credentials (emails, passwords, countdowns) in any customer UI.

## 2. Color tokens

System: ~99% achromatic warm-neutral ramp on a Linen canvas; the aubergine-black ink replaces fintech blue; **one accent (Espresso Ink) for the primary action only**. Semantic colors exist solely for status and errors, toned into the warm ramp. **Light theme only at launch — no dark tokens ship in this system.**

| Token | Hex | Role | Contrast note |
|---|---|---|---|
| `background` | `#f7f7f5` Linen | Page canvas (never pure white) | — |
| `surface` | `#ffffff` Paper | Cards, sheets, dialogs | — |
| `surface-2` | `#edece7` Bone | Nested panels, table headers, input fills | — |
| `foreground` | `#1b0624` Aubergine Ink | Headings, body text, brand | ~16:1 on Linen — AAA |
| `primary` | `#160f0c` Espresso | **The** filled action color. Links are Ink with underline — never a colored link | ~17:1 on Linen — AAA |
| `on-primary` | `#ffffff` | Text on Espresso fills | ~17:1 — AAA |
| `foreground-muted` | `#6b5f71` | Secondary text, helper copy | ≥4.5:1 on Linen — AA, verify at build |
| `foreground-faint` | `#898683` Stone | Tertiary meta, placeholders, disabled | Large text/meta only, never body |
| `border` | `#e3e1dc` | Hairlines everywhere | — |
| `ring` | `#160f0c` | Focus ring (2px, offset 2px) | — |
| `danger` | `#a03028` Madder | Errors, destructive actions | ≥4.5:1 on Linen — AA |
| `warning` | `#b58a3c` Ochre | Caution only (not a status) | ≥3:1 large text only |
| `success` | `#4a7a5e` Moss | Positive confirmation only | ≥4.5:1 on Linen — AA |
| `info` | `#6b5f71` | Neutral notices | — |

**Status progression** (six tokens, one coherent ramp — read as a ledger progression; never two "success" greens):

| Token | Hex | Name | Meaning |
|---|---|---|---|
| `status-draft` | `#898683` Stone | Draft | Being written; not yet real |
| `status-pending` | `#b58a3c` Ochre | Pending approval | Awaiting a human decision |
| `status-revision` | `#c2643c` Burnt Sienna | Needs revision | Sent back; owner acts next |
| `status-accepted` | `#4a7a5e` Moss | Accepted | Approved for payment |
| `status-rejected` | `#a03028` Madder | Rejected | Closed, no payment |
| `status-paid` | `#160f0c` Espresso | Paid (terminal) | The organization's stamp — the heaviest ink in the system |

Forbidden: violet→sky gradients, gradient text, glows, colored shadows, blobs, purple/violet in any UI role, a second "success" green, neon borders, blue or green accents on actions.

## 2.1 Semantic role addendum (ratified)

These four semantic roles complete the palette for component-level patterns.
They are additive; §2's locked tokens are unchanged.

**`surface-hover`** — Background for interactive row/selection/active-item
states. Definition: Bone tinted 4–6% toward Ink (must pass AA for text on top).
Applies to: table row hover, selected row, active nav item, bulk-selection
bar. Replaces: any `bg-primary/10` ad-hoc usage in existing components —
never use a chromatic tint for hover (that was the purple tell).

**`surface-2`** — Badge background role. Definition: Bone with a subtle tint
step (may equal `surface-hover` if simpler). Applies to: status-badge pills,
nested panel chrome.

**`status-tint` pairing rule** — How six status colors pair with badge chrome.
Rule: badge = pill on `surface-2` background + 8px status dot (full status
color) + status label (status color darkened until AA-compliant, or Ink for
PAID). PAID is the terminal exception: Ink fill + Linen text (paper-on-ink,
heaviest treatment). NEVER: colored badge backgrounds (only the dot is
chromatic); NEVER color-only (dot + label always).

**`callout` surface** — Inline banner for errors and disclosures. Definition:
Bone panel with 2px leading rule (Madder for error, Ink for disclosure,
Stone for note). No background tint. Icon optional (only when it explains
state). Text 15px Inter 400. Used for: form submit errors, disclosure
paragraphs, trial-terms explanation.

## 3. Typography

- **Interface + body: Inter (400/500; 600 rare).** Locked answer Q2: no GT America license. Inter is Duna's documented substitute for GT America — adopted **deliberately**, and revisited post-seed if a licensed editorial grotesque is bought. Hierarchy comes from size, never boldness (Jeton rule: never 600+).
- **Data voice: Geist Mono (400/500)** — amounts, dates, report IDs (#42), audit entries, cost-unit codes, legal/qualifier text (Atlas borrow: mono signals "this is a record, not marketing").
- **Scale** (Duna minor third, retuned for app density):

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| display (marketing hero only) | 72–96px | 400 | 1.0 | −0.05em |
| h1 | 40px | 400 | 1.1 | −0.02em |
| h2 | 28px | 400 | 1.2 | −0.01em |
| h3 | 20px | 500 | 1.3 | 0 |
| body-lg | 18px | 400 | 1.5 | 0 |
| body | 15px | 400 | 1.5 | 0 |
| small | 13px | 400 | 1.4 | 0 |
| caption | 11px | 400 | 1.4 | 0 |
| mono-label (Geist Mono) | 11–12px | 400–500 | 1.5 | +0.04em, sentence case preferred |

- **Sentence case is the default everywhere.** Uppercase is banned in UI; the explicit allow-list is empty (no justified exceptions at launch).
- No italic for emphasis; no negative tracking below 24px; numbers always `tabular-nums`; tight display tracking only at 44px+.

## 4. Spacing, radius, shadow

- **Base unit 4px.** Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 120. Element gap 12–16; card padding 20–32; sidebar rows 32–36 tall; section gap (marketing) 80–120.
- **Radius language (Duna, non-negotiable):** buttons/tags/badges **999px pill**; inputs 8px; cards 16px; marketing images/panels 24px; nested radius = outer − padding, minimum 4px.
- **Elevation = hairlines, not shadows.** The only "shadow" is the 1px inset ring `rgba(0,0,0,0.05)` on white cards. No drop shadows on buttons, cards or modals. Separation comes from surface tint (Linen→Paper→Bone) and `border` hairlines at 6–10% ink.

## 5. Component inventory

| Component | Variants / states |
|---|---|
| button | primary (Espresso pill), secondary (1px Graphite hairline pill), ghost (text), destructive (Madder pill); sizes sm/md/lg; disabled (Stone), loading (inline spinner, label kept), **accessible name always** |
| input / textarea / select / combobox | Bone fill, 8px radius, hairline border; focus = border→Espresso, no glow; error = Madder border + message; disabled = Stone |
| checkbox / radio / switch | 8px radius (checkbox), pill (switch); labels always paired |
| label / field | 13px Aubergine Ink; helper + error slots; required shown as "(required)" |
| badge | pill, tinted surface-2, 11px text; never glowing |
| **status-badge (six states)** | status dot (8px) + sentence-case label + optional lucide icon; per §6 |
| table / data-grid | hairline row separators, header on Bone, right-aligned mono numbers, sticky header, named sort buttons, row states: default/hover/selected/focus |
| tabs | 2px Espresso underline; sentence case |
| dialog / sheet | Paper, 16px radius, hairline, 24px padding; focus trap; Esc closes; **never covers navigation** |
| dropdown-menu / popover | Paper, 8px radius, Bone hover |
| tooltip / toast | Paper + hairline; toast = fact + next actor |
| empty | per-role copy (member/admin/owner/platform), one action |
| skeleton | Bone, pulse ≤1.2s, `aria-busy` on region, reduced-motion aware |
| kbd | Geist Mono keycap, hairline |
| **stepper** | six status nodes with labels, current emphasized, PAID terminal |
| card | Paper, 16px radius, inset ring, 20–32px padding |
| **audit-trail-list** | Geist Mono 12px: actor · action · timestamp · report ref; hairline-separated; **required on report detail and in the admin review view** (the known UI gap, now designed) |
| **currency-amount** | Geist Mono, `tabular-nums`, right-aligned; FX conversion shown as explicit mono sub-line |
| not-found / error / denied | dedicated 404 page, route `error.tsx` boundary, permission-denied screen; all per §1 voice; all mandatory states: loading, empty (per role), partial-data ("5 of 8 expenses loaded — show the rest when ready"), success/confirmation |

## 6. Status matrix (readable without color)

| Status | Dot | Icon (lucide) | Label | Allowed next states |
|---|---|---|---|---|
| DRAFT | Stone | PencilLine | Draft | owner/admin: submit → Pending approval |
| PENDING_APPROVAL | Ochre | Clock | Pending approval | admin: Accepted / Needs revision / Rejected / Paid |
| NEEDS_REVISION | Burnt Sienna | RotateCcw | Needs revision | owner: resubmit → Pending; admin: Pending / Accepted / Rejected |
| ACCEPTED | Moss | Check | Accepted | admin: Pending / Needs revision / Rejected / Paid |
| REJECTED | Madder | X | Rejected | admin: Pending / Needs revision / Accepted |
| PAID | Espresso | Banknote | Paid | **terminal** — no transitions out |

Rules: color + text label always (icon optional); color alone is never the carrier; PAID renders as an Espresso ink-filled badge — visually the heaviest state, reading as terminal.

## 7. Money rules

- One format everywhere: `Intl.NumberFormat` currency style via `formatMoney` (`apps/web/src/lib/currency.ts` — API unchanged; currency logic is engineering scope), INR→`en-IN`, JPY 0-decimals, others 2.
- Storage stays Prisma `Decimal(12,2)` — **no float, ever**; UI converts at the boundary only.
- `tabular-nums` on every figure and table cell; amounts right-aligned in one column; report IDs and dates in Geist Mono.
- Multi-currency: display currency primary, original amount + rate as mono sub-line (`US$49.00 · @ ₹84.50`) — explicit, never hidden.
- Negatives/credits: explicit minus sign (U+2212), Madder only in deduction contexts.
- FX copy claims only what `fx.rates` does: indicative reference rates, ECB-sourced.

## 8. Trust-signal rules

Trust is demonstrated, not badged:
- **Audit trail surfaced in-product**: report detail and admin review both carry `audit-trail-list` (actor, action, timestamp). An action without a record is a design defect.
- **Security in customer language**: "Your bank details are encrypted and sealed into an unchangeable snapshot when you submit." Short "How your data is protected" disclosure on submit and in Settings › Bank details. Never raw crypto names.
- **Legal acceptance**: show acceptance state on legal pages ("You accepted these terms on …").
- **MCP/AI consent**: keep the real consent page; name what the agent can do and cannot do. No sparkle icons, no "AI-powered" labels.
- **No decorative trust signals**: no lock icons in footers, no "bank-grade security" pills, no unlinked trust rows, no demo credentials anywhere.
- **Payout copy**: "Your treasurer marked this paid" — sourced from the audit trail, not invented.

## 9. Motion rules

Restraint level: Duna/Mercury — quiet. Allowed: 150–200ms `ease` color/background/border/opacity; dialog/sheet fade + 4px rise; one entrance stagger on load; number tween ≤300ms. Forbidden: `animate-pulse` on non-live elements (the auth clock dies here), auto-launching blocking tours, anything covering navigation, `hover:scale` on cards, spring overshoot, animated width/height. **Floating pitch pills are deleted, not restyled.** All motion wrapped in `@media (prefers-reduced-motion: reduce)` → instant.

## 10. Accessibility rules

1. Every interactive element has an accessible name (icon-only controls get `aria-label` + tooltip).
2. Status never color-only: text label always.
3. `:focus-visible` ring (Espresso, 2px, offset 2px) on every interactive element.
4. `prefers-reduced-motion` respected globally.
5. WCAG AA minimum for text and semantic colors (AAA for the primary pair).
6. `tabular-nums` for all money, dates, IDs; one currency format.
7. Money right-aligned in tables; uniform row height (32–36px dense lists).
8. Real `<table>` semantics with `<th scope>`; sort controls named ("Sort by date").
9. Language: `dir`/`lang` per locale; Arabic RTL uses logical properties.
10. Touch targets ≥40×40px.
11. Modals trap focus, close on Esc, return focus to trigger.
12. Charts carry text alternatives; one accent per chart.
13. Skeletons announce via `aria-busy`.
14. No content flashing; spinners are named ("Loading reports…").
15. The tour/onboarding guide never blocks the page or launches itself.

## 11. Do / Don't

**Do**
1. Keep the interface ~99% achromatic; Espresso Ink is the only filled action.
2. Use Linen `#f7f7f5` canvas, not pure white.
3. Pill (999px) every button, tag and badge.
4. Build elevation from hairlines and tint steps — never shadows.
5. Set display tracking at −0.05em only at 44px+.
6. Put amounts, dates and IDs in Geist Mono with `tabular-nums`.
7. Show all six statuses as one labeled progression.
8. Write copy a treasurer would say; explain mechanisms in customer words.
9. Right-align money; one format; show FX as an explicit sub-line.
10. Ship real 404 / error / denied / empty (per role) / loading / partial-data / success states.
11. Surface the audit trail on report detail and admin review.
12. Use one lucide icon set, 16px, 1.5 stroke, in text-role color.
13. Keep motion ≤200ms, non-blocking, reduced-motion aware.
14. Title every page "Replevy — <screen>".
15. Let the product preview be the marketing hero's single moment of richness.

**Don't**
1. No purple/violet anywhere in UI.
2. No gradients on surfaces, text, buttons or the wordmark.
3. No drop shadows beyond the 1px inset ring.
4. No uppercase tracked labels in the UI (allow-list is empty).
5. No emoji or sparkle/wand icons in the interface.
6. No internal jargon in customer copy (see §1 banned list).
7. No settlement/UPI-QR/payout claims while Replevy doesn't move money.
8. No public demo credentials in any customer-facing surface.
9. No greeting headlines or exclamation marks.
10. No color-only status.
11. No two "success" greens — PAID is Espresso, ACCEPTED is Moss.
12. No blocking auto-launching tours or floating pitch pills.
13. No `animate-pulse` on non-live elements; no reduced-motion violations.
14. No bold 600+ headings as the primary hierarchy device.
15. No decorative trust badges without a link to the real mechanism.

## 12. Migration note

**Engineering P0 must land BEFORE restyling.** The P0 work order (hydration crash on /admin/reports, demo-credential removal, legacy review-UI canonicalization, missing 404/error/denied/empty states, the full Reimburse[xX] → Replevy rename, unnamed-button fixes, `prefers-reduced-motion` handler, `loading.tsx` coverage, CONTEXT.md/ADR-0003 tier update) is code-only and separate from this design system — it must merge first so no screen is restyled twice.

Token migration follows: `apps/web/src/styles/globals.css` oklch values are replaced wholesale by the Linen/Espresso warm ramp (violet `--primary` → `#160f0c`; cool grays → Linen/Bone; `chart-1..5` violet set → neutral steps + the single accent); radius moves to pill/hairline language (buttons 999px, inputs 8px, cards 16px). `ReportStatusBadge` is rebuilt against §6 (the current `green-500` double-duty for ACCEPTED/PAID dies). Existing `@reimbursex/ui` components are restyled via CVA variants against this file — no ad-hoc edits. `formatMoney` API is kept unchanged. Geist Mono joins Inter via `next/font`. **Dark mode is deferred to post-launch: no dark tokens exist in this system, and the current `.dark` block in globals.css is removed or left inert until then.**
