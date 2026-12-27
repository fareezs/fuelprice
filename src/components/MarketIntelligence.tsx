import { useMemo, useState } from 'react';
import { MARKET_BRIEFINGS } from '../data/marketIntelligence';
import type { BriefingCategory, SeriesKey } from '../types/fuel';

interface MarketIntelligenceProps {
  onInspectBriefingOnChart: (start: string, end: string, series: SeriesKey[]) => void;
}

const CATEGORIES: Array<'All' | BriefingCategory> = [
  'All',
  'Global Oil Shock',
  'Domestic Policy',
  'Supply and Demand',
];

export function MarketIntelligence({ onInspectBriefingOnChart }: MarketIntelligenceProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BriefingCategory>('All');

  const visibleBriefings = useMemo(() => {
    if (selectedCategory === 'All') return MARKET_BRIEFINGS;
    return MARKET_BRIEFINGS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <section className="page-banner" aria-labelledby="insights-heading">
        <div className="container page-banner__grid">
          <h1 id="insights-heading">Why Malaysian fuel prices move</h1>
          <p className="lead page-banner__lead">
            Verified World Bank, IEA, and Ministry of Finance market briefings.
          </p>
        </div>
      </section>

      <section id="insights" className="section" aria-label="Editorial analysis and verified briefings">
        <div className="container">

        <article className="editorial-feature" aria-labelledby="feature-story-heading">
          <div className="editorial-feature__copy">
            <h3 id="feature-story-heading">
              Policy breaks versus crude shocks: reading the 2022 to 2026 record
            </h3>
            <p className="editorial-feature__body">
              Not every steep step on a Malaysian fuel chart comes from Brent crude. When Russia
              invaded Ukraine in 2022, blanket ceilings froze RON95 at RM2.05 while floating RON97
              surged to RM4.84. By contrast, the sharp vertical steps on 10 June 2024 (Peninsular
              diesel to RM3.35), 30 September 2025 (market RON95 to RM2.60 alongside BUDI95 at
              RM1.99), and 1 July 2026 (nationwide BUDI Diesel at RM2.10) were deliberate fiscal
              reforms.
            </p>
            <p className="editorial-feature__body">
              Only when Middle East conflict disrupted refined supply in April 2026 did floating
              market diesel peak at RM6.72, showing how targeted BUDI tiers now insulate eligible
              households while market rates mirror Singapore refined benchmarks.
            </p>
            <div>
              <button
                type="button"
                className="btn btn--primary btn--compact"
                onClick={() =>
                  onInspectBriefingOnChart('2024-05-01', '2026-12-31', [
                    'ron95',
                    'ron95_budi95',
                    'diesel',
                    'diesel_budi',
                  ])
                }
              >
                View on chart
              </button>
            </div>
          </div>

          <figure className="editorial-feature__media">
            <img
              src="/images/editorial-tanker-sea.jpg"
              alt="Crude oil tanker crossing open sea past offshore petroleum platforms"
              width={1280}
              height={853}
              decoding="async"
              className="editorial-feature__img"
            />
            <figcaption className="editorial-feature__caption">
              Global shipping routes and refining spreads drive unsubsidised RON97, market RON95,
              and market diesel under the weekly APM formula.
            </figcaption>
          </figure>
        </article>

        <div className="filter-row" role="group" aria-label="Filter market briefings">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className="pill-toggle"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'All' ? 'All briefings' : category}
            </button>
          ))}
        </div>

        <ol className="briefing-index">
          {visibleBriefings.map((item) => {
            const badgeClass =
              item.evidenceType === 'Direct Policy Impact'
                ? 'evidence-tag evidence-tag--policy'
                : item.evidenceType === 'Plausible Market Mechanism'
                  ? 'evidence-tag evidence-tag--market'
                  : 'evidence-tag';

            return (
              <li key={item.id} className="briefing-row">
                <div className="briefing-row__meta">
                  <time className="briefing-row__date">{item.publishedDate}</time>
                  <span className="briefing-row__pub">{item.publication}</span>
                  <span className={badgeClass}>{item.evidenceType}</span>
                </div>

                <div className="briefing-row__body">
                  <h3>{item.headline}</h3>
                  <p className="briefing-row__summary">{item.summary}</p>
                  <p className="briefing-row__impact">{item.malaysiaRetailImpact}</p>
                </div>

                <div className="briefing-row__actions">
                  <button
                    type="button"
                    className="btn btn--secondary btn--compact"
                    onClick={() =>
                      onInspectBriefingOnChart(
                        item.chartRange.start,
                        item.chartRange.end,
                        item.chartRange.series,
                      )
                    }
                  >
                    Inspect on chart
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary btn--compact"
                  >
                    Read source
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      </section>
    </>
  );
}
