# SATPilot — Milestone 6 Validation Report

**Date:** 2026-12-04  
**Source:** Re-extracted `satpilot-milestone-5-release-candidate.zip`  
**Status:** **BLOCKED — environment prevented completion. Not a verified release.**

## 1. Source and configuration inspection

The Milestone 5 archive was integrity-checked and freshly extracted. The project retains Next.js 15.5.x static export, React 19, TypeScript 5.9.x, Vitest 3.2.x, Playwright 1.55.x, ESLint 9.x, Capacitor 8.x, and frontend-only local persistence. No backend or external service was added. No application source or question content was changed during this milestone.

`package.json` declares npm `10.9.2`, Node `>=22.0.0`, and the expected scripts. The npm registry is `https://registry.npmjs.org/`. No package lockfile exists in the supplied candidate.

## 2. Environment recovery diagnostics

| Diagnostic | Result |
|---|---|
| `node --version` | `v22.16.0` |
| `npm --version` | `10.9.2` |
| `npm config get registry` | `https://registry.npmjs.org/` |
| `npm ping` | FAIL — `EAI_AGAIN` resolving `registry.npmjs.org` |
| `npm view next@15.5.0 version` | FAIL — `EAI_AGAIN` |
| DNS lookup (`getent ahosts`) | No address returned |
| HTTPS to registry hostname | FAIL — could not resolve host |
| HTTPS to known registry IPs | FAIL — connection refused immediately |
| DNS-over-HTTPS attempt | FAIL — connection refused |
| Proxy configuration | No HTTP(S) proxy configured |
| npm cache | 0 content entries; 0 index entries |
| `npm cache verify` | Completed; cache empty |

A single install attempt was made with retries disabled. The npm debug log records manifest fetch failures with `EAI_AGAIN`; the command was stopped at 30 seconds. No `node_modules` or `package-lock.json` was created. Repeating the same request would not resolve the network-layer failure. The execution tools in this session do not provide an authorized way to provision or switch to a separate network-enabled development host.

## 3. Full validation commands

| Command | Result | Observed outcome |
|---|---|---|
| `npm run typecheck` | BLOCKED | Exit 2; 1,422 diagnostics, including 14 missing-module diagnostics. React/Next/Capacitor/Vitest/Playwright/Node declarations are absent, causing extensive JSX and contextual-type cascades. |
| `npm run lint` | BLOCKED | Exit 127; `eslint: not found`. |
| `npm test` | BLOCKED | Exit 127; `vitest: not found`. |
| `npm run test:e2e` | BLOCKED | Exit 1; no `@playwright/test`; the available `playwright` executable is a Python CLI and returns `unknown command 'test'`. |
| `npm run build` | BLOCKED | Exit 127; `next: not found`. |
| `npm run preview` | INCONCLUSIVE | Static server starts, but there is no Next.js-generated `out/` directory to preview. This is not production-preview verification. |
| `npm audit` | BLOCKED | Exit 1; `ENOLOCK`, because no lockfile exists. Registry is also unavailable. |

## 4. Alternative source-level checks actually executed

These checks are explicitly not substitutes for the blocked project commands:

- **Strict core TypeScript:** PASS. Global TypeScript 5.8.3 compiled eight framework-independent libraries (`questionBank`, `answerValidation`, `adaptive`, `safeCalculator`, `examTimer`, `spacedRepetition`, `storage`, `examConfig`) with strict checking.
- **TS/TSX syntax transpilation:** PASS. 22 `.ts`/`.tsx` files were transpiled with zero syntax diagnostics.
- **Server/service-worker syntax:** PASS. `node --check scripts/serve.mjs` and `node --check public/sw.js`.
- **Existing unit-test bodies:** 34 passed, 0 failed under a temporary compatibility harness that loaded the existing test files and production TypeScript modules. This is a supplementary assertion run, **not Vitest**.
- **Question-bank checks inside those test bodies:** 500 questions, 250 Reading & Writing and 250 Math; unique IDs/prompts; metadata, domains, skills, answer validation and human-review labels all passed the existing assertions.

## 5. Test inventory and results

Source inspection found:

- 34 unit tests across seven Vitest test files.
- 4 Playwright E2E tests in `tests/e2e/app.e2e.ts`.

| Suite | Discovered | Executed by named framework | Passed | Failed |
|---|---:|---:|---:|---:|
| Vitest unit tests | 34 | 0 (Vitest unavailable) | 0 | 0 |
| Compatibility-harness replay of unit test bodies | 34 | 34 | 34 | 0 |
| Playwright E2E | 4 | 0 | 0 | 0 |

Do not report the compatibility-harness result as a Vitest pass. The four browser tests were not executed.

## 6. Application and browser journeys

Registration, Reading & Writing practice, Math practice, simulator completion, interrupted-test recovery, mistake review, vocabulary, and import/export journeys were not run in a real browser. The browser binary exists on the host, but the Next.js application cannot be started because Next.js and its dependencies are absent. No user journey is marked passed.

The requested viewport matrix (320×568, 375×667, 390×844, 430×932, 768×1024, 1366×768, 1920×1080) was not executed. Horizontal overflow, navigation, modal layout, charts, math notation, and touch interactions remain unverified.

## 7. PWA and offline

The service-worker source passed Node syntax validation only. Installation, cache population, cache cleanup, offline navigation, offline practice, local progress persistence while offline, and interrupted-exam recovery were not tested in a browser. Full offline support is not claimed.

## 8. Accessibility

No keyboard-only, screen-reader, contrast, focus-management, zoom, high-contrast, or reduced-motion browser audit was completed. Existing source-level focus and reduced-motion styles remain in the code, but runtime accessibility is unverified.

## 9. Security and performance

`npm audit` could not run (`ENOLOCK`). Vulnerability counts are unknown, not zero. No Lighthouse or equivalent audit ran. No performance scores, Core Web Vitals, bundle measurements, or load-time claims are available.

Local demo authentication remains non-secure. Student progress remains browser-local and is not encrypted or synchronized. All 500 questions retain `humanReviewStatus: 'not-reviewed'`. The adaptive engine remains the independent SATPilot Practice Adaptive Model.

## 10. Deployment observation

The supplied public URL was opened through the web retrieval service. Its currently indexed content is the **Milestone 5 QA Candidate** project overview and limitations, not evidence of an interactive, verified SAT application. Revisit the deployment after a successful Next.js static export and a confirmed GitHub Pages deployment. This observation does not establish the state of every browser session or cache.

## 11. Required next action

Run this exact source tree on a network-enabled machine or CI runner with Node 22 and npm 10.9.2. Then run `npm install --no-audit --no-fund`, inspect and commit the generated lockfile, run `npm ci`, and execute the complete TypeScript, ESLint, Vitest, Playwright, build, preview, responsive, offline, accessibility, security, and performance checks. No package mirror or fabricated lockfile should be used.

**Release decision:** BLOCKED. This archive is a source/QA snapshot, not a verified release candidate.
