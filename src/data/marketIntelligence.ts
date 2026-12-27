import type { MarketBriefing } from '../types/fuel';

export const MARKET_BRIEFINGS: MarketBriefing[] = [
  {
    id: 'iea-omr-dec-2026',
    headline: 'Oil Market Report, December 2026',
    publication: 'International Energy Agency (IEA)',
    publishedDate: 'December 2026',
    url: 'https://www.iea.org/reports/oil-market-report-december-2026',
    category: 'Supply and Demand',
    evidenceType: 'Plausible Market Mechanism',
    summary:
      'Assesses year-end global oil supply balances, refining throughput, and OECD stock movements following a volatile 2026 crude cycle.',
    globalCrudeEffect:
      'Easing supply tightness and softer late-year consumption growth helped global refined benchmarks pull back from mid-year highs.',
    malaysiaRetailImpact:
      'Consistent with Malaysia’s floating retail grades easing steadily between October and December 2026, while BUDI95 (RM1.99) and BUDI Diesel (RM2.10) stayed flat.',
    chartRange: {
      start: '2026-09-01',
      end: '2026-12-31',
      focusDate: '2026-12-17',
      series: ['ron95', 'ron97', 'diesel', 'ron95_budi95'],
    },
  },
  {
    id: 'mof-budi-diesel-2026',
    headline: 'BUDI MADANI Targeted Subsidy Framework and Nationwide Diesel Alignment',
    publication: 'Ministry of Finance Malaysia (BUDI MADANI Portal)',
    publishedDate: 'July 2026',
    url: 'https://budimadani.gov.my/',
    category: 'Domestic Policy',
    evidenceType: 'Direct Policy Impact',
    summary:
      'Documents Malaysia’s targeted diesel subsidy structure, including MyKad-verified BUDI Diesel at RM2.10 per litre for eligible private owners alongside SKDS commercial tiers.',
    globalCrudeEffect:
      'Domestic fiscal policy change with no impact on international Brent crude benchmarks.',
    malaysiaRetailImpact:
      'Directly explains the 1 July 2026 structural break in OpenDOSM records: East Malaysia unsubsidised diesel moved from RM2.15 to track the market rate while diesel_budi entered the dataset at RM2.10.',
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
      'The World Bank Commodity Markets Outlook revised its 2026 Brent crude projection sharply upward to an US$86/bbl average after Middle East conflict disrupted energy flows.',
    globalCrudeEffect:
      'Conflict risk and regional shipping disruption pushed Brent crude past US$100/bbl in spring 2026 and widened refined distillate spreads.',
    malaysiaRetailImpact:
      'Transmitted directly through MOPS refined product pricing into Malaysia’s unsubsidised tiers: market diesel peaked at RM6.72 and RON97 hit RM5.35 on 9 April 2026, while BUDI95 shielded eligible motorists at RM1.99.',
    chartRange: {
      start: '2026-01-01',
      end: '2026-06-30',
      focusDate: '2026-04-09',
      series: ['ron95', 'ron97', 'diesel', 'ron95_budi95'],
    },
  },
  {
    id: 'wb-iea-imf-joint-2026',
    headline: 'Joint Statement by the Heads of the IEA, IMF, and World Bank Group',
    publication: 'World Bank, IEA, and IMF',
    publishedDate: '13 April 2026',
    url: 'https://www.worldbank.org/en/news/statement/2026/04/13/joint-statement-by-the-heads-of-the-international-energy-agency-international-monetary-fund-and-world-bank-group',
    category: 'Global Oil Shock',
    evidenceType: 'Coincident Global Event',
    summary:
      'Multilateral institutions warned that energy supply disruptions and elevated freight and fuel costs risked slowing global growth and pressuring importing economies.',
    globalCrudeEffect:
      'Reflected heightened international policy coordination around strategic reserves and energy security during peak April 2026 volatility.',
    malaysiaRetailImpact:
      'Coincided with the week Malaysia’s floating market diesel and RON97 reached all-time dataset highs; domestic retail prices were governed by the weekly APM formula and targeted subsidy shields rather than multilateral statements.',
    chartRange: {
      start: '2026-02-15',
      end: '2026-05-31',
      focusDate: '2026-04-09',
      series: ['ron97', 'diesel', 'ron95'],
    },
  },
  {
    id: 'wb-cmo-oct-2025',
    headline: 'Commodity Prices to Hit Six-Year Low in 2026 as Oil Glut Expands',
    publication: 'World Bank',
    publishedDate: '29 October 2025',
    url: 'https://www.worldbank.org/en/news/press-release/2025/10/28/commodity-markets-outlook-october-2025-press-release',
    category: 'Supply and Demand',
    evidenceType: 'Plausible Market Mechanism',
    summary:
      'Before the 2026 geopolitical flare-up, the World Bank projected a widening global oil surplus driven by rising non-OPEC supply, electric vehicle adoption, and subdued demand.',
    globalCrudeEffect:
      'Anchored Brent crude around US$60 to US$70 per barrel through late 2025 and early 2026.',
    malaysiaRetailImpact:
      'Helped keep Malaysia’s newly floated unsubsidised RON95 relatively calm between RM2.54 and RM2.67 from October 2025 through February 2026 before the spring 2026 shock.',
    chartRange: {
      start: '2025-09-18',
      end: '2026-02-26',
      focusDate: '2025-10-30',
      series: ['ron95', 'ron95_budi95', 'ron97', 'diesel'],
    },
  },
  {
    id: 'mof-budi95-2025',
    headline: 'BUDI95 Targeted Petrol Portal and 300-Litre Monthly Citizen Subsidy',
    publication: 'Ministry of Finance Malaysia (BUDI95)',
    publishedDate: 'September 2025',
    url: 'https://www.budi95.gov.my/',
    category: 'Domestic Policy',
    evidenceType: 'Direct Policy Impact',
    summary:
      'Introduced MyKad verification at Malaysian petrol stations from 30 September 2025, lowering subsidised RON95 to RM1.99 for eligible citizens while floating unsubsidised RON95.',
    globalCrudeEffect:
      'Purely domestic fiscal reform; no effect on international crude benchmarks.',
    malaysiaRetailImpact:
      'Directly created the 30 September 2025 jump in the general RON95 series from RM2.05 to RM2.60 while introducing the separate ron95_budi95 (RM1.99) and ron95_skps (RM2.05) series.',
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
      'Analysed how rising production outside OPEC+ and slower Chinese oil demand growth cushioned global crude markets against Middle East escalation and Red Sea shipping rerouting in 2024.',
    globalCrudeEffect:
      'Held 2024 Brent crude near an US$80/bbl annual average despite maritime rerouting around the Cape of Good Hope.',
    malaysiaRetailImpact:
      'Explains why Malaysian Peninsular diesel declined from its initial RM3.35 float in June 2024 down toward RM2.95 by autumn 2024 rather than spiralling higher.',
    chartRange: {
      start: '2024-06-01',
      end: '2024-12-31',
      focusDate: '2024-10-31',
      series: ['diesel', 'diesel_eastmsia', 'ron97'],
    },
  },
  {
    id: 'wb-cmo-apr-2024',
    headline: 'Global Commodity Prices Level Off, Hurting Prospects for Lower Inflation',
    publication: 'World Bank',
    publishedDate: '25 April 2024',
    url: 'https://www.worldbank.org/en/news/press-release/2024/04/25/commodity-markets-outlook-april-2024-press-release',
    category: 'Global Oil Shock',
    evidenceType: 'Coincident Global Event',
    summary:
      'Highlighted stubborn energy prices amid OPEC+ voluntary production cuts and Red Sea transit risks, keeping Brent crude near US$90/bbl in April 2024.',
    globalCrudeEffect:
      'Supported early-2024 global crude strength and raised shipping insurance and voyage times between Asia and Europe.',
    malaysiaRetailImpact:
      'Because Malaysia still maintained blanket ceilings on RON95 (RM2.05) and diesel (RM2.15) in April 2024, only unsubsidised RON97 (RM3.47) reflected firm international markets prior to the June 2024 diesel policy shift.',
    chartRange: {
      start: '2024-01-01',
      end: '2024-07-31',
      focusDate: '2024-06-10',
      series: ['ron97', 'diesel', 'ron95'],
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
      'Documented the largest commodity shock since the 1970s after Russia’s invasion of Ukraine disrupted global crude, refined diesel, and natural gas trade flows.',
    globalCrudeEffect:
      'Pushed Brent crude above US$100/bbl across spring and summer 2022 as sanctions and buyer self-restriction redirected Russian barrels.',
    malaysiaRetailImpact:
      'Demonstrates the contrast between floating and capped fuels: RON97 climbed from RM3.27 in late February 2022 to RM4.84 in June 2022, whereas capped RON95 stayed flat at RM2.05.',
    chartRange: {
      start: '2022-01-01',
      end: '2022-12-31',
      focusDate: '2022-06-16',
      series: ['ron97', 'ron95', 'diesel'],
    },
  },
  {
    id: 'iea-ukraine-topic',
    headline: 'Russia’s War on Ukraine and Energy Markets',
    publication: 'International Energy Agency (IEA)',
    publishedDate: 'Ongoing Dossier (2022 to 2026)',
    url: 'https://www.iea.org/topics/russia-s-war-on-ukraine',
    category: 'Supply and Demand',
    evidenceType: 'Plausible Market Mechanism',
    summary:
      'Tracks structural shifts in global crude and refined product trade routes, strategic reserve releases, and European diesel import realignment after 2022.',
    globalCrudeEffect:
      'Tightened global middle-distillate refining margins even when raw crude oil stabilised, raising Asian Singapore diesel benchmarks.',
    malaysiaRetailImpact:
      'Explains why Malaysian unsubsidised diesel prices frequently sit above RON95 and even RON97 during global refining squeezes: diesel tracks refined distillate margins, not crude oil alone.',
    chartRange: {
      start: '2022-02-01',
      end: '2023-06-30',
      focusDate: '2022-06-16',
      series: ['ron97', 'ron95', 'diesel'],
    },
  },
];
