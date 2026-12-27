# Design System Specification: Ringgit & Liter (Enhanced Hedgerow)

Built upon **Hallmark v2.0.0** (`hedgerow` material, draw `4d9d37`) and refined for Malaysian financial-editorial clarity. Every colour is specified in OKLCH with zero pure `#000` or `#fff`, and every token is defined once in `src/styles/tokens.css`.

## 1. Colour Tokens and WCAG AA Verification

### Editorial Mode (Default: Deep Hedge Hero + Warm Ivory Paper Reading Surfaces)

| Token | OKLCH Value | Role | Contrast Check |
| --- | --- | --- | --- |
| `--color-hedge` | `oklch(24% 0.052 158)` | Deep leaf-green hero, masthead, and structural bands | Base dark surface |
| `--color-hedge-2` | `oklch(19.5% 0.045 158)` | Recessed botanical strip and footer ground | Elevation step down |
| `--color-hedge-3` | `oklch(29.5% 0.05 158)` | Raised ledger wells on deep hedge | Elevation step up |
| `--color-cream` | `oklch(94.8% 0.016 88)` | Warm ivory primary reading ground | Base light surface |
| `--color-cream-2` | `oklch(90.6% 0.019 88)` | Tinted ivory analytical well | Surface step |
| `--color-ink` | `oklch(22% 0.046 158)` | Deep forest ink on ivory paper | 13.8:1 on cream (AAA) |
| `--color-ink-2` | `oklch(34% 0.040 154)` | Secondary body ink on ivory | 9.2:1 on cream (AAA) |
| `--color-muted` | `oklch(44% 0.038 150)` | Labels, axis ticks, captions on ivory | 6.4:1 on cream (AA+) |
| `--color-cream-ink` | `oklch(93.8% 0.019 88)` | Primary cream ink on deep hedge | 12.6:1 on hedge (AAA) |
| `--color-sage-muted` | `oklch(75% 0.034 150)` | Secondary labels on deep hedge | 7.1:1 on hedge (AAA) |
| `--color-accent` | `oklch(87% 0.19 118)` | Hedgerow chartreuse signal on dark hedge | 11.4:1 with `--color-accent-ink` |
| `--color-accent-deep` | `oklch(39% 0.105 142)` | Moss signal on warm ivory paper | 7.6:1 on cream (AAA) |
| `--color-rise` | `oklch(47% 0.155 34)` | Price increase indicator on ivory (paired with `+` / up arrow) | 5.6:1 on cream (AA) |
| `--color-rise-on-dark` | `oklch(78% 0.135 42)` | Price increase indicator on hedge (paired with `+` / up arrow) | 7.2:1 on hedge (AAA) |
| `--color-drop` | `oklch(39% 0.11 150)` | Price decrease indicator on ivory (paired with `-` / down arrow) | 7.4:1 on cream (AAA) |

### Full Deep Hedge Mode (`[data-mode="dark"]`)

Re-derived in OKLCH per Hallmark's `dark-mode.md`: `--color-paper` shifts to `oklch(24% 0.052 158)`, `--color-paper-2` rises in lightness to `oklch(28.5% 0.050 158)` so cards stay lighter than the canvas, `--color-ink` shifts to warm cream `oklch(93.8% 0.019 88)`, and focus rings use `oklch(92% 0.13 118)`.

## 2. Typography Scale

| Role | Token | Size (Desktop) | Family & Weight | Line Height |
| --- | --- | --- | --- | --- |
| Display Headline (`h1`) | `--text-display` | `clamp(2.5rem, 4.4vw + 0.8rem, 4.75rem)` | Prata 400 | 1.05 |
| Statement / Hero Figure | `--text-display-s` | `clamp(2rem, 3.2vw + 0.5rem, 3.25rem)` | Prata 400 (`tabular-nums`) | 1.08 |
| Section Headline (`h2`) | `--text-section` | `clamp(1.9rem, 2.4vw + 0.9rem, 3.1rem)` | Prata 400 | 1.10 |
| Item Title (`h3`) | `--text-title` | `clamp(1.25rem, 0.7vw + 0.9rem, 1.55rem)` | Prata 400 | 1.22 |
| Lead Paragraph | `--text-lead` | `clamp(1.0625rem, 0.35vw + 0.95rem, 1.28rem)` | Manrope 400 | 1.50 |
| Body Copy | `--text-md` | `1rem` (16px) | Manrope 400 | 1.60 |
| Labels, Table Heads, Meta | `--text-sm` | `0.875rem` (14px) | Manrope 500 (sentence case, untracked) | 1.40 |
| API Keys & Code Outlier | `--text-xs` | `0.8125rem` (13px) | IBM Plex Mono 400 | 1.45 |

## 3. Spacing Scale and Layout Rules

- **Scale:** `--space-3xs` (2px), `--space-2xs` (4px), `--space-xs` (8px), `--space-sm` (12px), `--space-md` (16px), `--space-lg` (24px), `--space-xl` (40px), `--space-2xl` (64px), `--space-3xl` (96px), `--space-4xl` (144px).
- **Container:** Max width `1440px` (`--container`), centered with `--gutter: 64px` on desktop, `24px` under `60rem` (960px), and `16px` under `40rem` (640px).
- **Grid:** 12-column CSS Grid with `--gap-columns: 32px` on desktop, collapsing cleanly to 2-column tablet layouts (`60rem`) and 1-column mobile stacks (`40rem`). Zero horizontal overflow (`overflow-x: clip`).

## 4. Reusable Components and Surface Ladder

1. **Buttons:** Pill-shaped controls (`--radius-pill: 999px`) with minimum 44px height (`48px` for primary actions). One filled primary style per surface (`--color-accent` chartreuse on hedge; `--color-hedge` forest on ivory) paired with an outlined secondary style.
2. **Form Elements:** Square editorial inputs (`--radius-card: 0`), 1px constant border (`--color-muted`), 48px height matching adjacent controls, visible `<label for>`, reserved `min-height: 1lh` helper/validation slot, and instant 2px `:focus-visible` outline.
3. **Navigation:** Single-line sticky header (68px desktop, 56px mobile) with wordmark, 5 real anchor destinations, theme toggle, and accessible mobile drawer (`aria-expanded`, Escape to close, focus return).
4. **Custom SVG Chart Components:** Handcrafted inline SVG multi-series line chart with 1px `--color-rule` horizontal gridlines, single y-axis (`RM / litre`), tabular axis ticks, interactive crosshair (mouse, touch, and keyboard arrow-key navigation), and clickable policy milestone markers.
5. **Surface Ladder (No Nested Cards):** Content groups use whitespace first, then 1px hairlines (`--color-rule`), then tinted wells (`--color-paper-2`), reserving bordered containers only for distinct interactive controls.

## 5. Responsive Breakpoints and Interaction States

- **Breakpoints:** Content-driven at `60rem` (960px, tablet / small laptop reflow) and `40rem` (640px, phone single-column reflow), verified from `320px` to `1920px`.
- **Eight States:** Every control defines default, hover, active, `:focus-visible` (instant, >= 3:1 contrast), disabled (`opacity: 0.55`, `cursor: not-allowed`, native `disabled`), loading, empty, and error states. All non-essential transitions disable cleanly under `@media (prefers-reduced-motion: reduce)`.
