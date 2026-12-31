import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAM_META, QUESTIONS, STIMULUS_GROUPS } from '../data/questions';
import { SLIDE_QUOTES } from '../data/quotes';
import { calculateIrtResult, probability2PL, scaleThetaTo200_800 } from './irt';
import { sanitizeSession } from './storage';
import { formatClock, formatDurationLabel, formatMinutesChoice } from './format';
import { OptionKey } from '../types/quiz';

test('PDF bank integrity: 20 questions across 5 stimulus groups', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(EXAM_META.totalQuestions, 20);
  assert.equal(STIMULUS_GROUPS.length, 5);
  assert.equal(EXAM_META.pdfDurationMinutes, 42.5);

  const ids = QUESTIONS.map((q) => q.id).sort((a, b) => a - b);
  assert.deepEqual(
    ids,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  // Check every group maps cleanly to exact non-overlapping IDs
  const groupedIds = STIMULUS_GROUPS.flatMap((g) => g.questionIds).sort((a, b) => a - b);
  assert.deepEqual(groupedIds, ids);

  for (const q of QUESTIONS) {
    assert.equal(q.options.length, 5, `Soal ${q.id} harus memiliki 5 opsi A-E`);
    assert.deepEqual(
      q.options.map((o) => o.key),
      ['A', 'B', 'C', 'D', 'E']
    );
    assert.equal(q.correctAnswer, q.solution.answerKey, `Kunci soal ${q.id} harus konsisten`);
    assert.ok(q.solution.mainConcept.length > 5);
    assert.ok(q.solution.stimulusInfo.length > 0);
    assert.ok(q.solution.formalSteps.length > 0);
    assert.ok(q.solution.fastTrick.length > 5);
    assert.ok(q.solution.wrongOptionsNote.length > 5);
    assert.ok(q.solution.commonMistakes.length > 5);
    assert.ok(q.irt.a > 0);
  }
});

test('Quotes are unique across every slide header and footer', () => {
  const allQuotes: string[] = [];
  for (const pair of Object.values(SLIDE_QUOTES)) {
    allQuotes.push(pair.header);
    allQuotes.push(pair.footer);
  }
  const uniqueSet = new Set(allQuotes);
  assert.equal(uniqueSet.size, allQuotes.length, 'Setiap kutipan header dan footer harus unik dalam satu sesi');
  assert.ok(SLIDE_QUOTES.cover);
  assert.ok(SLIDE_QUOTES.results);
  for (const g of STIMULUS_GROUPS) {
    assert.ok(SLIDE_QUOTES[g.id], `Kutipan untuk slide ${g.id} wajib ada`);
  }
});

test('IRT 2PL EAP scoring is bounded, monotonic, and accurate', () => {
  assert.equal(scaleThetaTo200_800(-10), 200);
  assert.equal(scaleThetaTo200_800(0), 500);
  assert.equal(scaleThetaTo200_800(10), 800);
  assert.ok(probability2PL(0, 1, 0) === 0.5);
  assert.ok(probability2PL(2, 1, 0) > probability2PL(-2, 1, 0));

  // All blank
  const blankRes = calculateIrtResult(QUESTIONS, STIMULUS_GROUPS, {});
  assert.equal(blankRes.scaledScore, 200);
  assert.equal(blankRes.correctCount, 0);
  assert.equal(blankRes.wrongCount, 0);
  assert.equal(blankRes.unansweredCount, 20);
  assert.equal(blankRes.needsReviewIds.length, 20);

  // All correct
  const allCorrectMap: Record<number, OptionKey> = {};
  for (const q of QUESTIONS) allCorrectMap[q.id] = q.correctAnswer;
  const fullRes = calculateIrtResult(QUESTIONS, STIMULUS_GROUPS, allCorrectMap);
  assert.equal(fullRes.correctCount, 20);
  assert.equal(fullRes.wrongCount, 0);
  assert.equal(fullRes.unansweredCount, 0);
  assert.equal(fullRes.accuracyPercent, 100);
  assert.equal(fullRes.needsReviewIds.length, 0);
  assert.ok(fullRes.scaledScore >= 650 && fullRes.scaledScore <= 800);

  // Half correct vs all wrong
  const halfMap: Record<number, OptionKey> = {};
  const wrongMap: Record<number, OptionKey> = {};
  QUESTIONS.forEach((q, idx) => {
    const wrongOpt: OptionKey = q.correctAnswer === 'A' ? 'B' : 'A';
    wrongMap[q.id] = wrongOpt;
    halfMap[q.id] = idx < 10 ? q.correctAnswer : wrongOpt;
  });

  const wrongRes = calculateIrtResult(QUESTIONS, STIMULUS_GROUPS, wrongMap);
  const halfRes = calculateIrtResult(QUESTIONS, STIMULUS_GROUPS, halfMap);

  assert.ok(wrongRes.scaledScore >= 200 && wrongRes.scaledScore < halfRes.scaledScore);
  assert.ok(halfRes.scaledScore < fullRes.scaledScore);
  assert.equal(halfRes.correctCount, 10);
  assert.equal(halfRes.wrongCount, 10);
  assert.equal(halfRes.unansweredCount, 0);
  assert.equal(
    halfRes.groupBreakdown.reduce((acc, g) => acc + g.total, 0),
    20
  );
});

test('Storage sanitizer safely handles corrupted or out-of-range payloads', () => {
  const validIds = new Set(QUESTIONS.map((q) => q.id));

  assert.equal(sanitizeSession(null, 'practice', 5, validIds), null);
  assert.equal(sanitizeSession('broken', 'practice', 5, validIds), null);
  assert.equal(sanitizeSession({ mode: 'tryout' }, 'practice', 5, validIds), null);

  const cleaned = sanitizeSession(
    {
      mode: 'tryout',
      studentName: 'Budi',
      currentSlideIndex: 99,
      answers: { '1': 'B', '999': 'A', '2': 'Z' },
      flaggedIds: [1, 1, 999, 'bad'],
      durationSeconds: 2550,
      remainingSeconds: -50,
      elapsedSeconds: 300,
    },
    'tryout',
    5,
    validIds
  );

  assert.ok(cleaned);
  assert.equal(cleaned.currentSlideIndex, 4);
  assert.deepEqual(cleaned.answers, { 1: 'B' });
  assert.deepEqual(cleaned.flaggedIds, [1]);
  assert.equal(cleaned.remainingSeconds, 0);
  assert.equal(cleaned.elapsedSeconds, 300);
});

test('Time formatting helpers produce clean readable strings', () => {
  assert.equal(formatClock(2550), '42:30');
  assert.equal(formatClock(3665), '01:01:05');
  assert.equal(formatClock(-5), '00:00');
  assert.equal(formatDurationLabel(2550), '42 menit 30 detik');
  assert.equal(formatDurationLabel(600), '10 menit');
  assert.equal(formatMinutesChoice(42.5), '42,5 menit');
  assert.equal(formatMinutesChoice(90), '90 menit');
});
