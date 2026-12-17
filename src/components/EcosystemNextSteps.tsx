import type {LangCode} from '@/src/constants/seo';
import {
  CURRENT_APP_ECOSYSTEM_CONFIG,
  getGlobalToolsByBlock,
  getNextStepsTools,
  getRegionForDisplay,
  getShortDescForLang,
  type BastelarRegion,
} from '@/src/data/bastelarEcosystem';
import {ArrowRight, ExternalLink} from 'lucide-react';

interface EcosystemNextStepsProps {
  lang: LangCode;
  detectedRegion: BastelarRegion;
}

const COPY_BY_LANG = {
  en: {
    heading: 'Next Steps & Complementary Simulators',
    subtitle:
      'Continue your financial planning after estimating project margins: verify self-employment taxes, income structure, and long-term wealth protection.',
    regionalBlockLabel: 'Logical continuity in your region',
    globalTrainingLabel: 'Training resources (/g/)',
    globalBuildingLabel: 'Building & real estate (/g/)',
    hubCta: 'Explore all simulators on bastelar.com',
  },
  es: {
    heading: 'Siguientes pasos y herramientas complementarias',
    subtitle:
      'Continúa tu planificación tras simular el margen de tu proyecto: revisa impuestos de actividad, declaración anual y protección patrimonial.',
    regionalBlockLabel: 'Continuidad lógica en tu región',
    globalTrainingLabel: 'Recursos de formación (/g/)',
    globalBuildingLabel: 'Edificación e inmobiliaria (/g/)',
    hubCta: 'Explorar toda la matriz en bastelar.com',
  },
  de: {
    heading: 'Nächste Schritte & ergänzende Simulatoren',
    subtitle:
      'Setzen Sie Ihre Planung nach der Margensimulation fort: prüfen Sie Selbstständigkeit, Steuerlast und langfristige Absicherung.',
    regionalBlockLabel: 'Logische Fortsetzung in Ihrer Region',
    globalTrainingLabel: 'Weiterbildungsressourcen (/g/)',
    globalBuildingLabel: 'Bauen & Immobilien (/g/)',
    hubCta: 'Alle Werkzeuge auf bastelar.com ansehen',
  },
};

export function EcosystemNextSteps({lang, detectedRegion}: EcosystemNextStepsProps) {
  const copy =
    lang === 'es' ? COPY_BY_LANG.es : lang === 'de' ? COPY_BY_LANG.de : COPY_BY_LANG.en;

  const displayRegion = getRegionForDisplay(detectedRegion, lang);
  const nextTools = getNextStepsTools(detectedRegion, lang);
  const trainingTools = getGlobalToolsByBlock('training');
  const buildingTools = getGlobalToolsByBlock('building');

  return (
    <section
      aria-labelledby="ecosystem-next-steps-heading"
      className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-4">
        <div className="max-w-2xl">
          <h2 id="ecosystem-next-steps-heading" className="text-lg font-bold text-slate-900">
            {copy.heading}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{copy.subtitle}</p>
        </div>

        <a
          href={CURRENT_APP_ECOSYSTEM_CONFIG.hubUrl}
          className="inline-flex h-9 items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
        >
          <span>{copy.hubCta}</span>
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>

      {/* 4 Curated Regional Continuity Tools */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold text-slate-500">
          {copy.regionalBlockLabel} · /{displayRegion}/
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {nextTools.map((tool, index) => (
            <a
              key={tool.id}
              href={tool.url}
              className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-3.5 hover:border-[#1E40AF] hover:bg-white transition-colors"
            >
              <div>
                <div className="text-[11px] font-mono-tabular font-semibold text-[#1E40AF]">
                  0{index + 1} · {tool.name}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {getShortDescForLang(tool, lang)}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-800 group-hover:text-[#1E40AF]">
                <span>{tool.name}</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Clean Access to Global /g/ Training & Building Blocks */}
      <div className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="text-xs font-semibold text-slate-700">{copy.globalTrainingLabel}</div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            {trainingTools.map((tool) => (
              <a
                key={tool.id}
                href={tool.url}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline"
              >
                <span>{tool.name}</span>
                <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0" />
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="text-xs font-semibold text-slate-700">{copy.globalBuildingLabel}</div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            {buildingTools.map((tool) => (
              <a
                key={tool.id}
                href={tool.url}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline"
              >
                <span>{tool.name}</span>
                <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
