export interface MechanismTopic {
  id: string;
  question: string;
  plainAnswer: string;
  realExample: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const MECHANISM_TOPICS: MechanismTopic[] = [
  {
    id: 'apm',
    question: 'How does the Automatic Pricing Mechanism (APM) set weekly prices?',
    plainAnswer:
      'Every Wednesday, the Ministry of Finance computes retail fuel ceilings effective from Thursday using the Automatic Pricing Mechanism. The formula starts with the refined product cost from Mean of Platts Singapore (MOPS), then adds fixed allowances for oil company margins, dealer commission, transport, and distribution.',
    realExample:
      'If refined petrol costs in Singapore rise over the preceding week, the unsubsidised APM price for RON97 and floating RON95 rises the following Thursday unless the government absorbs the increase through a subsidy.',
  },
  {
    id: 'brent-mops',
    question: 'Why do pump prices not move one-for-one with Brent crude?',
    plainAnswer:
      'Motorists buy refined petrol and diesel, not raw crude oil. Malaysia’s APM references MOPS refined product prices in Singapore. When refineries face outages or shipping chokepoints tighten diesel supply, refined diesel can surge faster than Brent crude.',
    realExample:
      'In April 2026, floating Peninsular diesel jumped to RM6.72 per litre, far above unsubsidised RON95 (RM4.27), because international middle-distillate refining spreads spiked much harder than raw crude.',
  },
  {
    id: 'fx',
    question: 'How does the USD/MYR exchange rate affect what Malaysians pay?',
    plainAnswer:
      'International petroleum benchmarks are priced in US dollars. Before setting ringgit pump prices, MOPS dollar prices are converted into ringgit using the prevailing exchange rate. A stronger ringgit lowers imported fuel costs in ringgit terms; a weaker ringgit pushes them up even if Brent stays flat.',
    realExample:
      'If MOPS petrol stays steady at US$90 a barrel while the ringgit weakens by 5% against the US dollar, the ringgit product cost rises by roughly 5% before margins and subsidies.',
  },
  {
    id: 'budi95',
    question: 'What is BUDI95, and why are there multiple RON95 prices now?',
    plainAnswer:
      'Launched nationwide on 30 September 2025, BUDI MADANI RON95 (BUDI95) replaced blanket petrol subsidies with MyKad-verified targeted pricing. Eligible Malaysian citizens with an active driving licence pay RM1.99 per litre up to 300 litres per month. Purchases beyond the quota, non-citizens, and ineligible buyers pay the floating market RON95 rate, while registered commercial transport uses SKPS at RM2.05.',
    realExample:
      'A commuter using 180 litres a month stays inside the 300-litre BUDI95 quota and pays RM1.99/L throughout the month. A heavy driver using 360 litres pays RM1.99/L on the first 300 litres and the floating market RON95 price on the remaining 60 litres.',
  },
  {
    id: 'east-malaysia',
    question: 'Why did Sabah, Sarawak, and Labuan have different diesel prices?',
    plainAnswer:
      'When Peninsular Malaysia floated retail diesel to RM3.35 on 10 June 2024, East Malaysia kept a blanket RM2.15 rate because rural communities and logistics depend heavily on diesel vehicles and generators. In July 2026, the government introduced nationwide MyKad-verified BUDI Diesel at RM2.10 for eligible citizens across all states while aligning unsubsidised diesel in Sabah, Sarawak, and Labuan with the floating market rate.',
    realExample:
      'On the historical chart, you can see diesel_eastmsia remain flat at RM2.15 from June 2024 through June 2026 before stepping up to match the Peninsular market line on 1 July 2026 alongside the new diesel_budi line at RM2.10.',
  },
];

export const PRODUCT_FAQS: FaqItem[] = [
  {
    id: 'faq-update-schedule',
    question: 'When are official Malaysian fuel prices updated?',
    answer:
      'The Ministry of Finance typically announces weekly fuel prices every Wednesday afternoon, taking effect at 12:01 AM every Thursday. Ringgit & Liter fetches directly from the official OpenDOSM Data Catalogue API so new weekly rows appear as soon as data.gov.my publishes them.',
  },
  {
    id: 'faq-null-values',
    question: 'Why do BUDI95, SKPS, BUDI Diesel, and SKDS show gaps before 2024 or 2025?',
    answer:
      'Those targeted subsidy tiers did not exist before their official policy launch dates. SKDS entered the dataset on 10 June 2024, BUDI95 and SKPS entered on 30 September 2025, and BUDI Diesel entered on 1 July 2026. Rather than filling missing dates with zeroes, our charts treat null values honestly as inactive periods.',
  },
  {
    id: 'faq-subsidy-break',
    question: 'Does a sudden vertical jump on the chart always mean crude oil spiked?',
    answer:
      'No. Vertical steps on 10 June 2024 (Peninsular diesel), 30 September 2025 (market RON95), and 1 July 2026 (East Malaysia market diesel) were government subsidy policy transitions, not overnight crude oil shocks. Every structural policy break is explicitly marked on the historical chart.',
  },
  {
    id: 'faq-cached-data',
    question: 'What happens if the government API is temporarily slow or unreachable?',
    answer:
      'Your browser stores the latest successful OpenDOSM response in localStorage with an exact timestamp. If api.data.gov.my is temporarily unavailable, the site displays your last verified snapshot and clearly states that it is showing cached data rather than live data, with a one-click retry button.',
  },
];
