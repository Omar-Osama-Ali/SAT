import { describe, expect, it } from 'vitest';
import { questionBank } from '../lib/questionBank';
import { evaluateModuleOne, selectAdaptiveModule, selectModuleOne } from '../lib/adaptive';

describe('SATPilot adaptive practice model', () => {
  it('selects a balanced first module without duplicate items', () => {
    const ids = selectModuleOne('Reading & Writing', questionBank, 27);
    expect(ids).toHaveLength(27);
    expect(new Set(ids).size).toBe(27);
  });
  it('routes strong, middle, and developing module-one results', () => {
    const ids = questionBank.filter(q => q.subject === 'Math').slice(0, 10).map(q => q.id);
    const allCorrect = Object.fromEntries(ids.map(id => [id, questionBank.find(q => q.id === id)!.answer]));
    expect(evaluateModuleOne('Math', ids, allCorrect, questionBank).route).toBe('challenge');
    expect(evaluateModuleOne('Math', ids, {}, questionBank).route).toBe('support');
    const half = Object.fromEntries(ids.slice(0, 5).map(id => [id, questionBank.find(q => q.id === id)!.answer]));
    expect(evaluateModuleOne('Math', ids, half, questionBank).route).toBe('balanced');
  });
  it('does not repeat module-one items in the adaptive module', () => {
    const first = selectModuleOne('Math', questionBank, 22);
    const second = selectAdaptiveModule('Math', questionBank, 22, first, 'balanced');
    expect(second).toHaveLength(22);
    expect(second.some(id => first.includes(id))).toBe(false);
  });
});

it('uses a more challenging difficulty mix for the challenge route than the support route', () => {
  const first = selectModuleOne('Math', questionBank, 22);
  const challenge = selectAdaptiveModule('Math', questionBank, 22, first, 'challenge');
  const support = selectAdaptiveModule('Math', questionBank, 22, first, 'support');
  const hardShare = (ids: string[]) => ids.filter(id => questionBank.find(q => q.id === id)?.difficulty === 'Hard').length;
  expect(hardShare(challenge)).toBeGreaterThan(hardShare(support));
});


describe('adaptive routing determinism and thresholds', () => {
  const ids = questionBank.filter(q => q.subject === 'Math').slice(0, 25).map(q => q.id);
  const answersFor = (correctCount: number) => Object.fromEntries(ids.slice(0, correctCount).map(id => [id, questionBank.find(q => q.id === id)!.answer]));

  it('uses the documented threshold boundaries exactly', () => {
    expect(evaluateModuleOne('Math', ids, answersFor(18), questionBank).route).toBe('challenge'); // 72%
    expect(evaluateModuleOne('Math', ids, answersFor(11), questionBank).route).toBe('balanced'); // 44%
    expect(evaluateModuleOne('Math', ids, answersFor(10), questionBank).route).toBe('support'); // 40%
  });

  it('returns identical module selections for identical inputs and seeds', () => {
    const first = selectAdaptiveModule('Math', questionBank, 22, ids, 'balanced', {}, {}, 'test-seed-1');
    const second = selectAdaptiveModule('Math', questionBank, 22, ids, 'balanced', {}, {}, 'test-seed-1');
    expect(second).toEqual(first);
  });

  it('changes the deterministic selection when the seed changes', () => {
    const first = selectAdaptiveModule('Math', questionBank, 22, ids, 'balanced', {}, {}, 'test-seed-1');
    const second = selectAdaptiveModule('Math', questionBank, 22, ids, 'balanced', {}, {}, 'test-seed-2');
    expect(second).not.toEqual(first);
  });

  it('excludes items not marked as having passed automated checks', () => {
    const target = questionBank.findIndex(q => q.subject === 'Math');
    const bank = questionBank.map((q, index) => index === target ? { ...q, qualityStatus: 'needs-review' as const } : q);
    const selected = selectAdaptiveModule('Math', bank, 22, [], 'balanced', {}, {}, 'quality-seed');
    expect(selected).not.toContain(bank[target].id);
  });
});
