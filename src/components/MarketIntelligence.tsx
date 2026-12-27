import { useMemo, useState } from 'react';
import { MARKET_BRIEFINGS } from '../data/marketIntelligence';
import type { BriefingCategory, EvidenceType, SeriesKey } from '../types/fuel';

interface MarketIntelligenceProps {
  onInspectBriefingOnChart: (start: string, end: string, series: SeriesKey[]) => void;
}

const CATEGORIES: Array<'All' | BriefingCategory> = [
  'All',
  'Global Oil Shock',
  'Domestic Policy',
  'Supply and Demand',
];

const EVIDENCE_TYPES: Array<'All' | EvidenceType> = [
  'All',
  'Direct Policy Impact',
  'Plausible Market Mechanism',
  'Coincident Global Event',
];

export function MarketIntelligence({ onInspectBriefingOnChart }: MarketIntelligenceProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BriefingCategory>('All');
  const [selectedEvidence, setSelectedEvidence] = useState<'All' | EvidenceType>('All');

  const visibleBriefings = useMemo(() => {
    return MARKET_BRIEFINGS.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const evMatch = selectedEvidence === 'All' || item.evidenceType === selectedEvidence;
      return catMatch && evMatch;
    });
  }, [selectedCategory, selectedEvidence]);

  return (
    <section id="intelligence" className="section section--alt" aria-labelledby="intelligence-heading">
      <div className="container">
        <div className="section-head">
          <h2 id="intelligence-heading">Why Malaysian fuel prices move</h2>
          <p className="lead section-head__lead">
            Every briefing links a verified primary report from the World Bank, IEA, or Ministry of
            Finance to the matching OpenDOSM chart window and states its causal evidence clearly.
          </p>
        </div>

        <div className="filter-row" role="group" aria-label="Filter briefings by topic">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className="pill-toggle"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'All' ? 'All topics' : category}
            </button>
          ))}
        </div>

        <div className="filter-row" role="group" aria-label="Filter briefings by causal evidence">
          {EVIDENCE_TYPES.map((ev) => (
            <button
              key={ev}
              type="button"
              className="pill-toggle"
              aria-pressed={selectedEvidence === ev}
              onClick={() => setSelectedEvidence(ev)}
            >
              {ev === 'All' ? 'All evidence grades' : ev}
            </button>
          ))}
        </div>

        {visibleBriefings.length === 0 ? (
          <div className="state-panel">
            <h3>No briefings match both filters</h3>
            <p>
              Try switching either the topic filter or the causal evidence grade back to All to
              view the complete archive.
            </p>
            <button
              type="button"
              className="btn btn--primary btn--compact"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedEvidence('All');
              }}
            >
              Reset briefing filters
            </button>
          </div>
        ) : (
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
                    <dl className="briefing-row__chain">
                      <div>
                        <dt>Global crude and refined market effect</dt>
                        <dd>{item.globalCrudeEffect}</dd>
                      </div>
                      <div>
                        <dt>Malaysian retail pump linkage</dt>
                        <dd>{item.malaysiaRetailImpact}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="briefing-row__actions">
                    <button
                      type="button"
                      className="btn btn--primary btn--compact"
                      onClick={() =>
                        onInspectBriefingOnChart(
                          item.chartRange.start,
                          item.chartRange.end,
                          item.chartRange.series,
                        )
                      }
                    >
                      Inspect period on chart
                    </button>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--compact"
                    >
                      Read primary source
                    </a>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
