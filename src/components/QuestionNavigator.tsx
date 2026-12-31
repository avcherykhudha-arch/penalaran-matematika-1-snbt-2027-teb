import { CheckCircle2, Flag, Grid2X2, RotateCcw, Send, X } from 'lucide-react';
import { OptionKey, Question, QuizMode, StimulusGroup } from '../types/quiz';

interface QuestionNavigatorProps {
  open: boolean;
  mode: QuizMode;
  groups: StimulusGroup[];
  questions: Question[];
  currentSlideIndex: number;
  answers: Record<number, OptionKey>;
  flaggedIds: number[];
  showCorrectness: boolean;
  onJumpToQuestion: (groupIndex: number, questionId: number) => void;
  onClose: () => void;
  onRequestSubmit?: () => void;
  onRequestReset: () => void;
}

export function QuestionNavigator({
  open,
  mode,
  groups,
  questions,
  currentSlideIndex,
  answers,
  flaggedIds,
  showCorrectness,
  onJumpToQuestion,
  onClose,
  onRequestSubmit,
  onRequestReset,
}: QuestionNavigatorProps) {
  if (!open) return null;

  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const flaggedCount = flaggedIds.length;
  const unansweredCount = questions.length - answeredCount;
  const flaggedSet = new Set(flaggedIds);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
      role="presentation"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Navigasi nomor soal"
        className="flex h-full w-full max-w-sm flex-col border-l border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <Grid2X2 className="h-5 w-5 text-sky-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">Navigasi Soal</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup navigasi soal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Summary counts */}
        <div className="grid grid-cols-3 gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3 text-center">
          <div>
            <div className="font-mono text-lg font-bold text-sky-700 tabular-nums">{answeredCount}</div>
            <div className="text-[11px] font-medium text-slate-500">Dijawab</div>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-slate-700 tabular-nums">{unansweredCount}</div>
            <div className="text-[11px] font-medium text-slate-500">Belum</div>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-amber-700 tabular-nums">{flaggedCount}</div>
            <div className="text-[11px] font-medium text-slate-500">Ragu-Ragu</div>
          </div>
        </div>

        {/* Grouped number grid */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {groups.map((group, gIdx) => {
            const isCurrentGroup = gIdx === currentSlideIndex;
            return (
              <div key={group.id}>
                <div className="mb-2 flex items-baseline justify-between gap-2">
                  <span
                    className={`text-xs font-bold ${
                      isCurrentGroup ? 'text-sky-700' : 'text-slate-600'
                    }`}
                  >
                    {group.label} · {group.title}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {group.questionIds.map((qId) => {
                    const q = questions.find((item) => item.id === qId);
                    const ans = answers[qId];
                    const isFlag = flaggedSet.has(qId);
                    const isCorrect = showCorrectness && ans && q && ans === q.correctAnswer;
                    const isWrong = showCorrectness && ans && q && ans !== q.correctAnswer;

                    let btnStyle = 'border-slate-200 bg-white text-slate-700 hover:border-sky-300';
                    if (isCorrect) {
                      btnStyle = 'border-emerald-400 bg-emerald-50 text-emerald-800';
                    } else if (isWrong) {
                      btnStyle = 'border-rose-400 bg-rose-50 text-rose-800';
                    } else if (isFlag) {
                      btnStyle = 'border-amber-400 bg-amber-50 text-amber-900';
                    } else if (ans) {
                      btnStyle = 'border-sky-400 bg-sky-50 text-sky-900';
                    }

                    return (
                      <button
                        key={qId}
                        type="button"
                        onClick={() => {
                          onJumpToQuestion(gIdx, qId);
                          onClose();
                        }}
                        aria-label={`Ke soal nomor ${qId}${isFlag ? ', ditandai ragu-ragu' : ''}${
                          ans ? `, dijawab ${ans}` : ', belum dijawab'
                        }`}
                        className={`relative flex min-h-[48px] flex-col items-center justify-center rounded-xl border font-mono text-sm font-semibold tabular-nums transition-colors ${btnStyle} ${
                          isCurrentGroup ? 'ring-1 ring-sky-200' : ''
                        }`}
                      >
                        <span>{qId}</span>
                        <span className="text-[10px] font-medium leading-none opacity-80">
                          {ans ? ans : '—'}
                        </span>
                        {isFlag && !showCorrectness && (
                          <Flag className="absolute right-1.5 top-1.5 h-3 w-3 fill-amber-500 text-amber-600" />
                        )}
                        {isCorrect && (
                          <CheckCircle2 className="absolute right-1.5 top-1.5 h-3 w-3 text-emerald-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Legend */}
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-600 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-3.5 w-3.5 rounded border border-sky-400 bg-sky-50" />
              <span>Sudah dijawab</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3.5 w-3.5 rounded border border-slate-200 bg-white" />
              <span>Belum dijawab</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3.5 w-3.5 rounded border border-amber-400 bg-amber-50" />
              <span>Ditandai ragu-ragu</span>
            </div>
          </div>
        </div>

        {/* Bottom actions */}
        <div className="space-y-2.5 border-t border-slate-200 bg-white px-5 py-4">
          {mode === 'tryout' && !showCorrectness && onRequestSubmit && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSubmit();
              }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
            >
              <Send className="h-4 w-4" />
              Selesai Try Out
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestReset();
            }}
            className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Progres {mode === 'practice' ? 'Latihan' : 'Try Out'}
          </button>
        </div>
      </aside>
    </div>
  );
}
