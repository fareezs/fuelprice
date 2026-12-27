import type { PolicyMilestone, PricingEra } from '../types/fuel';

export const POLICY_MILESTONES: PolicyMilestone[] = [
  {
    id: 'apm-2017',
    date: '2017-03-30',
    shortTitle: 'Weekly APM begins',
    title: 'Weekly Automatic Pricing Mechanism starts',
    kind: 'policy',
    description:
      'Malaysia shifted from monthly to weekly retail fuel price announcements under the Automatic Pricing Mechanism (APM).',
    primarySeries: 'ron95',
  },
  {
    id: 'covid-2020',
    date: '2020-04-25',
    shortTitle: 'COVID-19 trough',
    title: 'Pandemic lockdowns drive record pump lows',
    kind: 'market',
    description:
      'Global aviation and road-transport shutdowns collapsed crude demand, pulling Malaysian RON95 to RM1.25 and diesel to RM1.40.',
    primarySeries: 'ron95',
  },
  {
    id: 'ukraine-2022',
    date: '2022-06-16',
    shortTitle: '2022 RON97 peak',
    title: 'Russia-Ukraine war crude shock hits RON97',
    kind: 'market',
    description:
      'Unsubsidised RON97 climbed to RM4.84 while blanket government ceilings held RON95 at RM2.05 and diesel at RM2.15.',
    primarySeries: 'ron97',
  },
  {
    id: 'diesel-float-2024',
    date: '2024-06-10',
    shortTitle: 'Peninsular diesel float',
    title: 'Diesel subsidy rationalisation in Peninsular Malaysia',
    kind: 'policy',
    description:
      'Peninsular retail diesel moved from RM2.15 to RM3.35 alongside SKDS 2.0 (RM2.15) and BUDI MADANI cash aid, while Sabah, Sarawak, and Labuan stayed at RM2.15.',
    primarySeries: 'diesel',
  },
  {
    id: 'budi95-2025',
    date: '2025-09-30',
    shortTitle: 'BUDI95 & SKPS launch',
    title: 'Targeted RON95 subsidy splits market and citizen tiers',
    kind: 'policy',
    description:
      'Eligible citizens using MyKad moved to BUDI95 at RM1.99 (300 L monthly cap), commercial SKPS stood at RM2.05, and unsubsidised RON95 floated at RM2.60.',
    primarySeries: 'ron95',
  },
  {
    id: 'mideast-shock-2026',
    date: '2026-04-09',
    shortTitle: 'Apr 2026 oil shock',
    title: 'Middle East conflict drives historic market pump highs',
    kind: 'market',
    description:
      'Global Brent crude above US$100 and acute refined diesel tightness pushed floating Peninsular diesel to RM6.72 and RON97 to RM5.35, while BUDI95 stayed locked at RM1.99.',
    primarySeries: 'diesel',
  },
  {
    id: 'budi-diesel-2026',
    date: '2026-07-01',
    shortTitle: 'Nationwide BUDI Diesel',
    title: 'MyKad BUDI Diesel RM2.10 and East Malaysia alignment',
    kind: 'policy',
    description:
      'Targeted BUDI Diesel launched nationwide at RM2.10 for eligible citizens, while unsubsidised retail diesel in Sabah, Sarawak, and Labuan aligned with the floating market rate.',
    primarySeries: 'diesel_eastmsia',
  },
];

export const PRICING_ERAS: PricingEra[] = [
  {
    id: 'era-apm',
    yearsLabel: '2017 to 2020',
    title: 'Weekly float and the pandemic collapse',
    startDate: '2017-03-30',
    endDate: '2020-12-31',
    summary:
      'Retail fuel moved weekly with Mean of Platts Singapore (MOPS) benchmarks until May 2018 freezes and the April 2020 global lockdown trough.',
    keyMechanism: 'Weekly APM with brief 2018 administrative freeze',
    highlightMetricLabel: 'Lowest RON95 recorded in dataset: RM1.25 (Apr 2020)',
    focusSeries: ['ron95', 'ron97', 'diesel'],
  },
  {
    id: 'era-cap',
    yearsLabel: '2021 to May 2024',
    title: 'Blanket price ceilings shield motorists during war',
    startDate: '2021-01-01',
    endDate: '2024-06-06',
    summary:
      'RON95 (RM2.05) and diesel (RM2.15) remained frozen across Peninsular and East Malaysia while unsubsidised RON97 absorbed the entire 2022 global crude shock.',
    keyMechanism: 'Blanket ceiling on RON95 and diesel; free float on RON97',
    highlightMetricLabel: 'Widest RON97 vs RON95 gap in 2022: RM2.79 per litre',
    focusSeries: ['ron95', 'ron97', 'diesel'],
  },
  {
    id: 'era-targeted',
    yearsLabel: 'Jun 2024 to Feb 2026',
    title: 'Targeted subsidy transition: SKDS and BUDI95',
    startDate: '2024-06-06',
    endDate: '2026-02-26',
    summary:
      'Structural policy breaks floated Peninsular diesel in June 2024 and unsubsidised RON95 in September 2025 while locking citizen BUDI95 at RM1.99.',
    keyMechanism: 'Dual-tier pricing via MyKad (BUDI95) and fleet cards (SKDS/SKPS)',
    highlightMetricLabel: 'First split-tier RON95 launch: RM1.99 citizen vs RM2.60 market',
    focusSeries: ['ron95', 'ron95_budi95', 'diesel', 'diesel_eastmsia'],
  },
  {
    id: 'era-shock',
    yearsLabel: 'Mar 2026 to Dec 2026',
    title: 'Middle East energy shock and nationwide BUDI Diesel',
    startDate: '2026-03-01',
    endDate: '2026-12-31',
    summary:
      'International conflict pushed unsubsidised diesel past RM6.00 in April 2026. In July 2026, nationwide BUDI Diesel (RM2.10) unified targeted citizen protection across all states.',
    keyMechanism: 'Floating market tiers nationwide with BUDI95 and BUDI Diesel shields',
    highlightMetricLabel: 'Peak floating diesel (Apr 2026): RM6.72 vs BUDI95 RM1.99',
    focusSeries: ['ron95', 'ron95_budi95', 'ron97', 'diesel', 'diesel_budi'],
  },
];
