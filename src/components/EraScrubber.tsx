import { useState } from 'react';
import { PRICING_ERAS } from '../data/policyEvents';
import type { FuelPriceRecord, SeriesKey } from '../types/fuel';
import { computeSeriesStats, formatDisplayDate, formatRM } from '../utils/fuelAnalytics';

interface EraScrubberProps {
  levels: FuelPriceRecord[];
  onInspectEra: (startDate: string, endDate: string, series: SeriesKey[]) => void;
}

export function EraScrubber({ levels, onInspectEra }: EraScrubberProps) {
  const [activeIndex, setActiveIndex] = useState(PRICING_ERAS.length - 1);
  const activeEra = PRICING_ERAS[activeIndex];

  const eraRows = levels.filter(
    (row) => row.date >= activeEra.startDate && row.date <= activeEra.endDate,
  );
  const ron95Stats = computeSeriesStats(eraRows, 'ron95');
  const dieselStats = computeSeriesStats(eraRows, 'diesel');
  const ron97Stats = computeSeriesStats(eraRows, 'ron97');

  const sparklinePoints = (() => {
    const valid = eraRows.filter((r) => r.diesel !== null);
    if (valid.length < 2) return '';
    const values = valid.map((r) => r.diesel as number);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const width = 360;
    const height = 72;
    return valid
      .map((row, idx) => {
        const x = (idx / (valid.length - 1)) * width;
        const y = height - (((row.diesel as number) - min) / span) * (height - 14) - 7;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  })();

  const handleTabKeyDown = (event: React.KeyboardEvent, idx: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveIndex((idx + 1) % PRICING_ERAS.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveIndex((idx - 1 + PRICING_ERAS.length) % PRICING_ERAS.length);
    }
  };

  return (
    <section className="era-band" aria-labelledby="era-heading">
      <div className="container">
        <div className="era-band__header">
          <h2 id="era-heading">Four regimes shaped nine years of Malaysian fuel pricing</h2>
          <p className="lead era-band__lead">
            Select a pricing era to see how government ceilings, targeted subsidies, and global oil
            shocks altered what Malaysians paid at the pump.
          </p>
        </div>

        <div className="era-tabs" role="tablist" aria-label="Malaysian fuel pricing eras">
          {PRICING_ERAS.map((era, idx) => (
            <button
              key={era.id}
              type="button"
              role="tab"
              id={`tab-${era.id}`}
              aria-selected={idx === activeIndex}
              aria-controls={`panel-${era.id}`}
              tabIndex={idx === activeIndex ? 0 : -1}
              className="era-tab"
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              <span className="era-tab__years">{era.yearsLabel}</span>
              <span className="era-tab__title">{era.title}</span>
            </button>
          ))}
        </div>

        <div
          id={`panel-${activeEra.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeEra.id}`}
          className="era-detail"
        >
          <div className="era-detail__copy">
            <h3>{activeEra.title}</h3>
            <p>{activeEra.summary}</p>
            <p className="field-label">Policy structure: {activeEra.keyMechanism}</p>

            {sparklinePoints && (
              <svg
                viewBox="0 0 360 72"
                width="360"
                height="72"
                role="img"
                aria-label={`Peninsular diesel price contour during ${activeEra.yearsLabel}`}
                style={{ maxWidth: '360px', width: '100%', height: 'auto' }}
              >
                <polyline
                  fill="none"
                  stroke="var(--color-accent-deep)"
                  strokeWidth="2"
                  points={sparklinePoints}
                />
              </svg>
            )}

            <div>
              <button
                type="button"
                className="btn btn--primary btn--compact"
                onClick={() =>
                  onInspectEra(activeEra.startDate, activeEra.endDate, activeEra.focusSeries)
                }
              >
                Open {activeEra.yearsLabel} in historical chart
              </button>
            </div>
          </div>

          <dl className="era-detail__facts">
            <div className="era-detail__fact-row">
              <dt>RON95 (General / Market) range</dt>
              <dd className="num">
                {ron95Stats.low && ron95Stats.high
                  ? `${formatRM(ron95Stats.low.value)} to ${formatRM(ron95Stats.high.value)}`
                  : 'Loading era records'}
              </dd>
            </div>
            <div className="era-detail__fact-row">
              <dt>RON97 peak during this regime</dt>
              <dd className="num">
                {ron97Stats.high
                  ? `${formatRM(ron97Stats.high.value)} (${formatDisplayDate(ron97Stats.high.date)})`
                  : 'Loading era records'}
              </dd>
            </div>
            <div className="era-detail__fact-row">
              <dt>Peninsular diesel range</dt>
              <dd className="num">
                {dieselStats.low && dieselStats.high
                  ? `${formatRM(dieselStats.low.value)} to ${formatRM(dieselStats.high.value)}`
                  : 'Loading era records'}
              </dd>
            </div>
            <div className="era-detail__fact-row">
              <dt>Defining milestone</dt>
              <dd>{activeEra.highlightMetricLabel}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
