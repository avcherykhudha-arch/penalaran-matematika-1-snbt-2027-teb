import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock3,
  Home,
  Info,
  Maximize2,
  Minimize2,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { EXAM_META, getGroupIndexForQuestion, getQuestionById } from '../data/questions';
import { getQuotesForSlide } from '../data/quotes';
import { IrtScoreResult } from '../types/quiz';
import { formatDurationLabel } from '../utils/format';
import { WaveCard } from './WaveCard';

interface ResultsPageProps {
  studentName: string;
  result: IrtScoreResult;
  elapsedSeconds: number;
  autoSubmitted?: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onReviewQuestion: (groupIndex: number, questionId: number) => void;
  onOpenReviewMode: () => void;
  onRetakeTryout: () => void;
  onGoHome: () => void;
}

export function ResultsPage({
  studentName,
  result,
  elapsedSeconds,
  autoSubmitted,
  isFullscreen,
  onToggleFullscreen,
  onReviewQuestion,
  onOpenReviewMode,
  onRetakeTryout,
  onGoHome,
}: ResultsPageProps) {
  const quotes = getQuotesForSlide('results');
  const scorePercent = Math.max(0, Math.min(100, ((result.scaledScore - 200) / 600) * 100));

  return (
    <div className="math-canvas-bg flex min-h-screen flex-col">
      {/* Compact Header */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xs">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="truncate font-display text-sm font-bold text-slate-900 sm:text-base">
              {EXAM_META.appName}
            </span>
            <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
              ·
            </span>
            <span className="hidden text-xs font-medium text-slate-500 sm:inline">Hasil Try Out</span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <Home className="h-3.5 w-3.5" />
              Beranda
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:text-sky-700"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div className="border-t border-slate-100 px-4 py-1.5 text-center">
          <p className="text-xs italic text-slate-500">“{quotes.header}”</p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-6">
        {autoSubmitted && (
          <div
            role="status"
            className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
          >
            <Clock3 className="h-4 w-4 shrink-0 text-amber-600" />
            <span>Waktu try out telah habis. Semua jawabanmu disimpan dan dikumpulkan otomatis.</span>
          </div>
        )}

        {/* Primary Score Card */}
        <WaveCard variant="azure" innerClassName="p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-sky-700">Estimasi Skor IRT Latihan</p>
              <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Mantap, {studentName || 'Peserta'}!
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-600">
                Hasil ini dihitung memakai model <strong className="font-semibold text-slate-800">IRT 2PL (EAP)</strong> pada rentang skala{' '}
                <span className="font-mono tabular-nums">200–800</span> dengan bobot kesulitan dan daya pembeda asumsi awal.
                Jawaban kosong diperhitungkan sebagai respons salah (0).
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end">
              <div
                data-testid="irt-score-value"
                className="font-display text-5xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-6xl"
              >
                {result.scaledScore}
              </div>
              <div className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                Skala 200–800 · θ = {result.theta >= 0 ? `+${result.theta}` : result.theta} (±{result.standardError})
              </div>
            </div>
          </div>

          {/* 200-800 scale meter */}
          <div className="mt-6">
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 via-teal-500 to-violet-600 transition-all duration-500"
                style={{ width: `${scorePercent}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-500 tabular-nums">
              <span>200</span>
              <span>350</span>
              <span>500</span>
              <span>650</span>
              <span>800</span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
            <span>
              <strong>Catatan Transparansi:</strong> Skor ini adalah <em>Estimasi Skor IRT Latihan</em>, bukan skor resmi SNBT/UTBK. Parameter daya pembeda dan kesulitan butir belum dikalibrasi dari data peserta nasional melainkan parameter awal asumsi untuk latihan mandiri.
            </span>
          </div>
        </WaveCard>

        {/* Key Statistics Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
          <div className="rounded-2xl border border-emerald-200 bg-white p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Benar
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {result.correctCount}
            </div>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-white p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-700">
              <XCircle className="h-4 w-4" />
              Salah
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {result.wrongCount}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <MinusCircle className="h-4 w-4" />
              Kosong
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {result.unansweredCount}
            </div>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-white p-4">
            <div className="text-xs font-semibold text-sky-700">Akurasi</div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {result.accuracyPercent}%
            </div>
            <div className="text-[11px] text-slate-500 tabular-nums">
              Dari dijawab: {result.answeredAccuracyPercent}%
            </div>
          </div>

          <div className="col-span-2 rounded-2xl border border-violet-200 bg-white p-4 sm:col-span-1">
            <div className="text-xs font-semibold text-violet-700">Waktu</div>
            <div className="mt-2 font-mono text-sm font-bold text-slate-900 tabular-nums sm:text-base">
              {formatDurationLabel(elapsedSeconds)}
            </div>
          </div>
        </div>

        {/* Performance by Stimulus Group + Needs Review List */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-slate-900">Capaian per Kelompok Teks</h2>
            <div className="mt-4 space-y-4">
              {result.groupBreakdown.map((g) => {
                const pct = g.total > 0 ? Math.round((g.correct / g.total) * 100) : 0;
                return (
                  <div key={g.groupId}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                      <span className="font-semibold text-slate-800">
                        {g.label} · {g.title}
                      </span>
                      <span className="font-mono text-xs text-slate-600 tabular-nums">
                        {g.correct}/{g.total} benar ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 to-teal-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="mt-1 text-xs text-slate-500 tabular-nums">
                      Benar {g.correct} · Salah {g.wrong} · Kosong {g.unanswered}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Perlu Dipelajari Ulang ({result.needsReviewIds.length})
            </h2>
            {result.needsReviewIds.length === 0 ? (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                Luar biasa! Seluruh {result.totalQuestions} soal dijawab benar tanpa ada yang terlewat.
              </div>
            ) : (
              <>
                <p className="mt-1 text-xs text-slate-500">
                  Pilih nomor soal untuk langsung membuka pembahasan lengkapnya.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                  {result.needsReviewIds.map((qId) => {
                    const q = getQuestionById(qId);
                    const gIdx = getGroupIndexForQuestion(qId);
                    const isBlank = result.unansweredIds.includes(qId);
                    return (
                      <button
                        key={qId}
                        type="button"
                        onClick={() => onReviewQuestion(gIdx >= 0 ? gIdx : 0, qId)}
                        className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-colors ${
                          isBlank
                            ? 'border-slate-200 bg-slate-50 hover:border-sky-300 hover:bg-sky-50'
                            : 'border-rose-200 bg-rose-50/60 hover:border-rose-300 hover:bg-rose-50'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between text-xs font-bold">
                          <span className="font-mono text-slate-900">Soal {qId}</span>
                          <span className={isBlank ? 'text-slate-500' : 'text-rose-700'}>
                            {isBlank ? 'Kosong' : 'Salah'}
                          </span>
                        </div>
                        <span className="mt-0.5 line-clamp-1 text-[11px] text-slate-600">
                          {q?.topic ?? ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenReviewMode}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
          >
            <BookOpen className="h-4 w-4" />
            Buka Pembahasan Semua Soal
          </button>

          <button
            type="button"
            onClick={onRetakeTryout}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-teal-300 bg-white px-5 py-2.5 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-50"
          >
            <RotateCcw className="h-4 w-4" />
            Ulangi Try Out
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Cover
          </button>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white/85">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-slate-500 sm:px-6">
          <p className="italic text-slate-600">“{quotes.footer}”</p>
          <span>Estimasi IRT 2PL Latihan (200–800)</span>
        </div>
      </footer>
    </div>
  );
}
