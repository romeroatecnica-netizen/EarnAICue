import {isValidLangCode, type LangCode} from '@/src/constants/seo';
import type {CalculatorParams, PersistedState, TrackId} from '@/src/types/course';

const STORAGE_KEY = 'earnaicue_state_v1';

export const DEFAULT_CALCULATOR_PARAMS: CalculatorParams = {
  executionHours: 14,
  reviewHours: 6,
  monthlyToolCost: 20,
  targetPrice: 450,
  unitsPerMonth: 2,
};

export const DEFAULT_PERSISTED_STATE: PersistedState = {
  version: 1,
  lang: 'en',
  activeTrack: 'books',
  activeLessonId: 'books-1',
  completedLessons: [],
  completedSteps: {},
  quizAnswers: {},
  customYoutubeIds: {},
  lessonNotes: {},
  calculatorParams: DEFAULT_CALCULATOR_PARAMS,
};

const VALID_TRACKS: TrackId[] = ['books', 'sites', 'apps', 'business', 'services'];

export function isValidTrackId(value: unknown): value is TrackId {
  return typeof value === 'string' && VALID_TRACKS.includes(value as TrackId);
}

/**
 * Extracts and validates an 11-character YouTube video ID from either a raw ID
 * or an official youtube.com / youtu.be URL entered locally by the user.
 */
export function extractValidYoutubeId(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  const directMatch = /^[a-zA-Z0-9_-]{11}$/.exec(trimmed);
  if (directMatch) {
    return directMatch[0];
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const seg = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
      return /^[a-zA-Z0-9_-]{11}$/.test(seg) ? seg : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
        return vParam;
      }
      const parts = parsed.pathname.split('/').filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
      if (embedIdx !== -1 && parts[embedIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[embedIdx + 1])) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function detectInitialLanguage(): LangCode {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (isValidLangCode(queryLang)) return queryLang;

  const saved = loadPersistedState();
  if (saved.lang && isValidLangCode(saved.lang)) return saved.lang;

  const navLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return isValidLangCode(navLang) ? navLang : 'en';
}

export function loadPersistedState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_PERSISTED_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return sanitizePersistedState(parsed);
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

export function savePersistedState(state: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function sanitizePersistedState(raw: Partial<PersistedState> | null | undefined): PersistedState {
  if (!raw || typeof raw !== 'object') return DEFAULT_PERSISTED_STATE;

  const lang = isValidLangCode(raw.lang) ? raw.lang : 'en';
  const activeTrack = isValidTrackId(raw.activeTrack) ? raw.activeTrack : 'books';
  const activeLessonId =
    typeof raw.activeLessonId === 'string' && raw.activeLessonId.length > 0
      ? raw.activeLessonId
      : `${activeTrack}-1`;

  const completedLessons = Array.isArray(raw.completedLessons)
    ? Array.from(new Set(raw.completedLessons.filter((id): id is string => typeof id === 'string')))
    : [];

  const completedSteps: Record<string, number[]> = {};
  if (raw.completedSteps && typeof raw.completedSteps === 'object') {
    for (const [k, v] of Object.entries(raw.completedSteps)) {
      if (Array.isArray(v)) {
        completedSteps[k] = Array.from(
          new Set(v.filter((n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < 10))
        );
      }
    }
  }

  const quizAnswers: Record<string, number> = {};
  if (raw.quizAnswers && typeof raw.quizAnswers === 'object') {
    for (const [k, v] of Object.entries(raw.quizAnswers)) {
      if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < 10) {
        quizAnswers[k] = v;
      }
    }
  }

  const customYoutubeIds: Record<string, string> = {};
  if (raw.customYoutubeIds && typeof raw.customYoutubeIds === 'object') {
    for (const [k, v] of Object.entries(raw.customYoutubeIds)) {
      if (typeof v === 'string') {
        const valid = extractValidYoutubeId(v);
        if (valid) customYoutubeIds[k] = valid;
      }
    }
  }

  const lessonNotes: Record<string, string> = {};
  if (raw.lessonNotes && typeof raw.lessonNotes === 'object') {
    for (const [k, v] of Object.entries(raw.lessonNotes)) {
      if (typeof v === 'string') {
        lessonNotes[k] = v.slice(0, 8000);
      }
    }
  }

  const calc = raw.calculatorParams;
  const calculatorParams: CalculatorParams = {
    executionHours:
      calc && typeof calc.executionHours === 'number' && Number.isFinite(calc.executionHours)
        ? Math.max(0.5, Math.min(2000, calc.executionHours))
        : DEFAULT_CALCULATOR_PARAMS.executionHours,
    reviewHours:
      calc && typeof calc.reviewHours === 'number' && Number.isFinite(calc.reviewHours)
        ? Math.max(0, Math.min(2000, calc.reviewHours))
        : DEFAULT_CALCULATOR_PARAMS.reviewHours,
    monthlyToolCost:
      calc && typeof calc.monthlyToolCost === 'number' && Number.isFinite(calc.monthlyToolCost)
        ? Math.max(0, Math.min(50000, calc.monthlyToolCost))
        : DEFAULT_CALCULATOR_PARAMS.monthlyToolCost,
    targetPrice:
      calc && typeof calc.targetPrice === 'number' && Number.isFinite(calc.targetPrice)
        ? Math.max(0, Math.min(500000, calc.targetPrice))
        : DEFAULT_CALCULATOR_PARAMS.targetPrice,
    unitsPerMonth:
      calc && typeof calc.unitsPerMonth === 'number' && Number.isFinite(calc.unitsPerMonth)
        ? Math.max(1, Math.min(1000, calc.unitsPerMonth))
        : DEFAULT_CALCULATOR_PARAMS.unitsPerMonth,
  };

  return {
    version: 1,
    lang,
    activeTrack,
    activeLessonId,
    completedLessons,
    completedSteps,
    quizAnswers,
    customYoutubeIds,
    lessonNotes,
    calculatorParams,
  };
}

export function exportStateAsJson(state: PersistedState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {type: 'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `earnaicue-progress-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
