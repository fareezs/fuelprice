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

const MOTORIST_KEYS: SeriesKey[] = [
  'ron95_budi95',
  'ron95',
  'ron97',
  'diesel',
  'diesel_budi',
];

const ALL_KEYS: SeriesKey[] = [
  'ron95_budi95',
  'ron95',
  'ron95_skps',
  'ron97',
  'diesel',
  'diesel_eastmsia',
  'diesel_budi',
  'diesel_skds',
];

export function HeroOverview({
  status,
  snapshot,
  warningMessage,
  errorMessage,
  onRetry,
}: HeroOverviewProps) {
  const [showAllTiers, setShowAllTiers] = useState(false);
  const visibleKeys = showAllTiers ? ALL_KEYS : MOTORIST_KEYS;

  return (
    <section id="overview" className="hero surface-hedge" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-heading">Malaysia’s fuel prices, explained beyond the pump.</h1>

          <p className="lead hero__lead">
            {snapshot
              ? snapshot.editorialSummary
              : 'Live weekly Ministry of Finance retail rates paired with nine years of subsidy policy breaks and global oil market context.'}
          </p>

          <div className="hero__actions">
            <a href="#history" className="btn btn--primary">
              Inspect historical chart
            </a>
            <a href="#calculator" className="btn btn--secondary">
              Estimate monthly spend
            </a>
          </div>

          <p className="hero__source-note">
            Official Ministry of Finance data via OpenDOSM (<a href="#about-data">verify source and cache rules</a>).
            {warningMessage ? ` ${warningMessage}` : ''}
          </p>
        </div>

        <div className="pump-ledger" aria-label="Latest official weekly retail fuel prices">
          {status === 'loading' && !snapshot ? (
            <div className="state-panel state-panel--on-hedge" role="status" aria-live="polite">
              <p className="pump-ledger__title">Loading official weekly pump rates…</p>
              <p className="pump-ledger__fuel-note">
                Requesting the latest release from api.data.gov.my/data-catalogue?id=fuelprice.
              </p>
            </div>
          ) : status === 'error' && !snapshot ? (
            <div className="state-panel state-panel--on-hedge state-panel--error" role="alert">
              <p className="pump-ledger__title">Live OpenDOSM data could not be loaded</p>
              <p className="pump-ledger__fuel-note">
                {errorMessage || 'The government API did not respond and no cached snapshot is stored in this browser.'}
              </p>
              <button type="button" className="btn btn--primary btn--compact" onClick={onRetry}>
                Retry official feed
              </button>
            </div>
          ) : snapshot ? (
            <>
              <div className="pump-ledger__header">
                <h2 className="pump-ledger__title">Weekly retail rates</h2>
                <span className="pump-ledger__date">
                  Effective {formatDisplayDate(snapshot.latestDate)}
                </span>
              </div>

              <ul className="pump-ledger__rows">
                {visibleKeys.map((key) => {
                  const meta = SERIES_MAP[key];
                  const item = snapshot.items[key];
                  const isFeatured = key === 'ron95_budi95';
                  const deltaClass =
                    item.delta !== null && item.delta > 0
                      ? 'pump-ledger__delta--up'
                      : item.delta !== null && item.delta < 0
                        ? 'pump-ledger__delta--down'
                        : '';

                  return (
                    <li key={key} className="pump-ledger__row">
                      <div className="pump-ledger__fuel">
                        <span className="pump-ledger__fuel-name">{meta.label}</span>
                        <span className="pump-ledger__fuel-note">{meta.description}</span>
                      </div>

                      <span
                        className={`pump-ledger__price num ${
                          isFeatured ? 'pump-ledger__price--featured' : ''
                        }`}
                      >
                        {formatRM(item.current)}
                      </span>

                      <span className={`pump-ledger__delta num ${deltaClass}`}>
                        {formatDeltaSen(item.delta)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="pump-ledger__footer">
                <span>
                  Compared against {snapshot.previousDate ? formatDisplayDate(snapshot.previousDate) : 'previous week'} (per litre)
                </span>
                <button
                  type="button"
                  className="btn btn--secondary btn--compact"
                  onClick={() => setShowAllTiers((prev) => !prev)}
                  aria-expanded={showAllTiers}
                >
                  {showAllTiers ? 'Show 5 core tiers' : 'Show all 8 official tiers'}
                </button>
              </div>
            </>
          ) : (
            <div className="state-panel state-panel--on-hedge">
              <p className="pump-ledger__title">No fuel price rows available</p>
              <p className="pump-ledger__fuel-note">
                The API returned an empty dataset. Retry to request the latest weekly table.
              </p>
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
