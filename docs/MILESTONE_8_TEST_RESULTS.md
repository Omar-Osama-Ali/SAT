# SATPilot — Milestone 8 Test Results

**Result status: NOT EXECUTED in this workspace.** Source inventory and workflow configuration are not framework execution results.

## Test inventory

| Framework | Files | Cases represented in source | Executed | Passed | Failed | Skipped |
|---|---:|---:|---:|---:|---:|---:|
| Vitest | 7 | 34 | 0 | 0 | 0 | 0 |
| Playwright Test | 2 | 11 | 0 | 0 | 0 | 0 |

Vitest counts are based on the seven existing unit-test files. Playwright consists of four existing E2E tests plus seven newly authored viewport smoke tests. Neither framework was installed or run in this preparation environment.

## Commands

| Command | Milestone 8 workspace result |
|---|---|
| `npm ci` | NOT RUN — no genuine lockfile and no network-enabled install session |
| `npm run typecheck` | NOT RUN in Milestone 8 preparation |
| `npm run lint` | NOT RUN in Milestone 8 preparation |
| `npm test -- --reporter=verbose` | NOT RUN |
| `npx playwright install --with-deps chromium` | NOT RUN |
| `npm run test:e2e` | NOT RUN |
| `npm run build` | NOT RUN |
| `npm audit` | NOT RUN — lockfile absent |
| Lighthouse | NOT RUN |

Milestone 7's blocked command outputs remain historical context only and are not represented as Milestone 8 results.

## Existing browser test coverage

1. Student entry and start an adaptive practice examination.
2. Calculator evaluates an expression within the examination.
3. Active examination can be resumed after a page refresh.
4. Cached application shell opens offline after its first online visit.

## New responsive source coverage

Seven viewport cases are added for 320×568, 375×667, 390×844, 430×932, 768×1024, 1366×768, and 1920×1080. Each case checks non-empty initial page rendering, document/body horizontal overflow, uncaught page errors, and captures a full-page screenshot. These checks have not run and do not replace a manual visual review of typography, touch targets, navigation, cards, tables, math notation, calculator, dialogs, scrolling, or footer.

## Journey coverage gaps

Dedicated E2E assertions are still needed for independent Reading & Writing and Math practice, answer correctness/explanation display, profile persistence, complete dashboard navigation, mistake review, vocabulary review, import/export, and local reset. Existing tests partially touch the entry/profile flow, dashboard navigation, and adaptive simulator, but those partial checks must not be overstated.

## CI evidence expected

After a real run, record the GitHub run URL and actual discovered/executed/passed/failed/skipped counts from Vitest and Playwright output. Download and review `playwright-report`, `test-results` (including screenshots, traces, and videos on failures), and the command logs. No result should be copied into this report as PASS without that evidence.
