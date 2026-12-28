import type { DateRangePreset, FuelPriceRecord, SeriesKey, SeriesMeta } from '../types/fuel';

export const SERIES_CATALOG: SeriesMeta[] = [
  {
    key: 'ron95_budi95',
    label: 'RON95 (BUDI95 Citizen)',
    shortLabel: 'BUDI95',
    category: 'petrol',
    tierType: 'targeted-subsidy',
    description: 'Targeted subsidised petrol for eligible Malaysian MyKad holders (up to 300 L/month).',
    colorVar: 'var(--chart-budi95)',
    strokeDash: '6 4',
  },
  {
    key: 'ron95',
    label: 'RON95 (Market / General)',
    shortLabel: 'RON95 Market',
    category: 'petrol',
    tierType: 'market',
    description: 'Unsubsidised floating RON95 price since 30 Sep 2025; prior series reflects blanket retail rate.',
    colorVar: 'var(--chart-ron95)',
  },
  {
    key: 'ron95_skps',
    label: 'RON95 (SKPS Commercial)',
    shortLabel: 'RON95 SKPS',
    category: 'petrol',
    tierType: 'commercial-subsidy',
    description: 'Subsidised petrol control tier for registered public transport and land logistics.',
    colorVar: 'var(--chart-skps)',
    strokeDash: '5 4',
  },
  {
    key: 'ron97',
    label: 'RON97 (Premium Float)',
    shortLabel: 'RON97',
    category: 'petrol',
    tierType: 'market',
    description: 'Unsubsidised weekly floating grade tracking refined international petrol benchmarks.',
    colorVar: 'var(--chart-ron97)',
  },
  {
    key: 'diesel',
    label: 'Diesel (Peninsular Market)',
    shortLabel: 'Diesel Market',
    category: 'diesel',
    tierType: 'market',
    description: 'Peninsular Euro 5 B10/B20 retail rate, floated on 10 June 2024 under subsidy rationalisation.',
    colorVar: 'var(--chart-diesel)',
  },
  {
    key: 'diesel_eastmsia',
    label: 'Diesel (Sabah, Sarawak & Labuan)',
    shortLabel: 'East MY Diesel',
    category: 'diesel',
    tierType: 'market',
    description: 'Maintained at RM2.15 until July 2026 before aligning unsubsidised retail rates nationwide.',
    colorVar: 'var(--chart-east)',
    strokeDash: '7 3',
  },
  {
    key: 'diesel_budi',
    label: 'Diesel (BUDI Citizen)',
    shortLabel: 'BUDI Diesel',
    category: 'diesel',
    tierType: 'targeted-subsidy',
    description: 'Targeted MyKad-verified subsidised diesel tier introduced nationwide in July 2026.',
    colorVar: 'var(--chart-budidiesel)',
  },
  {
    key: 'diesel_skds',
    label: 'Diesel (SKDS Logistics)',
    shortLabel: 'Diesel SKDS',
    category: 'diesel',
    tierType: 'commercial-subsidy',
    description: 'Fleet-card subsidised diesel for eligible logistics and commercial goods transport.',
    colorVar: 'var(--chart-skds)',
    strokeDash: '3 3',
  },
];

export const SERIES_MAP: Record<SeriesKey, SeriesMeta> = SERIES_CATALOG.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<SeriesKey, SeriesMeta>,
);

export function formatRM(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Not active';
  }
  return `RM\u00A0${value.toFixed(2)}`;
}

export function formatDeltaSen(delta: number | null | undefined): string {
  if (delta === null || delta === undefined || Number.isNaN(delta)) {
    return 'N/A';
  }
  const rounded = Math.round(delta * 100) / 100;
  if (rounded === 0) return '— Unchanged';
  const arrow = rounded > 0 ? '▲ +' : '▼ -';
  const sen = Math.round(Math.abs(rounded) * 100);
  return `${arrow}${sen}\u00A0sen`;
}

export function formatEffectiveWindow(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const start = new Date(Date.UTC(y, m - 1, d));
  const end = new Date(Date.UTC(y, m - 1, d + 6));
  const sameYear = start.getUTCFullYear() === end.getUTCFullYear();
  const startText = start.toLocaleDateString('en-MY', {
    day: 'numeric',
    month: 'short',
    ...(sameYear ? {} : { year: 'numeric' }),
    timeZone: 'UTC',
  });
  const endText = end.toLocaleDateString('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return `${startText} – ${endText}`;
}

export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'N/A';
  }
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

export function formatDisplayDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dateObj = new Date(Date.UTC(y, m - 1, d));
  return dateObj.toLocaleDateString('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export interface WeeklySnapshotItem {
  key: SeriesKey;
  current: number | null;
  previous: number | null;
  delta: number | null;
  pctChange: number | null;
}

export interface WeeklySnapshot {
  latestDate: string;
  previousDate: string | null;
  items: Record<SeriesKey, WeeklySnapshotItem>;
  editorialSummary: string;
}

export function buildWeeklySnapshot(
  levels: FuelPriceRecord[],
  weeklyChanges: FuelPriceRecord[],
): WeeklySnapshot | null {
  if (levels.length === 0) return null;
  const latest = levels[levels.length - 1];
  const previous = levels.length > 1 ? levels[levels.length - 2] : null;
  const officialChangeRow = weeklyChanges.find((row) => row.date === latest.date) ?? null;

  const items = {} as Record<SeriesKey, WeeklySnapshotItem>;
  for (const meta of SERIES_CATALOG) {
    const curr = latest[meta.key];
    const prev = previous ? previous[meta.key] : null;
    const officialDelta = officialChangeRow ? officialChangeRow[meta.key] : null;
    const computedDelta =
      officialDelta !== null
        ? Math.round(officialDelta * 100) / 100
        : curr !== null && prev !== null
          ? Math.round((curr - prev) * 100) / 100
          : null;
    const pctChange =
      computedDelta !== null && prev !== null && prev > 0
        ? (computedDelta / prev) * 100
        : null;

    items[meta.key] = {
      key: meta.key,
      current: curr,
      previous: prev,
      delta: computedDelta,
      pctChange,
    };
  }

  const editorialSummary = generateWeeklyEditorialSummary(latest, items);

  return {
    latestDate: latest.date,
    previousDate: previous?.date ?? null,
    items,
    editorialSummary,
  };
}

function generateWeeklyEditorialSummary(
  latest: FuelPriceRecord,
  items: Record<SeriesKey, WeeklySnapshotItem>,
): string {
  const movers: string[] = [];
  const checkKeys: Array<{ key: SeriesKey; label: string }> = [
    { key: 'ron95', label: 'market RON95' },
    { key: 'ron97', label: 'RON97' },
    { key: 'diesel', label: 'market diesel' },
  ];

  for (const entry of checkKeys) {
    const delta = items[entry.key].delta;
    if (delta !== null && delta !== 0) {
      const direction = delta > 0 ? 'rose' : 'fell';
      movers.push(`${entry.label} ${direction} by ${Math.round(Math.abs(delta) * 100)} sen`);
    }
  }

  const dateText = formatDisplayDate(latest.date);
  const budiNote =
    latest.ron95_budi95 !== null && latest.ron95 !== null
      ? ` Eligible citizens on BUDI95 pay RM\u00A0${latest.ron95_budi95.toFixed(2)}, saving RM\u00A0${(
          latest.ron95 - latest.ron95_budi95
        ).toFixed(2)} per litre against the unsubsidised pump rate.`
      : '';

  if (movers.length === 0) {
    return `For the week starting ${dateText}, the Ministry of Finance held all floating retail grades unchanged from the prior release.${budiNote}`;
  }

  return `For the week starting ${dateText}, ${movers.join(', ')}.${budiNote}`;
}

export function filterLevelsByRange(
  levels: FuelPriceRecord[],
  preset: DateRangePreset,
  customStart?: string,
  customEnd?: string,
): FuelPriceRecord[] {
  if (levels.length === 0) return [];
  const latestDate = levels[levels.length - 1].date;

  if (preset === 'ALL') return levels;

  if (preset === 'CUSTOM') {
    const start = customStart || levels[0].date;
    const end = customEnd || latestDate;
    return levels.filter((row) => row.date >= start && row.date <= end);
  }

  const [y, m, d] = latestDate.split('-').map(Number);
  const cutoff = new Date(Date.UTC(y, m - 1, d));
  if (preset === '3M') cutoff.setUTCMonth(cutoff.getUTCMonth() - 3);
  if (preset === '1Y') cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
  if (preset === '3Y') cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 3);
  if (preset === '5Y') cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 5);

  const cutoffIso = cutoff.toISOString().slice(0, 10);
  return levels.filter((row) => row.date >= cutoffIso);
}

export interface SeriesStats {
  count: number;
  high: { value: number; date: string } | null;
  low: { value: number; date: string } | null;
  average: number | null;
  first: { value: number; date: string } | null;
  last: { value: number; date: string } | null;
  netChange: number | null;
  pctChange: number | null;
}

export function computeSeriesStats(levels: FuelPriceRecord[], key: SeriesKey): SeriesStats {
  const valid = levels
    .filter((row) => row[key] !== null)
    .map((row) => ({ date: row.date, value: row[key] as number }));

  if (valid.length === 0) {
    return {
      count: 0,
      high: null,
      low: null,
      average: null,
      first: null,
      last: null,
      netChange: null,
      pctChange: null,
    };
  }

  let high = valid[0];
  let low = valid[0];
  let sum = 0;

  for (const pt of valid) {
    sum += pt.value;
    if (pt.value > high.value) high = pt;
    if (pt.value < low.value) low = pt;
  }

  const first = valid[0];
  const last = valid[valid.length - 1];
  const netChange = Math.round((last.value - first.value) * 100) / 100;
  const pctChange = first.value > 0 ? ((last.value - first.value) / first.value) * 100 : null;

  return {
    count: valid.length,
    high,
    low,
    average: Math.round((sum / valid.length) * 100) / 100,
    first,
    last,
    netChange,
    pctChange,
  };
}

export interface PeriodComparisonResult {
  windowA: SeriesStats;
  windowB: SeriesStats;
  avgDiffRM: number | null;
  avgDiffPct: number | null;
  peakDiffRM: number | null;
}

export function compareTwoPeriods(
  levels: FuelPriceRecord[],
  key: SeriesKey,
  windowAStart: string,
  windowAEnd: string,
  windowBStart: string,
  windowBEnd: string,
): PeriodComparisonResult {
  const rowsA = levels.filter((r) => r.date >= windowAStart && r.date <= windowAEnd);
  const rowsB = levels.filter((r) => r.date >= windowBStart && r.date <= windowBEnd);
  const windowA = computeSeriesStats(rowsA, key);
  const windowB = computeSeriesStats(rowsB, key);

  const avgDiffRM =
    windowA.average !== null && windowB.average !== null
      ? Math.round((windowB.average - windowA.average) * 100) / 100
      : null;

  const avgDiffPct =
    avgDiffRM !== null && windowA.average !== null && windowA.average > 0
      ? (avgDiffRM / windowA.average) * 100
      : null;

  const peakDiffRM =
    windowA.high && windowB.high
      ? Math.round((windowB.high.value - windowA.high.value) * 100) / 100
      : null;

  return { windowA, windowB, avgDiffRM, avgDiffPct, peakDiffRM };
}

export interface CalculatorInput {
  tier: SeriesKey;
  inputMode: 'litres' | 'budget';
  period: 'weekly' | 'monthly';
  amount: number;
  efficiencyKmPerLitre: number | null;
  shockDeltaRM: number;
}

export interface CalculatorResult {
  effectiveRate: number;
  marketRate: number;
  monthlyLitres: number;
  weeklyLitres: number;
  subsidisedMonthlyLitres: number;
  overflowMonthlyLitres: number;
  weeklySpend: number;
  monthlySpend: number;
  annualSpend: number;
  monthlySubsidySavings: number;
  shockMonthlySpend: number;
  shockMonthlyDiff: number;
  estimatedMonthlyKm: number | null;
  quotaApplied: boolean;
}

export const BUDI95_MONTHLY_QUOTA_LITRES = 300;
const WEEKS_PER_MONTH = 52 / 12;

export function calculatePersonalFuelCost(
  input: CalculatorInput,
  latest: FuelPriceRecord,
): CalculatorResult | null {
  const selectedRate = latest[input.tier];
  if (selectedRate === null || input.amount <= 0 || Number.isNaN(input.amount)) {
    return null;
  }

  const isBudi95 = input.tier === 'ron95_budi95';
  const marketReference =
    input.tier === 'ron95_budi95' || input.tier === 'ron95_skps'
      ? latest.ron95 ?? selectedRate
      : input.tier === 'diesel_budi' || input.tier === 'diesel_skds'
        ? latest.diesel ?? selectedRate
        : selectedRate;

  let monthlyLitres: number;
  if (input.inputMode === 'litres') {
    monthlyLitres = input.period === 'weekly' ? input.amount * WEEKS_PER_MONTH : input.amount;
  } else {
    const monthlyBudget = input.period === 'weekly' ? input.amount * WEEKS_PER_MONTH : input.amount;
    if (isBudi95) {
      const maxQuotaCost = BUDI95_MONTHLY_QUOTA_LITRES * selectedRate;
      if (monthlyBudget <= maxQuotaCost) {
        monthlyLitres = monthlyBudget / selectedRate;
      } else {
        monthlyLitres =
          BUDI95_MONTHLY_QUOTA_LITRES + (monthlyBudget - maxQuotaCost) / marketReference;
      }
    } else {
      monthlyLitres = monthlyBudget / selectedRate;
    }
  }

  const subsidisedMonthlyLitres = isBudi95
    ? Math.min(monthlyLitres, BUDI95_MONTHLY_QUOTA_LITRES)
    : monthlyLitres;
  const overflowMonthlyLitres = isBudi95
    ? Math.max(0, monthlyLitres - BUDI95_MONTHLY_QUOTA_LITRES)
    : 0;

  const monthlySpend = isBudi95
    ? subsidisedMonthlyLitres * selectedRate + overflowMonthlyLitres * marketReference
    : monthlyLitres * selectedRate;

  const weeklyLitres = monthlyLitres / WEEKS_PER_MONTH;
  const weeklySpend = monthlySpend / WEEKS_PER_MONTH;
  const annualSpend = monthlySpend * 12;

  const marketMonthlySpend = monthlyLitres * marketReference;
  const monthlySubsidySavings = Math.max(0, marketMonthlySpend - monthlySpend);

  const shockedPrimary = Math.max(0.1, selectedRate + input.shockDeltaRM);
  const shockedMarket = Math.max(0.1, marketReference + input.shockDeltaRM);

  // Under BUDI95, targeted price stays fixed unless user tests a direct shock across tiers,
  // so we apply the shock to the floating market tier and show the exact resulting difference.
  const shockMonthlySpend = isBudi95
    ? subsidisedMonthlyLitres * selectedRate + overflowMonthlyLitres * shockedMarket
    : monthlyLitres * shockedPrimary;

  const shockMonthlyDiff = shockMonthlySpend - monthlySpend;
  const estimatedMonthlyKm =
    input.efficiencyKmPerLitre && input.efficiencyKmPerLitre > 0
      ? monthlyLitres * input.efficiencyKmPerLitre
      : null;

  return {
    effectiveRate: monthlySpend / monthlyLitres,
    marketRate: marketReference,
    monthlyLitres,
    weeklyLitres,
    subsidisedMonthlyLitres,
    overflowMonthlyLitres,
    weeklySpend,
    monthlySpend,
    annualSpend,
    monthlySubsidySavings,
    shockMonthlySpend,
    shockMonthlyDiff,
    estimatedMonthlyKm,
    quotaApplied: isBudi95,
  };
}

export function buildCsvDownload(levels: FuelPriceRecord[], activeSeries: SeriesKey[]): string {
  const headers = ['date', ...activeSeries];
  const lines = [
    '# Source: Official OpenDOSM Data Catalogue (https://api.data.gov.my/data-catalogue?id=fuelprice) via Ministry of Finance Malaysia',
    headers.join(','),
  ];

  for (const row of levels) {
    const cells = [
      row.date,
      ...activeSeries.map((key) => {
        const val = row[key];
        return val === null ? '' : val.toFixed(2);
      }),
    ];
    lines.push(cells.join(','));
  }

  return lines.join('\n');
}
