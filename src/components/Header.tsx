import {SUPPORTED_LANGUAGES, type LangCode} from '@/src/constants/seo';
import type {UiDictionary} from '@/src/i18n/types';
import {Globe} from 'lucide-react';

interface HeaderProps {
  dict: UiDictionary;
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
}

export function Header({dict, lang, onChangeLang}: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
        >
          EarnAICue
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#tracks-workspace"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {dict.navTracks}
          </a>
          <a
            href="#margin-calculator"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {dict.navCalculator}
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

        <div className="flex items-center shrink-0">
          <label htmlFor="lang-switcher" className="sr-only">
            Language
          </label>
          <div className="relative flex items-center">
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
