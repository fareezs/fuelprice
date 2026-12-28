import { useEffect, useMemo, useRef, useState } from 'react';
import type { DataSourceStatus, FuelPriceRecord, SeriesKey } from '../types/fuel';
import {
  SERIES_MAP,
  filterLevelsByRange,
  formatDeltaSen,
  formatDisplayDate,
  formatEffectiveWindow,
  type WeeklySnapshot,
} from '../utils/fuelAnalytics';
import type { AppRoute } from './Header';

interface HomePageProps {
  status: DataSourceStatus;
  levels: FuelPriceRecord[];
  snapshot: WeeklySnapshot | null;
  errorMessage: string | null;
  warning: string | null;
  onRetry: () => void;
  onNavigate: (route: AppRoute) => void;
}

const CORE_KEYS: SeriesKey[] = ['ron95_budi95', 'ron95', 'ron97', 'diesel', 'diesel_budi'];
const EXTRA_KEYS: SeriesKey[] = ['ron95_skps', 'diesel_eastmsia', 'diesel_skds'];
const PREVIEW_SERIES: SeriesKey[] = ['diesel', 'ron97', 'ron95', 'ron95_budi95'];

export function HomePage({
  status,
  levels,
  snapshot,
  errorMessage,
  warning,
  onRetry,
  onNavigate,
}: HomePageProps) {
  const [showAllTiers, setShowAllTiers] = useState(false);
  const chartWrapRef = useRef<HTMLDivElement>(null);
  const [chartWidth, setChartWidth] = useState(960);

  useEffect(() => {
    const el = chartWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const next = Math.max(280, Math.round(entries[0]?.contentRect.width ?? 960));
      setChartWidth(next);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const visibleKeys = showAllTiers ? [...CORE_KEYS, ...EXTRA_KEYS] : CORE_KEYS;
  const previewRows = useMemo(() => filterLevelsByRange(levels, '3Y'), [levels]);

  const previewChart = useMemo(() => {
    const w = chartWidth;
    const isNarrow = w < 540;
    const h = isNarrow ? 210 : 260;
    const padL = isNarrow ? 46 : 58;
    const padR = isNarrow ? 14 : 112;
    const padT = 16;
    const padB = 30;
    const plotW = Math.max(120, w - padL - padR);
    const plotH = h - padT - padB;

    if (previewRows.length < 2) {
      return { w, h, padL, padR, padT, padB, isNarrow, ticks: [], paths: [], xLabels: [], endLabels: [] };
    }

    let minVal = Infinity;
    let maxVal = -Infinity;
    for (const row of previewRows) {
      for (const key of PREVIEW_SERIES) {
        const v = row[key];
        if (v !== null) {
          if (v < minVal) minVal = v;
          if (v > maxVal) maxVal = v;
        }
      }
    }
    const yMin = Math.max(0, Math.floor((minVal - 0.25) * 2) / 2);
    const yMax = Math.ceil((maxVal + 0.35) * 2) / 2;
    const span = yMax - yMin || 1;
    const step = span > 4 ? 1 : 0.5;
    const ticks: number[] = [];
    for (let v = yMin; v <= yMax + 0.001; v += step) {
      ticks.push(Math.round(v * 100) / 100);
    }

    const xAt = (i: number) => padL + (i / (previewRows.length - 1)) * plotW;
    const yAt = (v: number) => padT + plotH - ((v - yMin) / span) * plotH;

    const paths = PREVIEW_SERIES.map((key) => {
      const segs: string[] = [];
      let cur: string[] = [];
      previewRows.forEach((row, i) => {
        const v = row[key];
        if (v === null) {
          if (cur.length) {
            segs.push(cur.join(' '));
            cur = [];
          }
          return;
        }
        cur.push(`${cur.length === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`);
      });
      if (cur.length) segs.push(cur.join(' '));
      return { key, d: segs.join(' ') };
    });

    const latestRow = previewRows[previewRows.length - 1];
    const rawEnds = PREVIEW_SERIES.map((key) => {
      const val = latestRow[key];
      return val !== null ? { key, val, y: yAt(val) } : null;
    })
      .filter((item): item is { key: SeriesKey; val: number; y: number } => item !== null)
      .sort((a, b) => a.y - b.y);

    // Prevent right-edge direct label overlaps
    const endLabels = rawEnds.map((item) => ({ ...item }));
    for (let i = 1; i < endLabels.length; i++) {
      if (endLabels[i].y - endLabels[i - 1].y < 16) {
        endLabels[i].y = endLabels[i - 1].y + 16;
      }
    }

    const xIndices = isNarrow
      ? [0, Math.floor(previewRows.length / 2), previewRows.length - 1]
      : [
          0,
          Math.floor(previewRows.length * 0.33),
          Math.floor(previewRows.length * 0.66),
          previewRows.length - 1,
        ];

    const xLabels = Array.from(new Set(xIndices)).map((idx) => ({
      x: xAt(idx),
      label: formatDisplayDate(previewRows[idx].date),
      anchor: idx === 0 ? 'start' : idx === previewRows.length - 1 ? 'end' : 'middle',
    }));

    return {
      w,
      h,
      padL,
      padR,
      padT,
      padB,
      isNarrow,
      ticks: ticks.map((val) => ({ val, y: yAt(val) })),
      paths,
      xLabels,
      endLabels,
    };
  }, [previewRows, chartWidth]);

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <>
      <section className="poster-hero" aria-labelledby="hero-heading">
        <img
          src="/images/hero-kl-night.jpg"
          alt=""
          width={1600}
          height={757}
          fetchPriority="high"
          className="poster-hero__bg"
        />
        <div className="poster-hero__scrim" aria-hidden="true" />

        <div className="container poster-hero__content">
          <div className="poster-hero__stage">
            <div className="poster-hero__headline-wrap">
              <h1 id="hero-heading" className="poster-hero__giant">
                Fuel prices
              </h1>
            </div>

            <div className="poster-hero__left">
              <p className="poster-hero__sub">Malaysia’s weekly rates, decoded.</p>
              <p className="poster-hero__line">
                Live Ministry of Finance prices, without the noise.
              </p>

              <div className="poster-hero__cta-row">
                <a
                  href="/history"
                  className="btn btn--primary"
                  onClick={(e) => handleNav(e, '/history')}
                >
                  Explore 9-year prices
                </a>
                <a
                  href="/calculator"
                  className="poster-hero__text-link"
                  onClick={(e) => handleNav(e, '/calculator')}
                >
                  Calculate spend
                </a>
              </div>
            </div>

            <div className="poster-hero__nozzle-wrap">
              <img
                src="/images/fuel-nozzle.webp"
                alt="Green fuel dispenser nozzle with a golden drop of petrol"
                width={1200}
                height={992}
                fetchPriority="high"
                className="poster-hero__nozzle"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="price-cards-band" aria-labelledby="live-rates-heading">
        <div className="container">
          <div className="price-cards-band__head">
            <div>
              <h2 id="live-rates-heading">This week at Malaysian pumps</h2>
              <p className="price-cards-band__sub" role="status" aria-live="polite">
                {snapshot
                  ? `Official Ministry of Finance release effective ${formatEffectiveWindow(
                      snapshot.latestDate,
                    )} (${status === 'cached' ? 'cached snapshot' : 'live OpenDOSM API'})`
                  : status === 'loading'
                    ? 'Syncing live rates from OpenDOSM…'
                    : 'Unable to reach OpenDOSM feed'}
              </p>
            </div>

            <button
              type="button"
              className="btn btn--secondary btn--compact"
              onClick={() => setShowAllTiers((prev) => !prev)}
              aria-expanded={showAllTiers}
              disabled={!snapshot}
            >
              {showAllTiers ? 'Show 5 core tiers' : 'Show all 8 official tiers'}
            </button>
          </div>

          {warning && (
            <div className="cache-warning-banner" role="status">
              <span>{warning}</span>
              <button type="button" className="btn btn--secondary btn--compact" onClick={onRetry}>
                Retry live feed
              </button>
            </div>
          )}

          {status === 'loading' && !snapshot ? (
            <div className="stripe-cards-grid" aria-busy="true">
              {CORE_KEYS.map((key) => (
                <div key={key} className="stripe-price-card">
                  <span className="skeleton-bar skeleton-bar--light" />
                  <span className="skeleton-bar skeleton-bar--light skeleton-bar--tall" />
                  <span className="skeleton-bar skeleton-bar--light skeleton-bar--short" />
                </div>
              ))}
            </div>
          ) : status === 'error' && !snapshot ? (
            <div className="state-panel state-panel--error" role="alert">
              <p>Live OpenDOSM data could not be loaded.</p>
              <p>{errorMessage || 'Unable to reach api.data.gov.my.'}</p>
              <button type="button" className="btn btn--primary btn--compact" onClick={onRetry}>
                Retry feed
              </button>
            </div>
          ) : snapshot ? (
            <div className="stripe-cards-grid">
              {visibleKeys.map((key) => {
                const meta = SERIES_MAP[key];
                const item = snapshot.items[key];
                const isFeatured = key === 'ron95_budi95';
                const deltaClass =
                  item.delta !== null && item.delta > 0
                    ? 'stripe-price-card__delta--up'
                    : item.delta !== null && item.delta < 0
                      ? 'stripe-price-card__delta--down'
                      : 'stripe-price-card__delta--flat';

                return (
                  <article
                    key={key}
                    className={`stripe-price-card ${
                      isFeatured ? 'stripe-price-card--featured' : ''
                    }`}
                  >
                    <div className="stripe-price-card__top">
                      <span className="stripe-price-card__name">{meta.shortLabel}</span>
                      <span className={`stripe-price-card__delta num ${deltaClass}`}>
                        {formatDeltaSen(item.delta)}
                      </span>
                    </div>

                    <p className="stripe-price-card__price num">
                      {item.current !== null ? (
                        <>
                          <span className="price-currency">RM</span>
                          <span className="price-digits">{item.current.toFixed(2)}</span>
                          <span className="price-unit">/L</span>
                        </>
                      ) : (
                        <span className="price-inactive">Not active</span>
                      )}
                    </p>

                    <p className="stripe-price-card__meta">
                      {isFeatured ? 'Citizen cap · 300 L/mo' : 'per litre'}
                    </p>
                  </article>
                );
              })}
            </div>
          ) : null}
        </div>
      </section>

      <section className="home-preview" aria-labelledby="trend-preview-heading">
        <div className="container">
          <div className="home-preview__top">
            <h2 id="trend-preview-heading">Three years at a glance</h2>
            <div className="home-preview__summary">
              <p>
                {snapshot
                  ? snapshot.editorialSummary
                  : 'Inspect how targeted subsidies and international oil shocks moved Malaysian fuel prices.'}
              </p>
              <div>
                <a
                  href="/history"
                  className="btn btn--primary btn--compact"
                  onClick={(e) => handleNav(e, '/history')}
                >
                  Open full explorer
                </a>
              </div>
            </div>
          </div>

          <div className="home-preview__chart-box">
            <div className="home-preview__chart-meta">
              <span>Weekly retail prices in RM per litre (latest 3 years)</span>
              <div className="home-preview__legend">
                {PREVIEW_SERIES.map((key) => (
                  <span key={key} className="chart-readout__item">
                    <span
                      className="series-chip__swatch"
                      style={{ backgroundColor: SERIES_MAP[key].colorVar }}
                      aria-hidden="true"
                    />
                    <span>{SERIES_MAP[key].shortLabel}</span>
                  </span>
                ))}
              </div>
            </div>

            <div ref={chartWrapRef} className="chart-svg-frame">
              {previewChart.paths.length > 0 ? (
                <svg
                  className="chart-svg"
                  viewBox={`0 0 ${previewChart.w} ${previewChart.h}`}
                  width={previewChart.w}
                  height={previewChart.h}
                  role="img"
                  aria-label="Three-year trend preview of Malaysian RON95, BUDI95, RON97, and diesel prices"
                >
                  {previewChart.ticks.map((t) => (
                    <g key={t.val}>
                      <line
                        x1={previewChart.padL}
                        x2={previewChart.w - previewChart.padR}
                        y1={t.y}
                        y2={t.y}
                        className="chart-gridline"
                      />
                      <text
                        x={previewChart.padL - 8}
                        y={t.y + 4}
                        textAnchor="end"
                        className="chart-axis-text num"
                      >
                        RM {t.val.toFixed(2)}
                      </text>
                    </g>
                  ))}

                  {previewChart.paths.map((p) => (
                    <path
                      key={p.key}
                      d={p.d}
                      fill="none"
                      stroke={SERIES_MAP[p.key].colorVar}
                      strokeWidth="2.4"
                      strokeDasharray={SERIES_MAP[p.key].strokeDash}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  ))}

                  {!previewChart.isNarrow &&
                    previewChart.endLabels.map((lbl) => (
                      <text
                        key={lbl.key}
                        x={previewChart.w - previewChart.padR + 10}
                        y={lbl.y + 4}
                        fill={SERIES_MAP[lbl.key].colorVar}
                        className="chart-end-label num"
                      >
                        {SERIES_MAP[lbl.key].shortLabel.replace(' Market', '')} {lbl.val.toFixed(2)}
                      </text>
                    ))}

                  {previewChart.xLabels.map((lbl) => (
                    <text
                      key={lbl.label}
                      x={lbl.x}
                      y={previewChart.h - 6}
                      textAnchor={lbl.anchor as 'start' | 'middle' | 'end'}
                      className="chart-axis-text num"
                    >
                      {lbl.label}
                    </text>
                  ))}
                </svg>
              ) : (
                <div className="chart-skeleton-box" aria-busy="true">
                  <span className="skeleton-bar skeleton-bar--light" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="home-routes" aria-label="Explore Fuel Intelligence sections">
        <div className="container">
          <div className="home-routes__grid">
            <div className="route-block">
              <h3>Historical explorer</h3>
              <p className="route-block__desc">
                Inspect all{' '}
                {levels.length > 0 ? levels.length.toLocaleString('en-MY') : '490+'} weekly releases
                since 2017, compare two time windows, and download filtered CSV tables.
              </p>
              <a
                href="/history"
                className="route-block__link"
                onClick={(e) => handleNav(e, '/history')}
              >
                Go to historical explorer
              </a>
            </div>

            <div className="route-block">
              <h3>Market insights</h3>
              <p className="route-block__desc">
                Separate domestic subsidy reforms from global oil shocks with verified World Bank,
                IEA, and MOF briefings.
              </p>
              <a
                href="/insights"
                className="route-block__link"
                onClick={(e) => handleNav(e, '/insights')}
              >
                Read market insights
              </a>
            </div>

            <div className="route-block">
              <h3>Fuel cost calculator</h3>
              <p className="route-block__desc">
                Estimate weekly, monthly, and annual spend across all eight official tiers with the
                300-litre BUDI95 cap.
              </p>
              <a
                href="/calculator"
                className="route-block__link"
                onClick={(e) => handleNav(e, '/calculator')}
              >
                Open cost calculator
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
