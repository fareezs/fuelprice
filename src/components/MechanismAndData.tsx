import { MECHANISM_TOPICS, PRODUCT_FAQS } from '../data/educationalContent';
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
      <section id="mechanism" className="section section--alt" aria-labelledby="mechanism-heading">
        <div className="container">
          <div className="section-head">
            <h2 id="mechanism-heading">How Malaysia sets weekly fuel prices</h2>
            <p className="lead section-head__lead">
              Plain-language explanations of the Automatic Pricing Mechanism, refined Singapore
              benchmarks, currency pass-through, and targeted BUDI subsidies.
            </p>
          </div>

          <ol className="mechanism-list">
            {MECHANISM_TOPICS.map((topic) => (
              <li key={topic.id} className="mechanism-row">
                <h3>{topic.question}</h3>
                <div className="mechanism-row__content">
                  <p>{topic.plainAnswer}</p>
                  <p className="mechanism-row__example">Real-world example: {topic.realExample}</p>
                </div>
              </li>
            ))}
          </ol>

          <div style={{ marginTop: 'var(--space-2xl)' }}>
            <h3 style={{ marginBottom: 'var(--space-lg)' }}>Frequently asked questions</h3>
            <div className="faq-list">
              {PRODUCT_FAQS.map((faq) => (
                <details key={faq.id} className="faq-item">
                  <summary className="faq-item__summary">
                    <span>{faq.question}</span>
                    <span className="faq-item__marker" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="faq-item__body">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="about-data"
        className="section section--compact surface-hedge"
        aria-labelledby="about-data-heading"
      >
        <div className="container">
          <div className="section-head">
            <h2 id="about-data-heading">Data provenance and methodology</h2>
            <p className="lead hero__lead">
              Every pump rate, weekly change, and historical chart on this site is fetched directly
              from Malaysia’s official OpenDOSM Data Catalogue API with transparent local caching.
            </p>
          </div>

          <div className="data-specs">
            <dl>
              <div>
                <dt>Official OpenDOSM API endpoint</dt>
                <dd>
                  <code className="mono-code">{FUEL_API_ENDPOINT}</code>
                </dd>
              </div>
              <div>
                <dt>Data source and publisher</dt>
                <dd>
                  Ministry of Finance Malaysia (MOF), published via{' '}
                  <a
                    href="https://data.gov.my/data-catalogue/fuelprice"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    data.gov.my/data-catalogue/fuelprice
                  </a>{' '}
                  and documented at{' '}
                  <a
                    href="https://developer.data.gov.my/static-api/opendosm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    developer.data.gov.my/static-api/opendosm
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt>Current session status</dt>
                <dd className="num">
                  {status === 'live'
                    ? 'Connected live to api.data.gov.my'
                    : status === 'cached'
                      ? 'Showing locally cached snapshot (explicitly marked, never disguised as live)'
                      : status === 'loading'
                        ? 'Fetching dataset from api.data.gov.my'
                        : 'Live API unavailable'}
                  {lastFetchedAt
                    ? ` (last synced ${new Date(lastFetchedAt).toLocaleString('en-MY', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })})`
                    : ''}
                </dd>
              </div>
            </dl>

            <dl>
              <div>
                <dt>Archive coverage loaded</dt>
                <dd className="num">
                  {levels.length > 0 && earliestDate && latestDate
                    ? `${levels.length} weekly releases from ${formatDisplayDate(
                        earliestDate,
                      )} to ${formatDisplayDate(latestDate)}`
                    : 'Awaiting official dataset'}
                </dd>
              </div>
              <div>
                <dt>Official series columns parsed</dt>
                <dd>
                  <code className="mono-code">ron95</code>,{' '}
                  <code className="mono-code">ron95_budi95</code>,{' '}
                  <code className="mono-code">ron95_skps</code>,{' '}
                  <code className="mono-code">ron97</code>,{' '}
                  <code className="mono-code">diesel</code>,{' '}
                  <code className="mono-code">diesel_eastmsia</code>,{' '}
                  <code className="mono-code">diesel_budi</code>,{' '}
                  <code className="mono-code">diesel_skds</code>
                </dd>
              </div>
              <div>
                <dt>Caveats and null value handling</dt>
                <dd>
                  Null cells before targeted subsidy launch dates (June 2024 SKDS, September 2025
                  BUDI95/SKPS, July 2026 BUDI Diesel) are never coerced to zero. Floating-point
                  differences from the raw change_weekly feed are rounded cleanly to two decimal
                  places.
                </dd>
              </div>
              <div>
                <button
                  type="button"
                  className="btn btn--primary btn--compact"
                  onClick={onRefresh}
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Refreshing feed…' : 'Force refresh from api.data.gov.my'}
                </button>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
