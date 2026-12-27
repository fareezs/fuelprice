# UX Research, Product Strategy, and Design Direction

## 1. Product Positioning

**Product Name:** Ringgit & Liter
**Descriptor:** Malaysia Fuel Price Intelligence
**Primary Purpose:** Transform raw weekly petroleum pricing records from Malaysia's Ministry of Finance (`data.gov.my`) into clear weekly pump guidance, historical visual analysis, subsidy-aware cost planning, and evidence-graded global oil market context.

Unlike generic price-checker tables or template dashboards, Ringgit & Liter pairs the editorial authority of a financial publication with the everyday utility of a consumer fuel briefing. Every number traces directly to the official OpenDOSM Data Catalogue API (`https://api.data.gov.my/data-catalogue?id=fuelprice`), and every market briefing separates domestic subsidy policy shifts from global Brent crude movements.

## 2. Target Audience

1. **Everyday Malaysian Motorists (Primary):** Private car and motorcycle commuters across Peninsular Malaysia, Sabah, Sarawak, and Labuan who want to check Thursday weekly pump rates quickly on mobile, confirm their BUDI95 or BUDI Diesel eligibility tier, and estimate weekly and monthly travel spending.
2. **University Students, Economists, and Journalists (Secondary):** Researchers studying Malaysia's Automatic Pricing Mechanism (APM), fiscal subsidy rationalisation (June 2024 diesel float, September 2025 BUDI95 launch, July 2026 nationwide BUDI Diesel alignment), and historical energy shocks (2020 pandemic trough, 2022 Russia-Ukraine spike, 2026 Middle East oil shock).
3. **Commercial Drivers and SME Logistics Operators (Tertiary):** Fleet managers, e-hailing drivers, and small business owners tracking the gap between SKPS/SKDS subsidised commercial tiers and floating market rates to manage operating margins.

## 3. Core Problems Users Face Today

- **Fragmented weekly announcements:** Official weekly rates appear across press releases, news articles, and social posts without historical context or multi-tier comparison (market RON95 vs BUDI95 vs SKPS, Peninsular vs East Malaysia diesel, BUDI Diesel vs SKDS).
- **Conflating policy breaks with global oil prices:** Raw charts show sharp vertical jumps on 10 June 2024 (diesel from RM2.15 to RM3.35), 30 September 2025 (unsubsidised RON95 to RM2.60 alongside BUDI95 at RM1.99), and 1 July 2026 (East Malaysia unsubsidised diesel joining the market float alongside BUDI Diesel at RM2.10). Without policy annotations, readers mistakenly attribute structural subsidy changes to international crude oil surges.
- **Unhelpful one-size-fits-all calculators:** Most fuel calculators assume a single petrol price and ignore Malaysia's monthly 300-litre BUDI95 citizen quota and multi-tier diesel structure.
- **Poor mobile readability on government data portals:** Dense tables and unannotated CSV files are difficult to interpret on a phone screen at a petrol station.

## 4. User Personas

### Persona 1: Aiman Hakim (Daily Commuter)
- **Profile:** 29, software engineer commuting from Shah Alam to Kuala Lumpur, drives a compact sedan (~45 litres per week).
- **Goals:** Check whether RON95 (BUDI95), RON97, or market RON95 changed this Thursday; verify if his monthly consumption stays inside the 300-litre BUDI95 quota; see how a 20 sen pump swing alters his monthly budget.
- **Frustrations:** Ad-heavy news blogs that bury the actual RM/litre figure beneath five paragraphs of filler; calculators that assume everyone pays the same subsidised rate.

### Persona 2: Nurul Izzati (University Economics Student)
- **Profile:** 22, final-year economics undergraduate in Kuala Lumpur writing a thesis on targeted energy subsidies in Southeast Asia.
- **Goals:** Inspect weekly data from March 2017 to the latest release, compare two time periods (e.g., 2022 crude shock vs 2026 crude shock), read verified World Bank and IEA reports linked to chart milestones, and export filtered CSV records with clean attribution.
- **Frustrations:** Having to manually clean floating-point artifacts and missing pre-2024 null columns from raw JSON endpoints; lack of event markers showing policy breaks vs market rallies.

### Persona 3: Daniel Tan (SME Logistics Coordinator)
- **Profile:** 41, manages six delivery vans operating between Penang, Ipoh, and Kuching.
- **Goals:** Track the weekly spread between SKDS commercial diesel (RM2.15), BUDI Diesel (RM2.10), and floating market diesel across Peninsular and East Malaysia; understand why refined diesel spiked faster than crude oil during Middle East supply disruptions.
- **Frustrations:** Confusing commentary that blames every diesel adjustment on Brent crude without explaining refining cracks, Mean of Platts Singapore (MOPS), or USD/MYR exchange rates.

## 5. User Needs and Product Objectives

| User Need | Product Objective | Measurable Feature |
| --- | --- | --- |
| Instant weekly price check | Surface latest Thursday prices and weekly sen deltas above the fold at 1280x800 and 375px | Hero live pump ledger + weekly editorial briefing |
| Understand historical trends | Enable interactive multi-series exploration from 2017 to present | Custom SVG Historical Explorer with date presets, era scrubber, period comparison, and policy annotations |
| Separate policy vs global oil shocks | Grade every news briefing by causal evidence | Market Intelligence dossier with Verified URLs, causal tags, and chart date deep-links |
| Plan realistic fuel spending | Reflect Malaysia's real subsidy tiers and quotas | Personal Fuel Cost Calculator with BUDI95 300L split-tier math, sensitivity slider, and visible formula assumptions |
| Trust data integrity | Never fabricate live data or hide stale cache | Live OpenDOSM API integration with timestamped cache notice, retry flow, and Data Transparency section |

## 6. Design Direction: Enhanced Hedgerow via Hallmark

This project applies **Hallmark v2.0.0** (`https://github.com/Nutlope/hallmark`) using the **Hedgerow** visual material (`draw 4d9d37`) enhanced with warm editorial ivory reading bands, dual-mode OKLCH colour parity, and Motionmart Hedgerow's interactive era-scrubber storytelling:

- **Editorial Grounding:** Deep leaf-green (`oklch(24% 0.052 158)`) anchors the masthead, hero, and structural interludes, paired with warm cream/ivory paper (`oklch(94.5% 0.018 88)`) for extended analytical reading, charts, and calculators. Users can also toggle full **Deep Hedge** mode site-wide with verified OKLCH parity.
- **Typography:** High-contrast serif **Prata** (400) for headlines and tabular pump numerals, paired with **Manrope** (400/500/700) for readable body prose and controls, and **IBM Plex Mono** strictly as the single outlier face for API identifiers and data field keys.
- **Discipline:** Zero eyebrows above headings, zero tracked-caps labels, zero em dashes, zero purple-blue gradients, zero cards nested inside cards, and handcrafted inline SVG visualisations built specifically for fuel-price series.
