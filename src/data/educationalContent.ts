export interface MechanismTopic {
  id: string;
  question: string;
  plainAnswer: string;
  realExample: string;
}

export const MECHANISM_TOPICS: MechanismTopic[] = [
  {
    id: 'apm',
    question: 'Automatic Pricing Mechanism (APM)',
    plainAnswer:
      'Every Wednesday, the Ministry of Finance computes Thursday retail ceilings from Mean of Platts Singapore (MOPS) refined product prices plus fixed distribution, transport, and dealer margins.',
    realExample:
      'Unsubsidised RON97 and floating market RON95/diesel follow weekly MOPS moves directly; targeted BUDI tiers stay capped by fiscal subsidy.',
  },
  {
    id: 'brent-fx',
    question: 'Why pump prices diverge from Brent crude and USD/MYR',
    plainAnswer:
      'Motorists buy refined fuel, not raw crude. Refining squeezes in Singapore and ringgit exchange-rate swings alter ringgit costs even when Brent barely moves.',
    realExample:
      'In April 2026, floating diesel peaked at RM6.72, well above market RON95 (RM4.27), because refined distillate margins spiked harder than raw crude.',
  },
  {
    id: 'budi95',
    question: 'BUDI95 citizen quota and SKPS commercial petrol',
    plainAnswer:
      'Launched on 30 September 2025, BUDI95 grants eligible MyKad holders RM1.99/L for up to 300 litres per month. Excess volume and non-citizens pay floating market RON95; registered commercial fleets pay SKPS (RM2.05).',
    realExample:
      'A driver using 360 L/month pays RM1.99 on the first 300 L and market RON95 on the remaining 60 L.',
  },
  {
    id: 'east-malaysia',
    question: 'June 2024 diesel float and July 2026 nationwide BUDI Diesel',
    plainAnswer:
      'Peninsular diesel floated to RM3.35 on 10 June 2024 while Sabah, Sarawak, and Labuan stayed at RM2.15. On 1 July 2026, MyKad-verified BUDI Diesel launched nationwide at RM2.10 as unsubsidised East Malaysia diesel joined the market float.',
    realExample:
      'Those sharp steps on the chart are government subsidy transitions, not overnight international crude spikes.',
  },
];
