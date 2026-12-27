import type { MarketBriefing } from '../types/fuel';

export const MARKET_BRIEFINGS: MarketBriefing[] = [
  {
    id: 'iea-omr-dec-2026',
    headline: 'Oil Market Report, December 2026',
    publication: 'International Energy Agency',
    publishedDate: 'December 2026',
    url: 'https://www.iea.org/reports/oil-market-report-december-2026',
    category: 'Supply and Demand',
    evidenceType: 'Plausible Market Mechanism',
    summary:
      'Year-end supply balances and softer demand cooled global refined benchmarks from mid-2026 peaks.',
    globalCrudeEffect: 'Global refined product spreads eased through Q4 2026.',
    malaysiaRetailImpact:
      'Floating market RON95, RON97, and diesel stepped down steadily from October highs while BUDI95 (RM1.99) and BUDI Diesel (RM2.10) stayed fixed.',
    chartRange: {
      start: '2026-09-01',
      end: '2026-12-31',
      focusDate: '2026-12-17',
      series: ['ron95', 'ron97', 'diesel', 'ron95_budi95'],
    },
  },
  {
    id: 'mof-budi-diesel-2026',
    headline: 'Nationwide BUDI Diesel Alignment (RM2.10)',
    publication: 'Ministry of Finance Malaysia',
    publishedDate: 'July 2026',
    url: 'https://budimadani.gov.my/',
    category: 'Domestic Policy',
    evidenceType: 'Direct Policy Impact',
    summary:
      'Extended MyKad-verified targeted diesel nationwide at RM2.10 for eligible citizens and aligned East Malaysia unsubsidised diesel with market rates.',
    globalCrudeEffect: 'Domestic fiscal reform with zero effect on Brent crude.',
    malaysiaRetailImpact:
      'Directly caused the 1 July 2026 OpenDOSM break: diesel_eastmsia moved from RM2.15 to the floating market rate as diesel_budi began at RM2.10.',
    chartRange: {
      start: '2026-05-01',
      end: '2026-09-30',
      focusDate: '2026-07-01',
      series: ['diesel', 'diesel_eastmsia', 'diesel_budi', 'diesel_skds'],
    },
  },
  {
    id: 'wb-cmo-apr-2026',
    headline: 'Middle East War to Spark Biggest Energy Price Surge in Four Years',
    publication: 'World Bank',
    publishedDate: '28 April 2026',
    url: 'https://www.worldbank.org/en/news/press-release/2026/04/28/commodity-markets-outlook-april-2026-press-release',
    category: 'Global Oil Shock',
    evidenceType: 'Plausible Market Mechanism',
    summary:
      'Middle East conflict disrupted crude and refined trade, prompting a sharp upward revision to 2026 Brent forecasts.',
    globalCrudeEffect: 'Brent breached US$100/bbl and refined diesel spreads widened sharply.',
    malaysiaRetailImpact:
      'Transmitted through MOPS into Malaysia’s floating tiers: Peninsular diesel peaked at RM6.72 and RON97 hit RM5.35 on 9 April 2026.',
    chartRange: {
      start: '2026-01-01',
      end: '2026-06-30',
      focusDate: '2026-04-09',
      series: ['ron95', 'ron97', 'diesel', 'ron95_budi95'],
    },
  },
  {
    id: 'mof-budi95-2025',
    headline: 'BUDI95 Targeted Petrol Rollout (300 L Monthly Quota)',
    publication: 'Ministry of Finance Malaysia',
    publishedDate: '30 September 2025',
    url: 'https://www.budi95.gov.my/',
    category: 'Domestic Policy',
    evidenceType: 'Direct Policy Impact',
    summary:
      'Replaced blanket RON95 subsidies with MyKad-verified RM1.99 citizen pricing up to 300 L/month alongside floating unsubsidised RON95.',
    globalCrudeEffect: 'Domestic subsidy transition; independent of crude oil.',
    malaysiaRetailImpact:
      'Created the 30 September 2025 split where general RON95 stepped from RM2.05 to RM2.60 while ron95_budi95 opened at RM1.99.',
    chartRange: {
      start: '2025-08-01',
      end: '2025-12-31',
      focusDate: '2025-09-30',
      series: ['ron95', 'ron95_budi95', 'ron95_skps', 'ron97'],
    },
  },
  {
    id: 'wb-cmo-oct-2024',
    headline: 'Oversupply Could Mute Effects of Wider Middle-East Conflict on Oil Prices',
    publication: 'World Bank',
    publishedDate: '29 October 2024',
    url: 'https://www.worldbank.org/en/news/press-release/2024/10/29/commodity-markets-outlook-october-2024-press-release',
    category: 'Supply and Demand',
    evidenceType: 'Plausible Market Mechanism',
    summary:
      'Rising non-OPEC output and slower Chinese demand buffered oil prices against OPEC+ cuts and Red Sea shipping rerouting.',
    globalCrudeEffect: 'Kept 2024 Brent averaging near US$80/bbl despite tanker diversions.',
    malaysiaRetailImpact:
      'Helped Peninsular diesel ease from its June 2024 RM3.35 float down toward RM2.95 by late 2024.',
    chartRange: {
      start: '2024-06-01',
      end: '2024-12-31',
      focusDate: '2024-10-31',
      series: ['diesel', 'diesel_eastmsia', 'ron97'],
    },
  },
  {
    id: 'wb-ukraine-2022',
    headline: 'Food and Energy Price Shocks from Ukraine War',
    publication: 'World Bank',
    publishedDate: '26 April 2022',
    url: 'https://www.worldbank.org/en/news/press-release/2022/04/26/food-and-energy-price-shocks-from-ukraine-war',
    category: 'Global Oil Shock',
    evidenceType: 'Plausible Market Mechanism',
    summary:
      'Russia’s invasion of Ukraine triggered the largest global commodity shock since the 1970s across crude and refined diesel.',
    globalCrudeEffect: 'Brent crude surged past US$100/bbl through spring and summer 2022.',
    malaysiaRetailImpact:
      'Unsubsidised RON97 climbed to RM4.84 in June 2022 while blanket ceilings held RON95 flat at RM2.05.',
    chartRange: {
      start: '2022-01-01',
      end: '2022-12-31',
      focusDate: '2022-06-16',
      series: ['ron97', 'ron95', 'diesel'],
    },
  },
];
