import { ModeSessionState, OptionKey, QuizMode } from '../types/quiz';

const STORAGE_KEYS: Record<QuizMode, string> = {
  practice: 'pm-gacor-mj1:practice:v1',
  tryout: 'pm-gacor-mj1:tryout:v1',
};

const NAME_KEY = 'pm-gacor-mj1:student-name:v1';

const VALID_OPTIONS = new Set<OptionKey>(['A', 'B', 'C', 'D', 'E']);

function isBrowserStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function sanitizeSession(
  raw: unknown,
  expectedMode: QuizMode,
  totalSlides: number,
  validQuestionIds: Set<number>
): ModeSessionState | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  if (obj.mode !== expectedMode) return null;

  const studentName = typeof obj.studentName === 'string' ? obj.studentName.slice(0, 80) : '';
  const maxSlide = Math.max(0, totalSlides - 1);
  const currentSlideIndex =
    typeof obj.currentSlideIndex === 'number' && Number.isFinite(obj.currentSlideIndex)
      ? Math.max(0, Math.min(maxSlide, Math.floor(obj.currentSlideIndex)))
      : 0;

  const answers: Record<number, OptionKey> = {};
  if (obj.answers && typeof obj.answers === 'object') {
    for (const [k, v] of Object.entries(obj.answers as Record<string, unknown>)) {
      const id = Number(k);
      if (validQuestionIds.has(id) && typeof v === 'string' && VALID_OPTIONS.has(v as OptionKey)) {
        answers[id] = v as OptionKey;
      }
    }
  }

  const flaggedIds: number[] = Array.isArray(obj.flaggedIds)
    ? Array.from(
        new Set(obj.flaggedIds.filter((id): id is number => typeof id === 'number' && validQuestionIds.has(id)))
      )
    : [];

  const openSolutions: number[] = Array.isArray(obj.openSolutions)
    ? Array.from(
        new Set(
          obj.openSolutions.filter((id): id is number => typeof id === 'number' && validQuestionIds.has(id))
        )
      )
    : [];

  const durationSeconds =
    typeof obj.durationSeconds === 'number' && Number.isFinite(obj.durationSeconds) && obj.durationSeconds > 0
      ? Math.round(obj.durationSeconds)
      : 2550;

  const remainingSeconds =
    typeof obj.remainingSeconds === 'number' && Number.isFinite(obj.remainingSeconds)
      ? Math.max(0, Math.min(durationSeconds, Math.round(obj.remainingSeconds)))
      : durationSeconds;

  const elapsedSeconds =
    typeof obj.elapsedSeconds === 'number' && Number.isFinite(obj.elapsedSeconds) && obj.elapsedSeconds >= 0
      ? Math.round(obj.elapsedSeconds)
      : 0;

  const now = Date.now();
  const startedAt = typeof obj.startedAt === 'number' && Number.isFinite(obj.startedAt) ? obj.startedAt : now;
  const updatedAt = typeof obj.updatedAt === 'number' && Number.isFinite(obj.updatedAt) ? obj.updatedAt : now;
  const submitted = obj.submitted === true;
  const submittedAt =
    typeof obj.submittedAt === 'number' && Number.isFinite(obj.submittedAt) ? obj.submittedAt : undefined;
  const autoSubmitted = obj.autoSubmitted === true;

  return {
    mode: expectedMode,
    studentName,
    currentSlideIndex,
    answers,
    flaggedIds,
    durationSeconds,
    remainingSeconds,
    elapsedSeconds,
    startedAt,
    updatedAt,
    submitted,
    submittedAt,
    autoSubmitted,
    openSolutions,
  };
}

export function loadSavedName(): string {
  if (!isBrowserStorageAvailable()) return '';
  try {
    const val = window.localStorage.getItem(NAME_KEY);
    return val ? val.slice(0, 80) : '';
  } catch {
    return '';
  }
}

export function saveStudentName(name: string): void {
  if (!isBrowserStorageAvailable()) return;
  try {
    window.localStorage.setItem(NAME_KEY, name.slice(0, 80));
  } catch {
    // Abaikan jika kuota penuh atau mode privat memblokir storage
  }
}

export function loadSession(
  mode: QuizMode,
  totalSlides: number,
  validQuestionIds: Set<number>
): ModeSessionState | null {
  if (!isBrowserStorageAvailable()) return null;
  try {
    const rawText = window.localStorage.getItem(STORAGE_KEYS[mode]);
    if (!rawText) return null;
    const parsed: unknown = JSON.parse(rawText);
    return sanitizeSession(parsed, mode, totalSlides, validQuestionIds);
  } catch {
    // Bersihkan data lokal korup dengan aman agar aplikasi tidak pernah crash
    return null;
  }
}

export function saveSession(session: ModeSessionState): void {
  if (!isBrowserStorageAvailable()) return;
  try {
    const payload: ModeSessionState = { ...session, updatedAt: Date.now() };
    window.localStorage.setItem(STORAGE_KEYS[session.mode], JSON.stringify(payload));
  } catch {
    // Abaikan jika storage tidak tersedia
  }
}

export function clearSession(mode: QuizMode): void {
  if (!isBrowserStorageAvailable()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEYS[mode]);
  } catch {
    // Abaikan
  }
}

export function clearAllSessions(): void {
  clearSession('practice');
  clearSession('tryout');
}

export function createFreshSession(
  mode: QuizMode,
  studentName: string,
  durationSeconds: number
): ModeSessionState {
  const now = Date.now();
  return {
    mode,
    studentName: studentName.trim(),
    currentSlideIndex: 0,
    answers: {},
    flaggedIds: [],
    durationSeconds,
    remainingSeconds: durationSeconds,
    elapsedSeconds: 0,
    startedAt: now,
    updatedAt: now,
    submitted: false,
    openSolutions: [],
  };
}
