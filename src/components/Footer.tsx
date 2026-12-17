import {BASTELAR_HUB_ORIGIN, type LangCode} from '@/src/constants/seo';
import {REGION_MATRIX_VIEWS} from '@/src/data/bastelarEcosystem';
import type {UiDictionary} from '@/src/i18n/types';

interface FooterProps {
  dict: UiDictionary;
  lang: LangCode;
}

export function Footer({dict, lang}: FooterProps) {
  return (
    <footer className="no-print border-t border-slate-200 bg-white mt-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="text-sm font-bold text-slate-900">EarnAICue · bastelar.com</div>
          <p className="mt-1 text-xs text-slate-600">{dict.footerSummary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
          <a href="#tracks-workspace" className="hover:text-[#1E40AF]">
            {dict.navTracks}
          </a>
          <a href="#margin-simulator" className="hover:text-[#1E40AF]">
            {dict.navSimulator}
          </a>
          <a href="#seo-guide" className="hover:text-[#1E40AF]">
            {dict.navGuide}
          </a>
          <a href="#faq" className="hover:text-[#1E40AF]">
            {dict.navFaq}
          </a>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <a href={BASTELAR_HUB_ORIGIN} className="font-semibold text-[#1E40AF] hover:underline">
            bastelar.com
          </a>
          {REGION_MATRIX_VIEWS.map((view) => (
            <a
              key={view.region}
              href={view.url}
              className="text-slate-500 hover:text-[#1E40AF] hover:underline"
            >
              {lang === 'es'
                ? view.labels.es
                : lang === 'de'
                ? view.labels.de
                : view.labels.en}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
