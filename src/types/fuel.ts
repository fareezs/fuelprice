export type SeriesKey =
  | 'ron95'
  | 'ron95_budi95'
  | 'ron95_skps'
  | 'ron97'
  | 'diesel'
  | 'diesel_eastmsia'
  | 'diesel_budi'
  | 'diesel_skds';

export interface FuelPriceRecord {
  date: string;
  series_type: 'level' | 'change_weekly';
  ron95: number | null;
  ron95_budi95: number | null;
  ron95_skps: number | null;
  ron97: number | null;
  diesel: number | null;
  diesel_eastmsia: number | null;
  diesel_budi: number | null;
  diesel_skds: number | null;
}

export interface SeriesMeta {
  key: SeriesKey;
  label: string;
  shortLabel: string;
  category: 'petrol' | 'diesel';
  tierType: 'market' | 'targeted-subsidy' | 'commercial-subsidy';
  description: string;
  colorVar: string;
  strokeDash?: string;
}

export type DateRangePreset = '3M' | '1Y' | '3Y' | '5Y' | 'ALL' | 'CUSTOM';

export type EvidenceType =
  | 'Direct Policy Impact'
  | 'Plausible Market Mechanism'
  | 'Coincident Global Event';

export type BriefingCategory = 'Global Oil Shock' | 'Domestic Policy' | 'Supply and Demand';

export interface MarketBriefing {
  id: string;
  headline: string;
  publication: string;
  publishedDate: string;
  url: string;
  category: BriefingCategory;
  evidenceType: EvidenceType;
  summary: string;
  globalCrudeEffect: string;
  malaysiaRetailImpact: string;
  chartRange: {
    start: string;
    end: string;
    focusDate: string;
    series: SeriesKey[];
  };
}

export interface PolicyMilestone {
  id: string;
  date: string;
  shortTitle: string;
  title: string;
  kind: 'policy' | 'market';
  description: string;
  primarySeries: SeriesKey;
}

export interface PricingEra {
  id: string;
  yearsLabel: string;
  title: string;
  startDate: string;
  endDate: string;
  summary: string;
  keyMechanism: string;
  highlightMetricLabel: string;
  focusSeries: SeriesKey[];
}

export type DataSourceStatus = 'loading' | 'live' | 'cached' | 'error';

export interface FuelDataState {
  status: DataSourceStatus;
  levels: FuelPriceRecord[];
  weeklyChanges: FuelPriceRecord[];
  lastFetchedAt: string | null;
  errorMessage: string | null;
  warning: string | null;
}
