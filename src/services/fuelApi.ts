import type { FuelPriceRecord } from '../types/fuel';

export const FUEL_API_ENDPOINT = 'https://api.data.gov.my/data-catalogue?id=fuelprice';
export const CACHE_STORAGE_KEY = 'ringgit-liter-fuelprice-cache-v1';
export const CACHE_FRESH_TTL_MS = 30 * 60 * 1000;

interface CachedFuelPayload {
  fetchedAt: string;
  levels: FuelPriceRecord[];
  weeklyChanges: FuelPriceRecord[];
}

function roundTwo(value: unknown): number | null {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return null;
  }
  return Math.round(value * 100) / 100;
}

function normalizeRecord(raw: Record<string, unknown>): FuelPriceRecord | null {
  const date = typeof raw.date === 'string' ? raw.date.slice(0, 10) : '';
  const seriesType = raw.series_type === 'change_weekly' ? 'change_weekly' : raw.series_type === 'level' ? 'level' : null;
  if (!date || !seriesType) {
    return null;
  }

  return {
    date,
    series_type: seriesType,
    ron95: roundTwo(raw.ron95),
    ron95_budi95: roundTwo(raw.ron95_budi95),
    ron95_skps: roundTwo(raw.ron95_skps),
    ron97: roundTwo(raw.ron97),
    diesel: roundTwo(raw.diesel),
    diesel_eastmsia: roundTwo(raw.diesel_eastmsia),
    diesel_budi: roundTwo(raw.diesel_budi),
    diesel_skds: roundTwo(raw.diesel_skds),
  };
}

export function readCachedFuelData(): CachedFuelPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedFuelPayload;
    if (!Array.isArray(parsed.levels) || parsed.levels.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeCachedFuelData(payload: CachedFuelPayload): void {
  try {
    localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors in restricted browsing modes.
  }
}

export interface FetchFuelResult {
  levels: FuelPriceRecord[];
  weeklyChanges: FuelPriceRecord[];
  fetchedAt: string;
  source: 'live' | 'cached';
  warning?: string;
}

export async function fetchFuelPriceData(options?: {
  forceRefresh?: boolean;
  signal?: AbortSignal;
}): Promise<FetchFuelResult> {
  const cached = readCachedFuelData();
  const isFreshCache =
    cached !== null &&
    !options?.forceRefresh &&
    Date.now() - new Date(cached.fetchedAt).getTime() < CACHE_FRESH_TTL_MS;

  if (isFreshCache && cached) {
    return {
      levels: cached.levels,
      weeklyChanges: cached.weeklyChanges,
      fetchedAt: cached.fetchedAt,
      source: 'cached',
    };
  }

  try {
    const response = await fetch(FUEL_API_ENDPOINT, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: options?.signal,
    });

    if (!response.ok) {
      throw new Error(`OpenDOSM API responded with HTTP ${response.status}`);
    }

    const rawList = (await response.json()) as unknown;
    if (!Array.isArray(rawList)) {
      throw new Error('Unexpected response format from OpenDOSM fuelprice endpoint.');
    }

    const levels: FuelPriceRecord[] = [];
    const weeklyChanges: FuelPriceRecord[] = [];

    for (const item of rawList) {
      if (!item || typeof item !== 'object') continue;
      const normalized = normalizeRecord(item as Record<string, unknown>);
      if (!normalized) continue;
      if (normalized.series_type === 'level') {
        levels.push(normalized);
      } else {
        weeklyChanges.push(normalized);
      }
    }

    levels.sort((a, b) => a.date.localeCompare(b.date));
    weeklyChanges.sort((a, b) => a.date.localeCompare(b.date));

    if (levels.length === 0) {
      throw new Error('OpenDOSM returned zero fuel price level records.');
    }

    const fetchedAt = new Date().toISOString();
    writeCachedFuelData({ fetchedAt, levels, weeklyChanges });

    return {
      levels,
      weeklyChanges,
      fetchedAt,
      source: 'live',
    };
  } catch (err) {
    if (options?.signal?.aborted) {
      throw err;
    }

    const message = err instanceof Error ? err.message : 'Unable to reach api.data.gov.my.';

    if (cached) {
      return {
        levels: cached.levels,
        weeklyChanges: cached.weeklyChanges,
        fetchedAt: cached.fetchedAt,
        source: 'cached',
        warning: `Live OpenDOSM request failed (${message}). Showing your locally cached copy from ${new Date(
          cached.fetchedAt,
        ).toLocaleString('en-MY', { dateStyle: 'medium', timeStyle: 'short' })}.`,
      };
    }

    throw new Error(message);
  }
}
