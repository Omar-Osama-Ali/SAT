/** Deadline-based exam timer utilities. Persist the deadline, not a decrementing counter. */
export function getRemainingSeconds(deadlineMs: number, nowMs = Date.now()): number {
  if (!Number.isFinite(deadlineMs) || !Number.isFinite(nowMs)) return 0;
  return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000));
}

export function createDeadline(nowMs: number, durationSeconds: number): number {
  if (!Number.isFinite(nowMs) || !Number.isFinite(durationSeconds) || durationSeconds < 0) {
    throw new Error('A valid start time and non-negative duration are required.');
  }
  return nowMs + durationSeconds * 1000;
}

export function elapsedSeconds(startMs: number, nowMs = Date.now()): number {
  if (!Number.isFinite(startMs) || !Number.isFinite(nowMs)) return 0;
  return Math.max(0, Math.floor((nowMs - startMs) / 1000));
}
