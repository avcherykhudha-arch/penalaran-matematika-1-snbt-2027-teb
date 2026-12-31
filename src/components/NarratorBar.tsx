import { Pause, Play, Square, Volume2, X } from 'lucide-react';
import { SpeechController } from '../hooks/useSpeechNarrator';

const RATE_OPTIONS = [0.8, 0.95, 1.1, 1.25];

interface NarratorBarProps {
  speech: SpeechController;
  activeLabel: string;
}

/**
 * Compact floating/inline audio playback bar displayed whenever narration
 * is active, paused, or when a browser voice notice needs to be shown.
 */
export function NarratorBar({ speech, activeLabel }: NarratorBarProps) {
  const showPlayback = speech.status === 'speaking' || speech.status === 'paused';

  if (!showPlayback && !speech.notice) return null;

  return (
    <div className="space-y-2">
      {speech.notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900"
        >
          <span>{speech.notice}</span>
          <button
            type="button"
            onClick={speech.dismissNotice}
            aria-label="Tutup pemberitahuan suara"
            className="shrink-0 rounded-lg p-1 text-amber-800 hover:bg-amber-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {showPlayback && (
        <div
          role="region"
          aria-label="Kontrol narator suara"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-white px-4 py-2.5 shadow-sm"
        >
          <div className="flex min-w-0 items-center gap-2.5 text-sm text-slate-800">
            <Volume2 className="h-4 w-4 shrink-0 text-sky-600" />
            <span className="truncate font-medium">
              {speech.status === 'paused' ? 'Dijeda:' : 'Membacakan:'} {activeLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 text-xs font-mono">
              {RATE_OPTIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => speech.setRate(r)}
                  aria-pressed={speech.rate === r}
                  className={`rounded-md px-2 py-1 transition-colors whitespace-nowrap ${
                    speech.rate === r
                      ? 'bg-white font-semibold text-sky-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {r.toFixed(r === 0.95 ? 2 : 1)}x
                </button>
              ))}
            </div>

            {speech.status === 'speaking' ? (
              <button
                type="button"
                onClick={speech.pause}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
              >
                <Pause className="h-3.5 w-3.5" />
                Jeda
              </button>
            ) : (
              <button
                type="button"
                onClick={speech.resume}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-100 whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" />
                Lanjutkan
              </button>
            )}

            <button
              type="button"
              onClick={speech.stop}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 whitespace-nowrap"
            >
              <Square className="h-3 w-3 fill-current" />
              Berhenti
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
