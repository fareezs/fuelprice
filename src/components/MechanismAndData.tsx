import { MECHANISM_TOPICS } from '../data/educationalContent';
import { FUEL_API_ENDPOINT } from '../services/fuelApi';
import type { DataSourceStatus, FuelPriceRecord } from '../types/fuel';
import { formatDisplayDate } from '../utils/fuelAnalytics';

interface MechanismAndDataProps {
  status: DataSourceStatus;
  levels: FuelPriceRecord[];
  lastFetchedAt: string | null;
  onRefresh: () => void;
}

export function MechanismAndData({
  status,
  levels,
  lastFetchedAt,
  onRefresh,
}: MechanismAndDataProps) {
  const earliestDate = levels[0]?.date ?? null;
  const latestDate = levels[levels.length - 1]?.date ?? null;

  return (
    <>
      <section className="page-banner" aria-labelledby="about-heading">
        <div className="container page-banner__grid">
          <h1 id="about-heading">Pricing mechanism and data</h1>
          <p className="lead page-banner__lead">
            How Malaysia sets weekly fuel ceilings from official OpenDOSM records.
          </p>
        </div>
      </section>

      <section id="about" className="section" aria-label="Pricing mechanism and OpenDOSM provenance">
        <div className="container">

        <div className="about-grid">
          <div className="mechanism-accordion">
            {MECHANISM_TOPICS.map((topic, index) => (
              <details key={topic.id} className="mechanism-item" open={index === 0}>
                <summary className="mechanism-item__summary">
                  <span>{topic.question}</span>
                  <span className="mechanism-item__plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="mechanism-item__body">
                  <p>{topic.plainAnswer}</p>
                  <p>{topic.realExample}</p>
                </div>
              </details>
            ))}
          </div>

          <aside className="provenance-panel" aria-label="Official OpenDOSM API status and methodology">
            <h3>Data provenance</h3>
            <dl className="provenance-list">
              <div>
                <dt>Official endpoint</dt>
                <dd>
                  <code className="mono-code">{FUEL_API_ENDPOINT}</code>
                </dd>
              </div>
              <div>
                <dt>Publisher</dt>
                <dd>
                  Ministry of Finance Malaysia via{' '}
                  <a
                    href="https://data.gov.my/data-catalogue/fuelprice"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    data.gov.my
                  </a>{' '}
                  and{' '}
                  <a
                    href="https://developer.data.gov.my/static-api/opendosm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    OpenDOSM Docs
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt>Loaded coverage</dt>
                <dd className="num">
                  {levels.length > 0 && earliestDate && latestDate
                    ? `${levels.length} weekly releases (${formatDisplayDate(
                        earliestDate,
                      )} to ${formatDisplayDate(latestDate)})`
                    : 'Awaiting feed'}
                </dd>
              </div>
              <div>
                <dt>Feed status</dt>
                <dd className="num">
                  {status === 'live'
                    ? 'Live OpenDOSM connection'
                    : status === 'cached'
                      ? 'Cached browser snapshot (never disguised as live)'
                      : status === 'loading'
                        ? 'Syncing…'
                        : 'Unavailable'}
                  {lastFetchedAt
                    ? ` (synced ${new Date(lastFetchedAt).toLocaleTimeString('en-MY', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })})`
                    : ''}
                </dd>
              </div>
              <div>
                <dt>Null handling</dt>
                <dd>
                  Pre-launch subsidy tiers (SKDS Jun 2024, BUDI95/SKPS Sep 2025, BUDI Diesel Jul
                  2026) stay null rather than plotting false zeroes.
                </dd>
              </div>
            </dl>

            <div>
              <button
                type="button"
                className="btn btn--primary btn--compact"
                onClick={onRefresh}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Refreshing…' : 'Refresh official feed'}
              </button>
            </div>
          </aside>
        </div>
      </div>
      </section>
    </>
  );
}
