import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Clock3,
  Grid2X2,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Volume2,
  ZoomIn,
} from 'lucide-react';
import {
  EXAM_META,
  getQuestionsByGroup,
  QUESTIONS,
  STIMULUS_GROUPS,
} from './data/questions';
import { getQuotesForSlide } from './data/quotes';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { AppView, ModeSessionState, OptionKey, QuizMode } from './types/quiz';
import { formatClock } from './utils/format';
import { calculateIrtResult } from './utils/irt';
import {
  clearAllSessions,
  clearSession,
  createFreshSession,
  loadSavedName,
  loadSession,
  saveSession,
  saveStudentName,
} from './utils/storage';
import { ConfirmModal, ImageLightbox } from './components/ConfirmModal';
import { CoverPage } from './components/CoverPage';
import { MathText } from './components/MathText';
import { NarratorBar } from './components/NarratorBar';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigator } from './components/QuestionNavigator';
import { ResultsPage } from './components/ResultsPage';
import { WaveCard } from './components/WaveCard';

const VALID_QUESTION_IDS = new Set(QUESTIONS.map((q) => q.id));
const TOTAL_SLIDES = STIMULUS_GROUPS.length;

function getTrackLabel(trackId: string | null): string {
  if (!trackId) return 'Narasi';
  if (trackId.startsWith('stimulus-')) {
    const group = STIMULUS_GROUPS.find((g) => g.id === trackId.replace('stimulus-', ''));
    return group ? `${group.label} — Stimulus` : 'Stimulus';
  }
  if (trackId.startsWith('question-')) {
    return `Soal ${trackId.replace('question-', '')}`;
  }
  if (trackId.startsWith('solution-')) {
    return `Pembahasan Soal ${trackId.replace('solution-', '')}`;
  }
  return 'Narasi';
}

export default function App() {
  const [view, setView] = useState<AppView>('cover');
  const [savedPractice, setSavedPractice] = useState<ModeSessionState | null>(() =>
    loadSession('practice', TOTAL_SLIDES, VALID_QUESTION_IDS)
  );
  const [savedTryout, setSavedTryout] = useState<ModeSessionState | null>(() =>
    loadSession('tryout', TOTAL_SLIDES, VALID_QUESTION_IDS)
  );
  const [studentName, setStudentName] = useState<string>(() => loadSavedName());
  const [activeMode, setActiveMode] = useState<QuizMode>('practice');
  const [navigatorOpen, setNavigatorOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [resetModalTarget, setResetModalTarget] = useState<'active' | 'all' | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const pendingScrollIdRef = useRef<number | null>(null);

  const speech = useSpeechNarrator();

  const activeSession = activeMode === 'practice' ? savedPractice : savedTryout;

  // Support optional ?autostart=1 for quick preview testing
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' && view === 'cover') {
      const existing = loadSession('practice', TOTAL_SLIDES, VALID_QUESTION_IDS);
      if (existing) {
        setSavedPractice(existing);
        setActiveMode('practice');
        setView('workspace');
      } else {
        const fresh = createFreshSession('practice', studentName || 'Peserta Latihan', EXAM_META.pdfDurationSeconds);
        setSavedPractice(fresh);
        saveSession(fresh);
        setActiveMode('practice');
        setView('workspace');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Track browser fullscreen state
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Abaikan jika browser memblokir Fullscreen API di iframe tertentu
    }
  }, []);

  const commitSession = useCallback((next: ModeSessionState) => {
    if (next.mode === 'practice') {
      setSavedPractice(next);
    } else {
      setSavedTryout(next);
    }
    saveSession(next);
  }, []);

  // Stop narration when switching slide or leaving workspace
  useEffect(() => {
    speech.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSession?.currentSlideIndex, view, activeMode]);

  // Try Out countdown timer & Practice elapsed timer
  useEffect(() => {
    if (view !== 'workspace' || !activeSession) return;
    if (activeMode === 'tryout' && activeSession.submitted) return;

    const timer = window.setInterval(() => {
      if (activeMode === 'tryout') {
        setSavedTryout((prev) => {
          if (!prev || prev.submitted) return prev;
          const nextRemaining = Math.max(0, prev.remainingSeconds - 1);
          const nextElapsed = prev.elapsedSeconds + 1;
          const autoDone = nextRemaining === 0;
          const updated: ModeSessionState = {
            ...prev,
            remainingSeconds: nextRemaining,
            elapsedSeconds: nextElapsed,
            submitted: autoDone ? true : prev.submitted,
            submittedAt: autoDone ? Date.now() : prev.submittedAt,
            autoSubmitted: autoDone ? true : prev.autoSubmitted,
          };
          saveSession(updated);
          if (autoDone) {
            window.setTimeout(() => setView('results'), 0);
          }
          return updated;
        });
      } else {
        setSavedPractice((prev) => {
          if (!prev) return prev;
          const updated: ModeSessionState = {
            ...prev,
            elapsedSeconds: prev.elapsedSeconds + 1,
          };
          // Persist every 5 seconds for Practice elapsed time to minimize writes
          if (updated.elapsedSeconds % 5 === 0) {
            saveSession(updated);
          }
          return updated;
        });
      }
    }, 1000);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, activeMode, activeSession?.submitted]);

  // Smooth-scroll to target question after slide jump
  useEffect(() => {
    if (view !== 'workspace') return;
    const targetId = pendingScrollIdRef.current;
    if (targetId === null) return;
    pendingScrollIdRef.current = null;
    const raf = window.requestAnimationFrame(() => {
      const el = document.getElementById(`soal-${targetId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [view, activeSession?.currentSlideIndex]);

  const handleStartPractice = (cleanName: string) => {
    setStudentName(cleanName);
    saveStudentName(cleanName);
    const fresh = createFreshSession('practice', cleanName, EXAM_META.pdfDurationSeconds);
    commitSession(fresh);
    setActiveMode('practice');
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTryout = (cleanName: string, durationMinutes: number) => {
    setStudentName(cleanName);
    saveStudentName(cleanName);
    const durationSec = Math.round(durationMinutes * 60);
    const fresh = createFreshSession('tryout', cleanName, durationSec);
    commitSession(fresh);
    setActiveMode('tryout');
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumePractice = () => {
    if (!savedPractice) return;
    setActiveMode('practice');
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeTryout = () => {
    if (!savedTryout) return;
    setActiveMode('tryout');
    setView(savedTryout.submitted ? 'results' : 'workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (questionId: number, option: OptionKey) => {
    if (!activeSession) return;
    if (activeMode === 'tryout' && activeSession.submitted) return;
    const updated: ModeSessionState = {
      ...activeSession,
      answers: {
        ...activeSession.answers,
        [questionId]: option,
      },
    };
    commitSession(updated);
  };

  const handleToggleFlag = (questionId: number) => {
    if (!activeSession || activeMode !== 'tryout' || activeSession.submitted) return;
    const exists = activeSession.flaggedIds.includes(questionId);
    const nextFlags = exists
      ? activeSession.flaggedIds.filter((id) => id !== questionId)
      : [...activeSession.flaggedIds, questionId];
    commitSession({
      ...activeSession,
      flaggedIds: nextFlags,
    });
  };

  const handleToggleSolution = (questionId: number) => {
    if (!activeSession) return;
    if (activeMode === 'tryout' && !activeSession.submitted) return;
    const exists = activeSession.openSolutions.includes(questionId);
    const nextOpen = exists
      ? activeSession.openSolutions.filter((id) => id !== questionId)
      : [...activeSession.openSolutions, questionId];
    commitSession({
      ...activeSession,
      openSolutions: nextOpen,
    });
  };

  const handleChangeSlide = (nextIndex: number) => {
    if (!activeSession) return;
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, nextIndex));
    commitSession({
      ...activeSession,
      currentSlideIndex: clamped,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (groupIndex: number, questionId: number) => {
    if (!activeSession) return;
    pendingScrollIdRef.current = questionId;
    if (activeSession.currentSlideIndex !== groupIndex) {
      commitSession({
        ...activeSession,
        currentSlideIndex: groupIndex,
      });
    } else {
      const el = document.getElementById(`soal-${questionId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      pendingScrollIdRef.current = null;
    }
  };

  const handleConfirmSubmitTryout = () => {
    if (!savedTryout) return;
    const updated: ModeSessionState = {
      ...savedTryout,
      submitted: true,
      submittedAt: Date.now(),
      autoSubmitted: false,
    };
    commitSession(updated);
    setSubmitModalOpen(false);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    speech.stop();
    if (resetModalTarget === 'all') {
      clearAllSessions();
      setSavedPractice(null);
      setSavedTryout(null);
      setView('cover');
    } else if (resetModalTarget === 'active') {
      clearSession(activeMode);
      const fresh = createFreshSession(
        activeMode,
        studentName || activeSession?.studentName || 'Peserta',
        activeMode === 'tryout'
          ? activeSession?.durationSeconds ?? EXAM_META.pdfDurationSeconds
          : EXAM_META.pdfDurationSeconds
      );
      commitSession(fresh);
      setView('workspace');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setResetModalTarget(null);
  };

  const handleReviewFromResults = (groupIndex: number, questionId: number) => {
    if (!savedTryout) return;
    const openSolutions = savedTryout.openSolutions.includes(questionId)
      ? savedTryout.openSolutions
      : [...savedTryout.openSolutions, questionId];
    commitSession({
      ...savedTryout,
      currentSlideIndex: groupIndex,
      openSolutions,
    });
    pendingScrollIdRef.current = questionId;
    setActiveMode('tryout');
    setView('workspace');
  };

  const irtResult = useMemo(() => {
    return calculateIrtResult(QUESTIONS, STIMULUS_GROUPS, savedTryout?.answers ?? {});
  }, [savedTryout?.answers]);

  // =================== RENDER: COVER VIEW ===================
  if (view === 'cover' || !activeSession) {
    return (
      <>
        <CoverPage
          initialName={studentName}
          initialTryoutMinutes={
            savedTryout ? savedTryout.durationSeconds / 60 : EXAM_META.pdfDurationMinutes
          }
          savedPractice={savedPractice}
          savedTryout={savedTryout}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onStartPractice={handleStartPractice}
          onStartTryout={handleStartTryout}
          onResumePractice={handleResumePractice}
          onResumeTryout={handleResumeTryout}
          onRequestResetAll={() => setResetModalTarget('all')}
        />

        <ConfirmModal
          open={resetModalTarget === 'all'}
          title="Reset semua progres tersimpan?"
          description="Seluruh jawaban, posisi slide, status ragu-ragu, dan sisa waktu pada Mode Latihan maupun Mode Try Out akan dihapus. Bank soal, stimulus, kunci, dan pembahasan tetap utuh."
          confirmLabel="Ya, Reset Progres"
          tone="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setResetModalTarget(null)}
        />
      </>
    );
  }

  // =================== RENDER: RESULTS VIEW ===================
  if (view === 'results' && activeMode === 'tryout' && savedTryout) {
    return (
      <ResultsPage
        studentName={savedTryout.studentName || studentName}
        result={irtResult}
        elapsedSeconds={savedTryout.elapsedSeconds}
        autoSubmitted={savedTryout.autoSubmitted}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onReviewQuestion={handleReviewFromResults}
        onOpenReviewMode={() => {
          setActiveMode('tryout');
          setView('workspace');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onRetakeTryout={() => {
          const fresh = createFreshSession(
            'tryout',
            savedTryout.studentName || studentName,
            savedTryout.durationSeconds
          );
          commitSession(fresh);
          setActiveMode('tryout');
          setView('workspace');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onGoHome={() => {
          speech.stop();
          setView('cover');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  // =================== RENDER: WORKSPACE VIEW ===================
  const currentSlideIndex = activeSession.currentSlideIndex;
  const currentGroup = STIMULUS_GROUPS[currentSlideIndex];
  const groupQuestions = getQuestionsByGroup(currentGroup.id);
  const quotes = getQuotesForSlide(currentGroup.id);
  const answeredCount = QUESTIONS.filter((q) => Boolean(activeSession.answers[q.id])).length;
  const unansweredCount = QUESTIONS.length - answeredCount;
  const progressPercent = Math.round((answeredCount / QUESTIONS.length) * 100);
  const showFeedbackAndSolutionAllowed =
    activeMode === 'practice' || (activeMode === 'tryout' && activeSession.submitted);
  const flaggedSet = new Set(activeSession.flaggedIds);
  const openSolSet = new Set(activeSession.openSolutions);

  const stimulusTrackId = `stimulus-${currentGroup.id}`;
  const isReadingStimulus =
    speech.activeTrackId === stimulusTrackId &&
    (speech.status === 'speaking' || speech.status === 'paused');

  const isLowTime = activeMode === 'tryout' && !activeSession.submitted && activeSession.remainingSeconds <= 300;

  return (
    <div className="math-canvas-bg flex min-h-screen flex-col">
      {/* Compact Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6">
          {/* Left: Home + App Title & Slide Info */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                speech.stop();
                setView('cover');
              }}
              aria-label="Kembali ke halaman cover"
              title="Kembali ke cover"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700"
            >
              <Home className="h-4 w-4" />
            </button>

            <div className="min-w-0">
              <div className="truncate font-display text-sm font-bold text-slate-900 sm:text-[0.95rem]">
                {EXAM_META.appName}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                <span>
                  Slide {currentSlideIndex + 1}/{TOTAL_SLIDES}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {answeredCount}/{QUESTIONS.length} terjawab
                </span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline">
                  {activeMode === 'practice' ? 'Mode Latihan' : activeSession.submitted ? 'Pembahasan Try Out' : 'Mode Try Out'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Timer (Try Out) + Navigator + Fullscreen */}
          <div className="flex shrink-0 items-center gap-2">
            {activeMode === 'tryout' && !activeSession.submitted && (
              <div
                aria-label="Sisa waktu try out"
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs font-bold tabular-nums sm:px-3 sm:text-sm ${
                  isLowTime
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : 'border-teal-200 bg-teal-50/80 text-teal-800'
                }`}
              >
                <Clock3 className="h-3.5 w-3.5 shrink-0" />
                <span>{formatClock(activeSession.remainingSeconds)}</span>
              </div>
            )}

            {activeMode === 'tryout' && activeSession.submitted && (
              <button
                type="button"
                onClick={() => setView('results')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-2.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 whitespace-nowrap"
              >
                <Award className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Lihat Skor</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setNavigatorOpen(true)}
              aria-label="Buka navigasi nomor soal"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700 sm:px-3 whitespace-nowrap"
            >
              <Grid2X2 className="h-4 w-4" />
              <span className="hidden sm:inline">Nomor Soal</span>
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700 sm:inline-flex"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Hairline Progress Bar */}
        <div className="h-[3px] w-full bg-slate-100">
          <div
            className="h-full bg-gradient-to-r from-sky-500 via-teal-500 to-violet-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Compact unique header motivational quote */}
        <div className="hidden border-t border-slate-100/80 bg-slate-50/70 px-4 py-1 text-center sm:block">
          <p className="truncate text-[11px] italic text-slate-500">“{quotes.header}”</p>
        </div>
      </header>

      {/* Main Group Slide Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-5 sm:px-6 sm:py-7 space-y-6">
        {/* Global Voice Narrator Playback / Notice Bar */}
        <NarratorBar speech={speech} activeLabel={getTrackLabel(speech.activeTrackId)} />

        {/* Group Heading & Shared Stimulus Card */}
        <section aria-labelledby="stimulus-heading" className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-sky-700">
                {currentGroup.label} · {currentGroup.subtitle} · {currentGroup.pdfPages}
              </p>
              <h1 id="stimulus-heading" className="mt-0.5 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                {currentGroup.title}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              {activeMode === 'tryout' && !activeSession.submitted && (
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(true)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap"
                >
                  <Send className="h-3.5 w-3.5" />
                  Selesai Try Out
                </button>
              )}
              <button
                type="button"
                onClick={() => setResetModalTarget('active')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>

          <WaveCard variant={currentGroup.waveVariant} innerClassName="p-5 sm:p-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="text-xs font-bold tracking-wide text-slate-700">
                Stimulus Bersama ({currentGroup.label})
              </span>
              <button
                type="button"
                onClick={() => {
                  if (isReadingStimulus) {
                    speech.stop();
                  } else {
                    speech.speak(stimulusTrackId, currentGroup.speechText, 'id-ID');
                  }
                }}
                aria-label={`Dengarkan stimulus ${currentGroup.label}`}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isReadingStimulus
                    ? 'border-sky-300 bg-sky-50 text-sky-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50/60 hover:text-sky-700'
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
                {isReadingStimulus ? 'Hentikan' : 'Dengarkan Stimulus'}
              </button>
            </div>

            <div className="space-y-3 text-[1.03rem] leading-[1.8] text-slate-800 sm:text-[1.08rem]">
              {currentGroup.paragraphs.map((para, idx) => (
                <p key={idx}>
                  <MathText text={para} />
                </p>
              ))}
            </div>

            {currentGroup.visual && (
              <figure className="mt-5">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: currentGroup.visual!.src,
                      alt: currentGroup.visual!.alt,
                      caption: currentGroup.visual!.caption,
                    })
                  }
                  className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-left transition-colors hover:border-sky-300 sm:p-3"
                >
                  <img
                    src={currentGroup.visual.src}
                    alt={currentGroup.visual.alt}
                    referrerPolicy="no-referrer"
                    className={`mx-auto h-auto max-h-[380px] w-auto max-w-full rounded-lg object-contain ${currentGroup.visual.aspectClass}`}
                  />
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-sky-700 opacity-85 group-hover:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Klik untuk memperbesar gambar asli PDF
                  </span>
                </button>
                <figcaption className="mt-2 text-xs leading-relaxed text-slate-500">
                  {currentGroup.visual.caption}
                </figcaption>
              </figure>
            )}
          </WaveCard>
        </section>

        {/* Questions belonging to this shared stimulus group */}
        <section aria-label={`Daftar soal ${currentGroup.label}`} className="space-y-6">
          {groupQuestions.map((question) => (
            <QuestionCard
              key={question.id}
              question={question}
              mode={activeMode}
              selectedOption={activeSession.answers[question.id]}
              isFlagged={flaggedSet.has(question.id)}
              isSolutionOpen={openSolSet.has(question.id)}
              showFeedbackAndSolutionAllowed={showFeedbackAndSolutionAllowed}
              waveVariant={currentGroup.waveVariant}
              speech={speech}
              onSelectOption={handleSelectOption}
              onToggleFlag={handleToggleFlag}
              onToggleSolution={handleToggleSolution}
            />
          ))}
        </section>
      </main>

      {/* Compact Footer with Navigation & Distinct Motivation Quote */}
      <footer className="mt-8 border-t border-slate-200 bg-white/95">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleChangeSlide(currentSlideIndex - 1)}
              disabled={currentSlideIndex === 0}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowLeft className="h-4 w-4" />
              Sebelumnya
            </button>

            <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Pilih kelompok teks">
              {STIMULUS_GROUPS.map((g, idx) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentSlideIndex}
                  onClick={() => handleChangeSlide(idx)}
                  className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    idx === currentSlideIndex
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            {currentSlideIndex < TOTAL_SLIDES - 1 ? (
              <button
                type="button"
                onClick={() => handleChangeSlide(currentSlideIndex + 1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
              >
                Berikutnya
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : activeMode === 'tryout' && !activeSession.submitted ? (
              <button
                type="button"
                onClick={() => setSubmitModalOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
              >
                <Send className="h-4 w-4" />
                Selesai Try Out
              </button>
            ) : activeMode === 'tryout' && activeSession.submitted ? (
              <button
                type="button"
                onClick={() => setView('results')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
              >
                <Award className="h-4 w-4" />
                Lihat Ringkasan Skor
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setNavigatorOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-5 py-2 text-sm font-semibold text-sky-800 transition-colors hover:bg-sky-100"
              >
                <Grid2X2 className="h-4 w-4" />
                Cek Semua Soal
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
            <p className="italic text-slate-600">“{quotes.footer}”</p>
            <span className="tabular-nums">
              {activeSession.studentName || studentName} · {currentGroup.label}
            </span>
          </div>
        </div>
      </footer>

      {/* Slide-out Question Navigator */}
      <QuestionNavigator
        open={navigatorOpen}
        mode={activeMode}
        groups={STIMULUS_GROUPS}
        questions={QUESTIONS}
        currentSlideIndex={currentSlideIndex}
        answers={activeSession.answers}
        flaggedIds={activeSession.flaggedIds}
        showCorrectness={showFeedbackAndSolutionAllowed}
        onJumpToQuestion={handleJumpToQuestion}
        onClose={() => setNavigatorOpen(false)}
        onRequestSubmit={
          activeMode === 'tryout' && !activeSession.submitted
            ? () => setSubmitModalOpen(true)
            : undefined
        }
        onRequestReset={() => setResetModalTarget('active')}
      />

      {/* Submit Try Out Confirmation */}
      <ConfirmModal
        open={submitModalOpen}
        title={unansweredCount > 0 ? 'Masih ada soal yang kosong' : 'Kumpulkan Try Out sekarang?'}
        description={
          unansweredCount > 0
            ? `Kamu masih memiliki ${unansweredCount} soal yang belum dijawab dari total ${QUESTIONS.length} soal. Jika dikumpulkan sekarang, jawaban kosong akan dihitung 0 pada estimasi skor IRT.`
            : `Seluruh ${QUESTIONS.length} soal telah dijawab. Setelah dikumpulkan, estimasi skor IRT latihan dan pembahasan lengkap seluruh soal akan langsung dibuka.`
        }
        confirmLabel="Ya, Kumpulkan"
        cancelLabel="Kembali Periksa"
        tone="primary"
        onConfirm={handleConfirmSubmitTryout}
        onCancel={() => setSubmitModalOpen(false)}
      />

      {/* Reset Progress Confirmation */}
      <ConfirmModal
        open={resetModalTarget !== null}
        title={
          resetModalTarget === 'all'
            ? 'Reset semua progres?'
            : `Reset progres ${activeMode === 'practice' ? 'Latihan' : 'Try Out'}?`
        }
        description="Tindakan ini hanya menghapus jawaban, posisi slide, tanda ragu-ragu, dan sisa waktu pada sesi ini. Bank soal, stimulus, kunci jawaban, dan pembahasan tidak akan terhapus."
        confirmLabel="Ya, Reset"
        tone="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetModalTarget(null)}
      />

      {/* Zoom Lightbox for original PDF Stimulus Images */}
      <ImageLightbox
        src={lightboxImage?.src ?? null}
        alt={lightboxImage?.alt ?? ''}
        caption={lightboxImage?.caption}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
