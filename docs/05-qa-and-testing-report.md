# Testing, Cross-Browser QA, and Hallmark Audit Report

## 1. Test Environment and Scope

- **Build Verified:** `tsc -b && vite build` (zero TypeScript errors, production bundle served via `vite preview` at `http://127.0.0.1:4173`).
- **Browsers Tested:**
  - Google Chrome (headless Playwright E2E, interactive click-through, responsive sweep, visual captures)
  - Microsoft Edge (headless Playwright desktop 1440x900 and mobile 375x812 verification)
  - Mozilla Firefox (headless render verification at 1440x900)
- **Breakpoints Verified:** `1920x1080`, `1440x900`, `1280x800`, `768x1024`, and `375x812`.
- **Automated Design Linting:** Hallmark v2.0.0 `scripts/sloplint.mjs` (`--genre editorial`).

## 2. Automated Interactive Click-Through Evidence

Every interactive element was exercised against the live OpenDOSM feed (`https://api.data.gov.my/data-catalogue?id=fuelprice`):

1. **Hero Weekly Pump Ledger:** Loaded live data (`Effective 24 Dec 2026`); clicking `Show all 8 official tiers` expanded rows from 5 to 8 cleanly.
2. **Pricing Era Scrubber:** Clicking tab `2021 to May 2024` switched the active narrative panel (`Blanket price ceilings shield motorists during war`) and recalculated era ranges.
3. **Historical Fuel Price Explorer:**
   - Preset `All (since 2017)` loaded all 493 weekly OpenDOSM level records.
   - Toggling `BUDI Diesel` chip added a 5th live SVG series path (`4 -> 5`).
   - Clicking a policy milestone button opened the explanatory callout and snapped the inspection crosshair to that date.
   - Keyboard scrubbing (`ArrowRight` on focused SVG plot) stepped the inspection date from `30 Mar 2017` to `13 Apr 2017`.
   - Clicking `Download CSV` triggered a real file download (`malaysia-fuelprice-2017-03-30-to-2026-12-24.csv`).
   - Clicking `Copy chart link` updated URL query parameters (`?preset=ALL&from=2017-03-30&to=2026-12-24&series=...`).
   - Entering an inverted custom date range (`2026-06-01` to `2025-01-01`) displayed inline alert validation (`Start date must be on or before the end date.`).
   - Clicking period comparison preset `Pre-float diesel` recomputed the comparison table (`Weekly average RM 3.38 vs RM 3.31, -RM 0.07 (-2.1%)`).
4. **Market Intelligence Briefings:**
   - Filtering `Domestic Policy` narrowed briefings from 10 to 2.
   - Combining with `Coincident Global Event` displayed the honest empty state with `Reset briefing filters`, which restored all 10 briefings.
   - All 10 primary source URLs (World Bank, IEA, Ministry of Finance BUDI MADANI / BUDI95) were verified HTTP 200 prior to shipping.
5. **Personal Fuel Cost Calculator:**
   - Entering `-10` triggered inline validation (`Enter a positive number greater than zero.`).
   - Entering `360` litres/month under `RON95 (BUDI95 Citizen)` accurately calculated the split quota (`300.0 L` at RM1.99 + `60.0 L` overflow at market RON95 RM3.37, RM799.20/month, RM414.00 monthly subsidy cushion).
6. **FAQ & Theme Parity:** Native `<details>` FAQ opened cleanly; toggling `Deep hedge` set `data-mode="dark"` and reverted cleanly to `light`.
7. **Mobile Navigation & Keyboard Escape:** At `375x812`, clicking `Menu` opened `#mobile-navigation-drawer` and pressing `Escape` closed the drawer and returned focus to the trigger.
8. **Offline / Error State Verification:** Intercepting `api.data.gov.my` on a clean browser context displayed `Live OpenDOSM data could not be loaded` with a functional `Retry official feed` action.

## 3. Issues Identified During QA and Resolutions

| Issue Found | Detection Method | Resolution Applied |
| --- | --- | --- |
| `Refresh data` button inside `.status-bar` inherited dark ivory-mode text (`--color-ink`) on dark `--color-hedge-2` background, creating poor contrast | Visual screenshot inspection (`1280x800`) | Created dedicated `.status-bar__refresh` rule using `--color-hedge-ink` on `--color-hedge-2` with `--color-focus-on-dark` outline |
| Bottom button of hero pump ledger sat at `y = 841px` on `1280x800`, slightly past the fold | Automated fold bounding-box measurement + screenshot | Refined `.hero` and `.pump-ledger` vertical spacing (`ledgerBottom` moved from `841px` to `753px`, fitting cleanly above `800px`) |
| 3-column Calculator annual total (`RM 4656.60`) crowded adjacent column rules | Visual screenshot inspection (`1440x900`) | Scaled `.result-metric__value` to `--text-2xl` with `white-space: nowrap` and formatted ringgit figures with thousand separators (`RM 9,590.40`) |
| Hallmark `sloplint.mjs` initial run reported `0 FAIL, 1 REFLEX (26b missing :active), 9 WARN (40, 41, F4, F6, F15)` | Hallmark `scripts/sloplint.mjs` | Added `:active` press states, unified `.btn--primary` token recipe, added explicit `color` on surface rules, standardized `--gap-columns`, and added `tabular-nums` on figure selectors. Final run: `0 FAIL, 0 REFLEX, 0 WARN` |
| Missing `/favicon.ico` produced 1 browser console 404 error | Chrome console error listener | Added geometric Hedgerow SVG favicon at `public/favicon.svg` linked in `index.html`. Final Chrome console errors: `0` |

## 4. Cross-Browser Verification Summary

- **Chrome (`1920x1080`, `1440x900`, `1280x800`, `768x1024`, `375x812`):** `overflowX: false` across all 5 viewports, `0` console errors, `0` page errors.
- **Microsoft Edge (`1440x900`, `375x812`):** `overflowX: false` on desktop and mobile, live OpenDOSM ledger loaded, `0` page errors.
- **Mozilla Firefox (`1440x900`):** Headless Gecko screenshot verified clean Prata/Manrope typography, organic contour divider, live-feed loading state panel, and balanced 12-column grid alignment.
