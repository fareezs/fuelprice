import { useMemo, useState } from 'react';
import { MARKET_BRIEFINGS } from '../data/marketIntelligence';
import type { BriefingCategory, SeriesKey } from '../types/fuel';
import type { AppRoute } from './Header';

interface MarketIntelligenceProps {
  onInspectBriefingOnChart: (start: string, end: string, series: SeriesKey[]) => void;
  onNavigate: (route: AppRoute) => void;
}

const CATEGORIES: Array<'All' | BriefingCategory> = [
  'All',
  'Global Oil Shock',
  'Domestic Policy',
  'Supply and Demand',
];

const PEAK_SHOCK_BARS = [
  {
    label: 'Apr 2026 · Floating Diesel Peak',
    price: 'RM 6.72',
    pct: 100,
    variant: 'shock-bar__fill--crimson',
  },
  {
    label: 'Apr 2026 · RON97 Peak',
    price: 'RM 5.35',
    pct: 80,
    variant: 'shock-bar__fill--amber',
  },
  {
    label: 'Jun 2022 · Ukraine War RON97',
    price: 'RM 4.84',
    pct: 72,
    variant: 'shock-bar__fill--slate',
  },
  {
    label: '2025–2026 · BUDI95 Citizen Shield',
    price: 'RM 1.99',
    pct: 30,
    variant: 'shock-bar__fill--gold',
    highlight: true,
  },
];

export function MarketIntelligence({
  onInspectBriefingOnChart,
  onNavigate,
}: MarketIntelligenceProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BriefingCategory>('All');

  const visibleBriefings = useMemo(() => {
    if (selectedCategory === 'All') return MARKET_BRIEFINGS;
    return MARKET_BRIEFINGS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <section className="sub-hero" aria-labelledby="insights-heading">
        <div className="container sub-hero__feature-grid">
          <div>
            <div className="sub-hero__eyebrow">
              <span className="live-pulse-dot" aria-hidden="true" />
              <span>Editorial Briefings · World Bank · IEA · MOF</span>
            </div>
            <h1 id="insights-heading">Why Malaysian fuel prices move.</h1>
            <p className="sub-hero__lead">
              Not every vertical step on a Malaysian fuel chart comes from Brent crude. Separate
              deliberate domestic subsidy reforms from international crude and refining shocks.
            </p>
            <div className="sub-hero__actions">
              <button
                type="button"
                className="btn btn--gold btn--compact"
                onClick={() =>
                  onInspectBriefingOnChart('2024-05-01', '2026-12-31', [
                    'ron95',
                    'ron95_budi95',
                    'diesel',
                    'diesel_budi',
                  ])
                }
              >
                Inspect 2024–2026 on chart
              </button>
              <a
                href="/about"
                className="btn btn--dark-outline btn--compact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onNavigate('/about');
                }}
              >
                How APM works
              </a>
            </div>
          </div>

          <figure
            className="shock-graphic"
            aria-label="Peak Malaysian pump price comparison between 2022 Ukraine shock, April 2026 Middle East shock, and the BUDI95 RM 1.99 citizen shield"
          >
            <div className="shock-graphic__title">Peak Pump Price Comparison · 2022 vs 2026</div>

            <div className="shock-graphic__bars">
              {PEAK_SHOCK_BARS.map((bar) => (
                <div key={bar.label} className="shock-bar">
                  <div className={`shock-bar__top num ${bar.highlight ? 'shock-bar__top--gold' : ''}`}>
                    <span>{bar.label}</span>
                    <strong>{bar.price}</strong>
                  </div>
                  <div className="shock-bar__track" aria-hidden="true">
                    <div
                      className={`shock-bar__fill ${bar.variant}`}
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <figcaption className="shock-graphic__caption">
              Targeted BUDI95 (RM 1.99/L) insulated eligible households during April 2026’s RM 6.72
              floating diesel spike, while market tiers tracked Singapore refined MOPS spreads.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="insights" className="section section--elevated" aria-label="Editorial analysis and verified briefings">
        <div className="container">
          <div className="filter-bar">
            <div className="segmented-dark" role="group" aria-label="Filter market briefings">
              {CATEGORIES.map((category) => {
                const count =
                  category === 'All'
                    ? MARKET_BRIEFINGS.length
                    : MARKET_BRIEFINGS.filter((b) => b.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    className="segmented-dark__btn"
                    aria-pressed={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category === 'All' ? `All briefings (${count})` : `${category} (${count})`}
                  </button>
                );
              })}
            </div>
          </div>

          <ol className="briefings-grid">
            {visibleBriefings.map((item) => {
              const badgeClass =
                item.evidenceType === 'Direct Policy Impact'
                  ? 'evidence-pill evidence-pill--policy'
                  : item.evidenceType === 'Plausible Market Mechanism'
                    ? 'evidence-pill evidence-pill--market'
                    : 'evidence-pill';

              return (
                <li key={item.id} className="elevated-card briefing-card">
                  <div className="briefing-card__top">
                    <span className={badgeClass}>{item.evidenceType}</span>
                    <span className="briefing-card__meta num">
                      {item.publishedDate} · {item.publication}
                    </span>
                  </div>

                  <h2 className="briefing-card__headline">{item.headline}</h2>
                  <p className="briefing-card__summary">{item.summary}</p>

                  <div className="impact-split">
                    <div className="impact-split__col">
                      <span className="impact-split__label">Global Crude Driver</span>
                      <p>{item.globalCrudeEffect}</p>
                    </div>
                    <div className="impact-split__col">
                      <span className="impact-split__label">Malaysia Pump Impact</span>
                      <p>{item.malaysiaRetailImpact}</p>
                    </div>
                  </div>

                  <div className="briefing-card__actions">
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
                      Inspect on chart
                    </button>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--compact"
                    >
                      Read source ↗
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
