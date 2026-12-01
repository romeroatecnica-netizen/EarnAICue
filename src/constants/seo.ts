export const CANONICAL_ORIGIN = 'https://earnaicue.bastelar.com';
export const ADSENSE_CLIENT_ID = 'ca-pub-4319665628083464';
export const AFFILIATE_TAG = 'bastelar-21';

export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export interface LanguageOption {
  code: LangCode;
  label: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {code: 'en', label: 'English', dir: 'ltr'},
  {code: 'es', label: 'Español', dir: 'ltr'},
  {code: 'fr', label: 'Français', dir: 'ltr'},
  {code: 'de', label: 'Deutsch', dir: 'ltr'},
  {code: 'pt', label: 'Português', dir: 'ltr'},
  {code: 'ar', label: 'العربية', dir: 'rtl'},
  {code: 'hi', label: 'हिन्दी', dir: 'ltr'},
  {code: 'ru', label: 'Русский', dir: 'ltr'},
  {code: 'zh', label: '中文', dir: 'ltr'},
  {code: 'ja', label: '日本語', dir: 'ltr'},
];

export const LANG_CODES: LangCode[] = SUPPORTED_LANGUAGES.map((l) => l.code);

export function isValidLangCode(value: string | null | undefined): value is LangCode {
  if (!value) return false;
  return LANG_CODES.includes(value as LangCode);
}

export function getCanonicalUrl(lang: LangCode): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function getLangDirection(lang: LangCode): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}
