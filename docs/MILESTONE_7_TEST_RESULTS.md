# SATPilot — Milestone 7 Test Results

## Test inventory

| Framework | Test files | Cases declared by source inspection | Executed by framework | Passed | Failed | Skipped |
|---|---:|---:|---:|---:|---:|---:|
| Vitest | 7 | 34 | 0 | 0 | 0 | 0 |
| Playwright Test | 1 | 4 | 0 | 0 | 0 | 0 |

There is no dedicated Vitest config file in the source archive. The package script is `vitest run`. Playwright config imports `defineConfig` and `devices` from `@playwright/test`.

## Exact command results

| Command | Result | Actual output summary |
|---|---|---|
| `npm test` | BLOCKED | `sh: 1: vitest: not found` (exit 127) |
| `npm run test:e2e` | BLOCKED | `error: unknown command 'test'` (exit 1); correct Node Playwright Test dependency is absent |
| `npm run typecheck` | BLOCKED | Exit 2; missing framework and test-runner declarations |

## Existing Vitest coverage from source inspection

- `tests/questionBank.test.ts`: bank size, uniqueness, metadata, skill/domain mapping, options, canonical answers, distractors, invalid responses, numeric equivalence.
- `tests/adaptive.test.ts`: route thresholds, deterministic selection, seeded variation, no repeated questions, selection quality.
- `tests/safeCalculator.test.ts`: expression evaluation and rejection.
- `tests/examTimer.test.ts`: deadline/timer restoration and expiration.
- `tests/examConfig.test.ts`: module counts, duration, break and totals.
- `tests/storage.test.ts`: local storage, corruption/schema recovery, unavailable storage, import size and JSON validation.
- `tests/spacedRepetition.test.ts`: vocabulary scheduling intervals.

## Existing Playwright coverage from source inspection

1. Student entry and starting an adaptive practice examination.
2. Calculator evaluates an expression within the examination.
3. Active examination recovery after page refresh.
4. Cached application shell reloads offline after an online visit.

These tests were not executed. The requested additional journeys (registration persistence, separate RW/Math practice, full simulator completion, mistake review, vocabulary UI, data management UI, and reset) are not represented by the four existing browser tests and remain unverified.

## Independent Milestone 7 checks (not framework tests)

| Check | Result |
|---|---|
| Strict compilation of eight framework-independent libraries | PASS |
| 500 total questions (250 per subject) | PASS |
| Unique question IDs/prompts | PASS |
| All canonical answers accepted | PASS |
| MC options/key/distractors | PASS |
| 500 human review statuses remain `not-reviewed` | PASS |
| Calculator `(3+4)^2` | PASS, result 49 |
| Exam config: 98 questions, 134 test minutes, 10-minute break | PASS |

No Vitest or Playwright test count is reported as passing.
