# SATPilot — Milestone 5 Testing Status

**Date:** 2026-12-04  
**Overall:** QA candidate; major validation blocked by unavailable npm registry and missing dependencies.

## Test environment

| Item | Observed value |
|---|---|
| Node.js | `v22.16.0` |
| npm | `10.9.2` |
| TypeScript global | `5.8.3` |
| Browser binary | Chromium `144.0.7559.96` present |
| Package manager | npm, declared as `npm@10.9.2` |
| npm registry | `https://registry.npmjs.org/` |
| Registry DNS | Failed; `EAI_AGAIN`, `getent` returned no address |
| npm cache | 0 entries |
| Lockfile | Not present; unable to generate offline |

## Actual command results

| Command/check | Result | Detail |
|---|---|---|
| `npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --fetch-timeout=12000` | BLOCKED | npm log records repeated `EAI_AGAIN` fetching package manifests; command timed out. |
| `npm install --package-lock-only --offline` | BLOCKED | `ENOTCACHED`; no cached registry response for `@capacitor/android`. |
| `npm run typecheck` | BLOCKED | Exit 2. Framework modules/types are missing (`next`, React JSX types, Capacitor, Playwright, Vitest, Node types). This is not a valid full-project typecheck result. |
| `npm run lint` | BLOCKED | Exit 127; `eslint` is not installed. |
| `npm test` | BLOCKED | Exit 127; `vitest` is not installed. |
| `npm run test:e2e` | BLOCKED | Exit 1; Playwright test runner unavailable (`unknown command 'test'`). |
| `npm run build` | BLOCKED | Exit 127; `next` is not installed. |
| `npm audit --no-fix` | BLOCKED | Exit 1; npm reports `ENOLOCK` because no lockfile exists. Registry access is also unavailable. |

## Test inventory versus execution

- Existing unit suite: **34 declared test cases** across seven Vitest files. **0 executed by Vitest** because Vitest is not installed.
- Existing browser suite: **4 declared Playwright tests**. **0 executed** because Playwright is not installed and the application cannot be started from a Next.js build.
- Do not interpret test declarations as passing test results.

## Framework-independent checks actually executed

| Check | Result |
|---|---|
| Strict TypeScript compilation of framework-independent libraries | PASS |
| Question bank counts | PASS — 500 total; 250 Reading & Writing; 250 Math |
| Unique question IDs/prompts | PASS — 500/500 unique |
| Canonical answer validation | PASS — 500 accepted; 0 failures |
| Multiple-choice shape/key validity | PASS — 0 invalid items |
| Explanation presence/length | PASS — 0 missing/short explanations in the direct check |
| Human-review status | PASS — all 500 remain `not-reviewed` |
| Adaptive selection | PASS — 27 RW and 22 Math module-one sizes; adaptive module sizes; no module repeat; deterministic seed; threshold boundaries |
| Calculator | PASS — 8 valid and 4 invalid expression checks |
| Exam configuration/timer | PASS — 98 questions; 8,040 test seconds; deadline restoration/expiry checks |
| `node --check` for static server and service worker | PASS |
| Static server fixture smoke test | PASS — GET 200, HEAD 200, missing route 404, POST 405, traversal attempt 403 |

These direct checks are supplemental runtime checks, not a replacement for Vitest or full app tests.

## Browser, responsive, offline, and accessibility testing

- Chromium binary is present, but no Playwright npm package/driver is available. No SATPilot page was loaded in a real browser.
- Required viewport matrix (320, 375, 390, 430, 768, 1366, 1920 px): **BLOCKED; 0 viewports tested**.
- Required application journeys: **BLOCKED; 0 completed**.
- Service-worker install/cache/offline journey: **BLOCKED; not tested in browser**.
- Keyboard-only, screen-reader, contrast, zoom, and assistive-technology checks: **BLOCKED; not performed**.
- Lighthouse/performance audit: **BLOCKED; no build or running app**.

## Security and native checks

- npm audit: blocked by missing lockfile and unavailable registry; vulnerability counts are unknown, not zero.
- Import parser size/JSON/schema checks were part of the framework-independent source checks in Milestone 4; no browser file-input journey ran in Milestone 5.
- Android SDK tools (`adb`, `sdkmanager`) and `xcodebuild` were not found. No `android/` or `ios/` project directory exists. No APK, AAB, or iOS archive was generated.

## Release gate

**Not production-ready.** Restore registry connectivity, generate and commit the lockfile, perform a clean install, then execute the full validation sequence and browser/native checks. A qualified SAT educator must review the educational content separately.
