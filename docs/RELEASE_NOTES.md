# SATPilot Release Notes

## Milestone 8 — GitHub Actions CI foundation (2026-12-04)

### Changes

- Added `.github/workflows/satpilot-ci.yml` for push, pull request, and manual execution on GitHub-hosted Ubuntu with Node.js 22.
- Added an opt-in lockfile bootstrap job that generates `package-lock.json` from the real `package.json` on a network-enabled runner, verifies it with `npm ci` and `npm ls`, and uploads it for manual review/commit. No repository write permissions are granted.
- Added the normal deterministic CI pipeline using `npm ci`, lockfile verification, full typecheck, ESLint, Vitest, Playwright Chromium, Next.js static export, Lighthouse, npm audit, and artifact upload.
- Added seven Playwright responsive viewport smoke cases at the requested dimensions; configured HTML report, screenshots, video, and trace retention for failures.
- Updated project documentation to distinguish workflow configuration from an actual workflow run.

### Validation performed while preparing this archive

- Inspected the Milestone 7 source, package manifest, Next.js/TypeScript/ESLint/Playwright/Capacitor configuration, test inventory, service worker, and existing Milestone 7 reports.
- Confirmed `package-lock.json` is absent.
- Authored the workflow and browser-test source locally. No GitHub Actions run was triggered or observed in this workspace.
- No npm dependency install, lockfile generation, Vitest run, Playwright run, production build, npm audit, Lighthouse run, or deployment was performed locally.

### Not completed

- Genuine `package-lock.json` generation/commit.
- Real GitHub-hosted CI execution and actual workflow URL.
- Actual Vitest and Playwright results.
- Production static export artifact and `/SAT/` path verification.
- Browser review of all requested journeys and all responsive component details.
- Actual npm audit and Lighthouse results.
- Deployment (intentionally not part of CI).

### Release decision

**QA candidate — Milestone 8 CI foundation prepared; definition of done not met.** See `docs/MILESTONE_8_CI_REPORT.md`, `docs/MILESTONE_8_TEST_RESULTS.md`, `docs/MILESTONE_8_BUILD_REPORT.md`, and `docs/MILESTONE_8_DEPLOYMENT_READINESS.md`.


## Android GitHub Actions preparation

- Added `.github/workflows/build-android.yml` for automatic APK builds on pushes to `main` and manual dispatch.
- Workflow configures Node.js 22, Java 21, Android API 36/build tools, Next.js static export, Capacitor Android synchronization, Gradle debug APK generation, and artifact upload.
- When no lockfile is present, the hosted runner generates a genuine package-lock.json and installs with npm ci; the lockfile is uploaded separately for manual commit.
- No Android build or GitHub Actions run is claimed from this preparation environment.
