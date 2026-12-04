import { describe, expect, it } from 'vitest';
import { nextReviewInterval, scheduleNextReview } from '../lib/spacedRepetition';

describe('local vocabulary review scheduling', () => {
  it('resets Again and Hard to a short interval', () => {
    expect(nextReviewInterval(12, 'Again')).toBe(1);
    expect(nextReviewInterval(12, 'Hard')).toBe(1);
  });
  it('increases the interval for Good and Easy', () => {
    expect(nextReviewInterval(3, 'Good')).toBe(6);
    expect(nextReviewInterval(3, 'Easy')).toBe(9);
  });
  it('returns a date exactly the scheduled number of days ahead', () => {
    const now = Date.UTC(2026, 11, 4);
    const result = scheduleNextReview(now, 0, 'Good');
    expect(result.interval).toBe(2);
    expect(new Date(result.dueAt).getTime()).toBe(now + 2 * 86400000);
  });
});
