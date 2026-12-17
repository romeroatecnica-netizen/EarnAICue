import {SUPPORTED_LANGUAGES, type LangCode} from '@/src/constants/seo';
import {
  CURRENT_APP_ECOSYSTEM_CONFIG,
  REGION_MATRIX_VIEWS,
  getGlobalToolsByBlock,
  getRegionForDisplay,
  getShortDescForLang,
  getToolsByRegion,
  type BastelarRegion,
} from '@/src/data/bastelarEcosystem';
import type {UiDictionary} from '@/src/i18n/types';
import {ChevronDown, Compass, ExternalLink, Globe, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';

interface HeaderProps {
  dict: UiDictionary;
  lang: LangCode;
  detectedRegion: BastelarRegion;
  onChangeLang: (lang: LangCode) => void;
}

const REGION_COPY: Record<
  'en' | 'es' | 'de',
  {
    menuTrigger: string;
    hubLink: string;
    matrixViewsTitle: string;
    regionalSectionTitle: string;
    globalSectionTitle: string;
    blockTraining: string;
    blockBuilding: string;
    blockFinance: string;
    currentBadge: string;
    closeLabel: string;
  }
> = {
  en: {
    menuTrigger: 'Bastelar Tools',
    hubLink: 'Bastelar Main Hub',
    matrixViewsTitle: 'Regional views on bastelar.com',
    regionalSectionTitle: 'Regional tools',
    globalSectionTitle: 'Global resources (/g/)',
    blockTraining: 'Training & learning resources',
    blockBuilding: 'Building & real estate',
    blockFinance: 'Financial simulation, wealth & global mobility',
    currentBadge: 'Current',
    closeLabel: 'Close menu',
  },
  es: {
    menuTrigger: 'Ecosistema Bastelar',
    hubLink: 'Portada bastelar.com',
    matrixViewsTitle: 'Vistas regionales en la matriz',
    regionalSectionTitle: 'Herramientas de la región',
    globalSectionTitle: 'Herramientas globales (/g/)',
    blockTraining: 'Recursos de formación',
    blockBuilding: 'Edificación e inmobiliaria',
    blockFinance: 'Simulación financiera, patrimonio y movilidad global',
    currentBadge: 'Actual',
    closeLabel: 'Cerrar menú',
  },
  de: {
    menuTrigger: 'Bastelar-Werkzeuge',
    hubLink: 'Startseite bastelar.com',
    matrixViewsTitle: 'Regionale Ansichten auf bastelar.com',
    regionalSectionTitle: 'Regionale Werkzeuge',
    globalSectionTitle: 'Globale Ressourcen (/g/)',
    blockTraining: 'Lern- und Weiterbildungsressourcen',
    blockBuilding: 'Bauen & Immobilien',
    blockFinance: 'Finanzsimulation, Vermögen & globale Mobilität',
    currentBadge: 'Aktiv',
    closeLabel: 'Menü schließen',
  },
};

function getMenuCopy(lang: LangCode) {
  if (lang === 'es') return REGION_COPY.es;
  if (lang === 'de') return REGION_COPY.de;
  return REGION_COPY.en;
}

function getRegionName(region: BastelarRegion, lang: LangCode): string {
  const item = REGION_MATRIX_VIEWS.find((r) => r.region === region);
  if (!item) return region.toUpperCase();
  if (lang === 'es') return item.labels.es;
  if (lang === 'de') return item.labels.de;
  return item.labels.en;
}

export function Header({dict, lang, detectedRegion, onChangeLang}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedRegionalTab, setSelectedRegionalTab] = useState<
    Exclude<BastelarRegion, 'g'>
  >(() => getRegionForDisplay(detectedRegion, lang));

  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const copy = getMenuCopy(lang);

  useEffect(() => {
    setSelectedRegionalTab(getRegionForDisplay(detectedRegion, lang));
  }, [detectedRegion, lang]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (
        menuContainerRef.current &&
        target &&
        !menuContainerRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, {passive: true});
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [menuOpen]);

  const regionalTools = getToolsByRegion(selectedRegionalTab);
  const trainingTools = getGlobalToolsByBlock('training');
  const buildingTools = getGlobalToolsByBlock('building');
  const financeTools = getGlobalToolsByBlock('finance');

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
        >
          EarnAICue
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#tracks-workspace"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {dict.navTracks}
          </a>
          <a
            href="#margin-simulator"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {dict.navSimulator}
          </a>
          <a
            href="#seo-guide"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {dict.navGuide}
          </a>
          <a
            href="#faq"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {dict.navFaq}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Bastelar.com Ecosystem Dropdown */}
          <div ref={menuContainerRef} className="relative">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                menuOpen
                  ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Compass aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span>{copy.menuTrigger}</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {menuOpen && (
              <div
                role="dialog"
                aria-label={copy.menuTrigger}
                className="fixed inset-x-3 top-[64px] z-50 max-h-[82vh] overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:mt-2 sm:w-[700px] sm:max-w-[92vw] sm:p-5"
              >
                {/* Top Hub Bar + Matrix Regional Filter Links (No /us/ /de/ /es/ /uk/ folder links!) */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <a
                    href={CURRENT_APP_ECOSYSTEM_CONFIG.hubUrl}
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E40AF] hover:underline"
                  >
                    <span>{copy.hubLink}</span>
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label={copy.closeLabel}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>

                {/* Regional Matrix Views on bastelar.com/?region=... */}
                <div className="mt-3 border-b border-slate-200 pb-3">
                  <div className="text-xs font-semibold text-slate-500">
                    {copy.matrixViewsTitle}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {REGION_MATRIX_VIEWS.map((view) => (
                      <a
                        key={view.region}
                        href={view.url}
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex h-8 items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap"
                      >
                        {getRegionName(view.region, lang)}
                      </a>
                    ))}
                  </div>
                </div>

                {/* 2-Column Structured Directory: Active Region Tools + Global /g/ 3 Blocks */}
                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* Column 1: Current Region Tools */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {copy.regionalSectionTitle} (/{selectedRegionalTab}/)
                      </span>
                      {detectedRegion === 'g' && (
                        <div className="flex items-center gap-1 rounded-md bg-slate-100 p-0.5">
                          {(['us', 'de', 'es', 'uk'] as const).map((r) => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => setSelectedRegionalTab(r)}
                              className={`rounded px-2 py-1 text-[11px] font-semibold uppercase transition-colors cursor-pointer ${
                                selectedRegionalTab === r
                                  ? 'bg-white text-[#1E40AF] shadow-xs'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <ul className="space-y-1 max-h-72 overflow-y-auto pe-1">
                      {regionalTools.map((tool) => {
                        const isCurrent =
                          tool.id === CURRENT_APP_ECOSYSTEM_CONFIG.currentToolId;
                        return (
                          <li key={tool.id}>
                            <a
                              href={tool.url}
                              onClick={() => setMenuOpen(false)}
                              aria-current={isCurrent ? 'page' : undefined}
                              className={`flex items-baseline justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                                isCurrent
                                  ? 'bg-blue-50 font-semibold text-[#1E40AF]'
                                  : 'text-slate-700 hover:bg-slate-50 hover:text-[#1E40AF]'
                              }`}
                            >
                              <span className="font-semibold shrink-0">{tool.name}</span>
                              <span className="truncate text-[11px] text-slate-500">
                                {getShortDescForLang(tool, lang)}
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Column 2: All Global Tools (/g/) in 3 Structured Blocks */}
                  <div className="space-y-4">
                    <div className="text-xs font-bold text-slate-900">
                      {copy.globalSectionTitle}
                    </div>

                    {/* Block 1: Training & Learning Resources */}
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {copy.blockTraining}
                      </div>
                      <ul className="mt-1 space-y-1">
                        <li>
                          <a
                            href="#top"
                            aria-current="page"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center justify-between gap-2 rounded-lg bg-blue-50 px-2.5 py-2 text-xs font-semibold text-[#1E40AF]"
                          >
                            <span>{CURRENT_APP_ECOSYSTEM_CONFIG.currentToolName}</span>
                            <span className="text-[11px] font-mono-tabular text-[#1E40AF]">
                              {copy.currentBadge}
                            </span>
                          </a>
                        </li>
                        {trainingTools.map((tool) => (
                          <li key={tool.id}>
                            <a
                              href={tool.url}
                              onClick={() => setMenuOpen(false)}
                              className="flex items-baseline justify-between gap-2 rounded-lg px-2.5 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#1E40AF] transition-colors"
                            >
                              <span className="font-semibold shrink-0">{tool.name}</span>
                              <span className="truncate text-[11px] text-slate-500">
                                {getShortDescForLang(tool, lang)}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Block 2: Building & Real Estate */}
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {copy.blockBuilding}
                      </div>
                      <ul className="mt-1 space-y-1">
                        {buildingTools.map((tool) => (
                          <li key={tool.id}>
                            <a
                              href={tool.url}
                              onClick={() => setMenuOpen(false)}
                              className="flex items-baseline justify-between gap-2 rounded-lg px-2.5 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#1E40AF] transition-colors"
                            >
                              <span className="font-semibold shrink-0">{tool.name}</span>
                              <span className="truncate text-[11px] text-slate-500">
                                {getShortDescForLang(tool, lang)}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Block 3: Financial Simulation, Wealth & Global Mobility */}
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {copy.blockFinance}
                      </div>
                      <ul className="mt-1 space-y-1">
                        {financeTools.map((tool) => (
                          <li key={tool.id}>
                            <a
                              href={tool.url}
                              onClick={() => setMenuOpen(false)}
                              className="flex items-baseline justify-between gap-2 rounded-lg px-2.5 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#1E40AF] transition-colors"
                            >
                              <span className="font-semibold shrink-0">{tool.name}</span>
                              <span className="truncate text-[11px] text-slate-500">
                                {getShortDescForLang(tool, lang)}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Language Selector */}
          <div className="relative flex items-center">
            <label htmlFor="lang-switcher" className="sr-only">
              Language
            </label>
            <Globe
              aria-hidden="true"
              className="pointer-events-none absolute start-2.5 h-4 w-4 text-slate-500"
            />
            <select
              id="lang-switcher"
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as LangCode)}
              className="h-10 rounded-lg border border-slate-200 bg-slate-50 ps-8 pe-7 text-xs font-medium text-slate-800 hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
