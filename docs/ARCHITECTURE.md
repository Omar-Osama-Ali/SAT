# SATPilot Architecture

## Application model

SATPilot is a frontend-only Next.js application. UI state and student progress are managed in the browser; no backend, database, cloud authentication, cloud student-data storage, external AI API, or paid API is used.

## Main source areas

- `app/`: application shell, screens, and styling.
- `lib/questionBank.ts`: 500 original SATPilot practice items and their metadata.
- `lib/adaptive.ts`: deterministic SATPilot practice routing and question selection.
- `lib/answerValidation.ts`: answer normalization and checking.
- `lib/examConfig.ts`: exam section/module configuration.
- `lib/examTimer.ts`: deadline-based timer restoration.
- `lib/safeCalculator.ts`: expression parser/calculator.
- `lib/spacedRepetition.ts`: vocabulary scheduling.
- `lib/storage.ts`: guarded, versioned local persistence and progress import/export.
- `public/sw.js`: service-worker shell caching and offline fallback.
- `tests/`: Vitest unit tests.
- `tests/e2e/`: Playwright browser tests.
- `.github/workflows/build-android.yml`: network-enabled GitHub Actions validation; no deployment stage.

## Question bank

The bank contains 500 original SATPilot questions: 250 Reading & Writing and 250 Math. The review marker for every item is `humanReviewStatus: 'not-reviewed'`. Automated structure and answer checks do not equal educator review or College Board endorsement.

## Adaptive selection

The SATPilot Practice Adaptive Model is an independent heuristic for this practice application. It is not College Board's proprietary adaptive routing, official scoring, or score conversion.

## Exam configuration

The configured practice simulator uses four modules: Reading & Writing 27 questions / 32 minutes in each of two modules, Math 22 questions / 35 minutes in each of two modules, with a 10-minute break. Total: 98 questions, 134 minutes of test time, 10-minute break.

## Storage and data management

Progress is stored in browser localStorage. Data is not encrypted, cloud-backed, or synchronized across devices. The demo profile is not secure authentication. JSON export/import is local and subject to browser storage and file handling limits.

## PWA

The service worker precaches a small shell and offline page, and caches same-origin resources as visited. This is best-effort caching; first visit requires connectivity and not all screens/assets are guaranteed offline. Browser lifecycle/offline tests are defined but remain unverified until executed in CI.

## Build and deployment

`next.config.ts` uses `output: 'export'` and unoptimized images. `npm run build` generates `out/`; `npm run preview` serves this folder through `scripts/serve.mjs`. GitHub Actions uploads the output for review but does not deploy it. The `/SAT/` GitHub Pages project path must be tested separately; the current Next.js configuration does not set a `basePath`.

## CI pipeline

The Android workflow runs on pushes to `main` and manual dispatch using `ubuntu-latest`, Node.js 22, Java 21, and Android API 36. It creates a genuine lockfile on the runner if absent, installs using `npm ci`, builds the Next.js static export, generates/synchronizes the Capacitor Android project, runs Gradle `assembleDebug`, and uploads the APK. It does not commit, push, or publish Pages.

## Milestone 8 validation status

The workflow and additional responsive smoke tests are included in the source. No remote workflow run was available at archive creation time. No lockfile, executed Vitest/Playwright results, production export, Lighthouse score, npm audit result, or deployment verification is claimed. See `docs/MILESTONE_8_CI_REPORT.md` and `docs/MILESTONE_8_TEST_RESULTS.md`.
