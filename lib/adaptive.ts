import type { Difficulty, Question, Subject } from './questionBank';
import { isAnswerCorrect } from './answerValidation';

export type AdaptiveRoute = 'support' | 'balanced' | 'challenge';
export type RoutingDecision = {
  subject: Subject;
  route: AdaptiveRoute;
  correct: number;
  answered: number;
  accuracy: number;
  thresholdModel: string;
  selectedAt: string;
};

export const SATPILOT_ADAPTIVE_MODEL = 'SATPilot Practice Adaptive Model v1';

export function evaluateModuleOne(
  subject: Subject,
  questionIds: string[],
  answers: Record<string, string>,
  bank: Question[],
): RoutingDecision {
  const questions = questionIds.map(id => bank.find(q => q.id === id)).filter((q): q is Question => !!q);
  const answered = questions.filter(q => (answers[q.id] ?? '').trim().length > 0);
  const correct = answered.filter(q => isAnswerCorrect(q, answers[q.id] ?? '')).length;
  const accuracy = questions.length ? correct / questions.length : 0;
  // This is a transparent product heuristic, not College Board's proprietary routing.
  const route: AdaptiveRoute = accuracy >= 0.72 ? 'challenge' : accuracy <= 0.42 ? 'support' : 'balanced';
  return { subject, route, correct, answered: answered.length, accuracy, thresholdModel: SATPILOT_ADAPTIVE_MODEL, selectedAt: new Date().toISOString() };
}

function stableHash(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function tieBreak(seed: string, id: string): number {
  return stableHash(`${seed}:${id}`);
}

function weightedOrder(items: Question[], exposure: Record<string, number>, seed: string): Question[] {
  return [...items].sort((a, b) => {
    const exposureDiff = (exposure[a.id] ?? 0) - (exposure[b.id] ?? 0);
    return exposureDiff || tieBreak(seed, a.id) - tieBreak(seed, b.id) || a.id.localeCompare(b.id);
  });
}

function takeBalanced(
  pool: Question[],
  count: number,
  distribution: Record<Difficulty, number>,
  exposure: Record<string, number>,
  skillPerformance: Record<string, { accuracy: number; attempts: number }> = {},
  seed = 'satpilot-default',
): Question[] {
  const selected: Question[] = [];
  const used = new Set<string>();
  const skillCounts = new Map<string, number>();
  const domainCounts = new Map<string, number>();
  const choose = (candidates: Question[], limit: number) => {
    while (candidates.length && selected.length < count && limit > 0) {
      candidates.sort((a, b) =>
        (skillCounts.get(a.skill) ?? 0) - (skillCounts.get(b.skill) ?? 0) ||
        (domainCounts.get(a.domain) ?? 0) - (domainCounts.get(b.domain) ?? 0) ||
        ((skillPerformance[a.skill]?.attempts ?? 0) >= 3 ? skillPerformance[a.skill].accuracy : 0.5) - ((skillPerformance[b.skill]?.attempts ?? 0) >= 3 ? skillPerformance[b.skill].accuracy : 0.5) ||
        (exposure[a.id] ?? 0) - (exposure[b.id] ?? 0) || tieBreak(seed, a.id) - tieBreak(seed, b.id) || a.id.localeCompare(b.id)
      );
      const q = candidates.shift()!;
      if (used.has(q.id)) continue;
      selected.push(q); used.add(q.id); limit--;
      skillCounts.set(q.skill, (skillCounts.get(q.skill) ?? 0) + 1);
      domainCounts.set(q.domain, (domainCounts.get(q.domain) ?? 0) + 1);
    }
  };
  (Object.keys(distribution) as Difficulty[]).forEach(level => {
    const needed = Math.round(count * distribution[level]);
    choose(pool.filter(q => q.difficulty === level && !used.has(q.id)), needed);
  });
  choose(weightedOrder(pool.filter(q => !used.has(q.id)), exposure, seed), count - selected.length);
  return selected;
}

export function selectModuleOne(
  subject: Subject, bank: Question[], count: number, exposure: Record<string, number> = {}, seed = 'satpilot-module-one',
): string[] {
  const pool = bank.filter(q => q.subject === subject && q.qualityStatus === 'automated-checks-passed');
  return takeBalanced(pool, count, { Easy: 0.3, Medium: 0.45, Hard: 0.25 }, exposure, {}, seed).map(q => q.id);
}

export function selectAdaptiveModule(
  subject: Subject,
  bank: Question[],
  count: number,
  excludedIds: string[],
  route: AdaptiveRoute,
  exposure: Record<string, number> = {},
  skillPerformance: Record<string, { accuracy: number; attempts: number }> = {},
  seed = 'satpilot-adaptive-module',
): string[] {
  const excluded = new Set(excludedIds);
  const pool = bank.filter(q => q.subject === subject && !excluded.has(q.id) && q.qualityStatus === 'automated-checks-passed');
  const distribution: Record<AdaptiveRoute, Record<Difficulty, number>> = {
    challenge: { Easy: 0.1, Medium: 0.4, Hard: 0.5 },
    balanced: { Easy: 0.25, Medium: 0.5, Hard: 0.25 },
    support: { Easy: 0.45, Medium: 0.45, Hard: 0.1 },
  };
  return takeBalanced(pool, count, distribution[route], exposure, skillPerformance, seed).map(q => q.id);
}
