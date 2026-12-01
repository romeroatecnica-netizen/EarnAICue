import type {LangCode} from '@/src/constants/seo';
import type {UiDictionary} from '@/src/i18n/types';
import type {LessonContent, TrackId, TrackMeta} from '@/src/types/course';
import {buildCurrentShareUrl, buildWhatsAppShareUrl} from '@/src/utils/shareHash';
import {extractValidYoutubeId} from '@/src/utils/storage';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Download,
  ExternalLink,
  MessageCircle,
  Printer,
  RotateCcw,
  Search,
  Share2,
  Upload,
  Youtube,
} from 'lucide-react';
import {useRef, useState, type ChangeEvent} from 'react';

interface TrackWorkspaceProps {
  dict: UiDictionary;
  lang: LangCode;
  tracks: TrackMeta[];
  lessons: LessonContent[];
  activeTrack: TrackId;
  activeLessonId: string;
  completedLessons: string[];
  completedSteps: Record<string, number[]>;
  quizAnswers: Record<string, number>;
  customYoutubeIds: Record<string, string>;
  lessonNotes: Record<string, string>;
  onSelectTrack: (trackId: TrackId) => void;
  onSelectLesson: (lesson: LessonContent) => void;
  onToggleLessonComplete: (lessonId: string) => void;
  onToggleStepComplete: (lessonId: string, stepIndex: number) => void;
  onSelectQuizAnswer: (lessonId: string, optionIndex: number) => void;
  onSaveYoutubeId: (lessonId: string, youtubeId: string | null) => void;
  onUpdateNote: (lessonId: string, note: string) => void;
  onExportJson: () => void;
  onImportJson: (rawText: string) => boolean;
  onResetAll: () => void;
}

export function TrackWorkspace({
  dict,
  lang,
  tracks,
  lessons,
  activeTrack,
  activeLessonId,
  completedLessons,
  completedSteps,
  quizAnswers,
  customYoutubeIds,
  lessonNotes,
  onSelectTrack,
  onSelectLesson,
  onToggleLessonComplete,
  onToggleStepComplete,
  onSelectQuizAnswer,
  onSaveYoutubeId,
  onUpdateNote,
  onExportJson,
  onImportJson,
  onResetAll,
}: TrackWorkspaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [importStatus, setImportStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const [confirmReset, setConfirmReset] = useState(false);
  const [ytInput, setYtInput] = useState('');
  const [ytError, setYtError] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const totalLessons = lessons.length;
  const completedCount = completedLessons.length;
  const overallPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const activeTrackMeta = tracks.find((t) => t.id === activeTrack) ?? tracks[0];
  const trackLessons = lessons.filter((l) => l.trackId === activeTrack);
  const activeLesson =
    lessons.find((l) => l.id === activeLessonId) ?? trackLessons[0] ?? lessons[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredLessons = normalizedQuery
    ? lessons.filter((lesson) => {
        const haystack = [
          lesson.title,
          lesson.seoQuestion,
          lesson.directAnswer,
          lesson.deepExplanation,
          ...lesson.keywords,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      })
    : trackLessons;

  const isLessonCompleted = completedLessons.includes(activeLesson.id);
  const activeLessonStepsDone = completedSteps[activeLesson.id] ?? [];
  const selectedQuizIdx = quizAnswers[activeLesson.id];
  const savedYoutubeId = customYoutubeIds[activeLesson.id] ?? '';
  const currentNote = lessonNotes[activeLesson.id] ?? '';

  const shareUrl = buildCurrentShareUrl({
    t: activeTrack,
    l: activeLesson.id,
    c: completedLessons,
    g: lang,
  });

  const whatsappUrl = buildWhatsAppShareUrl(
    `EarnAICue — ${activeTrackMeta.shortTitle} · ${activeLesson.title}`,
    shareUrl
  );

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(activeLesson.templateContent);
      setCopiedTemplate(true);
      window.setTimeout(() => setCopiedTemplate(false), 1800);
    } catch {
      setCopiedTemplate(false);
    }
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleImportFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result ?? ''));
      setImportStatus(ok ? 'ok' : 'err');
      window.setTimeout(() => setImportStatus('idle'), 3000);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleApplyYoutube = () => {
    const parsed = extractValidYoutubeId(ytInput);
    if (!parsed) {
      setYtError(true);
      return;
    }
    setYtError(false);
    onSaveYoutubeId(activeLesson.id, parsed);
    setYtInput('');
  };

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 3500);
      return;
    }
    setConfirmReset(false);
    onResetAll();
  };

  return (
    <section id="tracks-workspace" className="space-y-5">
      {/* Workspace Header & Actions Toolbar */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{dict.workspaceHeading}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span>{dict.overallProgressLabel}:</span>
              <span className="font-bold font-mono-tabular text-[#059669]">
                {completedCount} / {totalLessons} {dict.lessonsUnit} · {overallPct}%
              </span>
              <div
                className="h-2 w-40 overflow-hidden rounded-full bg-slate-200"
                role="progressbar"
                aria-valuenow={overallPct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-[#059669] transition-all duration-200"
                  style={{width: `${overallPct}%`}}
                />
              </div>
            </div>
          </div>

          {/* Persistence, Share & Print Controls */}
          <div className="no-print flex flex-wrap items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-[#B45309] hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              <span>{dict.shareWhatsAppLabel}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedLink ? (
                <Check aria-hidden="true" className="h-4 w-4 text-[#059669]" />
              ) : (
                <Share2 aria-hidden="true" className="h-4 w-4 text-[#1E40AF]" />
              )}
              <span>{copiedLink ? dict.copiedLabel : dict.copyShareLinkLabel}</span>
            </button>

            <button
              type="button"
              onClick={onExportJson}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              <span>{dict.exportJsonLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload aria-hidden="true" className="h-4 w-4" />
              <span>{dict.importJsonLabel}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer aria-hidden="true" className="h-4 w-4" />
              <span>{dict.printPlanLabel}</span>
            </button>

            <button
              type="button"
              onClick={handleResetClick}
              className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                confirmReset
                  ? 'border-rose-300 bg-rose-50 text-rose-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{confirmReset ? dict.resetConfirmLabel : dict.resetProgressLabel}</span>
            </button>
          </div>
        </div>

        {importStatus !== 'idle' && (
          <div
            role="status"
            className={`mt-3 rounded-lg border px-3 py-2 text-xs font-medium ${
              importStatus === 'ok'
                ? 'border-emerald-200 bg-emerald-50 text-[#059669]'
                : 'border-rose-200 bg-rose-50 text-rose-700'
            }`}
          >
            {importStatus === 'ok' ? dict.importSuccess : dict.importError}
          </div>
        )}

        {/* Quick Search Input */}
        <div className="no-print mt-4 relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            aria-label={dict.searchPlaceholder}
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 ps-9 pe-20 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute end-2 top-1/2 -translate-y-1/2 rounded-md px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200 cursor-pointer"
            >
              {dict.searchClear}
            </button>
          )}
        </div>

        {/* Direct 5-Track Selector */}
        <div
          role="tablist"
          aria-label={dict.navTracks}
          className="no-print mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5"
        >
          {tracks.map((track) => {
            const lessonsInTrack = lessons.filter((l) => l.trackId === track.id);
            const doneInTrack = lessonsInTrack.filter((l) =>
              completedLessons.includes(l.id)
            ).length;
            const trackPct = Math.round((doneInTrack / lessonsInTrack.length) * 100);
            const isActive = track.id === activeTrack && !normalizedQuery;

            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSearchQuery('');
                  onSelectTrack(track.id);
                }}
                className={`flex flex-col justify-between rounded-lg border p-3 text-start transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`text-xs font-mono-tabular font-semibold ${
                      isActive ? 'text-blue-100' : 'text-[#1E40AF]'
                    }`}
                  >
                    {track.code}
                  </span>
                  <span
                    className={`text-xs font-mono-tabular font-semibold ${
                      isActive
                        ? 'text-white'
                        : trackPct === 100
                        ? 'text-[#059669]'
                        : 'text-slate-500'
                    }`}
                  >
                    {doneInTrack}/{lessonsInTrack.length} · {trackPct}%
                  </span>
                </div>
                <span className="mt-1.5 text-sm font-semibold leading-snug">
                  {track.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Track Summary + Lesson Split View */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Sidebar: 4 Lessons (or Search Results) */}
        <aside className="lg:col-span-4 space-y-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          {!normalizedQuery ? (
            <div className="border-b border-slate-200 pb-3">
              <div className="text-xs font-semibold text-[#1E40AF] font-mono-tabular">
                {activeTrackMeta.code} · {dict.trackProgressLabel}
              </div>
              <h3 className="mt-1 text-base font-bold text-slate-900">
                {activeTrackMeta.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {activeTrackMeta.summary}
              </p>
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  activeTrackMeta.youtubeSearchQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline"
              >
                <Youtube aria-hidden="true" className="h-4 w-4 text-rose-600 shrink-0" />
                <span>{dict.trackYoutubeLabel}</span>
                <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0" />
              </a>
            </div>
          ) : (
            <div className="border-b border-slate-200 pb-2 text-xs font-semibold text-slate-600 font-mono-tabular">
              {dict.searchResultsLabel}: {filteredLessons.length}
            </div>
          )}

          {filteredLessons.length === 0 ? (
            <p className="py-4 text-sm text-slate-500">{dict.noSearchResults}</p>
          ) : (
            <div className="space-y-2">
              {filteredLessons.map((lesson) => {
                const done = completedLessons.includes(lesson.id);
                const selected = lesson.id === activeLesson.id;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => onSelectLesson(lesson)}
                    className={`w-full rounded-lg border p-3 text-start transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#1E40AF] bg-blue-50/70'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                      <span className="font-semibold text-slate-500">
                        {dict.lessonPrefix} {lesson.order}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#059669]">
                          <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>100%</span>
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-900 leading-snug">
                      {lesson.title}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right Detail Panel: Active Lesson */}
        <article className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6">
          {/* Lesson Title & Completion Button */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs font-medium text-slate-500 font-mono-tabular">
                {activeTrackMeta.shortTitle} · {dict.lessonPrefix} {activeLesson.order} / 4 ·{' '}
                {activeLesson.defaultExecHours + activeLesson.defaultReviewHours}h est.
              </div>
              <h3 className="mt-1 text-xl font-bold text-slate-900 leading-snug">
                {activeLesson.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onToggleLessonComplete(activeLesson.id)}
              className={`no-print inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isLessonCompleted
                  ? 'border-[#059669] bg-[#059669] text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#059669] hover:text-[#059669]'
              }`}
            >
              <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
              <span>{isLessonCompleted ? dict.completedLabel : dict.markCompleteLabel}</span>
            </button>
          </div>

          {/* SEO Question + Direct Answer */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 print-break-inside-avoid">
            <div className="text-xs font-semibold text-[#1E40AF]">{dict.seoQuestionLabel}</div>
            <p className="text-sm font-bold text-slate-900">{activeLesson.seoQuestion}</p>
            <div className="pt-1 text-xs font-semibold text-[#059669]">
              {dict.directAnswerLabel}
            </div>
            <p className="text-sm leading-relaxed text-slate-800">{activeLesson.directAnswer}</p>
          </div>

          {/* Deep Explanation */}
          <div>
            <h4 className="text-sm font-bold text-slate-900">{dict.deepMechanismLabel}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {activeLesson.deepExplanation}
            </p>
          </div>

          {/* Step-by-Step Tutorial (4-5 Numbered Steps) */}
          <div className="print-break-inside-avoid">
            <h4 className="text-sm font-bold text-slate-900">{dict.tutorialStepsLabel}</h4>
            <ol className="mt-3 space-y-2.5">
              {activeLesson.steps.map((stepText, idx) => {
                const checked = activeLessonStepsDone.includes(idx);
                return (
                  <li
                    key={idx}
                    className={`flex items-start gap-3 rounded-lg border p-3 transition-colors ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleStepComplete(activeLesson.id, idx)}
                      aria-pressed={checked}
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-mono-tabular font-bold transition-colors cursor-pointer ${
                        checked
                          ? 'border-[#059669] bg-[#059669] text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-[#1E40AF]'
                      }`}
                    >
                      {checked ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : idx + 1}
                    </button>
                    <span
                      className={`text-sm leading-relaxed ${
                        checked ? 'text-slate-700' : 'text-slate-800'
                      }`}
                    >
                      {stepText}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* 1-Click Copyable Template / Prompt / Checklist */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 print-break-inside-avoid">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-[#D97706]">{dict.templateLabel}</div>
                <div className="text-sm font-bold text-slate-900">
                  {activeLesson.templateTitle}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyTemplate}
                className="no-print inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedTemplate ? (
                  <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#059669]" />
                ) : (
                  <ClipboardCopy aria-hidden="true" className="h-3.5 w-3.5" />
                )}
                <span>{copiedTemplate ? dict.copiedLabel : dict.copyTemplateLabel}</span>
              </button>
            </div>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed font-mono-tabular text-slate-800">
              {activeLesson.templateContent}
            </pre>
          </div>

          {/* Curated YouTube Search + Optional Local Embed Player */}
          <div className="no-print rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  activeLesson.youtubeSearchQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-800 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors"
              >
                <Youtube aria-hidden="true" className="h-4 w-4 text-rose-600 shrink-0" />
                <span>{dict.youtubeCuratedLabel}</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>

            <div className="border-t border-slate-200 pt-3">
              <div className="text-xs font-semibold text-slate-800">{dict.youtubeCustomLabel}</div>
              <p className="mt-0.5 text-xs text-slate-500">{dict.youtubeCustomHint}</p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={ytInput}
                  onChange={(e) => {
                    setYtInput(e.target.value);
                    if (ytError) setYtError(false);
                  }}
                  placeholder={dict.youtubeInputPlaceholder}
                  className="h-9 flex-1 min-w-[200px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-mono-tabular text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyYoutube}
                  className="h-9 rounded-lg bg-[#1E40AF] px-3.5 text-xs font-semibold text-white hover:bg-blue-900 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {dict.youtubeApplyLabel}
                </button>
                {savedYoutubeId && (
                  <button
                    type="button"
                    onClick={() => onSaveYoutubeId(activeLesson.id, null)}
                    className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                  >
                    {dict.youtubeClearLabel}
                  </button>
                )}
              </div>

              {ytError && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                  <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  <span>{dict.youtubeInvalidError}</span>
                </p>
              )}

              {savedYoutubeId && (
                <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 aspect-video bg-slate-900">
                  <iframe
                    src={`https://www.youtube.com/embed/${savedYoutubeId}`}
                    title={`${activeLesson.title} — YouTube`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Practical Judgment Mini-Quiz */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 print-break-inside-avoid">
            <h4 className="text-sm font-bold text-slate-900">{dict.quizTitle}</h4>
            <p className="text-sm font-medium text-slate-800">{activeLesson.quiz.question}</p>
            <div className="space-y-2">
              {activeLesson.quiz.options.map((opt, idx) => {
                const isSelected = selectedQuizIdx === idx;
                const isCorrect = idx === activeLesson.quiz.correctIndex;
                const showResult = selectedQuizIdx !== undefined;

                let btnClass = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100';
                if (showResult && isSelected && isCorrect) {
                  btnClass = 'border-[#059669] bg-emerald-50 text-[#059669]';
                } else if (showResult && isSelected && !isCorrect) {
                  btnClass = 'border-amber-300 bg-amber-50 text-[#B45309]';
                } else if (showResult && isCorrect) {
                  btnClass = 'border-emerald-200 bg-emerald-50/60 text-slate-900';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectQuizAnswer(activeLesson.id, idx)}
                    className={`w-full rounded-lg border px-3 py-2.5 text-start text-xs sm:text-sm font-medium transition-colors cursor-pointer ${btnClass}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedQuizIdx !== undefined && (
              <div
                className={`flex items-start gap-2 rounded-lg border p-3 text-xs ${
                  selectedQuizIdx === activeLesson.quiz.correctIndex
                    ? 'border-emerald-200 bg-white text-[#059669]'
                    : 'border-amber-200 bg-white text-[#B45309]'
                }`}
              >
                {selectedQuizIdx === activeLesson.quiz.correctIndex ? (
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-bold">
                    {selectedQuizIdx === activeLesson.quiz.correctIndex
                      ? dict.quizCorrectLabel
                      : dict.quizReviewLabel}
                    :{' '}
                  </span>
                  <span className="text-slate-700">{activeLesson.quiz.explanation}</span>
                </div>
              </div>
            )}
          </div>

          {/* Local Project Notes */}
          <div className="space-y-2 print-break-inside-avoid">
            <label
              htmlFor="lesson-notes-textarea"
              className="block text-sm font-bold text-slate-900"
            >
              {dict.notesTitle}
            </label>
            <textarea
              id="lesson-notes-textarea"
              rows={3}
              value={currentNote}
              onChange={(e) => onUpdateNote(activeLesson.id, e.target.value)}
              placeholder={dict.notesPlaceholder}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
            <p className="text-xs text-slate-500">{dict.notesSavedHint}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
