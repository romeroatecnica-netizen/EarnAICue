import type {LangCode} from '@/src/constants/seo';
import {LESSONS_EN} from '@/src/data/lessons/en';
import {LESSONS_ES} from '@/src/data/lessons/es';
import {LESSONS_DE, LESSONS_FR, LESSONS_PT} from '@/src/data/lessons/localizedPackA';
import {LESSONS_AR, LESSONS_HI, LESSONS_RU} from '@/src/data/lessons/localizedPackB';
import {LESSONS_JA, LESSONS_ZH} from '@/src/data/lessons/localizedPackC';
import {getLocalizedTracks} from '@/src/data/tracksMeta';
import type {LessonContent, TrackMeta} from '@/src/types/course';

const LESSONS_BY_LANG: Record<LangCode, LessonContent[]> = {
  en: LESSONS_EN,
  es: LESSONS_ES,
  fr: LESSONS_FR,
  de: LESSONS_DE,
  pt: LESSONS_PT,
  ar: LESSONS_AR,
  hi: LESSONS_HI,
  ru: LESSONS_RU,
  zh: LESSONS_ZH,
  ja: LESSONS_JA,
};

export function getCourseData(lang: LangCode): {
  tracks: TrackMeta[];
  lessons: LessonContent[];
} {
  return {
    tracks: getLocalizedTracks(lang),
    lessons: LESSONS_BY_LANG[lang] ?? LESSONS_EN,
  };
}
