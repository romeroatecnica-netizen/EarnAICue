import type {LangCode} from '@/src/constants/seo';
import {getEditorialBundle} from '@/src/data/editorialContent';
import {AR_DICT, HI_DICT, RU_DICT} from '@/src/i18n/ar_hi_ru';
import {EN_DICT, ES_DICT} from '@/src/i18n/en_es';
import {DE_DICT, FR_DICT, PT_DICT} from '@/src/i18n/fr_de_pt';
import {SEO_EXTRAS_BY_LANG} from '@/src/i18n/seoExtras';
import type {UiDictionary} from '@/src/i18n/types';
import {JA_DICT, ZH_DICT} from '@/src/i18n/zh_ja';

const BASE_DICTS: Record<LangCode, UiDictionary> = {
  en: EN_DICT,
  es: ES_DICT,
  fr: FR_DICT,
  de: DE_DICT,
  pt: PT_DICT,
  ar: AR_DICT,
  hi: HI_DICT,
  ru: RU_DICT,
  zh: ZH_DICT,
  ja: JA_DICT,
};

export function getUiDictionary(lang: LangCode): UiDictionary {
  const base = BASE_DICTS[lang] ?? EN_DICT;
  const extras = SEO_EXTRAS_BY_LANG[lang];
  if (extras) {
    return {
      ...base,
      seoSections: extras.seoSections,
      faqs: extras.faqs,
      transparentNoticeText: extras.transparentNoticeText,
    };
  }
  const editorial = getEditorialBundle(lang);
  return {
    ...base,
    seoSections: editorial.seoSections,
    faqs: editorial.faqs,
  };
}
