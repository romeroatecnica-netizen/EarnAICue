import {EarnAICueSvg} from '@/src/components/EarnAICueSvg';
import {EcosystemNextSteps} from '@/src/components/EcosystemNextSteps';
import {Footer} from '@/src/components/Footer';
import {Header} from '@/src/components/Header';
import {SeoEditorialGuide} from '@/src/components/SeoEditorialGuide';
import {TrackWorkspace} from '@/src/components/TrackWorkspace';
import {ViabilityCalculator} from '@/src/components/ViabilityCalculator';
import {isValidLangCode, type LangCode} from '@/src/constants/seo';
import {
  detectRegionFromPathname,
  getPrimaryLangForRegion,
} from '@/src/data/bastelarEcosystem';
import {getCourseData} from '@/src/data/courseData';
import {getUiDictionary} from '@/src/i18n';
import type {CalculatorParams, LessonContent, PersistedState, TrackId} from '@/src/types/course';
import {syncSeoDocumentHead} from '@/src/utils/seoHead';
import {decodeShareHash} from '@/src/utils/shareHash';
import {
  DEFAULT_PERSISTED_STATE,
  detectInitialLanguage,
  exportStateAsJson,
  loadPersistedState,
  sanitizePersistedState,
  savePersistedState,
} from '@/src/utils/storage';
import {useEffect, useMemo, useState} from 'react';

function buildInitialState(): PersistedState {
  const saved = loadPersistedState();
  const detectedLang = detectInitialLanguage();
  const regionDetection = detectRegionFromPathname();
  const regionPrimaryLang = regionDetection.detectedFromPath
    ? getPrimaryLangForRegion(regionDetection.region)
    : null;

  const shared =
    typeof window !== 'undefined' ? decodeShareHash(window.location.hash) : null;

  const queryLang =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('lang')
      : null;

  const resolvedLang: LangCode = isValidLangCode(queryLang)
    ? queryLang
    : shared?.g ?? regionPrimaryLang ?? detectedLang;

  const mergedCompleted = shared?.c
    ? Array.from(new Set([...saved.completedLessons, ...shared.c]))
    : saved.completedLessons;

  return {
    ...saved,
    lang: resolvedLang,
    activeTrack: shared?.t ?? saved.activeTrack,
    activeLessonId: shared?.l ?? saved.activeLessonId,
    completedLessons: mergedCompleted,
  };
}

export default function App() {
  const [state, setState] = useState<PersistedState>(() => buildInitialState());
  const {region: detectedRegion} = useMemo(() => detectRegionFromPathname(), []);

  const dict = useMemo(() => getUiDictionary(state.lang), [state.lang]);
  const {tracks, lessons} = useMemo(() => getCourseData(state.lang), [state.lang]);

  const activeLesson = useMemo(() => {
    return (
      lessons.find((l) => l.id === state.activeLessonId) ??
      lessons.find((l) => l.trackId === state.activeTrack) ??
      lessons[0]
    );
  }, [lessons, state.activeLessonId, state.activeTrack]);

  useEffect(() => {
    savePersistedState(state);
  }, [state]);

  useEffect(() => {
    syncSeoDocumentHead({
      lang: state.lang,
      title: dict.metaTitle,
      description: dict.metaDescription,
      tracks,
      activeLesson,
      faqs: dict.faqs,
    });
  }, [state.lang, dict.metaTitle, dict.metaDescription, dict.faqs, tracks, activeLesson]);

  const handleChangeLang = (nextLang: LangCode) => {
    setState((prev) => ({...prev, lang: nextLang}));
  };

  const handleSelectTrack = (trackId: TrackId) => {
    const firstLesson = lessons.find((l) => l.trackId === trackId);
    const trackMeta = tracks.find((t) => t.id === trackId);
    setState((prev) => ({
      ...prev,
      activeTrack: trackId,
      activeLessonId: firstLesson ? firstLesson.id : prev.activeLessonId,
      calculatorParams: trackMeta ? trackMeta.calculatorPreset : prev.calculatorParams,
    }));
  };

  const handleSelectLesson = (lesson: LessonContent) => {
    setState((prev) => ({
      ...prev,
      activeTrack: lesson.trackId,
      activeLessonId: lesson.id,
    }));
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return {...prev, completedLessons};
    });
  };

  const handleToggleStepComplete = (lessonId: string, stepIdx: number) => {
    setState((prev) => {
      const current = prev.completedSteps[lessonId] ?? [];
      const next = current.includes(stepIdx)
        ? current.filter((n) => n !== stepIdx)
        : [...current, stepIdx];
      return {
        ...prev,
        completedSteps: {...prev.completedSteps, [lessonId]: next},
      };
    });
  };

  const handleSelectQuizAnswer = (lessonId: string, optionIdx: number) => {
    setState((prev) => ({
      ...prev,
      quizAnswers: {...prev.quizAnswers, [lessonId]: optionIdx},
    }));
  };

  const handleSaveYoutubeId = (lessonId: string, youtubeId: string | null) => {
    setState((prev) => {
      const nextIds = {...prev.customYoutubeIds};
      if (youtubeId) {
        nextIds[lessonId] = youtubeId;
      } else {
        delete nextIds[lessonId];
      }
      return {...prev, customYoutubeIds: nextIds};
    });
  };

  const handleUpdateNote = (lessonId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      lessonNotes: {...prev.lessonNotes, [lessonId]: note},
    }));
  };

  const handleUpdateCalcParams = (calculatorParams: CalculatorParams) => {
    setState((prev) => ({...prev, calculatorParams}));
  };

  const handleImportJson = (rawText: string): boolean => {
    try {
      const parsed = JSON.parse(rawText) as Partial<PersistedState>;
      const sanitized = sanitizePersistedState(parsed);
      setState(sanitized);
      return true;
    } catch {
      return false;
    }
  };

  const handleResetAll = () => {
    setState((prev) => ({
      ...DEFAULT_PERSISTED_STATE,
      lang: prev.lang,
    }));
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <Header
        dict={dict}
        lang={state.lang}
        detectedRegion={detectedRegion}
        onChangeLang={handleChangeLang}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 space-y-8">
        {/* Hero Section */}
        <section className="space-y-5">
          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {dict.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-slate-600">{dict.heroSubtitle}</p>
            <div className="no-print flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#tracks-workspace"
                onClick={() => handleSelectTrack('books')}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#1E40AF] px-5 text-sm font-semibold text-white hover:bg-blue-900 transition-colors whitespace-nowrap"
              >
                {dict.heroPrimaryCta}
              </a>
              <a
                href="#margin-simulator"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                {dict.heroSecondaryCta}
              </a>
            </div>
          </div>

          <EarnAICueSvg dict={dict} />
        </section>

        {/* Interactive 5-Track Curriculum & Workspace */}
        <TrackWorkspace
          dict={dict}
          lang={state.lang}
          tracks={tracks}
          lessons={lessons}
          activeTrack={state.activeTrack}
          activeLessonId={activeLesson.id}
          completedLessons={state.completedLessons}
          completedSteps={state.completedSteps}
          quizAnswers={state.quizAnswers}
          customYoutubeIds={state.customYoutubeIds}
          lessonNotes={state.lessonNotes}
          onSelectTrack={handleSelectTrack}
          onSelectLesson={handleSelectLesson}
          onToggleLessonComplete={handleToggleLessonComplete}
          onToggleStepComplete={handleToggleStepComplete}
          onSelectQuizAnswer={handleSelectQuizAnswer}
          onSaveYoutubeId={handleSaveYoutubeId}
          onUpdateNote={handleUpdateNote}
          onExportJson={() => exportStateAsJson(state)}
          onImportJson={handleImportJson}
          onResetAll={handleResetAll}
        />

        {/* Local Project Viability & Margin Simulator */}
        <ViabilityCalculator
          dict={dict}
          lang={state.lang}
          tracks={tracks}
          activeTrack={state.activeTrack}
          params={state.calculatorParams}
          onChangeParams={handleUpdateCalcParams}
        />

        {/* Extensive Editorial Guide, Benchmarks, Roadmap & FAQ */}
        <SeoEditorialGuide dict={dict} lang={state.lang} tracks={tracks} />

        {/* Compact Bastelar Ecosystem Next Steps & Complementary Tools */}
        <EcosystemNextSteps lang={state.lang} detectedRegion={detectedRegion} />
      </main>

      <Footer dict={dict} lang={state.lang} />
    </div>
  );
}
