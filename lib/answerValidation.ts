import type { Question } from './questionBank';

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function parseStudentNumber(value: string): number | null {
  const cleaned = value.replace(/,/g, '').replace(/\$/g, '').trim();
  const fraction = cleaned.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*\/\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))$/);
  if (fraction) {
    const denominator = Number(fraction[2]);
    if (denominator === 0) return null;
    const result = Number(fraction[1]) / denominator;
    return Number.isFinite(result) ? result : null;
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(cleaned)) return null;
  const result = Number(cleaned);
  return Number.isFinite(result) ? result : null;
}

export function isAnswerCorrect(question: Question, studentAnswer: string): boolean {
  const candidate = normalize(studentAnswer);
  if (!candidate) return false;
  const accepted = [question.answer, ...(question.acceptedAnswers ?? [])].map(normalize);
  if (accepted.includes(candidate)) return true;
  if (question.type === 'student-produced-response') {
    const numeric = parseStudentNumber(candidate);
    if (numeric === null) return false;
    return accepted.some(value => {
      const expected = parseStudentNumber(value);
      return expected !== null && Math.abs(expected - numeric) <= 1e-9 * Math.max(1, Math.abs(expected));
    });
  }
  return false;
}
