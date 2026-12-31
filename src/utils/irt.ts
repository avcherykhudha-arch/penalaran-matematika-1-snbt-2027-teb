import { IrtScoreResult, OptionKey, Question, StimulusGroup } from '../types/quiz';

/**
 * Parameter & konstanta model IRT 2PL (Two-Parameter Logistic) — EAP
 * menggunakan kuadratur Gauss-Hermite diskrit pada [-3, 3] dengan prior N(0, 1).
 *
 * CATATAN PENTING:
 * Parameter daya pembeda (a) dan tingkat kesulitan (b) pada bank soal ini
 * merupakan PARAMETER AWAL ASUMSI untuk keperluan latihan (bukan hasil
 * kalibrasi resmi SNBT/SNPMB dari data peserta nasional).
 */

const THETA_MIN = -3;
const THETA_MAX = 3;
const QUADRATURE_POINTS = 61;

/**
 * Probabilitas menjawab benar pada model 2PL:
 * P(X = 1 | theta, a, b) = 1 / (1 + exp(-D * a * (theta - b)))
 * dengan D = 1.0 (skala logistik standar).
 */
export function probability2PL(theta: number, a: number, b: number): number {
  const z = a * (theta - b);
  if (z >= 35) return 1 - 1e-15;
  if (z <= -35) return 1e-15;
  return 1 / (1 + Math.exp(-z));
}

/**
 * Konversi estimasi kemampuan theta (-3..+3) ke skala 200..800.
 * Rata-rata prior (theta = 0) dipetakan ke 500, simpangan 100 per SD.
 */
export function scaleThetaTo200_800(theta: number): number {
  const raw = 500 + 100 * theta;
  const clamped = Math.max(200, Math.min(800, raw));
  return Math.round(clamped);
}

/**
 * Hitung estimasi kemampuan latent (theta) dan metrik hasil pengerjaan lengkap.
 * Jawaban kosong diperhitungkan sebagai respons salah (u = 0) pada likelihood 2PL
 * sehingga siswa yang mengosongkan soal tidak mendapat bonus estimasi kemampuan.
 */
export function calculateIrtResult(
  questions: Question[],
  groups: StimulusGroup[],
  answers: Record<number, OptionKey | undefined>
): IrtScoreResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const correctIds: number[] = [];
  const needsReviewIds: number[] = [];
  const unansweredIds: number[] = [];

  for (const q of questions) {
    const selected = answers[q.id];
    if (!selected) {
      unansweredCount += 1;
      unansweredIds.push(q.id);
      needsReviewIds.push(q.id);
    } else if (selected === q.correctAnswer) {
      correctCount += 1;
      correctIds.push(q.id);
    } else {
      wrongCount += 1;
      needsReviewIds.push(q.id);
    }
  }

  // Grid kuadratur diskrit
  const step = (THETA_MAX - THETA_MIN) / (QUADRATURE_POINTS - 1);
  const logWeights: number[] = [];
  const thetas: number[] = [];

  let maxLogWeight = -Infinity;

  for (let i = 0; i < QUADRATURE_POINTS; i += 1) {
    const theta = THETA_MIN + i * step;
    thetas.push(theta);

    // Log prior N(0, 1): -0.5 * theta^2 (konstanta normalisasi saling meniadakan)
    let logL = -0.5 * theta * theta;

    for (const q of questions) {
      const p = probability2PL(theta, q.irt.a, q.irt.b);
      const isCorrect = answers[q.id] === q.correctAnswer;
      logL += Math.log(isCorrect ? p : 1 - p);
    }

    logWeights.push(logL);
    if (logL > maxLogWeight) {
      maxLogWeight = logL;
    }
  }

  // Stabilisasi numerik log-sum-exp
  let sumW = 0;
  let weightedTheta = 0;
  const weights: number[] = [];

  for (let i = 0; i < QUADRATURE_POINTS; i += 1) {
    const w = Math.exp(logWeights[i] - maxLogWeight);
    weights.push(w);
    sumW += w;
    weightedTheta += w * thetas[i];
  }

  const rawTheta = sumW > 0 ? weightedTheta / sumW : 0;

  // Hitung simpangan baku posterior (Standard Error of Measurement)
  let varianceSum = 0;
  for (let i = 0; i < QUADRATURE_POINTS; i += 1) {
    const diff = thetas[i] - rawTheta;
    varianceSum += weights[i] * diff * diff;
  }
  const standardError = sumW > 0 ? Math.sqrt(varianceSum / sumW) : 1;

  // Jika semua soal kosong, pastikan skor tidak melebihi batas bawah wajar
  let finalTheta = rawTheta;
  if (correctCount === 0 && totalQuestions > 0) {
    finalTheta = Math.min(rawTheta, -2.5);
  }
  // Penyesuaian batas mulus agar 0 benar berada di rentang bawah (~200-250) dan 100% benar di atas (~700-800)
  const scaledScore =
    totalQuestions === 0
      ? 200
      : correctCount === 0 && wrongCount === 0
        ? 200
        : scaleThetaTo200_800(finalTheta);

  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const answeredCount = correctCount + wrongCount;
  const answeredAccuracyPercent =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const groupBreakdown = groups.map((g) => {
    const gQuestions = questions.filter((q) => q.groupId === g.id);
    let gCorrect = 0;
    let gWrong = 0;
    let gUnanswered = 0;
    for (const q of gQuestions) {
      const ans = answers[q.id];
      if (!ans) gUnanswered += 1;
      else if (ans === q.correctAnswer) gCorrect += 1;
      else gWrong += 1;
    }
    return {
      groupId: g.id,
      label: g.label,
      title: g.title,
      correct: gCorrect,
      wrong: gWrong,
      unanswered: gUnanswered,
      total: gQuestions.length,
    };
  });

  return {
    scaledScore,
    theta: Number(finalTheta.toFixed(2)),
    standardError: Number(standardError.toFixed(2)),
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    answeredAccuracyPercent,
    needsReviewIds,
    correctIds,
    unansweredIds,
    groupBreakdown,
  };
}
