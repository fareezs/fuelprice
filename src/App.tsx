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

function parseInitialUrlParams(): {
  preset: DateRangePreset;
  from: string;
  to: string;
  series: SeriesKey[];
} {
  if (typeof window === 'undefined') {
    return { preset: '3Y', from: '', to: '', series: DEFAULT_SERIES };
  }
  const params = new URLSearchParams(window.location.search);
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
  const initialParams = useMemo(() => parseInitialUrlParams(), []);

  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );

  const [dataState, setDataState] = useState<FuelDataState>({
    status: 'loading',
    levels: [],
    weeklyChanges: [],
    lastFetchedAt: null,
    errorMessage: null,
  });

  const [preset, setPreset] = useState<DateRangePreset>(initialParams.preset);
  const [customStart, setCustomStart] = useState<string>(initialParams.from);
  const [customEnd, setCustomEnd] = useState<string>(initialParams.to);
  const [activeSeries, setActiveSeries] = useState<SeriesKey[]>(initialParams.series);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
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
      });
    } catch (err) {
      if (signal?.aborted) return;
      const msg = err instanceof Error ? err.message : 'Unable to reach official OpenDOSM API.';
      setDataState((prev) => ({
        ...prev,
        status: 'error',
        errorMessage: msg,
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

  const handleJumpToChartWindow = (start: string, end: string, series: SeriesKey[]) => {
    setPreset('CUSTOM');
    setCustomStart(start);
    setCustomEnd(end);
    setActiveSeries(series);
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
            onRetry={() => void loadData(true)}
            onNavigate={(next) => navigate(next)}
          />
        )}

        {route === '/history' && (
          <HistoricalExplorer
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
            onToggleSeries={handleToggleSeries}
          />
        )}

        {route === '/insights' && (
          <MarketIntelligence onInspectBriefingOnChart={handleJumpToChartWindow} />
        )}

        {route === '/calculator' && <FuelCalculator latestRecord={latestRecord} />}

        {route === '/about' && (
          <MechanismAndData
            status={dataState.status}
            levels={dataState.levels}
            lastFetchedAt={dataState.lastFetchedAt}
            onRefresh={() => void loadData(true)}
          />
        )}
      </main>

      <Footer onNavigate={(next) => navigate(next)} />
    </>
  );
}

export default App;
