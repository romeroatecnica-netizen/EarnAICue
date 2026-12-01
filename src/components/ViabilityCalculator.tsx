import type {UiDictionary} from '@/src/i18n/types';
import type {CalculatorParams, TrackId, TrackMeta} from '@/src/types/course';
import {AlertTriangle, Calculator, CheckCircle2, XCircle} from 'lucide-react';

interface ViabilityCalculatorProps {
  dict: UiDictionary;
  tracks: TrackMeta[];
  activeTrack: TrackId;
  params: CalculatorParams;
  onChangeParams: (next: CalculatorParams) => void;
}

export function ViabilityCalculator({
  dict,
  tracks,
  activeTrack,
  params,
  onChangeParams,
}: ViabilityCalculatorProps) {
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

  return (
    <section
      id="margin-calculator"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-break-inside-avoid"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2 text-[#1E40AF]">
            <Calculator aria-hidden="true" className="h-5 w-5 shrink-0" />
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

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-exec-hours" className="block text-xs font-semibold text-slate-700">
              {dict.calcExecHours}
            </label>
            <input
              id="calc-exec-hours"
              type="number"
              min={0.5}
              step={0.5}
              value={params.executionHours}
              onChange={(e) => updateField('executionHours', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="calc-review-hours" className="block text-xs font-semibold text-slate-700">
              {dict.calcReviewHours}
            </label>
            <input
              id="calc-review-hours"
              type="number"
              min={0}
              step={0.5}
              value={params.reviewHours}
              onChange={(e) => updateField('reviewHours', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="calc-tool-cost" className="block text-xs font-semibold text-slate-700">
              {dict.calcToolCost}
            </label>
            <input
              id="calc-tool-cost"
              type="number"
              min={0}
              step={1}
              value={params.monthlyToolCost}
              onChange={(e) => updateField('monthlyToolCost', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="calc-target-price" className="block text-xs font-semibold text-slate-700">
              {dict.calcTargetPrice}
            </label>
            <input
              id="calc-target-price"
              type="number"
              min={0}
              step={5}
              value={params.targetPrice}
              onChange={(e) => updateField('targetPrice', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="calc-units" className="block text-xs font-semibold text-slate-700">
              {dict.calcUnitsPerMonth}
            </label>
            <input
              id="calc-units"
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
    </section>
  );
}
