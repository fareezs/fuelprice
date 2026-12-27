# User Flows and Information Architecture

## 1. Information Architecture and Navigation Rationale

Ringgit & Liter uses a five-destination single-row navigation bar (reflowing into a labelled mobile menu button and drawer under 960px) designed around progressive disclosure:

1. **Overview (`#overview`)**: Answers "What are Malaysia's fuel prices today and what changed this week?" immediately above the fold without requiring scrolling. Shows live weekly retail prices across RON95 (Market, BUDI95, SKPS), RON97, and Diesel (Peninsular, East Malaysia, BUDI Diesel, SKDS), weekly sen deltas, latest official effective date, and a concise automated weekly briefing.
2. **History (`#history`)**: Serves motorists and researchers wanting to inspect price movements from March 2017 to the latest release. Combines an interactive Pricing Era Scrubber (four policy regimes), multi-series SVG line chart with event markers, date-range filters, period-over-period comparison, historical highs/lows, CSV export, and shareable chart link.
3. **Intelligence (`#intelligence`)**: Answers "Why do fuel prices move?" through curated, verifiable briefings from the World Bank, International Energy Agency (IEA), and Malaysia's Ministry of Finance. Every briefing labels its evidence type (`Direct Policy Impact`, `Plausible Market Mechanism`, or `Coincident Global Event`) and jumps straight to the matching period on the historical chart.
4. **Calculator (`#calculator`)**: Translates RM/litre rates into personal weekly, monthly, and annual ringgit budgets. Models Malaysia's real BUDI95 300-litre monthly quota split (RM1.99/L up to 300L, market RON95 beyond 300L), vehicle fuel efficiency, and what-if price sensitivity.
5. **Learn & Data (`#mechanism` and `#about-data`)**: Explains the Automatic Pricing Mechanism (APM), MOPS refined product pricing, USD/MYR exchange rate pass-through, BUDI95/BUDI Diesel rules, East Malaysia treatment, product-specific FAQs, and full OpenDOSM API methodology and cache transparency.

## 2. Documented User Flows

### Flow 1: Malaysian Motorist Checking Latest Fuel Prices and Quota Impact

```mermaid
flowchart LR
    A["Lands on Ringgit & Liter"] --> B["Views Hero Live Pump Ledger"]
    B --> C{"Checks Subsidy Tier"}
    C -->|"Eligible Citizen"| D["Reads BUDI95 RM1.99 and BUDI Diesel RM2.10"]
    C -->|"Unsubsidised / RON97"| E["Reads Market RON95, RON97, Diesel and weekly sen delta"]
    D --> F["Opens Personal Fuel Calculator"]
    E --> F
    F --> G["Enters weekly litres or budget and vehicle L/100km"]
    G --> H["Sees weekly/monthly/annual spend plus 300L quota split"]
    H --> I["Tests +RM0.30/L sensitivity slider"]
```

### Flow 2: University Student Researching Historical Fuel-Price Movements

```mermaid
flowchart LR
    A["Navigates to History section"] --> B["Selects fuel series: RON95, RON97, Diesel, BUDI95"]
    B --> C["Chooses preset range or custom start/end dates"]
    C --> D["Inspects chart annotations: June 2024, Sept 2025, Apr 2026, July 2026"]
    D --> E["Activates Compare Two Periods panel"]
    E --> F["Compares 2022 Ukraine shock vs 2026 Middle East shock averages and peaks"]
    F --> G["Clicks Download Filtered CSV or Copy Shareable Chart Link"]
    G --> H["Verifies OpenDOSM citation in About Data section"]
```

### Flow 3: Reader Investigating Why Fuel Prices Changed After a Global Event

```mermaid
flowchart LR
    A["Notices sharp spike on chart or opens Market Intelligence"] --> B["Filters briefings by Global Shock or Domestic Policy"]
    B --> C["Reads event summary and causal evidence tag"]
    C --> D{"Checks causal link"}
    D -->|"Direct Policy"| E["Reads MOF subsidy float and BUDI cushion rules"]
    D -->|"Market Mechanism"| F["Reads World Bank / IEA crude and MOPS transmission"]
    E --> G["Clicks Inspect Period on Chart to view exact weekly RM/L reaction"]
    F --> G
    G --> H["Opens verified primary source URL in new tab"]
```

## 3. Progressive Disclosure Strategy

- **Screen 1 (Immediate Utility):** Live rates, weekly change, effective date, and one-sentence editorial summary. No heavy forms or cluttered KPI cards above the fold.
- **Screen 2 (Interactive Era Context):** Four-regime Pricing Era Scrubber allowing effortless visual storytelling before diving into dense analytics.
- **Screen 3 (Deep Exploration):** Multi-series historical explorer with collapsible period-comparison controls and direct CSV export.
- **Screen 4 (Causal Analysis):** Filterable global oil and policy dossiers with transparent evidence grading.
- **Screen 5 (Personal Application):** Interactive split-tier fuel budget calculator with visible formulas.
- **Screen 6 (Foundational Literacy & Transparency):** Plain-language APM explainer, real Malaysian fuel FAQs, and live API health/cache inspection.
