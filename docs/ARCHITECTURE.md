# SATPilot Architecture

## Runtime model

SATPilot is a frontend-only Next.js App Router application configured for static export (`output: 'export'`). The current UI is primarily a client-side application in `app/page.tsx`; the root layout imports global styles and a client-side service-worker registration component. There is no backend, server-side student database, external authentication, cloud sync, or external AI provider.

## Main source structure

- `app/page.tsx` — application shell, local demo profile, dashboard, practice, simulator, vocabulary, mistakes, analytics, planner, settings, and local data workflows.
- `app/layout.tsx` — root document metadata/layout.
- `app/ServiceWorkerRegistration.tsx` — browser-only service-worker registration in an effect.
- `app/globals.css` — visual system, responsive layout, focus styles, reduced-motion and accessibility preference classes.
- `lib/questionBank.ts` — 500 original question records, metadata, answer key, explanations, quality state, and separate human-review state.
- `lib/answerValidation.ts` — normalized text and numeric/fraction response validation.
- `lib/adaptive.ts` — deterministic seeded question selection, exposure weighting, skill/domain balancing, and threshold routing.
- `lib/examConfig.ts` — central module counts, durations, break duration, and derived totals.
- `lib/examTimer.ts` — deadline-based timer helpers.
- `lib/safeCalculator.ts` — safe expression parser; does not use `eval` or `new Function`.
- `lib/spacedRepetition.ts` — local vocabulary review interval calculations.
- `lib/storage.ts` — guarded versioned localStorage, best-effort corrupt-record preservation, JSON export/import parsing and size cap.
- `public/sw.js` — shell precache, same-origin runtime caching, cache version cleanup, and offline navigation fallback.
- `scripts/serve.mjs` — dependency-free static server for generated `out/` output.
- `tests/` — Vitest unit tests and Playwright E2E tests.

## Question bank

The static TypeScript question bank contains 500 records split evenly between Reading & Writing and Math. `qualityStatus: 'automated-checks-passed'` indicates structural/keyed-answer checks only. `humanReviewStatus` is a separate field and all 500 records remain `not-reviewed`. The content is original SATPilot practice material and is not College Board content or officially endorsed.

## Adaptive practice

`evaluateModuleOne` computes raw practice accuracy and routes at 72% or higher to `challenge`, at 42% or lower to `support`, and otherwise to `balanced`. Selection excludes IDs already used in module one, filters for automated-check status, and uses a stable seeded hash for deterministic tie-breaking. Exposure, difficulty, domain, skill, and prior skill performance contribute to selection. This is an independent product heuristic, not the College Board adaptive model or scoring algorithm.

## Examination configuration and state

`lib/examConfig.ts` is the source of truth for four modules: 27 RW questions in 32 minutes, 27 RW questions in 32 minutes, 22 Math questions in 35 minutes, and 22 Math questions in 35 minutes, with a 10-minute break. Timers use persisted deadlines so remaining time can be reconstructed after refresh. Active exam answers, flags, elimination state, module state, and history are included in local application data.

## Storage and privacy

Student data is persisted in browser localStorage through a versioned record. Access is guarded against unavailable storage; corrupted or schema-invalid data is best-effort preserved under recovery keys. JSON imports are size-limited and validated before use. Browser localStorage is not encrypted, is not a secure credential store, and can be cleared or evicted. Exported JSON contains student progress and should be handled as private data.

## PWA architecture

A client component registers `public/sw.js`. The worker precaches the root document, manifest, icons, and offline fallback, then caches same-origin GET resources as visited. Old SATPilot cache versions are removed on activation. Offline availability is best-effort; every route and resource has not been verified offline in a real browser.

## Native wrapper

`capacitor.config.ts` declares app ID `com.satpilot.app`, app name `SATPilot`, and web output directory `out`. Android and iOS projects are not present in the source ZIP. Native build readiness is separate from web static-export readiness.

## Milestone 5 validation status

The Milestone 4 ZIP was extracted and inspected. npm registry DNS resolution still fails, and no dependencies or lockfile are available. Framework-independent library compilation and direct logic checks passed; Next.js, Vitest, Playwright, ESLint, browser, offline, accessibility, performance, dependency audit, and native build checks remain blocked. Refer to `MILESTONE_5_COMPLETION_REPORT.md`.
