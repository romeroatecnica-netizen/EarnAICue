import type {LangCode} from '@/src/constants/seo';
import type {UiDictionary} from '@/src/i18n/types';
import type {CalculatorParams, TrackId, TrackMeta} from '@/src/types/course';
import {AlertTriangle, BarChart3, CheckCircle2, XCircle} from 'lucide-react';

interface ViabilityCalculatorProps {
  dict: UiDictionary;
  lang: LangCode;
  tracks: TrackMeta[];
  activeTrack: TrackId;
  params: CalculatorParams;
  onChangeParams: (next: CalculatorParams) => void;
}

interface ChartLabels {
  breakdownTitle: string;
  toolOverheadLabel: string;
  netRetainedLabel: string;
  gaugeTitle: string;
  gaugeBreakEven: string;
  gaugeTarget: string;
  gaugeLeverage: string;
  gaugeHint: string;
  compareTitle: string;
  compareCurrentBar: string;
  compareNote: string;
  trajectoryTitle: string;
  trajectoryNote: string;
  monthPrefix: string;
}

const CHART_LABELS: Record<'en' | 'es' | 'de', ChartLabels> = {
  en: {
    breakdownTitle: 'Revenue vs. Tool Overhead Split',
    toolOverheadLabel: 'Tools & hosting',
    netRetainedLabel: 'Net retained margin',
    gaugeTitle: 'Effective Hourly Rate Thresholds',
    gaugeBreakEven: '$0/h break-even',
    gaugeTarget: '$25/h healthy floor',
    gaugeLeverage: '$60/h+ leverage',
    gaugeHint:
      'Compares your simulated net hourly yield (including human QA time) against typical freelance/product viability floors.',
    compareTitle: '5-Track Scenario Comparator (Effective $/h)',
    compareCurrentBar: 'Your simulation',
    compareNote:
      'Reference presets reflect typical unit economics per track; click any track button above to load its baseline.',
    trajectoryTitle: '12-Month Cumulative Net Projection (Illustrative)',
    trajectoryNote:
      'Linear educational projection assuming steady monthly delivery volume and constant tool overhead.',
    monthPrefix: 'M',
  },
  es: {
    breakdownTitle: 'Desglose proporcional: ingreso frente a costes',
    toolOverheadLabel: 'Herramientas y hosting',
    netRetainedLabel: 'Margen neto retenido',
    gaugeTitle: 'Umbrales de tarifa efectiva por hora',
    gaugeBreakEven: '0 $/h equilibrio',
    gaugeTarget: '25 $/h umbral sano',
    gaugeLeverage: '60 $/h+ escalable',
    gaugeHint:
      'Sitúa tu tarifa neta simulada (incluyendo revisión humana) frente a referencias habituales de viabilidad.',
    compareTitle: 'Comparador visual de las 5 vías ($/h efectivo)',
    compareCurrentBar: 'Tu simulación',
    compareNote:
      'Las referencias reflejan escenarios tipo de cada vía; pulsa cualquier botón superior para cargar su base.',
    trajectoryTitle: 'Evolución acumulada a 12 meses (orientativa)',
    trajectoryNote:
      'Proyección educativa lineal manteniendo entregas mensuales constantes y costes fijos de herramientas.',
    monthPrefix: 'M',
  },
  de: {
    breakdownTitle: 'Proportionale Aufteilung: Umsatz vs. Toolkosten',
    toolOverheadLabel: 'Tools & Hosting',
    netRetainedLabel: 'Netto-Überschuss',
    gaugeTitle: 'Schwellenwerte für den effektiven Stundensatz',
    gaugeBreakEven: '0 $/h Gewinnschwelle',
    gaugeTarget: '25 $/h tragfähig',
    gaugeLeverage: '60 $/h+ skaliert',
    gaugeHint:
      'Ordnet Ihren simulierten Netto-Stundensatz (inkl. menschlicher QA) entlang klarer Richtwerte ein.',
    compareTitle: 'Szenario-Vergleich der 5 Wege ($/h effektiv)',
    compareCurrentBar: 'Ihre Simulation',
    compareNote:
      'Referenzwerte zeigen typische Ausgangsmodelle je Weg; wählen Sie oben ein Modell zum Laden.',
    trajectoryTitle: 'Kumulierte 12-Monats-Entwicklung (illustrativ)',
    trajectoryNote:
      'Lineare Bildungsprojektion bei konstanter monatlicher Auslieferung und stabilen Fixkosten.',
    monthPrefix: 'M',
  },
};

function getChartLabels(lang: LangCode): ChartLabels {
  if (lang === 'es') return CHART_LABELS.es;
  if (lang === 'de') return CHART_LABELS.de;
  return CHART_LABELS.en;
}

function computeHourlyRate(p: CalculatorParams): number {
  const hours = Math.max(0.5, p.executionHours + p.reviewHours) * Math.max(1, p.unitsPerMonth);
  const gross = p.targetPrice * Math.max(1, p.unitsPerMonth);
  const net = gross - p.monthlyToolCost;
  return hours > 0 ? net / hours : 0;
}

export function ViabilityCalculator({
  dict,
  lang,
  tracks,
  activeTrack,
  params,
  onChangeParams,
}: ViabilityCalculatorProps) {
  const chartCopy = getChartLabels(lang);

  // Core formulas preserved strictly intact
  const totalHoursPerUnit = Math.max(0.5, params.executionHours + params.reviewHours);
  const totalMonthlyHours = totalHoursPerUnit * Math.max(1, params.unitsPerMonth);
  const grossRevenue = params.targetPrice * Math.max(1, params.unitsPerMonth);
  const netProfit = grossRevenue - params.monthlyToolCost;
  const effectiveHourlyRate = totalMonthlyHours > 0 ? netProfit / totalMonthlyHours : 0;
  const marginPct = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;

  const updateField = (field: keyof CalculatorParams, rawValue: string) => {
    const parsed = Number(rawValue);
    const safeVal = Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
    onChangeParams({
      ...params,
      [field]: field === 'unitsPerMonth' ? Math.max(1, Math.round(safeVal)) : safeVal,
    });
  };

  const applyTrackPreset = (track: TrackMeta) => {
    onChangeParams(track.calculatorPreset);
  };

  const isNegative = netProfit <= 0;
  const isHealthy = !isNegative && effectiveHourlyRate >= 25 && marginPct >= 50;

  // Proportional bar math
  const costSharePct =
    grossRevenue > 0 ? Math.min(100, Math.max(0, (params.monthlyToolCost / grossRevenue) * 100)) : 100;
  const netSharePct = grossRevenue > 0 ? Math.max(0, 100 - costSharePct) : 0;

  // Hourly rate threshold gauge math (0 to 80 $/h scale)
  const gaugeMax = 80;
  const gaugePosPct = Math.min(100, Math.max(0, (effectiveHourlyRate / gaugeMax) * 100));
  const targetMarkerPct = (25 / gaugeMax) * 100;
  const leverageMarkerPct = (60 / gaugeMax) * 100;

  // 5-Track comparison data + current simulation
  const trackBars = tracks.map((t) => ({
    id: t.id,
    label: `${t.code} ${t.shortTitle}`,
    rate: computeHourlyRate(t.calculatorPreset),
    isActivePreset: t.id === activeTrack,
  }));
  const maxCompareRate = Math.max(
    40,
    effectiveHourlyRate,
    ...trackBars.map((b) => Math.max(0, b.rate))
  );

  // 12-Month cumulative net trajectory
  const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const monthlyPoints = months.map((m) => ({
    month: m,
    value: netProfit * m,
  }));
  const maxAbsVal = Math.max(500, ...monthlyPoints.map((pt) => Math.abs(pt.value)));

  const svgWidth = 420;
  const svgHeight = 148;
  const padL = 48;
  const padR = 16;
  const padT = 16;
  const padB = 26;
  const plotW = svgWidth - padL - padR;
  const plotH = svgHeight - padT - padB;

  const yMin = netProfit < 0 ? -maxAbsVal : 0;
  const yMax = netProfit < 0 ? maxAbsVal * 0.25 : maxAbsVal;
  const ySpan = Math.max(1, yMax - yMin);

  const mapX = (monthIndex: number) => padL + (monthIndex / 11) * plotW;
  const mapY = (val: number) => padT + ((yMax - val) / ySpan) * plotH;

  const zeroY = mapY(0);
  const polylinePoints = monthlyPoints
    .map((pt, idx) => `${mapX(idx).toFixed(1)},${mapY(pt.value).toFixed(1)}`)
    .join(' ');
  const areaPoints = `${mapX(0).toFixed(1)},${zeroY.toFixed(1)} ${polylinePoints} ${mapX(11).toFixed(1)},${zeroY.toFixed(1)}`;

  const formatCompactCurrency = (val: number) => {
    const abs = Math.abs(val);
    const sign = val < 0 ? '-' : '';
    if (abs >= 1000) return `${sign}$${(abs / 1000).toFixed(1)}k`;
    return `${sign}$${abs.toFixed(0)}`;
  };

  return (
    <section
      id="margin-simulator"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6 print-break-inside-avoid"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2 text-[#1E40AF]">
            <BarChart3 aria-hidden="true" className="h-5 w-5 shrink-0" />
            <h2 className="text-xl font-bold text-slate-900">{dict.calcTitle}</h2>
          </div>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">{dict.calcSubtitle}</p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 me-1">{dict.calcLoadPreset}:</span>
          {tracks.map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => applyTrackPreset(track)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                track.id === activeTrack
                  ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {track.code} · {track.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Row 1: Inputs & KPI Readouts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sim-exec-hours" className="block text-xs font-semibold text-slate-700">
              {dict.calcExecHours}
            </label>
            <input
              id="sim-exec-hours"
              type="number"
              min={0.5}
              step={0.5}
              value={params.executionHours}
              onChange={(e) => updateField('executionHours', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="sim-review-hours"
              className="block text-xs font-semibold text-slate-700"
            >
              {dict.calcReviewHours}
            </label>
            <input
              id="sim-review-hours"
              type="number"
              min={0}
              step={0.5}
              value={params.reviewHours}
              onChange={(e) => updateField('reviewHours', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="sim-tool-cost" className="block text-xs font-semibold text-slate-700">
              {dict.calcToolCost}
            </label>
            <input
              id="sim-tool-cost"
              type="number"
              min={0}
              step={1}
              value={params.monthlyToolCost}
              onChange={(e) => updateField('monthlyToolCost', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="sim-target-price"
              className="block text-xs font-semibold text-slate-700"
            >
              {dict.calcTargetPrice}
            </label>
            <input
              id="sim-target-price"
              type="number"
              min={0}
              step={5}
              value={params.targetPrice}
              onChange={(e) => updateField('targetPrice', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="sim-units" className="block text-xs font-semibold text-slate-700">
              {dict.calcUnitsPerMonth}
            </label>
            <input
              id="sim-units"
              type="number"
              min={1}
              step={1}
              value={params.unitsPerMonth}
              onChange={(e) => updateField('unitsPerMonth', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-xs text-slate-500">{dict.calcTotalHours}</div>
              <div className="mt-1 text-lg font-bold font-mono-tabular text-slate-900">
                {totalMonthlyHours.toFixed(1)} h
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-xs text-slate-500">{dict.calcGrossRevenue}</div>
              <div className="mt-1 text-lg font-bold font-mono-tabular text-slate-900">
                ${grossRevenue.toFixed(0)}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-xs text-slate-500">{dict.calcNetProfit}</div>
              <div
                className={`mt-1 text-lg font-bold font-mono-tabular ${
                  netProfit >= 0 ? 'text-[#059669]' : 'text-rose-700'
                }`}
              >
                ${netProfit.toFixed(0)}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 col-span-1 sm:col-span-2">
              <div className="text-xs text-slate-500">{dict.calcHourlyRate}</div>
              <div
                className={`mt-1 text-xl font-bold font-mono-tabular ${
                  isHealthy ? 'text-[#059669]' : isNegative ? 'text-rose-700' : 'text-[#D97706]'
                }`}
              >
                ${effectiveHourlyRate.toFixed(2)} / h
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-xs text-slate-500">{dict.calcMarginPct}</div>
              <div className="mt-1 text-xl font-bold font-mono-tabular text-slate-900">
                {marginPct.toFixed(1)}%
              </div>
            </div>
          </div>

          <div
            className={`flex items-start gap-2.5 rounded-lg border p-3 text-xs font-medium ${
              isNegative
                ? 'border-rose-200 bg-rose-50 text-rose-800'
                : isHealthy
                ? 'border-emerald-200 bg-emerald-50 text-[#059669]'
                : 'border-amber-200 bg-amber-50 text-[#B45309]'
            }`}
          >
            {isNegative ? (
              <XCircle aria-hidden="true" className="h-4 w-4 shrink-0 mt-0.5" />
            ) : isHealthy ? (
              <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0 mt-0.5" />
            )}
            <span>
              {isNegative
                ? dict.calcStatusNegative
                : isHealthy
                ? dict.calcStatusHealthy
                : dict.calcStatusTight}
            </span>
          </div>

          <p className="text-xs text-slate-500">{dict.calcDisclaimer}</p>
        </div>
      </div>

      {/* Row 2: Lightweight Visual Charts (Zero External Chart Libraries) */}
      <div className="grid grid-cols-1 gap-5 border-t border-slate-200 pt-5 lg:grid-cols-12">
        {/* Visual 1 & 2: Proportional Split + Hourly Rate Threshold Gauge */}
        <div className="lg:col-span-5 space-y-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          {/* Proportional Split Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-900">
              <span>{chartCopy.breakdownTitle}</span>
              <span className="font-mono-tabular text-slate-600">${grossRevenue.toFixed(0)}</span>
            </div>
            <div
              className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-200"
              role="img"
              aria-label={`${chartCopy.netRetainedLabel}: ${netSharePct.toFixed(0)}%, ${chartCopy.toolOverheadLabel}: ${costSharePct.toFixed(0)}%`}
            >
              <div
                className="h-full bg-[#059669] transition-all duration-200"
                style={{width: `${netSharePct}%`}}
              />
              <div
                className="h-full bg-[#D97706] transition-all duration-200"
                style={{width: `${costSharePct}%`}}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 font-mono-tabular">
              <span>
                <span className="inline-block h-2 w-2 rounded-xs bg-[#059669] me-1.5" />
                {chartCopy.netRetainedLabel}: {netSharePct.toFixed(1)}%
              </span>
              <span>
                <span className="inline-block h-2 w-2 rounded-xs bg-[#D97706] me-1.5" />
                {chartCopy.toolOverheadLabel}: {costSharePct.toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Effective Hourly Rate Threshold Gauge */}
          <div className="space-y-2 border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-900">
              <span>{chartCopy.gaugeTitle}</span>
              <span className="font-mono-tabular text-[#1E40AF]">
                ${effectiveHourlyRate.toFixed(2)}/h
              </span>
            </div>

            <div className="relative pt-2 pb-4">
              <div className="h-3 w-full rounded-full bg-gradient-to-r from-amber-200 via-emerald-200 to-blue-200" />
              {/* $25/h marker */}
              <div
                className="absolute top-1.5 h-4 w-0.5 bg-slate-700"
                style={{left: `${targetMarkerPct}%`}}
                aria-hidden="true"
              />
              {/* $60/h marker */}
              <div
                className="absolute top-1.5 h-4 w-0.5 bg-[#1E40AF]"
                style={{left: `${leverageMarkerPct}%`}}
                aria-hidden="true"
              />
              {/* Current value indicator */}
              <div
                className="absolute top-0.5 h-5 w-2.5 -translate-x-1/2 rounded-sm border-2 border-white bg-slate-900 shadow-xs transition-all duration-200"
                style={{left: `${gaugePosPct}%`}}
                aria-hidden="true"
              />
              <div className="mt-2 flex items-center justify-between text-[11px] font-mono-tabular text-slate-500">
                <span>{chartCopy.gaugeBreakEven}</span>
                <span>{chartCopy.gaugeTarget}</span>
                <span>{chartCopy.gaugeLeverage}</span>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-500">{chartCopy.gaugeHint}</p>
          </div>
        </div>

        {/* Visual 3: 5-Track Side-by-Side Scenario Comparator */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between space-y-3">
            <div className="text-xs font-bold text-slate-900">{chartCopy.compareTitle}</div>
            <div className="space-y-2">
              {trackBars.map((bar) => {
                const widthPct = Math.max(4, Math.min(100, (Math.max(0, bar.rate) / maxCompareRate) * 100));
                return (
                  <div key={bar.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={`truncate ${
                          bar.isActivePreset ? 'font-bold text-[#1E40AF]' : 'text-slate-700'
                        }`}
                      >
                        {bar.label}
                      </span>
                      <span className="font-mono-tabular font-semibold text-slate-800 shrink-0">
                        ${bar.rate.toFixed(0)}/h
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          bar.isActivePreset ? 'bg-[#1E40AF]' : 'bg-slate-400'
                        }`}
                        style={{width: `${widthPct}%`}}
                      />
                    </div>
                  </div>
                );
              })}

              {/* Highlighted Current User Simulation Bar */}
              <div className="border-t border-slate-200 pt-2 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-[#059669]">{chartCopy.compareCurrentBar}</span>
                  <span className="font-mono-tabular font-bold text-[#059669]">
                    ${effectiveHourlyRate.toFixed(1)}/h
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      isNegative ? 'bg-rose-600' : 'bg-[#059669]'
                    }`}
                    style={{
                      width: `${Math.max(
                        4,
                        Math.min(100, (Math.max(0, effectiveHourlyRate) / maxCompareRate) * 100)
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500">{chartCopy.compareNote}</p>
          </div>

          {/* Visual 4: 12-Month Cumulative Net Projection SVG */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-900">
              <span>{chartCopy.trajectoryTitle}</span>
              <span
                className={`font-mono-tabular ${
                  netProfit >= 0 ? 'text-[#059669]' : 'text-rose-700'
                }`}
              >
                {formatCompactCurrency(netProfit * 12)}
              </span>
            </div>

            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              role="img"
              aria-label={`${chartCopy.trajectoryTitle}: ${formatCompactCurrency(netProfit * 12)}`}
              className="w-full h-auto block"
            >
              {/* Horizontal reference lines */}
              {[0, 0.5, 1].map((ratio) => {
                const y = padT + ratio * plotH;
                const val = yMax - ratio * ySpan;
                return (
                  <g key={ratio}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={svgWidth - padR}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 6}
                      y={y + 3.5}
                      textAnchor="end"
                      fill="#64748B"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {formatCompactCurrency(val)}
                    </text>
                  </g>
                );
              })}

              {/* Zero baseline */}
              <line
                x1={padL}
                y1={zeroY}
                x2={svgWidth - padR}
                y2={zeroY}
                stroke="#94A3B8"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Area fill */}
              <polygon
                points={areaPoints}
                fill={netProfit >= 0 ? '#059669' : '#E11D48'}
                fillOpacity="0.12"
              />

              {/* Trend line */}
              <polyline
                fill="none"
                stroke={netProfit >= 0 ? '#059669' : '#E11D48'}
                strokeWidth="2.2"
                strokeLinejoin="round"
                points={polylinePoints}
              />

              {/* Milestone dots at M1, M6, M12 */}
              {[0, 5, 11].map((idx) => {
                const pt = monthlyPoints[idx];
                return (
                  <g key={idx}>
                    <circle
                      cx={mapX(idx)}
                      cy={mapY(pt.value)}
                      r="3.5"
                      fill={netProfit >= 0 ? '#059669' : '#E11D48'}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <text
                      x={mapX(idx)}
                      y={svgHeight - 8}
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {chartCopy.monthPrefix}
                      {pt.month}
                    </text>
                  </g>
                );
              })}
            </svg>

            <p className="text-[11px] leading-relaxed text-slate-500">
              {chartCopy.trajectoryNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
