import {CANONICAL_ORIGIN} from '@/src/constants/seo';
import type {UiDictionary} from '@/src/i18n/types';

interface FooterProps {
  dict: UiDictionary;
}

export function Footer({dict}: FooterProps) {
  return (
    <footer className="no-print border-t border-slate-200 bg-white mt-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="text-sm font-bold text-slate-900">EarnAICue</div>
          <p className="mt-1 text-xs text-slate-600">{dict.footerSummary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600">
          <a href="#tracks-workspace" className="hover:text-[#1E40AF]">
            {dict.navTracks}
          </a>
          <a href="#margin-calculator" className="hover:text-[#1E40AF]">
            {dict.navCalculator}
          </a>
          <a href="#seo-guide" className="hover:text-[#1E40AF]">
            {dict.navGuide}
          </a>
          <a href="#faq" className="hover:text-[#1E40AF]">
            {dict.navFaq}
          </a>
          <span className="text-slate-400">
            {dict.footerCanonicalLabel}:{' '}
            <a href={`${CANONICAL_ORIGIN}/`} className="text-slate-600 hover:underline">
              {CANONICAL_ORIGIN}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
