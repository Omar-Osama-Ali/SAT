import { describe, expect, it } from 'vitest';
import { SATPILOT_EXAM_CONFIG, EXAM_TOTAL_QUESTIONS, EXAM_TOTAL_TEST_SECONDS, moduleDurationSeconds, breakDurationSeconds } from '../lib/examConfig';

describe('central SATPilot exam configuration', () => {
  it('defines four modules with standard practice structure and timing', () => {
    expect(SATPILOT_EXAM_CONFIG.sections.map(x => x.questions)).toEqual([27, 27, 22, 22]);
    expect(SATPILOT_EXAM_CONFIG.sections.map(x => x.durationSeconds)).toEqual([1920, 1920, 2100, 2100]);
    expect(EXAM_TOTAL_QUESTIONS).toBe(98);
    expect(EXAM_TOTAL_TEST_SECONDS).toBe(8040);
    expect(breakDurationSeconds()).toBe(600);
  });

  it('applies local extended-time settings without changing base config', () => {
    expect(moduleDurationSeconds(0, true)).toBe(2880);
    expect(moduleDurationSeconds(2, true)).toBe(3150);
    expect(breakDurationSeconds(true)).toBe(900);
  });

  it('rejects unknown module indexes', () => {
    expect(() => moduleDurationSeconds(4)).toThrow('Unknown SATPilot module index');
  });
});
