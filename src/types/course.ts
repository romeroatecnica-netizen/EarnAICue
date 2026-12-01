import type {LangCode} from '@/src/constants/seo';

export type TrackId = 'books' | 'sites' | 'apps' | 'business' | 'services';

export interface QuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonContent {
  id: string;
  trackId: TrackId;
  order: number;
  title: string;
  seoQuestion: string;
  directAnswer: string;
  deepExplanation: string;
  steps: string[];
  templateTitle: string;
  templateContent: string;
  youtubeSearchQuery: string;
  quiz: QuizItem;
  keywords: string[];
  defaultExecHours: number;
  defaultReviewHours: number;
}

export interface TrackMeta {
  id: TrackId;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  youtubeSearchQuery: string;
  comparisonTimeframe: string;
  comparisonStartupCost: string;
  comparisonSkillFocus: string;
  comparisonMonetization: string;
  calculatorPreset: CalculatorParams;
}

export interface CalculatorParams {
  executionHours: number;
  reviewHours: number;
  monthlyToolCost: number;
  targetPrice: number;
  unitsPerMonth: number;
}

export interface PersistedState {
  version: number;
  lang: LangCode;
  activeTrack: TrackId;
  activeLessonId: string;
  completedLessons: string[];
  completedSteps: Record<string, number[]>;
  quizAnswers: Record<string, number>;
  customYoutubeIds: Record<string, string>;
  lessonNotes: Record<string, string>;
  calculatorParams: CalculatorParams;
}

export interface SharePayload {
  t: TrackId;
  l: string;
  c: string[];
  g: LangCode;
}

export interface SeoArticleSection {
  id: string;
  question: string;
  lead: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface AffiliateItem {
  title: string;
  description: string;
  query: string;
}
