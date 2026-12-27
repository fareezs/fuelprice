import { useState } from 'react';
import type { DataSourceStatus, SeriesKey } from '../types/fuel';
import {
  SERIES_MAP,
  formatDeltaSen,
  formatDisplayDate,
  formatRM,
  type WeeklySnapshot,
} from '../utils/fuelAnalytics';

interface HeroOverviewProps {
  status: DataSourceStatus;
  snapshot: WeeklySnapshot | null;
  warningMessage: string | null;
  errorMessage: string | null;
  onRetry: () => void;
}

const CORE_KEYS: SeriesKey[] = [
  'ron95_budi95',
  'ron95',
  'ron97',
  'diesel',
  'diesel_budi',
];

const EXTRA_KEYS: SeriesKey[] = ['ron95_skps', 'diesel_eastmsia', 'diesel_skds'];

export function HeroOverview({
  status,
  snapshot,
  warningMessage,
  errorMessage,
  onRetry,
}: HeroOverviewProps) {
  const [showExtraTiers, setShowExtraTiers] = useState(false);

  const feedLabel =
    status === 'live' && snapshot
      ? `Live MOF release: ${formatDisplayDate(snapshot.latestDate)}`
      : status === 'cached' && snapshot
        ? `Cached OpenDOSM snapshot: ${formatDisplayDate(snapshot.latestDate)}`
        : status === 'loading'
          ? 'Syncing official OpenDOSM feed…'
          : 'OpenDOSM feed unavailable';

  return (
    <section id="overview" className="hero surface-petrol" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero__top">
          <div className="hero__copy">
            <h1 id="hero-heading">Malaysia’s fuel prices, decoded.</h1>

            <p className="lead hero__lead">
              Track weekly Malaysian pump prices and the forces behind energy costs.
            </p>

            <div className="hero__actions">
              <a href="#history" className="btn btn--primary">
                Explore price history
              </a>
              <a href="#calculator" className="btn btn--secondary">
                Calculate spend
              </a>
            </div>

            <div className="hero__status-line" role="status" aria-live="polite">
              <span>{feedLabel}</span>
              <span>Source: Ministry of Finance via data.gov.my</span>
            </div>
          </div>

          <figure className="hero__media">
            <img
              src="/images/hero-refinery-bluehour.jpg"
              alt="Coastal oil refinery storage tanks and tanker illuminated at blue hour across calm water"
              width={1280}
              height={800}
              fetchPriority="high"
              className="hero__img"
            />
            <figcaption className="hero__caption">
              Refined petroleum benchmarks (MOPS) and fiscal policy set Malaysia’s weekly pump
              prices.
            </figcaption>
          </figure>
        </div>

        <div className="live-strip" aria-label="Latest weekly official fuel prices">
          {status === 'loading' && !snapshot ? (
            <div className="live-strip__grid" aria-busy="true" aria-label="Loading weekly prices">
              {CORE_KEYS.map((key) => (
                <div key={key} className="live-strip__cell">
                  <span className="skeleton-bar" />
                  <span className="skeleton-bar skeleton-bar--price" />
                  <span className="skeleton-bar" />
                </div>
              ))}
            </div>
          ) : status === 'error' && !snapshot ? (
            <div className="state-panel state-panel--on-petrol state-panel--error" role="alert">
              <p className="live-strip__label">Live OpenDOSM data could not be loaded</p>
              <p>
                {errorMessage ||
                  'Unable to reach api.data.gov.my and no locally cached snapshot exists in this browser.'}
              </p>
              <button type="button" className="btn btn--primary btn--compact" onClick={onRetry}>
                Retry official feed
              </button>
            </div>
          ) : snapshot ? (
            <>
              <div className="live-strip__grid">
                {CORE_KEYS.map((key) => {
                  const meta = SERIES_MAP[key];
                  const item = snapshot.items[key];
                  const isBudi = key === 'ron95_budi95';
                  const deltaClass =
                    item.delta !== null && item.delta > 0
                      ? 'live-strip__delta--up'
                      : item.delta !== null && item.delta < 0
                        ? 'live-strip__delta--down'
                        : '';

                  return (
                    <div key={key} className="live-strip__cell">
                      <span className="live-strip__label">{meta.shortLabel}</span>
                      <span
                        className={`live-strip__price num ${
                          isBudi ? 'live-strip__price--accent' : ''
                        }`}
                      >
                        {formatRM(item.current)}
                      </span>
                      <span className={`live-strip__delta ${deltaClass}`}>
                        {formatDeltaSen(item.delta)} vs prior week
                      </span>
                    </div>
                  );
                })}
              </div>

              {showExtraTiers && (
                <div className="live-strip__extra" aria-label="Additional official subsidy and regional tiers">
                  {EXTRA_KEYS.map((key) => {
                    const meta = SERIES_MAP[key];
                    const item = snapshot.items[key];
                    const deltaClass =
                      item.delta !== null && item.delta > 0
                        ? 'live-strip__delta--up'
                        : item.delta !== null && item.delta < 0
                          ? 'live-strip__delta--down'
                          : '';

                    return (
                      <div key={key} className="live-strip__cell">
                        <span className="live-strip__label">{meta.label}</span>
                        <span className="live-strip__price num">{formatRM(item.current)}</span>
                        <span className={`live-strip__delta ${deltaClass}`}>
                          {formatDeltaSen(item.delta)} vs prior week
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="live-strip__foot">
                <span>
                  {snapshot.editorialSummary}
                  {warningMessage ? ` ${warningMessage}` : ''}
                </span>
                <div className="live-strip__foot-actions">
                  <button
                    type="button"
                    className="btn btn--secondary btn--compact"
                    onClick={() => setShowExtraTiers((prev) => !prev)}
                    aria-expanded={showExtraTiers}
                  >
                    {showExtraTiers ? 'Hide regional & commercial tiers' : 'All 8 official tiers'}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="state-panel state-panel--on-petrol">
              <p>No fuel price records were returned by OpenDOSM.</p>
              <button type="button" className="btn btn--primary btn--compact" onClick={onRetry}>
                Reload dataset
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
