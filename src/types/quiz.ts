export type QuizMode = 'practice' | 'tryout';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type AppView = 'cover' | 'workspace' | 'results';

export interface QuestionOption {
  key: OptionKey;
  /** Rich text supporting inline KaTeX delimited by $...$ */
  text: string;
  /** Spoken Indonesian version for Web Speech API */
  speechText: string;
}

export interface TableStatementRow {
  statement: string;
  /** Expected value in the PDF table: Ya or Tidak */
  expected: 'Ya' | 'Tidak';
}

export interface SolutionDetail {
  answerKey: OptionKey;
  mainConcept: string;
  stimulusInfo: string[];
  formalSteps: {
    title: string;
    detail: string;
  }[];
  fastTrick: string;
  wrongOptionsNote: string;
  commonMistakes: string;
  /** Optional ambiguity / editorial note if PDF has a typo or nuance */
  editorialNote?: string;
  /** Clean spoken text for Web Speech API */
  speechText: string;
}

export interface IrtParameters {
  /** Discrimination parameter (a > 0) — assumed initial parameter for 2PL */
  a: number;
  /** Difficulty parameter (b, logit scale roughly -3 to +3) — assumed initial parameter */
  b: number;
  /** Human-readable difficulty label */
  level: 'Mudah' | 'Sedang' | 'Sulit';
}

export interface Question {
  id: number;
  groupId: string;
  topic: string;
  /** Verbatim question prompt from PDF, with inline math using $...$ */
  prompt: string;
  /** Spoken Indonesian version of question prompt + options */
  speechText: string;
  /** Optional PDF Ya/Tidak statement table (Soal 6 & Soal 14) */
  statementTable?: TableStatementRow[];
  options: QuestionOption[];
  correctAnswer: OptionKey;
  solution: SolutionDetail;
  irt: IrtParameters;
}

export interface StimulusVisual {
  src: string;
  alt: string;
  caption: string;
  /** Factual spoken description without revealing answers */
  speechDescription: string;
  /** Natural aspect hint for zero layout shift */
  aspectClass: string;
}

export interface StimulusGroup {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  questionIds: number[];
  /** Verbatim stimulus text paragraphs from PDF */
  paragraphs: string[];
  /** Optional original PDF image stimulus */
  visual?: StimulusVisual;
  /** Spoken text for the entire stimulus */
  speechText: string;
  /** Subtle perimeter wave color variant */
  waveVariant: 'azure' | 'teal' | 'violet';
  /** Source page reference in PDF */
  pdfPages: string;
}

export interface ModeSessionState {
  mode: QuizMode;
  studentName: string;
  currentSlideIndex: number;
  answers: Record<number, OptionKey>;
  flaggedIds: number[];
  /** Total configured duration in seconds (Try Out) */
  durationSeconds: number;
  /** Remaining time in seconds (Try Out) */
  remainingSeconds: number;
  /** Elapsed time spent in seconds */
  elapsedSeconds: number;
  /** Timestamp when session started (ms) */
  startedAt: number;
  /** Timestamp when last saved (ms) */
  updatedAt: number;
  /** Whether Try Out has been submitted */
  submitted: boolean;
  /** Timestamp when submitted (ms) */
  submittedAt?: number;
  /** Whether auto-submitted because time ran out */
  autoSubmitted?: boolean;
  /** Practice-only: which solutions are currently expanded */
  openSolutions: number[];
}

export interface IrtScoreResult {
  /** Scaled EAP score clamped strictly to 200..800 */
  scaledScore: number;
  /** Estimated latent ability theta (-3..+3) */
  theta: number;
  /** Posterior standard error of theta */
  standardError: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  answeredAccuracyPercent: number;
  /** Question IDs answered wrong or left blank */
  needsReviewIds: number[];
  /** Question IDs answered correctly */
  correctIds: number[];
  /** Question IDs left blank */
  unansweredIds: number[];
  /** Per-group performance breakdown */
  groupBreakdown: {
    groupId: string;
    label: string;
    title: string;
    correct: number;
    wrong: number;
    unanswered: number;
    total: number;
  }[];
}
