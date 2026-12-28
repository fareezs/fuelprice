import { useMemo, useState } from 'react';
import type { DataSourceStatus, FuelPriceRecord, SeriesKey } from '../types/fuel';
import {
  BUDI95_MONTHLY_QUOTA_LITRES,
  SERIES_CATALOG,
  SERIES_MAP,
  calculatePersonalFuelCost,
  formatDisplayDate,
  formatRM,
} from '../utils/fuelAnalytics';

interface FuelCalculatorProps {
  status: DataSourceStatus;
  errorMessage: string | null;
  warning: string | null;
  onRetry: () => void;
  latestRecord: FuelPriceRecord | null;
}

const SENSITIVITY_STEPS = [-0.5, -0.2, 0, 0.2, 0.5, 1.0];

export function FuelCalculator({
  status,
  errorMessage,
  warning,
  onRetry,
  latestRecord,
}: FuelCalculatorProps) {
  const [tier, setTier] = useState<SeriesKey>('ron95_budi95');
  const [inputMode, setInputMode] = useState<'litres' | 'budget'>('litres');
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');
  const [amountText, setAmountText] = useState('45');
  const [efficiencyText, setEfficiencyText] = useState('14.5');
  const [shockDelta, setShockDelta] = useState(0);

  const parsedAmount = Number.parseFloat(amountText);
  const parsedEfficiency = efficiencyText.trim() === '' ? null : Number.parseFloat(efficiencyText);

  const amountError =
    amountText.trim() === '' || Number.isNaN(parsedAmount) || parsedAmount <= 0
      ? 'Enter a positive number greater than zero.'
      : parsedAmount > 50000
        ? 'Enter a figure under 50,000.'
        : null;

  const efficiencyError =
    parsedEfficiency !== null &&
    (Number.isNaN(parsedEfficiency) || parsedEfficiency <= 0 || parsedEfficiency > 100)
      ? 'Enter between 1 and 100 km/L, or leave blank.'
      : null;

  const activeTiers = useMemo(() => {
    if (!latestRecord) return SERIES_CATALOG;
    return SERIES_CATALOG.filter((item) => latestRecord[item.key] !== null);
  }, [latestRecord]);

  const effectiveTier: SeriesKey =
    latestRecord && latestRecord[tier] !== null ? tier : activeTiers[0]?.key ?? 'ron95';

  const result = useMemo(() => {
    if (!latestRecord || amountError || efficiencyError) return null;
    return calculatePersonalFuelCost(
      {
        tier: effectiveTier,
        inputMode,
        period,
        amount: parsedAmount,
        efficiencyKmPerLitre: parsedEfficiency,
        shockDeltaRM: shockDelta,
      },
      latestRecord,
    );
  }, [
    latestRecord,
    amountError,
    efficiencyError,
    effectiveTier,
    inputMode,
    period,
    parsedAmount,
    parsedEfficiency,
    shockDelta,
  ]);

  const sensitivityRows = useMemo(() => {
    if (!latestRecord || amountError || efficiencyError) return [];
    return SENSITIVITY_STEPS.map((delta) => ({
      delta,
      calc: calculatePersonalFuelCost(
        {
          tier: effectiveTier,
          inputMode,
          period,
          amount: parsedAmount,
          efficiencyKmPerLitre: parsedEfficiency,
          shockDeltaRM: delta,
        },
        latestRecord,
      ),
    }));
  }, [
    latestRecord,
    amountError,
    efficiencyError,
    effectiveTier,
    inputMode,
    period,
    parsedAmount,
    parsedEfficiency,
  ]);

  const scenarioCards = useMemo(() => {
    const targets = [-0.5, 0, 0.5];
    return targets
      .map((delta) => sensitivityRows.find((r) => r.delta === delta))
      .filter((item): item is NonNullable<typeof item> => Boolean(item?.calc));
  }, [sensitivityRows]);

  const handleReset = () => {
    setTier('ron95_budi95');
    setInputMode('litres');
    setPeriod('weekly');
    setAmountText('45');
    setEfficiencyText('14.5');
    setShockDelta(0);
  };

  // Compute simulated cushion under shock for BUDI95 cap-shield explanation
  const shockedCushionMonthly = useMemo(() => {
    if (!result || !result.quotaApplied) return 0;
    const shockedMarket = Math.max(0.1, result.marketRate + shockDelta);
    return Math.max(0, result.monthlyLitres * shockedMarket - result.shockMonthlySpend);
  }, [result, shockDelta]);

  const quotaTotalScale = result
    ? Math.max(BUDI95_MONTHLY_QUOTA_LITRES, result.monthlyLitres)
    : BUDI95_MONTHLY_QUOTA_LITRES;
  const subPct = result ? (result.subsidisedMonthlyLitres / quotaTotalScale) * 100 : 0;
  const overPct = result ? (result.overflowMonthlyLitres / quotaTotalScale) * 100 : 0;

  return (
    <>
      <section className="sub-hero" aria-labelledby="calculator-heading">
        <div className="container sub-hero__grid">
          <div>
            <div className="sub-hero__eyebrow">
              <span className="live-pulse-dot" aria-hidden="true" />
              <span>Subsidy-Aware Estimator · Live MOF Rates</span>
            </div>
            <h1 id="calculator-heading">Estimate your real monthly fuel spend.</h1>
            <p className="sub-hero__lead">
              Model weekly and monthly spend across all eight official tiers—with Malaysia’s
              300-litre BUDI95 cap and market-shock stress tests built in.
            </p>
          </div>

          <div className="hero-kpi-grid" aria-label="Active benchmark rates">
            <div className="hero-kpi hero-kpi--gold">
              <span className="hero-kpi__label">Active BUDI95 Rate</span>
              <span className="hero-kpi__val num">
                {latestRecord?.ron95_budi95 != null ? formatRM(latestRecord.ron95_budi95) : '—'}
                {latestRecord?.ron95_budi95 != null && <span className="hero-kpi__unit">/L</span>}
              </span>
              <span className="hero-kpi__sub">First 300 L/month with MyKad</span>
            </div>

            <div className="hero-kpi">
              <span className="hero-kpi__label">Overflow Market RON95</span>
              <span className="hero-kpi__val num">
                {latestRecord?.ron95 != null ? formatRM(latestRecord.ron95) : '—'}
                {latestRecord?.ron95 != null && <span className="hero-kpi__unit">/L</span>}
              </span>
              <span className="hero-kpi__sub">Applies above 300 L/month</span>
            </div>
          </div>
        </div>
      </section>

      <section id="calculator" className="section section--elevated" aria-label="Fuel cost calculator">
        <div className="container">
          {warning && (
            <div className="cache-warning-banner" role="status">
              <span>{warning}</span>
              <button type="button" className="btn btn--secondary btn--compact" onClick={onRetry}>
                Retry live feed
              </button>
            </div>
          )}

          {status === 'error' && !latestRecord ? (
            <div className="elevated-card state-panel state-panel--error" role="alert">
              <h3>Live OpenDOSM rates could not be loaded</h3>
              <p>{errorMessage || 'Unable to reach api.data.gov.my.'}</p>
              <button type="button" className="btn btn--primary btn--compact" onClick={onRetry}>
                Retry feed
              </button>
            </div>
          ) : !latestRecord ? (
            <div className="elevated-card state-panel" aria-busy="true">
              <h3>Syncing live OpenDOSM rates…</h3>
              <p>Loading active Ministry of Finance prices directly from data.gov.my.</p>
            </div>
          ) : (
            <div className="calculator-layout">
              <form
                className="elevated-card calculator-form"
                onSubmit={(e) => e.preventDefault()}
                aria-label="Personal fuel cost calculator"
                noValidate
              >
                <div className="calculator-form__header">
                  <h2>Calculator inputs</h2>
                  <button
                    type="button"
                    className="btn btn--secondary btn--compact"
                    onClick={handleReset}
                  >
                    Reset
                  </button>
                </div>

                <div className="field-group">
                  <label htmlFor="calc-tier" className="field-label">
                    Fuel grade and eligibility tier
                  </label>
                  <select
                    id="calc-tier"
                    className="field-select"
                    value={effectiveTier}
                    onChange={(e) => setTier(e.target.value as SeriesKey)}
                  >
                    {activeTiers.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label} ({formatRM(latestRecord[item.key])}/L)
                      </option>
                    ))}
                  </select>
                  <span className="field-helper">{SERIES_MAP[effectiveTier].description}</span>
                </div>

                <div className="field-group">
                  <span className="field-label" id="calc-mode-label">
                    Input mode
                  </span>
                  <div className="segmented-control" role="group" aria-labelledby="calc-mode-label">
                    <button
                      type="button"
                      className="segmented-control__btn"
                      aria-pressed={inputMode === 'litres'}
                      onClick={() => {
                        setInputMode('litres');
                        if (parsedAmount > 500) setAmountText('45');
                      }}
                    >
                      Litres used
                    </button>
                    <button
                      type="button"
                      className="segmented-control__btn"
                      aria-pressed={inputMode === 'budget'}
                      onClick={() => {
                        setInputMode('budget');
                        if (parsedAmount < 60) setAmountText('120');
                      }}
                    >
                      Ringgit budget
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <span className="field-label" id="calc-period-label">
                    Cadence
                  </span>
                  <div className="segmented-control" role="group" aria-labelledby="calc-period-label">
                    <button
                      type="button"
                      className="segmented-control__btn"
                      aria-pressed={period === 'weekly'}
                      onClick={() => setPeriod('weekly')}
                    >
                      Weekly
                    </button>
                    <button
                      type="button"
                      className="segmented-control__btn"
                      aria-pressed={period === 'monthly'}
                      onClick={() => setPeriod('monthly')}
                    >
                      Monthly
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="calc-amount" className="field-label">
                    {inputMode === 'litres'
                      ? `${period === 'weekly' ? 'Weekly' : 'Monthly'} volume (litres)`
                      : `${period === 'weekly' ? 'Weekly' : 'Monthly'} budget (RM)`}
                  </label>
                  <input
                    id="calc-amount"
                    type="number"
                    inputMode="decimal"
                    min="1"
                    step="1"
                    className="field-input num"
                    value={amountText}
                    onChange={(e) => setAmountText(e.target.value)}
                    aria-invalid={Boolean(amountError)}
                    aria-describedby="calc-amount-help"
                  />
                  <span
                    id="calc-amount-help"
                    className={`field-helper ${amountError ? 'field-helper--error' : ''}`}
                    role={amountError ? 'alert' : undefined}
                  >
                    {amountError ??
                      'Typical compact sedan tank: 35 to 45 litres (~195 L/mo at 45 L/wk).'}
                  </span>
                </div>

                <div className="field-group">
                  <label htmlFor="calc-efficiency" className="field-label">
                    Vehicle economy in km/L (optional)
                  </label>
                  <input
                    id="calc-efficiency"
                    type="number"
                    inputMode="decimal"
                    min="1"
                    max="100"
                    step="0.5"
                    placeholder="Optional"
                    className="field-input num"
                    value={efficiencyText}
                    onChange={(e) => setEfficiencyText(e.target.value)}
                    aria-invalid={Boolean(efficiencyError)}
                    aria-describedby="calc-efficiency-help"
                  />
                  <span
                    id="calc-efficiency-help"
                    className={`field-helper ${efficiencyError ? 'field-helper--error' : ''}`}
                    role={efficiencyError ? 'alert' : undefined}
                  >
                    {efficiencyError ?? 'Estimates monthly driving distance.'}
                  </span>
                </div>

                <div className="range-row">
                  <div className="range-row__top">
                    <label htmlFor="calc-shock-slider" className="field-label">
                      Simulate floating market shock
                    </label>
                    <span className="range-row__badge num">
                      {shockDelta === 0
                        ? 'Current rate'
                        : `${shockDelta > 0 ? '+' : '-'}RM\u00A0${Math.abs(shockDelta).toFixed(2)}/L`}
                    </span>
                  </div>
                  <input
                    id="calc-shock-slider"
                    type="range"
                    min="-1"
                    max="1"
                    step="0.05"
                    className="range-slider"
                    value={shockDelta}
                    onChange={(e) => setShockDelta(Number.parseFloat(e.target.value))}
                  />
                  <div className="range-row__scale num" aria-hidden="true">
                    <span>-RM 1.00/L</span>
                    <span>RM 0.00</span>
                    <span>+RM 1.00/L</span>
                  </div>
                </div>
              </form>

              <div className="calculator-results" aria-live="polite">
                {result ? (
                  <>
                    {/* Sculptural Dark Charcoal-Emerald Live Spend Totem */}
                    <div className="totem-card">
                      <div className="totem-spend-head">
                        <div>
                          <span className="totem-eyebrow">
                            {shockDelta === 0
                              ? 'Projected Monthly Spend'
                              : `Simulated Monthly Spend (${shockDelta > 0 ? '+' : '-'}RM\u00A0${Math.abs(shockDelta).toFixed(2)}/L)`}
                          </span>
                          <div className="totem-big-figure num">
                            <span className="totem-big-figure__currency">RM</span>
                            <span>
                              {(shockDelta === 0
                                ? result.monthlySpend
                                : result.shockMonthlySpend
                              ).toLocaleString('en-MY', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>
                        </div>

                        {result.monthlySubsidySavings > 0 && (
                          <span className="savings-pill num">
                            Saving RM&nbsp;
                            {(shockDelta === 0
                              ? result.monthlySubsidySavings
                              : shockedCushionMonthly
                            ).toFixed(2)}
                            /mo
                          </span>
                        )}
                      </div>

                      <div className="totem-sub-metrics">
                        <div>
                          <span className="totem-sub-metric__label">Weekly spend</span>
                          <span className="totem-sub-metric__val num">
                            RM&nbsp;
                            {result.weeklySpend.toLocaleString('en-MY', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </span>
                          <span className="totem-sub-metric__hint num">
                            {result.weeklyLitres.toFixed(1)} L / wk
                          </span>
                        </div>

                        <div>
                          <span className="totem-sub-metric__label">Annual spend</span>
                          <span className="totem-sub-metric__val num">
                            RM&nbsp;
                            {result.annualSpend.toLocaleString('en-MY', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </span>
                          <span className="totem-sub-metric__hint num">
                            {result.estimatedMonthlyKm
                              ? `~${Math.round(result.estimatedMonthlyKm).toLocaleString('en-MY')} km/mo`
                              : '52-week basis'}
                          </span>
                        </div>

                        <div>
                          <span className="totem-sub-metric__label">Blended rate</span>
                          <span className="totem-sub-metric__val num">
                            RM&nbsp;{result.effectiveRate.toFixed(2)}/L
                          </span>
                          <span className="totem-sub-metric__hint">
                            Release {formatDisplayDate(latestRecord.date)}
                          </span>
                        </div>
                      </div>

                      {result.quotaApplied ? (
                        <div className="quota-meter">
                          <div className="quota-meter__top num">
                            <span>
                              <strong>{result.subsidisedMonthlyLitres.toFixed(0)} L</strong> of{' '}
                              {BUDI95_MONTHLY_QUOTA_LITRES} L BUDI95 cap used
                            </span>
                            <span className="quota-meter__overflow">
                              {result.overflowMonthlyLitres > 0
                                ? `${result.overflowMonthlyLitres.toFixed(0)} L overflow at ${formatRM(result.marketRate)}`
                                : '0 L overflow'}
                            </span>
                          </div>
                          <div className="quota-track" aria-hidden="true">
                            <div
                              className="quota-fill-sub"
                              style={{ width: `${Math.min(100, subPct)}%` }}
                            />
                            <div
                              className="quota-fill-over"
                              style={{ width: `${Math.min(100, overPct)}%` }}
                            />
                          </div>
                          <div className="shield-note">
                            {result.overflowMonthlyLitres === 0 ? (
                              <>
                                <strong>BUDI95 Cap Shield Active:</strong> Your{' '}
                                <span className="num">{result.monthlyLitres.toFixed(0)} L/mo</span>{' '}
                                usage stays inside the 300 L citizen quota, so floating market
                                shocks leave your personal bill unchanged while your monthly subsidy
                                cushion adjusts to{' '}
                                <strong className="num">
                                  RM&nbsp;{shockedCushionMonthly.toFixed(2)}/mo
                                </strong>
                                .
                              </>
                            ) : (
                              <>
                                <strong>Quota Overflow Active:</strong> Your{' '}
                                <span className="num">
                                  {result.overflowMonthlyLitres.toFixed(1)} L
                                </span>{' '}
                                above 300 L floats at market RON95 ({formatRM(result.marketRate)}/L)
                                and responds directly to market shocks.
                              </>
                            )}
                          </div>
                        </div>
                      ) : result.monthlySubsidySavings > 0 ? (
                        <div className="shield-note">
                          Targeted tier saves{' '}
                          <strong className="num">
                            RM&nbsp;{result.monthlySubsidySavings.toFixed(2)}/month
                          </strong>{' '}
                          compared with the unsubsidised market rate ({formatRM(result.marketRate)}/L).
                        </div>
                      ) : null}
                    </div>

                    {/* 3 Elevated Scenario Cards */}
                    <div className="scenario-grid" aria-label="Quick shock scenarios">
                      {scenarioCards.map(({ delta, calc }) => {
                        if (!calc) return null;
                        const isBase = delta === 0;
                        return (
                          <div
                            key={delta}
                            className={`scenario-card ${isBase ? 'scenario-card--current' : ''}`}
                          >
                            <span className="scenario-card__label num">
                              {isBase
                                ? 'Current official'
                                : `Market ${delta > 0 ? '+' : '-'}RM\u00A0${Math.abs(delta).toFixed(2)}/L`}
                            </span>
                            <span className="scenario-card__val num">
                              RM&nbsp;{calc.shockMonthlySpend.toFixed(2)}
                            </span>
                            <span className="scenario-card__sub num">
                              {isBase
                                ? formatDisplayDate(latestRecord.date)
                                : calc.shockMonthlyDiff === 0
                                  ? 'Protected under 300 L cap'
                                  : `${calc.shockMonthlyDiff > 0 ? '+' : '-'}RM\u00A0${Math.abs(
                                      calc.shockMonthlyDiff,
                                    ).toFixed(2)}/mo`}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Full Sensitivity Table in Elevated White Card */}
                    <div className="elevated-card">
                      <h3 className="card-section-title">Full market sensitivity schedule</h3>
                      <div className="data-table-wrap">
                        <table className="editorial-table">
                          <thead>
                            <tr>
                              <th scope="col">Floating market shift</th>
                              <th scope="col" className="num">
                                Monthly bill
                              </th>
                              <th scope="col" className="num">
                                Monthly delta
                              </th>
                              <th scope="col" className="num">
                                Annual impact
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {sensitivityRows.map(({ delta, calc }) => {
                              if (!calc) return null;
                              return (
                                <tr key={delta}>
                                  <td className="editorial-table__lead-col num">
                                    {delta === 0
                                      ? 'Current official rate'
                                      : `${delta > 0 ? '+' : '-'}RM\u00A0${Math.abs(delta).toFixed(2)}/L`}
                                  </td>
                                  <td className="num">RM&nbsp;{calc.shockMonthlySpend.toFixed(2)}</td>
                                  <td className="num">
                                    {calc.shockMonthlyDiff === 0
                                      ? 'RM\u00A00.00'
                                      : `${calc.shockMonthlyDiff > 0 ? '+' : '-'}RM\u00A0${Math.abs(
                                          calc.shockMonthlyDiff,
                                        ).toFixed(2)}`}
                                  </td>
                                  <td className="num">
                                    {calc.shockMonthlyDiff === 0
                                      ? 'RM\u00A00.00'
                                      : `${calc.shockMonthlyDiff > 0 ? '+' : '-'}RM\u00A0${Math.abs(
                                          calc.shockMonthlyDiff * 12,
                                        ).toFixed(2)}`}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="elevated-card state-panel">
                    <h3>Fix the highlighted field to calculate spend</h3>
                    <p>Enter a positive litre volume or ringgit budget on the left.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mobile Sticky Summary Bar so phone users see live spend while editing */}
        {result && (
          <div className="mobile-calc-bar" aria-hidden="true">
            <div>
              <span className="mobile-calc-bar__label">Monthly spend</span>
              <span className="mobile-calc-bar__val num">
                RM&nbsp;
                {(shockDelta === 0 ? result.monthlySpend : result.shockMonthlySpend).toFixed(2)}
              </span>
            </div>
            <span className="mobile-calc-bar__meta num">
              {result.monthlySubsidySavings > 0
                ? `Saves RM\u00A0${result.monthlySubsidySavings.toFixed(0)}/mo`
                : `RM\u00A0${result.weeklySpend.toFixed(2)}/wk`}
            </span>
          </div>
        )}
      </section>
    </>
  );
}
