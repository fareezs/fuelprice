# Low-Fidelity Wireframes and Responsive Layout Blueprints

> **Tooling Note:** Figma is not available in this CLI environment, and no fictional Figma links are claimed. The low-fidelity structural wireframes below were produced prior to high-fidelity implementation to validate visual hierarchy, column alignment, reading order, and mobile reflow across 375px, 768px, and 1440px viewports.

## 1. Homepage Wireframe (Desktop 1440px)

```text
+----------------------------------------------------------------------------------+
| [Status Strip: Official MOF weekly release date | Live / Cached status | Toggle] |
+----------------------------------------------------------------------------------+
| Ringgit & Liter          Overview   History   Intelligence   Calculator   Learn  |
+----------------------------------------------------------------------------------+
| HERO (Deep Leaf-Green Hedgerow Banner)                                           |
| +--------------------------------------+  +------------------------------------+ |
| | H1: Malaysia's weekly fuel prices,   |  | LIVE PUMP LEDGER (Effective Date)  | |
| |     explained beyond the pump.       |  | ---------------------------------- | |
| |                                      |  | RON95 (BUDI95)   RM1.99   +0.00    | |
| | One-sentence weekly editorial brief  |  | RON95 (Market)   RM3.37   +0.00    | |
| | summarising latest MOF change.       |  | RON97            RM3.70   +0.00    | |
| |                                      |  | Diesel (Market)  RM4.22   +0.00    | |
| | [Explore History] [Calculate Spend]  |  | Diesel (BUDI)    RM2.10   +0.00    | |
| +--------------------------------------+  +------------------------------------+ |
+----------------------------------------------------------------------------------+
| PRICING ERA SCRUBBER (Interactive Hedgerow Regime Band)                          |
| [2017-2020 APM] [2021-2024 Cap] [2024-2025 Targeted] [2026 Shock & Alignment]    |
| Active Era Narrative + Era Key Price Range + Sparkline Contour                   |
+----------------------------------------------------------------------------------+
```

## 2. Historical Fuel Price Explorer Wireframe (Desktop 1440px)

```text
+----------------------------------------------------------------------------------+
| H2: Nine years of Malaysian fuel pricing                                         |
| One-line lead explaining weekly APM series and structural policy breaks          |
|                                                                                  |
| [Range: 3M | 1Y | 3Y | 5Y | All]  [Start Date] [End Date]   [Export CSV] [Share] |
| [Series Toggles: RON95 | RON95 BUDI95 | RON97 | Diesel | East MY | BUDI Diesel]  |
|                                                                                  |
| +------------------------------------------------------------------------------+ |
| | CUSTOM INLINE SVG LINE CHART (12 Columns, Hairline Grid, Tabular Y-Axis)     | |
| |   * Policy Break Vertical Rules (Jun 2024, Sep 2025, Apr 2026, Jul 2026)     | |
| |   * Interactive Hover / Focus / Tap Crosshair & Readout Strip                | |
| +------------------------------------------------------------------------------+ |
|                                                                                  |
| PERIOD SUMMARY STRIP (Parted by vertical hairlines, no nested cards)             |
| Period High | Period Low | Period Net Change | Current Market-Subsidy Spread     |
|                                                                                  |
| COMPARE TWO PERIODS (Expandable / Interactive Two-Window Comparison Table)       |
| [Window A: 2022 Shock]  vs  [Window B: 2026 Shock]  -> Mean, Peak, Min, Delta    |
+----------------------------------------------------------------------------------+
```

## 3. Market Intelligence / News Wireframe (Desktop 1440px)

```text
+----------------------------------------------------------------------------------+
| H2: Why fuel prices move                                                         |
| Lead separating global Brent crude transmission from domestic subsidy reforms    |
|                                                                                  |
| [Filter: All Briefings | Global Oil Shocks | Domestic Policy | Supply & OPEC]    |
|                                                                                  |
| RULED EDITORIAL INDEX (Full-width hairline rows, no copy-paste card grid)        |
| -------------------------------------------------------------------------------- |
| Date & Source       | Headline & Concise Event Summary        | Causal Grading   |
|                     | Global Crude Effect -> Malaysia Impact  | [Inspect Chart]  |
|                     |                                         | [Read Source]    |
| -------------------------------------------------------------------------------- |
| 28 Apr 2026         | Middle East War to Spark Biggest Energy | Plausible Market |
| World Bank          | Price Surge in Four Years               | Mechanism        |
|                     | Brent surge -> Market diesel/RON97 peak | [Jump to 2026]   |
| -------------------------------------------------------------------------------- |
| 30 Sep 2025         | BUDI MADANI RON95 (BUDI95) Launch       | Direct Policy    |
| MOF Malaysia        | RM1.99 citizen cap vs RM2.60 float      | Impact           |
| -------------------------------------------------------------------------------- |
```

## 4. Personal Fuel Cost Calculator & Mechanism Wireframe (Desktop 1440px)

```text
+----------------------------------------------------------------------------------+
| H2: Estimate your real fuel spend (Cream Editorial Band)                         |
| +----------------------------------+  +----------------------------------------+ |
| | INPUT CONTROLS                   |  | LIVE COST BREAKDOWN (Prata Numerals)   | |
| | Fuel & Eligibility Tier [Select] |  | Weekly:  RM xx.xx                      | |
| | Input Mode: [Litres | Budget RM] |  | Monthly: RM xxx.xx  (Quota Split Note) | |
| | Amount [Input]  Period [Wk/Mo]   |  | Annual:  RM x,xxx.xx                   | |
| | Vehicle Efficiency (optional)    |  | -------------------------------------- | |
| | Price Shock Simulator [-1..+1RM] |  | Sensitivity Table: -RM0.50 to +RM1.00  | |
| +----------------------------------+  +----------------------------------------+ |
| Visible Assumptions Footer (Shows exact active API prices + 300L BUDI95 math)    |
+----------------------------------------------------------------------------------+
```

## 5. Mobile-Responsive Wireframe (375px Phone Reflow)

```text
+--------------------------------------+
| Ringgit & Liter   [Theme]  [Menu]    |  <- Single-row compact header (56px)
+--------------------------------------+
| HERO (Stacked Reading Order)         |
| H1: Malaysia's weekly fuel prices,   |
|     explained beyond the pump.       |
| Weekly summary sentence.             |
| [Explore History] (48px tall pill)   |
| [Calculate Spend] (48px tall pill)   |
| ------------------------------------ |
| LIVE PUMP LEDGER (Compact Rows)      |
| RON95 (BUDI95)      RM1.99   0.00    |
| RON95 (Market)      RM3.37   0.00    |
| RON97               RM3.70   0.00    |
| Diesel (Market)     RM4.22   0.00    |
| Diesel (BUDI)       RM2.10   0.00    |
+--------------------------------------+
| ERA SCRUBBER (Horizontal Snap Rail)  |
| [2017] [2021] [2024] [2026]          |
+--------------------------------------+
| HISTORICAL CHART                     |
| Preset pills wrap cleanly (44px min) |
| SVG chart scales cleanly, tap to     |
| inspect date readout above chart     |
+--------------------------------------+
| INTELLIGENCE ROWS (Stacked Blocks)   |
| Date / Source                        |
| Headline                             |
| Summary + Causal Tag                 |
| [Inspect Chart] [Read Source]        |
+--------------------------------------+
| CALCULATOR (Single Column)           |
| Inputs (16px font, 48px height)      |
| Output Totals & Formula Disclosure   |
+--------------------------------------+
```
