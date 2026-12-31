import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  Lightbulb,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
import { OptionKey, Question, QuizMode } from '../types/quiz';
import { SpeechController } from '../hooks/useSpeechNarrator';
import { MathText } from './MathText';
import { WaveCard } from './WaveCard';

interface QuestionCardProps {
  question: Question;
  mode: QuizMode;
  selectedOption?: OptionKey;
  isFlagged: boolean;
  isSolutionOpen: boolean;
  /** In Try Out mode, solutions & correctness stay hidden until submitted */
  showFeedbackAndSolutionAllowed: boolean;
  waveVariant: 'azure' | 'teal' | 'violet';
  speech: SpeechController;
  onSelectOption: (questionId: number, option: OptionKey) => void;
  onToggleFlag: (questionId: number) => void;
  onToggleSolution: (questionId: number) => void;
}

export function QuestionCard({
  question,
  mode,
  selectedOption,
  isFlagged,
  isSolutionOpen,
  showFeedbackAndSolutionAllowed,
  waveVariant,
  speech,
  onSelectOption,
  onToggleFlag,
  onToggleSolution,
}: QuestionCardProps) {
  const hasAnswered = Boolean(selectedOption);
  const isCorrect = selectedOption === question.correctAnswer;
  const showInstantResult = showFeedbackAndSolutionAllowed && hasAnswered;
  const qTrackId = `question-${question.id}`;
  const solTrackId = `solution-${question.id}`;

  const isReadingQuestion =
    speech.activeTrackId === qTrackId && (speech.status === 'speaking' || speech.status === 'paused');
  const isReadingSolution =
    speech.activeTrackId === solTrackId && (speech.status === 'speaking' || speech.status === 'paused');

  const handleSpeakQuestion = () => {
    if (isReadingQuestion) {
      speech.stop();
      return;
    }
    speech.speak(qTrackId, question.speechText, 'id-ID');
  };

  const handleSpeakSolution = () => {
    if (isReadingSolution) {
      speech.stop();
      return;
    }
    speech.speak(solTrackId, question.solution.speechText, 'id-ID');
  };

  return (
    <WaveCard id={`soal-${question.id}`} variant={waveVariant} innerClassName="p-5 sm:p-7">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="font-display text-lg font-bold text-slate-900 tabular-nums">
            Soal {question.id}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="text-sm text-slate-500">{question.topic}</span>
          {showFeedbackAndSolutionAllowed && (
            <>
              <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
                ·
              </span>
              <span className="hidden text-xs font-medium text-slate-400 sm:inline">
                {question.irt.level}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSpeakQuestion}
            aria-label={`Dengarkan soal nomor ${question.id}`}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isReadingQuestion
                ? 'border-sky-300 bg-sky-50 text-sky-700'
                : 'border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50/60 hover:text-sky-700'
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" />
            {isReadingQuestion ? 'Hentikan' : 'Dengarkan Soal'}
          </button>

          {mode === 'tryout' && !showFeedbackAndSolutionAllowed && (
            <button
              type="button"
              onClick={() => onToggleFlag(question.id)}
              aria-pressed={isFlagged}
              aria-label={`Tandai ragu-ragu soal nomor ${question.id}`}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                isFlagged
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-amber-200 hover:bg-amber-50/60 hover:text-amber-700'
              }`}
            >
              <Flag className={`h-3.5 w-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
              {isFlagged ? 'Ragu-Ragu' : 'Tandai Ragu-Ragu'}
            </button>
          )}
        </div>
      </div>

      {/* Question Prompt */}
      <div className="mt-4 text-[1.0625rem] leading-[1.75] text-slate-800 sm:text-[1.1rem]">
        <MathText text={question.prompt} />
      </div>

      {/* Verbatim PDF Statement Table (Soal 6 & Soal 14) */}
      {question.statementTable && question.statementTable.length > 0 && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[420px] border-collapse text-left text-sm sm:text-[0.95rem]">
            <thead>
              <tr className="bg-amber-50/90 text-slate-800">
                <th scope="col" className="border-b border-r border-slate-200 px-4 py-2.5 font-semibold">
                  Pernyataan
                </th>
                <th
                  scope="col"
                  className="w-20 border-b border-r border-slate-200 px-3 py-2.5 text-center font-semibold"
                >
                  Ya
                </th>
                <th
                  scope="col"
                  className="w-20 border-b border-slate-200 px-3 py-2.5 text-center font-semibold"
                >
                  Tidak
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {question.statementTable.map((row, idx) => (
                <tr key={idx} className={idx < question.statementTable!.length - 1 ? 'border-b border-slate-200' : ''}>
                  <td className="border-r border-slate-200 px-4 py-3 leading-relaxed text-slate-800">
                    <MathText text={row.statement} />
                  </td>
                  <td className="border-r border-slate-200 px-3 py-3 text-center text-slate-400">
                    {showFeedbackAndSolutionAllowed && isSolutionOpen && row.expected === 'Ya' ? (
                      <span className="font-semibold text-emerald-700">✓</span>
                    ) : (
                      <span className="inline-block h-4 w-4 rounded border border-slate-200" aria-hidden="true" />
                    )}
                  </td>
                  <td className="px-3 py-3 text-center text-slate-400">
                    {showFeedbackAndSolutionAllowed && isSolutionOpen && row.expected === 'Tidak' ? (
                      <span className="font-semibold text-rose-700">✓</span>
                    ) : (
                      <span className="inline-block h-4 w-4 rounded border border-slate-200" aria-hidden="true" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Options */}
      <div
        role="radiogroup"
        aria-label={`Pilihan jawaban soal nomor ${question.id}`}
        className="mt-5 grid gap-2.5"
      >
        {question.options.map((opt) => {
          const isSelected = selectedOption === opt.key;
          const isKeyOption = opt.key === question.correctAnswer;

          let containerStyle =
            'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40';
          let keyBadgeStyle = 'border-slate-200 bg-slate-50 text-slate-700';

          if (showInstantResult) {
            if (isKeyOption) {
              containerStyle = 'border-emerald-400 bg-emerald-50/75 text-emerald-950';
              keyBadgeStyle = 'border-emerald-500 bg-emerald-600 text-white';
            } else if (isSelected && !isKeyOption) {
              containerStyle = 'border-rose-400 bg-rose-50/75 text-rose-950';
              keyBadgeStyle = 'border-rose-500 bg-rose-600 text-white';
            } else {
              containerStyle = 'border-slate-200/80 bg-slate-50/50 text-slate-500';
            }
          } else if (showFeedbackAndSolutionAllowed && !hasAnswered && isSolutionOpen && isKeyOption) {
            containerStyle = 'border-emerald-400 bg-emerald-50/70 text-emerald-950';
            keyBadgeStyle = 'border-emerald-500 bg-emerald-600 text-white';
          } else if (isSelected) {
            containerStyle = 'border-sky-500 bg-sky-50 text-slate-900 shadow-xs';
            keyBadgeStyle = 'border-sky-600 bg-sky-600 text-white';
          }

          return (
            <button
              key={opt.key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`Pilihan ${opt.key}: ${opt.speechText}`}
              onClick={() => onSelectOption(question.id, opt.key)}
              disabled={mode === 'tryout' && showFeedbackAndSolutionAllowed}
              className={`group flex min-h-[52px] w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-150 ${containerStyle} ${
                mode === 'tryout' && showFeedbackAndSolutionAllowed ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-sm font-semibold transition-colors ${keyBadgeStyle}`}
              >
                {opt.key}
              </span>
              <span className="flex-1 text-base leading-snug tabular-nums">
                <MathText text={opt.text} />
              </span>

              {showInstantResult && isKeyOption && (
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Kunci</span>
                </span>
              )}
              {showInstantResult && isSelected && !isKeyOption && (
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-rose-700">
                  <XCircle className="h-4 w-4" />
                  <span className="hidden sm:inline">Pilihanmu</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Instant correctness banner + Pembahasan toggle (Practice OR Try Out after submission) */}
      {showFeedbackAndSolutionAllowed && (
        <div className="mt-5 space-y-4">
          {showInstantResult && (
            <div
              role="status"
              className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50/90 text-emerald-900'
                  : 'border-rose-200 bg-rose-50/90 text-rose-900'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Jawaban Benar ({selectedOption})</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>
                      Belum Tepat — Pilihanmu {selectedOption}, kunci jawaban {question.correctAnswer}
                    </span>
                  </>
                )}
              </div>
              <span className="text-xs opacity-80">
                {isCorrect ? 'Mantap, pertahankan ketelitiannya!' : 'Yuk cek pembahasannya di bawah.'}
              </span>
            </div>
          )}

          {mode === 'tryout' && !hasAnswered && (
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700">
              <AlertCircle className="h-4 w-4 shrink-0 text-slate-500" />
              <span>
                Tidak dijawab saat try out. Kunci jawaban: <strong>{question.correctAnswer}</strong>
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onToggleSolution(question.id)}
              aria-expanded={isSolutionOpen}
              aria-controls={`pembahasan-${question.id}`}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                isSolutionOpen
                  ? 'border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100'
                  : 'border-sky-200 bg-sky-50 text-sky-800 hover:border-sky-300 hover:bg-sky-100'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              {isSolutionOpen ? 'Tutup Pembahasan' : 'Buka Pembahasan'}
              {isSolutionOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {isSolutionOpen && (
              <button
                type="button"
                onClick={handleSpeakSolution}
                aria-label={`Dengarkan pembahasan soal nomor ${question.id}`}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  isReadingSolution
                    ? 'border-violet-300 bg-violet-50 text-violet-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Volume2 className="h-4 w-4" />
                {isReadingSolution ? 'Hentikan Narasi' : 'Dengarkan Pembahasan'}
              </button>
            )}
          </div>

          {/* Complete 8-part Solution Panel */}
          {isSolutionOpen && (
            <div
              id={`pembahasan-${question.id}`}
              className="rounded-2xl border border-slate-200 bg-slate-50/75 p-5 text-[0.95rem] leading-relaxed text-slate-800 sm:p-6"
            >
              {/* 1. Kunci Jawaban */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Pembahasan Lengkap Soal {question.id}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Kunci Jawaban: {question.solution.answerKey}
                </span>
              </div>

              <div className="mt-4 space-y-5">
                {/* 2. Konsep Utama */}
                <section>
                  <h4 className="text-xs font-semibold tracking-wide text-sky-700">
                    Konsep Utama
                  </h4>
                  <p className="mt-1 text-slate-800">
                    <MathText text={question.solution.mainConcept} />
                  </p>
                </section>

                {/* 3. Informasi Penting dari Stimulus */}
                <section>
                  <h4 className="text-xs font-semibold tracking-wide text-teal-700">
                    Informasi Penting dari Stimulus
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                    {question.solution.stimulusInfo.map((info, idx) => (
                      <li key={idx}>
                        <MathText text={info} />
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 4 & 5. Pembahasan Formal Langkah demi Langkah + Perhitungan */}
                <section>
                  <h4 className="text-xs font-semibold tracking-wide text-slate-700">
                    Pembahasan Formal Langkah demi Langkah
                  </h4>
                  <div className="mt-2.5 space-y-3">
                    {question.solution.formalSteps.map((step, idx) => (
                      <div key={idx} className="border-b border-slate-200/80 pb-3 last:border-b-0 last:pb-0">
                        <p className="font-semibold text-slate-900">
                          <MathText text={step.title} />
                        </p>
                        <div className="mt-1 text-slate-700">
                          <MathText text={step.detail} />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 6. Cara Cepat / Trik Efisien SNBT */}
                <section className="rounded-xl border border-violet-200/80 bg-violet-50/60 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-violet-700">
                    <Zap className="h-3.5 w-3.5" />
                    Cara Cepat / Trik Efisien SNBT
                  </div>
                  <div className="mt-1.5 text-slate-800">
                    <MathText text={question.solution.fastTrick} />
                  </div>
                </section>

                {/* 7. Alasan Pilihan Lain Salah */}
                <section>
                  <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-600">
                    <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                    Analisis Pilihan Lain
                  </h4>
                  <p className="mt-1 text-slate-700">
                    <MathText text={question.solution.wrongOptionsNote} />
                  </p>
                </section>

                {/* 8. Kesalahan Umum */}
                <section>
                  <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-rose-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Kesalahan Umum yang Perlu Dihindari
                  </h4>
                  <p className="mt-1 text-slate-700">
                    <MathText text={question.solution.commonMistakes} />
                  </p>
                </section>

                {/* Editorial Note if PDF contains a nuance or typo */}
                {question.solution.editorialNote && (
                  <section className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-sm text-amber-900">
                    <strong className="font-semibold">Catatan Naskah PDF: </strong>
                    <MathText text={question.solution.editorialNote} />
                  </section>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </WaveCard>
  );
}
