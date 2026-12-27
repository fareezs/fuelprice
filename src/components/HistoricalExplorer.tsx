import { useMemo, useState } from 'react';
import { POLICY_MILESTONES } from '../data/policyEvents';
import type { DateRangePreset, FuelPriceRecord, PolicyMilestone, SeriesKey } from '../types/fuel';
import {
  SERIES_CATALOG,
  SERIES_MAP,
  buildCsvDownload,
  compareTwoPeriods,
  computeSeriesStats,
  filterLevelsByRange,
  formatDisplayDate,
  formatPercent,
  formatRM,
} from '../utils/fuelAnalytics';

interface HistoricalExplorerProps {
  levels: FuelPriceRecord[];
  preset: DateRangePreset;
  customStart: string;
  customEnd: string;
  activeSeries: SeriesKey[];
  onPresetChange: (preset: DateRangePreset) => void;
  onCustomDatesChange: (start: string, end: string) => void;
  onToggleSeries: (key: SeriesKey) => void;
}

const PRESETS: Array<{ value: DateRangePreset; label: string }> = [
  { value: '3M', label: '3M' },
  { value: '1Y', label: '1Y' },
  { value: '3Y', label: '3Y' },
  { value: '5Y', label: '5Y' },
  { value: 'ALL', label: 'All (2017+)' },
];

const COMPARISON_PRESETS = [
  {
    id: 'shock-2022-vs-2026',
    label: '2022 Ukraine shock vs 2026 shock',
    aStart: '2022-03-01',
    aEnd: '2022-09-30',
    bStart: '2026-03-01',
    bEnd: '2026-09-30',
  },
  {
    id: 'diesel-pre-vs-post',
    label: 'Pre-float vs post-float diesel',
    aStart: '2023-01-01',
    aEnd: '2023-12-31',
    bStart: '2024-06-10',
    bEnd: '2025-05-31',
  },
];

export function HistoricalExplorer({
  levels,
  preset,
  customStart,
  customEnd,
  activeSeries,
  onPresetChange,
  onCustomDatesChange,
  onToggleSeries,
}: HistoricalExplorerProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedMilestone, setSelectedMilestone] = useState<PolicyMilestone | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [compareSeries, setCompareSeries] = useState<SeriesKey>('ron97');
  const [windowAStart, setWindowAStart] = useState('2022-03-01');
  const [windowAEnd, setWindowAEnd] = useState('2022-09-30');
  const [windowBStart, setWindowBStart] = useState('2026-03-01');
  const [windowBEnd, setWindowBEnd] = useState('2026-09-30');

  const dateValidationError =
    preset === 'CUSTOM' && customStart && customEnd && customStart > customEnd
      ? 'Start date must be on or before end date.'
      : null;

  const filteredLevels = useMemo(() => {
    if (dateValidationError) return [];
    return filterLevelsByRange(levels, preset, customStart, customEnd);
  }, [levels, preset, customStart, customEnd, dateValidationError]);

  const inspectedIdx =
    hoveredIdx !== null && hoveredIdx < filteredLevels.length
      ? hoveredIdx
      : filteredLevels.length > 0
        ? filteredLevels.length - 1
        : null;

  const inspectedRow = inspectedIdx !== null ? filteredLevels[inspectedIdx] : null;
  const leadSeries: SeriesKey = activeSeries[0] ?? 'ron95';
  const leadStats = useMemo(
    () => computeSeriesStats(filteredLevels, leadSeries),
    [filteredLevels, leadSeries],
  );

  const latestRecord = levels.length > 0 ? levels[levels.length - 1] : null;
  const currentSubsidySpread =
    latestRecord && latestRecord.ron95 !== null && latestRecord.ron95_budi95 !== null
      ? Math.round((latestRecord.ron95 - latestRecord.ron95_budi95) * 100) / 100
      : null;

  const visibleMilestones = useMemo(() => {
    if (filteredLevels.length === 0) return [];
    const minD = filteredLevels[0].date;
    const maxD = filteredLevels[filteredLevels.length - 1].date;
    return POLICY_MILESTONES.filter((m) => m.date >= minD && m.date <= maxD);
  }, [filteredLevels]);

  const comparison = useMemo(
    () =>
      compareTwoPeriods(
        levels,
        compareSeries,
        windowAStart,
        windowAEnd,
        windowBStart,
        windowBEnd,
      ),
    [levels, compareSeries, windowAStart, windowAEnd, windowBStart, windowBEnd],
  );

  const chartW = 1040;
  const chartH = 380;
  const padL = 62;
  const padR = 24;
  const padT = 20;
  const padB = 42;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const { yMin, yMax, yTicks } = useMemo(() => {
    let minVal = Infinity;
    let maxVal = -Infinity;
    for (const row of filteredLevels) {
      for (const key of activeSeries) {
        const v = row[key];
        if (v !== null) {
          if (v < minVal) minVal = v;
          if (v > maxVal) maxVal = v;
        }
      }
    }
    if (!Number.isFinite(minVal) || !Number.isFinite(maxVal)) {
      return { yMin: 1, yMax: 5, yTicks: [1, 2, 3, 4, 5] };
    }
    const low = Math.max(0, Math.floor((minVal - 0.25) * 2) / 2);
    const high = Math.ceil((maxVal + 0.35) * 2) / 2;
    const step = high - low > 4 ? 1 : 0.5;
    const ticks: number[] = [];
    for (let v = low; v <= high + 0.001; v += step) {
      ticks.push(Math.round(v * 100) / 100);
    }
    return { yMin: low, yMax: high, yTicks: ticks };
  }, [filteredLevels, activeSeries]);

  const xForIndex = (idx: number) => {
    if (filteredLevels.length <= 1) return padL;
    return padL + (idx / (filteredLevels.length - 1)) * plotW;
  };

  const yForValue = (val: number) => {
    const span = yMax - yMin || 1;
    return padT + plotH - ((val - yMin) / span) * plotH;
  };

  const seriesPaths = useMemo(() => {
    return activeSeries.map((key) => {
      const segments: string[] = [];
      let currentSegment: string[] = [];
      filteredLevels.forEach((row, idx) => {
        const v = row[key];
        if (v === null) {
          if (currentSegment.length > 0) {
            segments.push(currentSegment.join(' '));
            currentSegment = [];
          }
          return;
        }
        const x = xForIndex(idx).toFixed(1);
        const y = yForValue(v).toFixed(1);
        currentSegment.push(currentSegment.length === 0 ? `M ${x} ${y}` : `L ${x} ${y}`);
      });
      if (currentSegment.length > 0) {
        segments.push(currentSegment.join(' '));
      }
      return { key, d: segments.join(' ') };
    });
  }, [activeSeries, filteredLevels, yMin, yMax]);

  const xTickIndices = useMemo(() => {
    const n = filteredLevels.length;
    if (n === 0) return [];
    if (n <= 6) return filteredLevels.map((_, i) => i);
    const out: number[] = [];
    for (let i = 0; i < 6; i++) {
      out.push(Math.round((i / 5) * (n - 1)));
    }
    return Array.from(new Set(out));
  }, [filteredLevels]);

  const findNearestIndexForDate = (targetDate: string): number => {
    if (filteredLevels.length === 0) return 0;
    let bestIdx = 0;
    let bestDiff = Infinity;
    const targetMs = Date.parse(targetDate);
    filteredLevels.forEach((row, idx) => {
      const diff = Math.abs(Date.parse(row.date) - targetMs);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = idx;
      }
    });
    return bestIdx;
  };

  const handlePointerInspect = (event: React.MouseEvent<SVGSVGElement>) => {
    if (filteredLevels.length === 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = ((event.clientX - rect.left) / rect.width) * chartW;
    const ratio = Math.max(0, Math.min(1, (relX - padL) / plotW));
    setHoveredIdx(Math.round(ratio * (filteredLevels.length - 1)));
  };

  const handleChartKeyDown = (event: React.KeyboardEvent<SVGSVGElement>) => {
    if (filteredLevels.length === 0) return;
    const current = inspectedIdx ?? filteredLevels.length - 1;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setHoveredIdx(Math.max(0, current - 1));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setHoveredIdx(Math.min(filteredLevels.length - 1, current + 1));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setHoveredIdx(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setHoveredIdx(filteredLevels.length - 1);
    }
  };

  const handleDownloadCsv = () => {
    if (filteredLevels.length === 0) return;
    const csvText = buildCsvDownload(filteredLevels, activeSeries);
    const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `malaysia-fuelprice-${filteredLevels[0].date}-to-${
      filteredLevels[filteredLevels.length - 1].date
    }.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyShareLink = async () => {
    const params = new URLSearchParams();
    params.set('preset', preset);
    if (filteredLevels.length > 0) {
      params.set('from', filteredLevels[0].date);
      params.set('to', filteredLevels[filteredLevels.length - 1].date);
    }
    params.set('series', activeSeries.join(','));
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}#history`;
    window.history.replaceState(null, '', `?${params.toString()}#history`);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareFeedback('Chart link copied.');
    } catch {
      setShareFeedback('URL updated for sharing.');
    }
  };

  const minDatasetDate = levels[0]?.date ?? '2017-03-30';
  const maxDatasetDate = levels[levels.length - 1]?.date ?? '2026-12-24';

  return (
    <>
      <section className="page-banner" aria-labelledby="history-heading">
        <div className="container page-banner__grid">
          <h1 id="history-heading">Nine years of Malaysian fuel prices</h1>
          <p className="lead page-banner__lead">
            Compare floating rates, inspect policy breaks, and export CSV tables.
          </p>
        </div>
      </section>

      <section id="history" className="section" aria-label="Interactive historical fuel chart">
        <div className="container">

        <div className="explorer-toolbar">
          <div className="preset-group" role="group" aria-label="Date range presets">
            {PRESETS.map((item) => (
              <button
                key={item.value}
                type="button"
                className="pill-toggle"
                aria-pressed={preset === item.value}
                onClick={() => {
                  onPresetChange(item.value);
                  setHoveredIdx(null);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="date-inputs">
            <div className="field-group">
              <label htmlFor="history-start-date" className="field-label">
                From
              </label>
              <input
                id="history-start-date"
                type="date"
                className="field-input num"
                min={minDatasetDate}
                max={maxDatasetDate}
                value={customStart || minDatasetDate}
                onChange={(e) => {
                  onCustomDatesChange(e.target.value, customEnd || maxDatasetDate);
                  setHoveredIdx(null);
                }}
              />
            </div>

            <div className="field-group">
              <label htmlFor="history-end-date" className="field-label">
                To
              </label>
              <input
                id="history-end-date"
                type="date"
                className="field-input num"
                min={minDatasetDate}
                max={maxDatasetDate}
                value={customEnd || maxDatasetDate}
                onChange={(e) => {
                  onCustomDatesChange(customStart || minDatasetDate, e.target.value);
                  setHoveredIdx(null);
                }}
              />
            </div>

            <button
              type="button"
              className="btn btn--secondary btn--compact"
              onClick={handleDownloadCsv}
              disabled={filteredLevels.length === 0}
            >
              Export CSV
            </button>

            <button
              type="button"
              className="btn btn--secondary btn--compact"
              onClick={handleCopyShareLink}
              disabled={filteredLevels.length === 0}
            >
              Share chart
            </button>
          </div>
        </div>

        {dateValidationError && (
          <p className="field-helper field-helper--error" role="alert">
            {dateValidationError}
          </p>
        )}

        {shareFeedback && (
          <p className="field-helper" role="status" aria-live="polite">
            {shareFeedback}
          </p>
        )}

        <div className="series-legend" role="group" aria-label="Toggle fuel series">
          {SERIES_CATALOG.map((meta) => {
            const isActive = activeSeries.includes(meta.key);
            return (
              <button
                key={meta.key}
                type="button"
                className="series-chip"
                aria-pressed={isActive}
                onClick={() => onToggleSeries(meta.key)}
              >
                <span
                  className="series-chip__swatch"
                  style={{ backgroundColor: meta.colorVar }}
                  aria-hidden="true"
                />
                <span>{meta.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="chart-stage">
          {filteredLevels.length === 0 ? (
            <div className="state-panel">
              <h3>No weekly records in this range</h3>
              <p>
                {dateValidationError || 'Select a broader date range or reset to the full archive.'}
              </p>
              <button
                type="button"
                className="btn btn--primary btn--compact"
                onClick={() => onPresetChange('ALL')}
              >
                Reset to 2017+
              </button>
            </div>
          ) : (
            <>
              <div className="chart-readout" aria-live="polite">
                <div>
                  <span className="chart-readout__date">
                    {inspectedRow ? formatDisplayDate(inspectedRow.date) : ''}
                  </span>
                  <p className="field-helper">
                    Hover, tap, or press Left/Right arrows on chart.
                    {yMin > 0 ? ` Axis begins at RM\u00A0${yMin.toFixed(2)}.` : ''}
                  </p>
                </div>

                <div className="chart-readout__values">
                  {inspectedRow &&
                    activeSeries.map((key) => (
                      <span key={key} className="chart-readout__item">
                        <span
                          className="series-chip__swatch"
                          style={{ backgroundColor: SERIES_MAP[key].colorVar }}
                          aria-hidden="true"
                        />
                        <span>{SERIES_MAP[key].shortLabel}:</span>
                        <span className="chart-readout__value num">
                          {formatRM(inspectedRow[key])}
                        </span>
                      </span>
                    ))}
                </div>
              </div>

              <svg
                className="chart-svg"
                viewBox={`0 0 ${chartW} ${chartH}`}
                width={chartW}
                height={chartH}
                role="img"
                tabIndex={0}
                aria-label={`Malaysian weekly fuel prices from ${filteredLevels[0].date} to ${filteredLevels[filteredLevels.length - 1].date}`}
                onMouseMove={handlePointerInspect}
                onClick={handlePointerInspect}
                onMouseLeave={() => setHoveredIdx(null)}
                onKeyDown={handleChartKeyDown}
              >
                {yTicks.map((tick) => {
                  const y = yForValue(tick);
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        x2={chartW - padR}
                        y1={y}
                        y2={y}
                        className="chart-gridline"
                      />
                      <text
                        x={padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        className="chart-axis-text num"
                      >
                        RM {tick.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

                {visibleMilestones.map((m) => {
                  const idx = findNearestIndexForDate(m.date);
                  const x = xForIndex(idx);
                  return (
                    <g key={m.id}>
                      <line
                        x1={x}
                        x2={x}
                        y1={padT}
                        y2={padT + plotH}
                        className="chart-milestone-line"
                      />
                      <circle
                        cx={x}
                        cy={padT + 8}
                        r={4}
                        fill={m.kind === 'policy' ? 'var(--color-petrol)' : 'var(--color-rise)'}
                      />
                    </g>
                  );
                })}

                {seriesPaths.map((s) => (
                  <path
                    key={s.key}
                    d={s.d}
                    fill="none"
                    stroke={SERIES_MAP[s.key].colorVar}
                    strokeWidth={s.key === leadSeries ? 2.4 : 1.9}
                    strokeDasharray={SERIES_MAP[s.key].strokeDash}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                ))}

                {inspectedIdx !== null && inspectedRow && (
                  <g>
                    <line
                      x1={xForIndex(inspectedIdx)}
                      x2={xForIndex(inspectedIdx)}
                      y1={padT}
                      y2={padT + plotH}
                      className="chart-crosshair"
                    />
                    {activeSeries.map((key) => {
                      const val = inspectedRow[key];
                      if (val === null) return null;
                      return (
                        <circle
                          key={key}
                          cx={xForIndex(inspectedIdx)}
                          cy={yForValue(val)}
                          r={4.5}
                          fill={SERIES_MAP[key].colorVar}
                          stroke="var(--color-paper)"
                          strokeWidth="2"
                        />
                      );
                    })}
                  </g>
                )}

                {xTickIndices.map((idx) => {
                  const row = filteredLevels[idx];
                  if (!row) return null;
                  return (
                    <text
                      key={row.date}
                      x={xForIndex(idx)}
                      y={chartH - 12}
                      textAnchor={
                        idx === 0
                          ? 'start'
                          : idx === filteredLevels.length - 1
                            ? 'end'
                            : 'middle'
                      }
                      className="chart-axis-text num"
                    >
                      {formatDisplayDate(row.date)}
                    </text>
                  );
                })}
              </svg>

              {visibleMilestones.length > 0 && (
                <div className="milestone-strip" aria-label="Annotated historical milestones">
                  {visibleMilestones.map((milestone) => {
                    const isSelected = selectedMilestone?.id === milestone.id;
                    return (
                      <button
                        key={milestone.id}
                        type="button"
                        className="milestone-btn"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedMilestone(isSelected ? null : milestone);
                          setHoveredIdx(findNearestIndexForDate(milestone.date));
                        }}
                      >
                        {formatDisplayDate(milestone.date)}: {milestone.shortTitle}
                      </button>
                    );
                  })}
                </div>
              )}

              {selectedMilestone && (
                <div className="milestone-callout" role="region" aria-label="Milestone note">
                  <strong>
                    {selectedMilestone.title} ({formatDisplayDate(selectedMilestone.date)})
                  </strong>
                  <p>{selectedMilestone.description}</p>
                </div>
              )}
            </>
          )}
        </div>

        <div className="figures-strip" aria-label={`Summary for ${SERIES_MAP[leadSeries].shortLabel}`}>
          <div className="figure-cell">
            <span className="figure-cell__label">{SERIES_MAP[leadSeries].shortLabel} high</span>
            <span className="figure-cell__value num">
              {leadStats.high ? formatRM(leadStats.high.value) : 'N/A'}
            </span>
            <span className="figure-cell__sub">
              {leadStats.high ? formatDisplayDate(leadStats.high.date) : 'Inactive'}
            </span>
          </div>

          <div className="figure-cell">
            <span className="figure-cell__label">{SERIES_MAP[leadSeries].shortLabel} low</span>
            <span className="figure-cell__value num">
              {leadStats.low ? formatRM(leadStats.low.value) : 'N/A'}
            </span>
            <span className="figure-cell__sub">
              {leadStats.low ? formatDisplayDate(leadStats.low.date) : 'Inactive'}
            </span>
          </div>

          <div className="figure-cell">
            <span className="figure-cell__label">Window change</span>
            <span className="figure-cell__value num">
              {leadStats.pctChange !== null ? formatPercent(leadStats.pctChange) : 'N/A'}
            </span>
            <span className="figure-cell__sub num">
              {leadStats.netChange !== null
                ? `${leadStats.netChange >= 0 ? '+' : '-'}RM\u00A0${Math.abs(
                    leadStats.netChange,
                  ).toFixed(2)} (${leadStats.count} wks)`
                : 'Select range'}
            </span>
          </div>

          <div className="figure-cell">
            <span className="figure-cell__label">BUDI95 citizen cushion</span>
            <span className="figure-cell__value figure-cell__value--accent num">
              {currentSubsidySpread !== null ? formatRM(currentSubsidySpread) : 'N/A'}
            </span>
            <span className="figure-cell__sub">Per litre vs market RON95</span>
          </div>
        </div>

        <details className="comparison-disclosure">
          <summary className="comparison-disclosure__trigger">
            <span>Compare two historical periods</span>
            <span aria-hidden="true">+</span>
          </summary>

          <div className="comparison-disclosure__body">
            <div className="preset-group">
              {COMPARISON_PRESETS.map((cp) => (
                <button
                  key={cp.id}
                  type="button"
                  className="pill-toggle"
                  onClick={() => {
                    setWindowAStart(cp.aStart);
                    setWindowAEnd(cp.aEnd);
                    setWindowBStart(cp.bStart);
                    setWindowBEnd(cp.bEnd);
                  }}
                >
                  {cp.label}
                </button>
              ))}
            </div>

            <div className="comparison-controls">
              <div className="field-group">
                <label htmlFor="compare-series-select" className="field-label">
                  Series
                </label>
                <select
                  id="compare-series-select"
                  className="field-select"
                  value={compareSeries}
                  onChange={(e) => setCompareSeries(e.target.value as SeriesKey)}
                >
                  {SERIES_CATALOG.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="date-inputs">
                <div className="field-group">
                  <label htmlFor="compare-a-start" className="field-label">
                    Period A start
                  </label>
                  <input
                    id="compare-a-start"
                    type="date"
                    className="field-input num"
                    value={windowAStart}
                    min={minDatasetDate}
                    max={maxDatasetDate}
                    onChange={(e) => setWindowAStart(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="compare-a-end" className="field-label">
                    Period A end
                  </label>
                  <input
                    id="compare-a-end"
                    type="date"
                    className="field-input num"
                    value={windowAEnd}
                    min={minDatasetDate}
                    max={maxDatasetDate}
                    onChange={(e) => setWindowAEnd(e.target.value)}
                  />
                </div>
              </div>

              <div className="date-inputs">
                <div className="field-group">
                  <label htmlFor="compare-b-start" className="field-label">
                    Period B start
                  </label>
                  <input
                    id="compare-b-start"
                    type="date"
                    className="field-input num"
                    value={windowBStart}
                    min={minDatasetDate}
                    max={maxDatasetDate}
                    onChange={(e) => setWindowBStart(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="compare-b-end" className="field-label">
                    Period B end
                  </label>
                  <input
                    id="compare-b-end"
                    type="date"
                    className="field-input num"
                    value={windowBEnd}
                    min={minDatasetDate}
                    max={maxDatasetDate}
                    onChange={(e) => setWindowBEnd(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="data-table-wrap">
              <table className="editorial-table">
                <thead>
                  <tr>
                    <th scope="col">Metric ({SERIES_MAP[compareSeries].shortLabel})</th>
                    <th scope="col" className="num">
                      Period A ({formatDisplayDate(windowAStart)} to {formatDisplayDate(windowAEnd)})
                    </th>
                    <th scope="col" className="num">
                      Period B ({formatDisplayDate(windowBStart)} to {formatDisplayDate(windowBEnd)})
                    </th>
                    <th scope="col" className="num">
                      Difference
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="editorial-table__lead-col">Weekly average</td>
                    <td className="num">{formatRM(comparison.windowA.average)}</td>
                    <td className="num">{formatRM(comparison.windowB.average)}</td>
                    <td className="num">
                      {comparison.avgDiffRM !== null
                        ? `${comparison.avgDiffRM >= 0 ? '+' : '-'}RM\u00A0${Math.abs(
                            comparison.avgDiffRM,
                          ).toFixed(2)} (${formatPercent(comparison.avgDiffPct)})`
                        : 'N/A'}
                    </td>
                  </tr>
                  <tr>
                    <td className="editorial-table__lead-col">Period peak</td>
                    <td className="num">
                      {comparison.windowA.high ? formatRM(comparison.windowA.high.value) : 'N/A'}
                    </td>
                    <td className="num">
                      {comparison.windowB.high ? formatRM(comparison.windowB.high.value) : 'N/A'}
                    </td>
                    <td className="num">
                      {comparison.peakDiffRM !== null
                        ? `${comparison.peakDiffRM >= 0 ? '+' : '-'}RM\u00A0${Math.abs(
                            comparison.peakDiffRM,
                          ).toFixed(2)}`
                        : 'N/A'}
                    </td>
                  </tr>
                  <tr>
                    <td className="editorial-table__lead-col">Period low</td>
                    <td className="num">
                      {comparison.windowA.low ? formatRM(comparison.windowA.low.value) : 'N/A'}
                    </td>
                    <td className="num">
                      {comparison.windowB.low ? formatRM(comparison.windowB.low.value) : 'N/A'}
                    </td>
                    <td className="num">
                      {comparison.windowA.low && comparison.windowB.low
                        ? `${
                            comparison.windowB.low.value - comparison.windowA.low.value >= 0
                              ? '+'
                              : '-'
                          }RM\u00A0${Math.abs(
                            comparison.windowB.low.value - comparison.windowA.low.value,
                          ).toFixed(2)}`
                        : 'N/A'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
      </section>
    </>
  );
}
