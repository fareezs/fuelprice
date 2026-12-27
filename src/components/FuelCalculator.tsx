import { useMemo, useState } from 'react';
import type { FuelPriceRecord, SeriesKey } from '../types/fuel';
import {
  BUDI95_MONTHLY_QUOTA_LITRES,
  SERIES_CATALOG,
  SERIES_MAP,
  calculatePersonalFuelCost,
  formatRM,
} from '../utils/fuelAnalytics';

interface FuelCalculatorProps {
  latestRecord: FuelPriceRecord | null;
}

const SENSITIVITY_STEPS = [-0.5, -0.2, 0, 0.2, 0.5, 1.0];

export function FuelCalculator({ latestRecord }: FuelCalculatorProps) {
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

  return (
    <>
      <section className="page-banner" aria-labelledby="calculator-heading">
        <div className="container page-banner__grid">
          <h1 id="calculator-heading">Estimate your real fuel spend</h1>
          <p className="lead page-banner__lead">
            Live OpenDOSM rates with Malaysia’s 300-litre monthly BUDI95 cap.
          </p>
        </div>
      </section>

      <section id="calculator" className="section" aria-label="Fuel cost calculator">
        <div className="container">

        {!latestRecord ? (
          <div className="state-panel">
            <h3>Awaiting live OpenDOSM rates</h3>
            <p>The calculator loads active Ministry of Finance prices directly from data.gov.my.</p>
          </div>
        ) : (
          <div className="calculator-layout">
            <form
              className="calculator-form"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Personal fuel cost calculator"
              noValidate
            >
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
                    className="pill-toggle"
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
                    className="pill-toggle"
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
                    className="pill-toggle"
                    aria-pressed={period === 'weekly'}
                    onClick={() => setPeriod('weekly')}
                  >
                    Weekly
                  </button>
                  <button
                    type="button"
                    className="pill-toggle"
                    aria-pressed={period === 'monthly'}
                    onClick={() => setPeriod('monthly')}
                  >
                    Monthly
                  </button>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="calc-amount" className="field-label">
                  {inputMode === 'litres' ? `${period} volume (litres)` : `${period} budget (RM)`}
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
                  {amountError ?? 'Typical compact sedan tank: 35 to 45 litres.'}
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
                    Floating market shock
                  </label>
                  <span className="num">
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
              </div>
            </form>

            <div className="calculator-results" aria-live="polite">
              {result ? (
                <>
                  <div className="result-headline-strip">
                    <div className="result-metric">
                      <span className="figure-cell__label">Weekly spend</span>
                      <span className="result-metric__value num">
                        RM&nbsp;
                        {result.weeklySpend.toLocaleString('en-MY', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                      <span className="figure-cell__sub num">
                        {result.weeklyLitres.toFixed(1)} L / week
                      </span>
                    </div>

                    <div className="result-metric">
                      <span className="figure-cell__label">Monthly spend</span>
                      <span className="result-metric__value result-metric__value--accent num">
                        RM&nbsp;
                        {result.monthlySpend.toLocaleString('en-MY', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                      <span className="figure-cell__sub num">
                        {result.monthlyLitres.toFixed(1)} L / month
                      </span>
                    </div>

                    <div className="result-metric">
                      <span className="figure-cell__label">Annual spend</span>
                      <span className="result-metric__value num">
                        RM&nbsp;
                        {result.annualSpend.toLocaleString('en-MY', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                      <span className="figure-cell__sub num">
                        {result.estimatedMonthlyKm
                          ? `~${Math.round(result.estimatedMonthlyKm).toLocaleString(
                              'en-MY',
                            )} km / month`
                          : '52-week projection'}
                      </span>
                    </div>
                  </div>

                  <div className="quota-disclosure">
                    <p className="num">
                      Blended rate: <strong>RM&nbsp;{result.effectiveRate.toFixed(2)}/L</strong>{' '}
                      (official release {latestRecord.date}, 52/12 weeks per month).
                    </p>
                    {result.quotaApplied ? (
                      <p className="num">
                        BUDI95 {BUDI95_MONTHLY_QUOTA_LITRES} L cap:{' '}
                        <strong>{result.subsidisedMonthlyLitres.toFixed(1)} L</strong> at{' '}
                        {formatRM(latestRecord.ron95_budi95)} plus{' '}
                        <strong>{result.overflowMonthlyLitres.toFixed(1)} L</strong> overflow at
                        market RON95 ({formatRM(result.marketRate)}). Monthly subsidy cushion:{' '}
                        <strong>RM&nbsp;{result.monthlySubsidySavings.toFixed(2)}</strong>.
                      </p>
                    ) : result.monthlySubsidySavings > 0 ? (
                      <p className="num">
                        Targeted tier saves{' '}
                        <strong>RM&nbsp;{result.monthlySubsidySavings.toFixed(2)}/month</strong>{' '}
                        against market rate ({formatRM(result.marketRate)}/L).
                      </p>
                    ) : null}

                    {shockDelta !== 0 && (
                      <p className="num">
                        Simulated market move ({shockDelta > 0 ? '+' : '-'}RM&nbsp;
                        {Math.abs(shockDelta).toFixed(2)}/L): projected monthly bill{' '}
                        <strong>RM&nbsp;{result.shockMonthlySpend.toFixed(2)}</strong> (
                        {result.shockMonthlyDiff >= 0 ? '+' : '-'}RM&nbsp;
                        {Math.abs(result.shockMonthlyDiff).toFixed(2)}/month).
                      </p>
                    )}
                  </div>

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
                </>
              ) : (
                <div className="state-panel">
                  <h3>Fix the highlighted field to calculate spend</h3>
                  <p>Enter a positive litre volume or ringgit budget on the left.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      </section>
    </>
  );
}
