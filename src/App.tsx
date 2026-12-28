import { useCallback, useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { FuelCalculator } from './components/FuelCalculator';
import { Header, type AppRoute } from './components/Header';
import { HistoricalExplorer } from './components/HistoricalExplorer';
import { HomePage } from './components/HomePage';
import { MarketIntelligence } from './components/MarketIntelligence';
import { MechanismAndData } from './components/MechanismAndData';
import { fetchFuelPriceData } from './services/fuelApi';
import type { DateRangePreset, FuelDataState, SeriesKey } from './types/fuel';
import { SERIES_MAP, buildWeeklySnapshot } from './utils/fuelAnalytics';

const DEFAULT_SERIES: SeriesKey[] = ['ron95', 'ron95_budi95', 'ron97', 'diesel'];

const ROUTE_META: Record<AppRoute, { title: string; description: string }> = {
  '/': {
    title: 'Fuel Intelligence | Malaysia’s Fuel Prices, Decoded',
    description:
      'Live weekly Malaysian RON95, BUDI95, RON97, and diesel prices from official OpenDOSM data, paired with historical analysis, oil market briefings, and a subsidy-aware fuel calculator.',
  },
  '/history': {
    title: '9-Year Fuel Price Archive | Fuel Intelligence Malaysia',
    description:
      'Explore every weekly Ministry of Finance fuel price release since 2017, inspect subsidy breaks vs. crude shocks, compare periods, and export CSV tables.',
  },
  '/calculator': {
    title: 'BUDI95 & Fuel Cost Calculator | Fuel Intelligence Malaysia',
    description:
      'Calculate weekly, monthly, and annual Malaysian fuel spend across all 8 official tiers with the 300 L BUDI95 monthly quota and market shock stress tests.',
  },
  '/insights': {
    title: 'Oil Market & Policy Briefings | Fuel Intelligence Malaysia',
    description:
      'Verified World Bank, IEA, and Ministry of Finance briefings decoding why Malaysian fuel prices move across global oil shocks and domestic subsidy reforms.',
  },
  '/about': {
    title: 'APM Pricing Mechanism & OpenDOSM Data | Fuel Intelligence',
    description:
      'How Malaysia computes weekly fuel ceilings under the Automatic Pricing Mechanism (APM) using Singapore MOPS benchmarks and live OpenDOSM records.',
  },
};

function normalizePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/history' ||
    clean === '/insights' ||
    clean === '/calculator' ||
    clean === '/about'
  ) {
    return clean;
  }
  return '/';
}

function parseUrlParams(search: string): {
  preset: DateRangePreset;
  from: string;
  to: string;
  series: SeriesKey[];
} {
  const params = new URLSearchParams(search);
  const rawPreset = params.get('preset');
  const from = params.get('from') ?? '';
  const to = params.get('to') ?? '';
  const rawSeries = params.get('series');

  const validPresets: DateRangePreset[] = ['3M', '1Y', '3Y', '5Y', 'ALL', 'CUSTOM'];
  const preset: DateRangePreset =
    rawPreset && validPresets.includes(rawPreset as DateRangePreset)
      ? (rawPreset as DateRangePreset)
      : from && to
        ? 'CUSTOM'
        : '3Y';

  const parsedSeries = rawSeries
    ? rawSeries.split(',').filter((k): k is SeriesKey => k in SERIES_MAP)
    : [];

  return {
    preset,
    from,
    to,
    series: parsedSeries.length > 0 ? parsedSeries : DEFAULT_SERIES,
  };
}

export function App() {
  const initialParams = useMemo(
    () => (typeof window !== 'undefined' ? parseUrlParams(window.location.search) : parseUrlParams('')),
    [],
  );

  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );

  const [dataState, setDataState] = useState<FuelDataState>({
    status: 'loading',
    levels: [],
    weeklyChanges: [],
    lastFetchedAt: null,
    errorMessage: null,
    warning: null,
  });

  const [preset, setPreset] = useState<DateRangePreset>(initialParams.preset);
  const [customStart, setCustomStart] = useState<string>(initialParams.from);
  const [customEnd, setCustomEnd] = useState<string>(initialParams.to);
  const [activeSeries, setActiveSeries] = useState<SeriesKey[]>(initialParams.series);

  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      const nextRoute = normalizePath(window.location.pathname);
      setRoute(nextRoute);
      if (nextRoute === '/history') {
        const parsed = parseUrlParams(window.location.search);
        setPreset(parsed.preset);
        setCustomStart(parsed.from);
        setCustomEnd(parsed.to);
        setActiveSeries(parsed.series);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, search = '') => {
    const targetUrl = search ? `${nextRoute}?${search}` : nextRoute;
    if (window.location.pathname + window.location.search !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const loadData = useCallback(async (forceRefresh = false, signal?: AbortSignal) => {
    setDataState((prev) => ({
      ...prev,
      status: 'loading',
      errorMessage: null,
    }));
    try {
      const result = await fetchFuelPriceData({ forceRefresh, signal });
      setDataState({
        status: result.source,
        levels: result.levels,
        weeklyChanges: result.weeklyChanges,
        lastFetchedAt: result.fetchedAt,
        errorMessage: null,
        warning: result.warning ?? null,
      });
    } catch (err) {
      if (signal?.aborted) return;
      const msg = err instanceof Error ? err.message : 'Unable to reach official OpenDOSM API.';
      setDataState((prev) => ({
        ...prev,
        status: 'error',
        errorMessage: msg,
        warning: null,
      }));
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadData(false, controller.signal);
    return () => controller.abort();
  }, [loadData]);

  const snapshot = useMemo(
    () => buildWeeklySnapshot(dataState.levels, dataState.weeklyChanges),
    [dataState.levels, dataState.weeklyChanges],
  );

  const latestRecord =
    dataState.levels.length > 0 ? dataState.levels[dataState.levels.length - 1] : null;

  const handleToggleSeries = (key: SeriesKey) => {
    setActiveSeries((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== key);
      }
      return [...prev, key];
    });
  };

  const handleApplyEra = (start: string, end: string, series: SeriesKey[]) => {
    setPreset('CUSTOM');
    setCustomStart(start);
    setCustomEnd(end);
    setActiveSeries(series);
  };

  const handleJumpToChartWindow = (start: string, end: string, series: SeriesKey[]) => {
    handleApplyEra(start, end, series);
    const params = new URLSearchParams({
      preset: 'CUSTOM',
      from: start,
      to: end,
      series: series.join(','),
    });
    navigate('/history', params.toString());
  };

  return (
    <>
      <Header currentRoute={route} onNavigate={(next) => navigate(next)} />

      <main id="main-content">
        {route === '/' && (
          <HomePage
            status={dataState.status}
            levels={dataState.levels}
            snapshot={snapshot}
            errorMessage={dataState.errorMessage}
            warning={dataState.warning}
            onRetry={() => void loadData(true)}
            onNavigate={(next) => navigate(next)}
          />
        )}

        {route === '/history' && (
          <HistoricalExplorer
            status={dataState.status}
            errorMessage={dataState.errorMessage}
            warning={dataState.warning}
            onRetry={() => void loadData(true)}
            levels={dataState.levels}
            preset={preset}
            customStart={customStart}
            customEnd={customEnd}
            activeSeries={activeSeries}
            onPresetChange={(next) => {
              setPreset(next);
              if (next !== 'CUSTOM') {
                setCustomStart('');
                setCustomEnd('');
              }
            }}
            onCustomDatesChange={(start, end) => {
              setPreset('CUSTOM');
              setCustomStart(start);
              setCustomEnd(end);
            }}
            onApplyEra={handleApplyEra}
            onToggleSeries={handleToggleSeries}
          />
        )}

        {route === '/insights' && (
          <MarketIntelligence
            onInspectBriefingOnChart={handleJumpToChartWindow}
            onNavigate={(next) => navigate(next)}
          />
        )}

        {route === '/calculator' && (
          <FuelCalculator
            status={dataState.status}
            errorMessage={dataState.errorMessage}
            warning={dataState.warning}
            onRetry={() => void loadData(true)}
            latestRecord={latestRecord}
          />
        )}

        {route === '/about' && (
          <MechanismAndData
            status={dataState.status}
            levels={dataState.levels}
            lastFetchedAt={dataState.lastFetchedAt}
            warning={dataState.warning}
            onRefresh={() => void loadData(true)}
          />
        )}
      </main>

      <Footer onNavigate={(next) => navigate(next)} />
    </>
  );
}

export default App;
