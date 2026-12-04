import { describe, expect, it } from 'vitest';
import { createDeadline, elapsedSeconds, getRemainingSeconds } from '../lib/examTimer';

describe('deadline-based examination timer', () => {
  it('restores remaining time from the same persisted deadline after a refresh', () => {
    const start = 1_000_000;
    const deadline = createDeadline(start, 32 * 60);
    const saved = JSON.parse(JSON.stringify({ deadline })).deadline as number;
    expect(getRemainingSeconds(saved, start + 5_000)).toBe(1_915);
    expect(getRemainingSeconds(saved, start + 32 * 60 * 1000)).toBe(0);
  });
  it('does not produce negative remaining time or elapsed time', () => {
    expect(getRemainingSeconds(1_000, 5_000)).toBe(0);
    expect(elapsedSeconds(5_000, 1_000)).toBe(0);
  });
  it('rejects invalid timer durations', () => {
    expect(() => createDeadline(1000, -1)).toThrow();
  });
});
