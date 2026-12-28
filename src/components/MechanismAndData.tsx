import { MECHANISM_TOPICS } from '../data/educationalContent';
import { FUEL_API_ENDPOINT } from '../services/fuelApi';
import type { DataSourceStatus, FuelPriceRecord } from '../types/fuel';
import { formatDisplayDate } from '../utils/fuelAnalytics';

interface MechanismAndDataProps {
  status: DataSourceStatus;
  levels: FuelPriceRecord[];
  lastFetchedAt: string | null;
  warning: string | null;
  onRefresh: () => void;
}

const APM_PILLARS = [
  {
    step: '01',
    title: 'Singapore MOPS Benchmark',
    desc: 'Refined petrol and diesel costs in Singapore—not raw Brent crude—set the weekly international base cost in US dollars.',
  },
  {
    step: '02',
    title: 'FX + Fixed APM Margins',
    desc: 'Converted at weekly USD/MYR spot rates plus regulated oil-company distribution, transport, and petrol dealer margins.',
  },
  {
    step: '03',
    title: 'MOF Floating vs. BUDI Shield',
    desc: 'Unsubsidised RON97, market RON95, and market diesel float weekly with APM; MyKad BUDI95 and BUDI Diesel stay capped.',
  },
];

export function MechanismAndData({
  status,
  levels,
  lastFetchedAt,
  warning,
  onRefresh,
}: MechanismAndDataProps) {
  const earliestDate = levels[0]?.date ?? null;
  const latestDate = levels[levels.length - 1]?.date ?? null;

  return (
    <>
      <section className="sub-hero" aria-labelledby="about-heading">
        <div className="container sub-hero__grid">
          <div>
            <div className="sub-hero__eyebrow">
              <span className="live-pulse-dot" aria-hidden="true" />
              <span>Methodology &amp; OpenDOSM Provenance</span>
            </div>
            <h1 id="about-heading">How Malaysia sets weekly fuel ceilings.</h1>
            <p className="sub-hero__lead">
              Every figure on Fuel Intelligence streams directly from official Ministry of Finance
              records published through Malaysia’s OpenDOSM catalogue.
            </p>
          </div>

          <div className="hero-kpi-grid" aria-label="Dataset metadata">
            <div className="hero-kpi hero-kpi--gold">
              <span className="hero-kpi__label">Official Records Loaded</span>
              <span className="hero-kpi__val num">
                {levels.length > 0 ? `${levels.length} wks` : 'Syncing…'}
              </span>
              <span className="hero-kpi__sub">
                {earliestDate && latestDate
                  ? `${formatDisplayDate(earliestDate)} – ${formatDisplayDate(latestDate)}`
                  : 'Weekly MOF archive since 2017'}
              </span>
            </div>

            <div className="hero-kpi">
              <span className="hero-kpi__label">Announcement Cadence</span>
              <span className="hero-kpi__val">Weekly</span>
              <span className="hero-kpi__sub">Every Wed · Effective Thu 12:00 AM</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section section--elevated" aria-label="Pricing mechanism and OpenDOSM provenance">
        <div className="container">
          {warning && (
            <div className="cache-warning-banner" role="status">
              <span>{warning}</span>
              <button type="button" className="btn btn--secondary btn--compact" onClick={onRefresh}>
                Retry live feed
              </button>
            </div>
          )}

          <div className="apm-section">
            <div className="apm-section__head">
              <h2>APM Pricing Flow</h2>
              <p>The three pillars behind Malaysia’s weekly Automatic Pricing Mechanism.</p>
            </div>

            <div className="apm-flow">
              {APM_PILLARS.map((pillar) => (
                <article key={pillar.step} className="elevated-card apm-step">
                  <span className="apm-step__num num">{pillar.step}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="about-grid">
            <div className="faq-stack">
              {MECHANISM_TOPICS.map((topic, index) => (
                <details key={topic.id} className="elevated-card faq-card" open={index === 0}>
                  <summary className="faq-card__summary">
                    <span>{topic.question}</span>
                    <span className="accordion-plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="faq-card__body">
                    <p>{topic.plainAnswer}</p>
                    <p className="faq-card__example">{topic.realExample}</p>
                  </div>
                </details>
              ))}
            </div>

            <aside className="totem-card telemetry-panel" aria-label="Official OpenDOSM API status and methodology">
              <div className="telemetry-panel__head">
                <h3>OpenDOSM Telemetry</h3>
                <span
                  className={`telemetry-status ${
                    status === 'error'
                      ? 'telemetry-status--error'
                      : status === 'cached'
                        ? 'telemetry-status--cached'
                        : ''
                  }`}
                >
                  <span className="live-pulse-dot" aria-hidden="true" />
                  <span>
                    {status === 'live'
                      ? 'Live'
                      : status === 'cached'
                        ? 'Cached'
                        : status === 'loading'
                          ? 'Syncing'
                          : 'Offline'}
                  </span>
                </span>
              </div>

              <dl className="telemetry-list">
                <div className="telemetry-row">
                  <dt>Official endpoint</dt>
                  <dd>
                    <code className="telemetry-code">{FUEL_API_ENDPOINT}</code>
                  </dd>
                </div>
                <div className="telemetry-row">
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
                    &amp;{' '}
                    <a
                      href="https://developer.data.gov.my/static-api/opendosm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      OpenDOSM Docs
                    </a>
                  </dd>
                </div>
                <div className="telemetry-row">
                  <dt>Loaded coverage</dt>
                  <dd className="num">
                    {levels.length > 0 && earliestDate && latestDate
                      ? `${levels.length} weekly releases (${formatDisplayDate(
                          earliestDate,
                        )} to ${formatDisplayDate(latestDate)})`
                      : 'Awaiting feed'}
                  </dd>
                </div>
                <div className="telemetry-row">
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
                      ? ` · Synced ${new Date(lastFetchedAt).toLocaleTimeString('en-MY', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}`
                      : ''}
                  </dd>
                </div>
                <div className="telemetry-row">
                  <dt>Null handling integrity</dt>
                  <dd className="telemetry-note">
                    Pre-launch subsidy tiers (SKDS Jun 2024, BUDI95/SKPS Sep 2025, BUDI Diesel Jul
                    2026) remain null rather than plotting false zeroes.
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                className="btn btn--gold btn--full"
                onClick={onRefresh}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Refreshing…' : 'Refresh official feed'}
              </button>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
