# Before-and-After Redesign Case Study: De-Slopping Fuel Intelligence

## 1. Diagnosis of the Previous Design (Before)

Before modifying any code, baseline screenshots were captured (`docs/screenshots/before-hero-1280.png`, `before-desktop-1440.png`, `before-mobile-375.png`) and the rendered page was audited:

1. **Too much copy (2,828 visible words):** A top status bar, six navigation links, four verbose pricing-era tabs, ten multi-column briefing rows, five multi-paragraph mechanism rows, and four FAQs created a dense, tiring vertical scroll.
2. **Generic warm-beige reading surface:** The previous ivory-beige ground (`oklch(95% 0.016 88)`) and stacked 5-row hero ledger card read closer to an AI-generated dashboard template than an independently art-directed financial publication.
3. **Under-scaled headline and missing photographic focal point:** The previous thin serif display (`Prata`) lacked poster authority at hero scale, and the page had zero documentary photography to anchor the energy subject matter.
4. **Navigation and header chrome bloat:** A separate status bar stacked above a 6-link navigation bar plus a theme toggle diluted focus before visitors reached the headline.

## 2. Strategic Redesign Decisions (After)

| Dimension | Before | After (Redesigned Fuel Intelligence) |
| --- | --- | --- |
| **Brand & Navigation** | 6 nav links + stacked status bar + theme toggle | **Fuel Intelligence** wordmark + **3 primary links** (`Overview`, `Insights`, `About`) + **1 CTA** (`Calculate spend`) |
| **Hero Typography** | Thin Prata (~68px), 8-word headline | Oversized **Fraunces 600 roman** (`87.68px` at `1280x800`), 5-word headline (*Malaysia’s fuel prices, decoded.*), zero italic, zero eyebrow |
| **Colour Identity** | Deep olive + warm beige | **Deep Petroleum Green** (`oklch(21% 0.044 172)`), **Crisp Mineral Alabaster** (`oklch(97.8% 0.004 120)`), **Charcoal Ink** (`oklch(16% 0.016 172)`), **Signal Amber** (`oklch(81% 0.165 80)`) |
| **Visual Anchor** | Text-only ledger panel | One prominent blue-hour documentary oil refinery & tanker photograph (`fetchpriority="high"`, 57 KB) + 1 documentary oil tanker photograph in the Insights lead essay |
| **Upfront Price Display** | Vertical bordered ledger card | Full-width 5-column horizontal live price strip right above the fold (`stripBottom: 640px` at `1280x800`), expandable to all 8 official tiers |
| **Copy Density** | **2,828 visible words** | **1,283 visible words (-54.6% reduction)** while keeping 100% of API analytics, charts, comparisons, CSV export, verified sources, and BUDI95 split calculator |
| **Hallmark Lint Audit** | `0 FAIL, 0 REFLEX, 0 WARN` | **`sloplint: clean. 0 FAIL, 0 REFLEX, 0 WARN across 13 file(s)`** |

## 3. Visual Assets and Licensing Transparency

- **Nano Banana 3 Attempt:** Requested image generation via the Nano Banana 3 `image-generator` subagent, which returned `HTTP 503: No capacity available for model gemini-nano-banana-3 on the server`.
- **Licensed Documentary Fallback:** Following the fallback guidance, two high-resolution openly licensed Wikimedia Commons Quality/Featured photographs were selected after visual inspection, saved locally into `public/images/`, and credited cleanly in the footer:
  1. `public/images/hero-refinery-bluehour.jpg`: *Blue hour fog over Preemraff oil refinery by Brofjorden* by **W.carter** (`CC BY-SA 4.0`).
  2. `public/images/editorial-tanker-sea.jpg`: *Oil Tanker in North Sea 3928* by **ImagePerson** (`CC BY 4.0`).

## 4. Before-and-After Screenshots

- **Before (`1280x800` Hero):** `docs/screenshots/before-hero-1280.png`
- **After (`1280x800` Hero):** `docs/screenshots/after-hero-1280.png`
- **Before (`1440x900` Desktop):** `docs/screenshots/before-desktop-1440.png`
- **After (`1440x900` Desktop & Insights):** `docs/screenshots/after-desktop-1440.png`, `docs/screenshots/after-insights-1440.png`
- **After (`768x1024` Tablet):** `docs/screenshots/after-tablet-768.png`
- **Before vs After (`375x812` Mobile):** `docs/screenshots/before-mobile-375.png` vs `docs/screenshots/after-mobile-375.png`

## 5. Verification Summary

- **Live OpenDOSM API:** Verified against `https://api.data.gov.my/data-catalogue?id=fuelprice` (493 weekly `level` releases, latest `24 Dec 2026`), plus shimmer loading skeleton and verified offline error state.
- **Cross-Browser QA:**
  - **Chrome (`1920x1080`, `1440x900`, `1280x800`, `768x1024`, `375x812`):** `0` console errors, `0` page errors, `0` horizontal overflow, all interactive controls verified.
  - **Microsoft Edge (`1440x900`, `375x812`):** `0` page errors, `0` horizontal overflow.
  - **Mozilla Firefox (`1440x900`):** Headless screenshot verified (`docs/screenshots/after-firefox-1440.png`).
