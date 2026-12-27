import { useCallback, useEffect, useMemo, useState } from 'react';
import { EraScrubber } from './components/EraScrubber';
import { Footer } from './components/Footer';
import { FuelCalculator } from './components/FuelCalculator';
import { Header } from './components/Header';
import { HeroOverview } from './components/HeroOverview';
import { HistoricalExplorer } from './components/HistoricalExplorer';
import { MarketIntelligence } from './components/MarketIntelligence';
import { MechanismAndData } from './components/MechanismAndData';
import { fetchFuelPriceData } from './services/fuelApi';
import type { DateRangePreset, FuelDataState, SeriesKey } from './types/fuel';
import { SERIES_MAP, buildWeeklySnapshot } from './utils/fuelAnalytics';

const DEFAULT_SERIES: SeriesKey[] = ['ron95', 'ron95_budi95', 'ron97', 'diesel'];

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
    ? rawSeries
        .split(',')
        .filter((k): k is SeriesKey => k in SERIES_MAP)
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

  const [dataState, setDataState] = useState<FuelDataState>({
    status: 'loading',
    levels: [],
    weeklyChanges: [],
    lastFetchedAt: null,
    errorMessage: null,
  });
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  const [preset, setPreset] = useState<DateRangePreset>(initialParams.preset);
  const [customStart, setCustomStart] = useState<string>(initialParams.from);
  const [customEnd, setCustomEnd] = useState<string>(initialParams.to);
  const [activeSeries, setActiveSeries] = useState<SeriesKey[]>(initialParams.series);

  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.dataset.mode === 'dark') {
      return 'dark';
    }
    return 'light';
  });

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
      setWarningMessage(result.warning ?? null);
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

  const handleToggleTheme = () => {
    const next = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    document.documentElement.dataset.mode = next;
    try {
      localStorage.setItem('rl-theme-mode', next);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  };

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
    const el = document.getElementById('history');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Header
        status={dataState.status}
        latestDate={snapshot?.latestDate ?? null}
        lastFetchedAt={dataState.lastFetchedAt}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        onRefresh={() => void loadData(true)}
      />

      <main id="main-content">
        <HeroOverview
          status={dataState.status}
          snapshot={snapshot}
          warningMessage={warningMessage}
          errorMessage={dataState.errorMessage}
          onRetry={() => void loadData(true)}
        />

        <div className="organic-contour organic-contour--from-hedge" aria-hidden="true">
          <svg viewBox="0 0 1440 28" preserveAspectRatio="none" width="1440" height="28">
            <path
              d="M0,0 L1440,0 L1440,10 C1120,28 740,2 380,18 C180,26 70,12 0,16 Z"
              fill="var(--color-hedge)"
            />
          </svg>
        </div>

        <EraScrubber levels={dataState.levels} onInspectEra={handleJumpToChartWindow} />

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

        <MarketIntelligence onInspectBriefingOnChart={handleJumpToChartWindow} />

        <FuelCalculator latestRecord={latestRecord} />

        <MechanismAndData
          status={dataState.status}
          levels={dataState.levels}
          lastFetchedAt={dataState.lastFetchedAt}
          onRefresh={() => void loadData(true)}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;
