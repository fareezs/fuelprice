# Ringgit & Liter: Malaysia Fuel Price Intelligence

A digital financial-editorial web application that turns Malaysia's official weekly OpenDOSM petroleum dataset (`data.gov.my`) into live pump guidance, nine-year historical visual analysis, evidence-graded global oil market intelligence, and a subsidy-aware personal fuel cost calculator.

## Live Data Source

- **Official Dataset:** [Price of Petroleum & Diesel (`fuelprice`)](https://data.gov.my/data-catalogue/fuelprice) published by the Ministry of Finance Malaysia (MOF)
- **API Endpoint:** `https://api.data.gov.my/data-catalogue?id=fuelprice`
- **API Documentation:** [OpenDOSM Developer Portal](https://developer.data.gov.my/static-api/opendosm)

---

## 1. The Problem Being Solved

Official Malaysian fuel prices are announced weekly by the Ministry of Finance, yet ordinary motorists, students, and small business owners face three persistent gaps when trying to make sense of them:

1. **Fragmented multi-tier pricing:** Since Malaysia's transition from blanket ceilings to targeted subsidies (June 2024 Peninsular diesel float and SKDS, September 2025 BUDI95 and SKPS, and July 2026 nationwide BUDI Diesel), there is no longer a single RON95 or diesel price. Citizens, non-citizens, e-hailing operators, and commercial fleets pay different rates.
2. **Conflation of policy breaks with global oil spikes:** Raw government charts show sharp vertical jumps on 10 June 2024, 30 September 2025, and 1 July 2026. Without policy context, readers mistake domestic subsidy restructuring for international crude oil shocks.
3. **Lack of accessible analytical tools:** Government CSV tables are hard to read on mobile phones, while generic blog calculators ignore Malaysia's 300-litre monthly BUDI95 quota split.

## 2. Target Users

Detailed personas and user flows are documented in [docs/01-ux-research-and-strategy.md](docs/01-ux-research-and-strategy.md) and [docs/02-user-flows-and-ia.md](docs/02-user-flows-and-ia.md):

- **Everyday Malaysian Motorists:** Commuters checking Thursday weekly prices on mobile, verifying BUDI95 / BUDI Diesel tiers, and budgeting monthly transport spend.
- **University Students and Economics Researchers:** Analysts inspecting weekly OpenDOSM series from March 2017 to present, comparing historical shock windows, citing verified World Bank and IEA reports, and exporting clean CSV datasets.
- **SME Logistics and Fleet Operators:** Business owners monitoring spreads between SKDS/SKPS subsidised commercial rates and floating Peninsular or East Malaysia diesel.

## 3. Design Decisions, Hedgerow Inspiration, and Hallmark Integration

### Enhanced Hedgerow Visual Identity
Rather than defaulting to a generic SaaS dashboard or purple-blue gradient template, Ringgit & Liter draws from **Hedgerow** (both [Hallmark's Hedgerow material](https://github.com/Nutlope/hallmark) and organic editorial storytelling patterns) and adapts it to a Malaysian financial publication:

- **Colour System (OKLCH, Dual-Mode Parity):** Deep leaf-green (`oklch(24% 0.052 158)`) anchors the masthead, hero, and provenance band, flowing across a subtle organic contour divider into warm ivory reading paper (`oklch(95% 0.016 88)`) for extended charts, briefings, and calculators. Chartreuse (`oklch(87% 0.19 118)`) acts as the focused signal on dark hedge surfaces, paired with deep moss (`oklch(39% 0.105 142)`) on warm ivory. A working **Ivory paper / Deep hedge** toggle re-derives every token cleanly in OKLCH.
- **Typography:** High-contrast editorial serif **Prata** (400) for headlines and tabular pump numerals (`font-variant-numeric: lining-nums tabular-nums`), paired with humanist sans **Manrope** (400, 500, 700) for readable prose and sentence-case untracked labels, and **IBM Plex Mono** strictly as the single outlier face for API identifiers and dataset column keys.
- **Surface Discipline:** Follows a flat editorial surface ladder (whitespace, 1px `--color-rule` hairlines, tinted paper bands) with zero nested cards, zero eyebrows above headings, zero tracked-caps labels, and handcrafted inline SVG charts.

### Hallmark Design Skill Usage and Audit Status
- **Investigation and Integration:** The [Nutlope/hallmark](https://github.com/Nutlope/hallmark) repository (`v2.0.0`) was cloned, studied (`SKILL.md`, `references/themes/hedgerow.md`, `references/gates.md`, `references/data-viz.md`, `references/dark-mode.md`), and used directly via its CLI scripts (`theme.mjs scaffold hedgerow`, `theme.mjs draw --material product --job try --theme hedgerow` -> seed `4d9d37`). Because this workstation does not use Claude Code, Codex, Cursor, or OpenCode global harness directories (`install.mjs --dry-run` confirmed no harness directory present), Hallmark's scripts and `sloplint.mjs` linter were executed directly via Node against the project rather than falsely claiming global plugin installation.
- **Automated Hallmark Audit Result:** Running `node scripts/sloplint.mjs index.html src --genre editorial` produced `0 FAIL, 1 REFLEX, 9 WARN` on the first pass and **`sloplint: clean. 0 FAIL, 0 REFLEX, 0 WARN across 14 file(s)`** after refinements.

Full design deliverables live in `docs/`:
- [01-ux-research-and-strategy.md](docs/01-ux-research-and-strategy.md)
- [02-user-flows-and-ia.md](docs/02-user-flows-and-ia.md)
- [03-wireframes-and-prototypes.md](docs/03-wireframes-and-prototypes.md) (low-fidelity structural wireframes; Figma is not installed in this environment and is not falsely claimed)
- [04-design-system.md](docs/04-design-system.md)
- [05-qa-and-testing-report.md](docs/05-qa-and-testing-report.md)

## 4. Information Architecture

1. **Overview (`#overview`):** Above-the-fold weekly retail pump ledger (5 core motorist tiers with one-click expansion to all 8 official MOF series), effective date, weekly sen delta, and automated weekly editorial summary.
2. **Pricing Era Scrubber:** Interactive four-regime horizontal timeline (2017 to 2020 APM, 2021 to May 2024 Blanket Cap, Jun 2024 to Feb 2026 Targeted Transition, Mar 2026 to Dec 2026 Middle East Shock & Nationwide BUDI Diesel) with era sparkline and deep-link to the main explorer.
3. **Historical Fuel Price Explorer (`#history`):** Multi-series custom SVG chart, date presets (`3M`, `1Y`, `3Y`, `5Y`, `All`) and validated custom date range, clickable policy milestone pins, keyboard/mouse/touch inspection crosshair, period summary figures, two-period comparison table, CSV export, and shareable URL query state.
4. **Market Intelligence (`#intelligence`):** Filterable ruled index of 10 verified briefings from the World Bank, IEA, and Ministry of Finance Malaysia, each graded by causal evidence (`Direct Policy Impact`, `Plausible Market Mechanism`, `Coincident Global Event`) with working primary links and one-click chart deep-links.
5. **Personal Fuel Cost Calculator (`#calculator`):** Subsidy-tier-aware calculator modelling Malaysia's 300-litre/month BUDI95 split quota, optional vehicle km/L efficiency, and a floating market price-shock simulator (`-RM1.00` to `+RM1.00/L`).
6. **Mechanism & Data Provenance (`#mechanism`, `#about-data`):** Plain-language APM, MOPS, USD/MYR, BUDI95, and East Malaysia explainers, product-specific native `<details>` FAQs, and transparent OpenDOSM API status/cache diagnostics.

## 5. Technology Stack and Transferable Angular Architecture

- **Core Stack:** React 19, TypeScript 5.7 (strict mode), Vite 6, Semantic HTML5, Modern CSS3 (OKLCH custom properties, CSS Grid, Flexbox, zero runtime CSS-in-JS overhead), Custom Inline SVG visualisations.
- **Why React + TypeScript instead of forcing Angular:** Angular CLI (`ng`) was not installed in this workstation environment, whereas Vite + React + TypeScript provides zero-bloat builds (~92 KB gzipped JS, ~5.7 KB gzipped CSS) and strict separation of concerns. Every architectural layer maps directly to enterprise Angular patterns:

| Ringgit & Liter Module | Purpose | Direct Angular Equivalent |
| --- | --- | --- |
| `src/services/fuelApi.ts` | Live HTTP fetch, normalization, TTL cache, abort control | `@Injectable({ providedIn: 'root' })` service using `HttpClient` + RxJS `catchError`/`shareReplay` |
| `src/utils/fuelAnalytics.ts` | Pure statistical, formatting, and quota calculations | Pure TypeScript domain helpers + Angular `@Pipe` (`rmCurrency`, `senDelta`) |
| `src/types/fuel.ts` | Strict domain interfaces and union types | Shared `models/fuel.model.ts` interfaces |
| `src/components/*.tsx` | Stateless/presentational and container components with typed props | Standalone Components (`@Component({ standalone: true })`) with `input()` / `output()` signals |
| `useState` / `useMemo` in `App.tsx` | Reactive derived snapshots, URL sync, theme state | Angular Signals (`signal()`, `computed()`, `effect()`) + Router `queryParams` |
| `FuelCalculator.tsx` validation | Explicit reactive field validation & accessible `aria-invalid` | Angular Reactive Forms (`FormGroup`, `Validators.min`, `Validators.max`) |

## 6. API Integration and Caching Approach

- Fetches directly from `https://api.data.gov.my/data-catalogue?id=fuelprice` on mount with `AbortController` cleanup.
- Separates `series_type === 'level'` (493 weekly records from `2017-03-30` onward) from `series_type === 'change_weekly'`, sorting chronologically and rounding IEEE-754 floating-point drift (such as `-0.04999999999999982`) cleanly to two decimal places.
- Preserves `null` values honestly for pre-launch subsidy columns (`diesel_skds`, `ron95_budi95`, `ron95_skps`, `diesel_budi`) so charts break cleanly rather than plotting false zeroes.
- Stores the latest verified response in `localStorage` with a 30-minute fresh TTL. If `api.data.gov.my` becomes temporarily unavailable, the UI falls back to the stored copy and explicitly labels it **`Cached OpenDOSM snapshot`** with its exact sync timestamp rather than disguising cached data as live.

## 7. Reusable Component Architecture

```text
src/
├── components/
│   ├── Header.tsx              # Live feed status bar, sticky nav, theme toggle, Escape-closable mobile drawer
│   ├── HeroOverview.tsx        # Editorial hero, weekly briefing, live 5/8-tier pump ledger, loading/error states
│   ├── EraScrubber.tsx         # Accessible ARIA tablist across 4 historical pricing regimes + SVG sparkline
│   ├── HistoricalExplorer.tsx  # Custom interactive SVG chart, presets, milestones, period comparison, CSV/URL export
│   ├── MarketIntelligence.tsx  # Topic & evidence-grade filterable editorial briefings with chart deep-links
│   ├── FuelCalculator.tsx      # Subsidy-tier budget calculator with 300L BUDI95 quota split & shock table
│   ├── MechanismAndData.tsx    # Plain-language APM/MOPS/FX explainers, native FAQs, live API diagnostics
│   └── Footer.tsx              # Mast footer with real navigation links and official MOF/OpenDOSM attribution
├── data/
│   ├── marketIntelligence.ts   # 10 verified HTTP-200 World Bank, IEA, and MOF Malaysia briefings
│   ├── policyEvents.ts         # 7 dataset-matched milestones & 4 pricing eras
│   └── educationalContent.ts   # Plain-language APM topics & product-specific FAQs
├── services/
│   └── fuelApi.ts              # OpenDOSM HTTP client, float normalizer, transparent localStorage cache
├── styles/
│   ├── tokens.css              # OKLCH Hedgerow light/dark palette, type scale, spacing & z-index tokens
│   ├── base.css                # Accessible base layer, pointer affordances, reduced-motion, typography rules
│   └── editorial.css           # Hallmark-stamped layout, compositions, responsive breakpoints (60rem / 40rem)
├── types/
│   └── fuel.ts                 # Shared strict TypeScript types
└── utils/
    └── fuelAnalytics.ts        # Pure analytics, period comparison, BUDI95 split math, RFC-4180 CSV builder
```

## 8. Accessibility Considerations

- **WCAG AA+ Contrast:** All colour pairs in both Warm Ivory Editorial mode and Deep Hedge Dark mode are authored in OKLCH and verified >= 4.5:1 for normal text and >= 3:1 for large headings, icons, borders, and focus indicators.
- **Full Keyboard Navigation:** Skip link (`Skip to main content`), logical tab order, instant 2px `:focus-visible` outlines, Left/Right arrow navigation on the Era Scrubber tablist and Historical SVG chart, Escape key closing the mobile drawer with focus restored to the trigger button.
- **Semantic Landmarks and Native Controls:** Single `<h1>`, sequential heading levels, `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`, native `<details>`/`<summary>` FAQs, explicit `<label for>` associations, `aria-live="polite"` readouts, and `prefers-reduced-motion: reduce` support.
- **Color-Independent Signals:** Every price change pairs colour with explicit `+` / `-` sen text or `Unchanged`; every chart series uses distinct swatches beside ink labels plus dash patterns for secondary tiers.

## 9. Testing Methodology

Tested via automated Playwright runs and headless rendering across **Google Chrome**, **Microsoft Edge**, and **Mozilla Firefox**, covering `1920x1080`, `1440x900`, `1280x800`, `768x1024`, and `375x812` viewports. Full test evidence and defect fixes are recorded in [docs/05-qa-and-testing-report.md](docs/05-qa-and-testing-report.md).

## 10. Challenges Encountered and Solutions

1. **Floating-point noise and structural breaks in live OpenDOSM data:** The live `change_weekly` feed contained unrounded IEEE-754 floats (`-0.04999999999999982`) and `null` columns prior to June 2024, September 2025, and July 2026. Solved by normalizing all numeric fields in `fuelApi.ts` and implementing segmented SVG path generation in `HistoricalExplorer.tsx` that cleanly breaks lines across null spans.
2. **Modelling BUDI95 honestly in the calculator:** A naive `litres * price` formula misrepresents heavy drivers who exceed Malaysia's 300-litre/month BUDI95 citizen quota. Solved by splitting monthly volume automatically across `min(litres, 300)` at the live `ron95_budi95` rate and overflow litres at floating `ron95`, with every assumption displayed openly.
3. **Visual contrast and above-the-fold fit uncovered during browser inspection:** Screenshot inspection caught low contrast on the top-right `Refresh data` button on the dark status bar, slight vertical clipping of the hero ledger at `1280x800`, and tight numeral spacing in the 3-column calculator totals. Each defect was corrected in CSS tokens and re-verified across Chrome, Edge, and Firefox (`0` console errors, `0` horizontal overflow, Hallmark `sloplint` `0 FAIL, 0 REFLEX, 0 WARN`).

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
