import { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Clock3,
  Maximize2,
  Minimize2,
  PlayCircle,
  RotateCcw,
  Timer,
} from 'lucide-react';
import { EXAM_META } from '../data/questions';
import { getQuotesForSlide } from '../data/quotes';
import { ModeSessionState } from '../types/quiz';
import { formatClock, formatMinutesChoice } from '../utils/format';
import { CoverIllustration } from './CoverIllustration';
import { WaveCard } from './WaveCard';

const TIMER_PRESETS = [42.5, 60, 90];

interface CoverPageProps {
  initialName: string;
  initialTryoutMinutes: number;
  savedPractice: ModeSessionState | null;
  savedTryout: ModeSessionState | null;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStartPractice: (studentName: string) => void;
  onStartTryout: (studentName: string, durationMinutes: number) => void;
  onResumePractice: () => void;
  onResumeTryout: () => void;
  onRequestResetAll: () => void;
}

export function CoverPage({
  initialName,
  initialTryoutMinutes,
  savedPractice,
  savedTryout,
  isFullscreen,
  onToggleFullscreen,
  onStartPractice,
  onStartTryout,
  onResumePractice,
  onResumeTryout,
  onRequestResetAll,
}: CoverPageProps) {
  const [name, setName] = useState(initialName);
  const [tryoutMinutes, setTryoutMinutes] = useState<number>(initialTryoutMinutes);
  const [showTimerPanel, setShowTimerPanel] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);

  const quotes = getQuotesForSlide('cover');
  const practiceAnswered = savedPractice ? Object.keys(savedPractice.answers).length : 0;
  const tryoutAnswered = savedTryout ? Object.keys(savedTryout.answers).length : 0;
  const hasSavedProgress = Boolean(
    (savedPractice && (practiceAnswered > 0 || savedPractice.currentSlideIndex > 0)) ||
      (savedTryout && (tryoutAnswered > 0 || savedTryout.currentSlideIndex > 0 || savedTryout.submitted))
  );

  const validateAndRun = (cb: (cleanName: string) => void) => {
    const clean = name.trim();
    if (!clean) {
      setNameError('Masukkan nama lengkap dulu supaya progres belajarmu tersimpan rapi.');
      return;
    }
    setNameError(null);
    cb(clean);
  };

  const handleMinutesInput = (val: string) => {
    const parsed = Number(val);
    if (!Number.isFinite(parsed)) return;
    setTryoutMinutes(Math.max(5, Math.min(180, parsed)));
  };

  return (
    <div className="math-canvas-bg flex min-h-screen flex-col">
      {/* Compact Header */}
      <header className="border-b border-slate-200/80 bg-white/85 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="truncate font-display text-sm font-bold text-slate-900 sm:text-base">
              {EXAM_META.appName}
            </span>
          </div>

          <div className="hidden min-w-0 flex-1 text-center lg:block">
            <p className="truncate text-xs italic text-slate-500">“{quotes.header}”</p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {hasSavedProgress && (
              <button
                type="button"
                onClick={onRequestResetAll}
                aria-label="Reset semua progres"
                title="Reset semua progres"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Reset Progres</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
              title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {/* Mobile header quote */}
        <div className="border-t border-slate-100 px-4 py-1.5 text-center lg:hidden">
          <p className="text-[11px] italic text-slate-500">“{quotes.header}”</p>
        </div>
      </header>

      {/* Main Cover Hero */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid w-full items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Form & Title Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-sky-700">{EXAM_META.subtitle}</p>

            <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 text-balance sm:text-4xl lg:text-[2.65rem]">
              {EXAM_META.appName}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
              <span className="font-semibold text-slate-800">{EXAM_META.totalQuestions} soal</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span>{EXAM_META.totalGroups} kelompok stimulus asli PDF</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span className="font-mono tabular-nums text-slate-700">
                {formatMinutesChoice(EXAM_META.pdfDurationMinutes)}
              </span>
            </p>

            {/* Clean Wave-outlined Form Container */}
            <WaveCard variant="azure" className="mt-6" innerClassName="p-5 sm:p-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="student-name-input" className="block text-sm font-semibold text-slate-800">
                    Nama Lengkap
                  </label>
                  <input
                    id="student-name-input"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError(null);
                    }}
                    placeholder="Contoh: Bintang Pratama"
                    autoComplete="name"
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-slate-50/70 px-4 text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none ${
                      nameError
                        ? 'border-rose-400 focus:border-rose-500'
                        : 'border-slate-200 focus:border-sky-500'
                    }`}
                  />
                  {nameError && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                      {nameError}
                    </p>
                  )}
                </div>

                {/* Try Out timer customization */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <Timer className="h-3.5 w-3.5 text-teal-600" />
                      Durasi Try Out:{' '}
                      <strong className="font-mono text-slate-900 tabular-nums">
                        {formatMinutesChoice(tryoutMinutes)}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowTimerPanel((prev) => !prev)}
                      aria-expanded={showTimerPanel}
                      className="text-xs font-semibold text-sky-700 hover:underline"
                    >
                      {showTimerPanel ? 'Sembunyikan' : 'Atur waktu'}
                    </button>
                  </div>

                  {showTimerPanel && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                      {TIMER_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setTryoutMinutes(preset)}
                          aria-pressed={tryoutMinutes === preset}
                          className={`min-h-[34px] rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                            tryoutMinutes === preset
                              ? 'border-teal-500 bg-teal-600 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300'
                          }`}
                        >
                          {formatMinutesChoice(preset)}
                        </button>
                      ))}
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        <label htmlFor="custom-timer-input" className="sr-only">
                          Durasi kustom dalam menit
                        </label>
                        <input
                          id="custom-timer-input"
                          type="number"
                          min={5}
                          max={180}
                          step={0.5}
                          value={tryoutMinutes}
                          onChange={(e) => handleMinutesInput(e.target.value)}
                          className="w-20 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-900 tabular-nums"
                        />
                        <span>menit</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Primary Mode Buttons */}
                <div className="grid gap-3 pt-1 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => validateAndRun((clean) => onStartPractice(clean))}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-sky-700 active:scale-[0.99]"
                  >
                    <BookOpenCheck className="h-4 w-4 shrink-0" />
                    <span>Mulai Latihan</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => validateAndRun((clean) => onStartTryout(clean, tryoutMinutes))}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-teal-700 active:scale-[0.99]"
                  >
                    <Clock3 className="h-4 w-4 shrink-0" />
                    <span>Mulai Try Out</span>
                  </button>
                </div>
              </div>
            </WaveCard>

            {/* Conditional Resume Saved Progress Buttons */}
            {hasSavedProgress && (
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                {savedPractice && (practiceAnswered > 0 || savedPractice.currentSlideIndex > 0) && (
                  <button
                    type="button"
                    onClick={onResumePractice}
                    className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-xl border border-sky-200 bg-sky-50/90 px-4 py-2 text-xs font-semibold text-sky-900 transition-colors hover:bg-sky-100"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <PlayCircle className="h-4 w-4 text-sky-600" />
                      Lanjutkan Latihan ({practiceAnswered}/{EXAM_META.totalQuestions})
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}

                {savedTryout &&
                  (tryoutAnswered > 0 || savedTryout.currentSlideIndex > 0 || savedTryout.submitted) && (
                    <button
                      type="button"
                      onClick={onResumeTryout}
                      className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50/90 px-4 py-2 text-xs font-semibold text-teal-900 transition-colors hover:bg-teal-100"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <PlayCircle className="h-4 w-4 text-teal-600" />
                        {savedTryout.submitted
                          ? `Lihat Hasil Try Out (${tryoutAnswered}/${EXAM_META.totalQuestions})`
                          : `Lanjutkan Try Out (${tryoutAnswered}/${EXAM_META.totalQuestions} · ${formatClock(
                              savedTryout.remainingSeconds
                            )})`}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
              </div>
            )}
          </div>

          {/* Right Geometry & Wave Illustration Column */}
          <div className="hidden lg:col-span-6 lg:flex lg:items-stretch">
            <WaveCard variant="violet" className="w-full" innerClassName="flex items-stretch overflow-hidden">
              <CoverIllustration />
            </WaveCard>
          </div>

          {/* Compact Illustration Preview on Mobile/Tablet */}
          <div className="lg:hidden">
            <WaveCard variant="violet" innerClassName="overflow-hidden">
              <div className="h-52 sm:h-64">
                <CoverIllustration />
              </div>
            </WaveCard>
          </div>
        </div>
      </main>

      {/* Compact Footer */}
      <footer className="border-t border-slate-200/80 bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-slate-500 sm:px-6">
          <p className="italic text-slate-600">“{quotes.footer}”</p>
          <span>Acuan naskah: 20 soal · 5 teks · 42,5 menit</span>
        </div>
      </footer>
    </div>
  );
}
