import { useCallback, useEffect, useRef, useState } from 'react';
import {
  cleanTextForSpeech,
  isSpeechSynthesisSupported,
  pickVoiceForLang,
  SpeechStatus,
} from '../utils/speech';

export interface SpeechSegment {
  text: string;
  lang?: 'id-ID' | 'en-US';
}

export interface SpeechController {
  supported: boolean;
  status: SpeechStatus;
  activeTrackId: string | null;
  rate: number;
  notice: string | null;
  setRate: (rate: number) => void;
  speak: (trackId: string, textOrSegments: string | SpeechSegment[], defaultLang?: 'id-ID' | 'en-US') => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  dismissNotice: () => void;
}

export function useSpeechNarrator(): SpeechController {
  const supported = isSpeechSynthesisSupported();
  const [status, setStatus] = useState<SpeechStatus>(supported ? 'idle' : 'unsupported');
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [rate, setRateState] = useState<number>(0.95);
  const [notice, setNotice] = useState<string | null>(null);

  const queueRef = useRef<SpeechSegment[]>([]);
  const runIdRef = useRef<number>(0);

  const stop = useCallback(() => {
    runIdRef.current += 1;
    queueRef.current = [];
    if (isSpeechSynthesisSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Abaikan error browser speech engine
      }
    }
    setActiveTrackId(null);
    setStatus(isSpeechSynthesisSupported() ? 'idle' : 'unsupported');
  }, []);

  const speakNext = useCallback(
    (currentRunId: number, trackId: string, currentRate: number) => {
      if (runIdRef.current !== currentRunId) return;
      const next = queueRef.current.shift();
      if (!next) {
        setActiveTrackId(null);
        setStatus('idle');
        return;
      }

      try {
        const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(next.text));
        const lang = next.lang ?? 'id-ID';
        utterance.lang = lang;
        utterance.rate = currentRate;
        utterance.pitch = 1.0;

        const voice = pickVoiceForLang(lang);
        if (voice) {
          utterance.voice = voice;
        }

        utterance.onend = () => {
          if (runIdRef.current === currentRunId) {
            speakNext(currentRunId, trackId, currentRate);
          }
        };
        utterance.onerror = (event) => {
          if (event.error === 'canceled' || event.error === 'interrupted') return;
          if (runIdRef.current === currentRunId) {
            setNotice('Suara browser tidak dapat diputar saat ini. Coba ulangi atau gunakan browser lain.');
            setActiveTrackId(null);
            setStatus('idle');
          }
        };

        window.speechSynthesis.speak(utterance);
      } catch {
        setNotice('Narator suara mengalami kendala pada perangkat ini.');
        setActiveTrackId(null);
        setStatus('idle');
      }
    },
    []
  );

  const speak = useCallback(
    (trackId: string, textOrSegments: string | SpeechSegment[], defaultLang: 'id-ID' | 'en-US' = 'id-ID') => {
      if (!isSpeechSynthesisSupported()) {
        setNotice('Fitur narator suara tidak didukung oleh browser ini.');
        setStatus('unsupported');
        return;
      }

      setNotice(null);
      runIdRef.current += 1;
      const currentRunId = runIdRef.current;

      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }

      const segments: SpeechSegment[] =
        typeof textOrSegments === 'string'
          ? [{ text: textOrSegments, lang: defaultLang }]
          : textOrSegments.filter((s) => s.text.trim().length > 0);

      if (segments.length === 0) return;

      queueRef.current = [...segments];
      setActiveTrackId(trackId);
      setStatus('speaking');

      // Delay tipis agar Chrome tidak membatalkan utterance baru setelah cancel()
      window.setTimeout(() => {
        if (runIdRef.current === currentRunId) {
          speakNext(currentRunId, trackId, rate);
        }
      }, 40);
    },
    [rate, speakNext]
  );

  const pause = useCallback(() => {
    if (!isSpeechSynthesisSupported()) return;
    try {
      window.speechSynthesis.pause();
      setStatus('paused');
    } catch {
      // Abaikan
    }
  }, []);

  const resume = useCallback(() => {
    if (!isSpeechSynthesisSupported()) return;
    try {
      window.speechSynthesis.resume();
      setStatus('speaking');
    } catch {
      // Abaikan
    }
  }, []);

  const setRate = useCallback((nextRate: number) => {
    const clamped = Math.max(0.65, Math.min(1.5, Number(nextRate.toFixed(2))));
    setRateState(clamped);
  }, []);

  const dismissNotice = useCallback(() => {
    setNotice(null);
  }, []);

  useEffect(() => {
    if (!isSpeechSynthesisSupported()) return;
    const handleVoicesChanged = () => {
      // Memicu browser memuat daftar suara bahasa Indonesia
      window.speechSynthesis.getVoices();
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', handleVoicesChanged);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoicesChanged);
      stop();
    };
  }, [stop]);

  return {
    supported,
    status,
    activeTrackId,
    rate,
    notice,
    setRate,
    speak,
    pause,
    resume,
    stop,
    dismissNotice,
  };
}
