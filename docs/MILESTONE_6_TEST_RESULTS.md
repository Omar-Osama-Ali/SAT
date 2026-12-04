# Milestone 6 Test Results

## Vitest inventory

The repository contains 34 `it(...)` test cases across seven unit test files. `npm test` was attempted and failed before test discovery because `vitest` is not installed. Therefore Vitest's own discovered/executed/pass/fail counts are **not available**.

A temporary, external compatibility harness executed the actual 34 existing test bodies against the actual TypeScript source modules: **34 passed, 0 failed**. This validates those assertion bodies but does not validate Vitest integration, setup, transforms, coverage, or runner behavior.

## Playwright inventory

Four E2E tests exist in `tests/e2e/app.e2e.ts`. `npm run test:e2e` was attempted but `@playwright/test` is absent. The executable found on PATH is Python Playwright, not the Node Playwright Test runner. Result: **0 executed, 0 passed, 0 failed; 4 unexecuted**.

## Test areas represented in existing unit tests

- Question bank structure, metadata, skills, canonical answers, distractors, numeric-equivalent answers.
- Adaptive route thresholds, determinism, seed variation, no repeat, difficulty mix, quality-status filtering.
- Calculator precedence, parentheses, powers, functions, invalid expression rejection.
- Exam configuration and timer restoration/expiry.
- Storage read/write/remove, corruption recovery, incompatible schema/version handling, unavailable storage, import size and JSON validation.
- Vocabulary spaced-repetition intervals.

## Not represented or not verified by existing automated tests

Full application registration/onboarding, both practice journeys through UI, full four-module exam completion, duplicate result submission, complete test-recovery UI, mistake review filters and persistence, vocabulary UI, data export/import UI, all responsive viewports, real offline navigation, screen-reader behavior, Lighthouse, and production static export.
