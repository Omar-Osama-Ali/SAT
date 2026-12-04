# SATPilot — Milestone 8 CI-enabled QA Candidate

**Tagline:** Your Path to SAT Success.

SATPilot is a frontend-only Digital SAT preparation application built with Next.js, React, and TypeScript. Student activity is stored locally in the current browser/device. There is no backend, database, external authentication, cloud synchronization, paid API, or external AI service.

## Release status

**QA candidate — GitHub Actions workflow authored; no GitHub Actions run has been observed or verified in this workspace. A genuine `package-lock.json` is still absent.** The workflow includes a manual lockfile-bootstrap path that uses the official npm registry on a GitHub-hosted runner and uploads the generated lockfile for manual review and commit. Until that artifact is committed, the normal `npm ci` validation job is expected to fail at dependency installation. No workflow run, CI test result, build, audit score, or deployment is claimed by this archive.

See `docs/MILESTONE_8_CI_REPORT.md` and `docs/MILESTONE_8_DEPLOYMENT_READINESS.md`.

## Technology stack and requirements

- Node.js `>=22.0.0`; CI targets Node.js 22.
- npm `10.9.x`; package manager declaration: `npm@10.9.2`.
- Next.js `^15.5.0`, static export (`output: 'export'`).
- React / React DOM `^19.0.0`.
- TypeScript `^5.9.0`.
- Vitest `^3.2.0`.
- Playwright Test `^1.55.0`.
- ESLint `^9.0.0` and `eslint-config-next ^15.5.0`.
- Capacitor 8 configuration.
- Browser-local persistence via localStorage.
- Service worker for best-effort caching.

## Features retained

- Marketing/entry experience and local demo profile.
- Student dashboard and study planner.
- 500 original SATPilot questions: 250 Reading & Writing and 250 Math.
- Practice modes, filters, answer checking, explanations, and results.
- Four-module timed practice simulator with local recovery.
- SATPilot Practice Adaptive Model (independent heuristic; not College Board routing or scoring).
- Safe scientific calculator and mathematical reference sheet.
- Vocabulary review and local spaced repetition.
- Mistake review, notes, bookmarks, and mastery state.
- Local analytics and recommendations.
- JSON export/import and destructive-action confirmations.
- PWA shell, service worker, and offline fallback.
- Capacitor configuration and native build instructions.

## GitHub Actions CI

Workflow: `.github/workflows/satpilot-ci.yml` (`SATPilot CI`). It is configured for pushes, pull requests, and manual dispatch. It runs on `ubuntu-latest`, uses Node.js 22, has read-only repository permissions, and does not deploy or publish GitHub Pages.

### First run: generate the lockfile

The project archive has no genuine `package-lock.json`. On GitHub:

1. Open **Actions → SATPilot CI → Run workflow**.
2. Enable `bootstrap_lockfile`.
3. Run the workflow. The opt-in job runs `npm install --package-lock-only` on GitHub's hosted runner using the configured official npm registry, then runs `npm ci` and `npm ls` to validate the generated dependency tree.
4. Download the `satpilot-generated-package-lock` artifact, inspect `package-lock.json`, and commit it to the repository in a separate reviewed commit.
5. Run the normal workflow again. Do not treat the bootstrap run as a passing application validation run.

The bootstrap workflow does not write to the repository. It has no contents-write permission and does not commit or push anything.

### Normal validation run

Once `package-lock.json` is committed, each push, pull request, or ordinary manual dispatch runs:

1. Environment setup (Node.js 22 and npm cache).
2. Deterministic dependency installation (`npm ci`).
3. Lockfile/manifest consistency and dependency-tree verification.
4. Full TypeScript typecheck.
5. ESLint.
6. Vitest.
7. Playwright Chromium installation and E2E/responsive tests.
8. Next.js production static export and output checks.
9. Lighthouse browser audit and `npm audit`.
10. Artifact upload, including `out/`, test reports, screenshots, traces, and available logs.

A failed command remains a failed workflow step. No automatic deployment is configured. Workflow artifacts are retained for 30 days (generated lockfile artifact: 14 days).

## Local installation and validation

After committing the genuine lockfile:

```bash
node --version
npm --version
npm ci
npx playwright install --with-deps chromium
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build
npm run preview
npm audit
```

Do not use `npm install` for routine clean CI installation. It is used only by the explicit lockfile-bootstrap job before a lockfile exists.

## Source and configuration

Application source is in `app/` and `lib/`; unit tests are in `tests/`; browser tests are in `tests/e2e/`; public PWA assets are in `public/`. `next.config.ts` uses Next.js static export with unoptimized images. `playwright.config.ts` uses `@playwright/test`, Chromium Desktop Chrome, and a development server at `http://127.0.0.1:3000`. No dedicated Vitest config file exists; `npm test` uses Vitest defaults.

## Production build and deployment

`npm run build` should produce `out/`. The CI workflow uploads this directory for manual review. `npm run preview` serves the generated output using `scripts/serve.mjs`; it is not `next start`. The workflow does not deploy to GitHub Pages or modify the public website. The `/SAT/` project-site base path, direct route refresh, and asset URL behavior remain release gates until verified against a real build and deployment preview.

## PWA and offline behavior

The app registers `public/sw.js`. The worker precaches a small application shell and fallback, then attempts to cache same-origin resources as visited. This is best-effort caching, not a guarantee that every page or asset is available offline. Browser tests cover the shell/offline scenario in the existing E2E suite, but it must execute successfully in CI before offline behavior can be marked verified.

## Educational content status

The 500 question items are retained. Every item remains marked `humanReviewStatus: 'not-reviewed'`. No SAT educator review has been completed. Do not represent these items as educator-approved, College Board-endorsed, or pedagogically validated.

## Privacy and limitations

- Demo profile only; this is not secure authentication. Do not enter a real password.
- Browser storage is not encrypted and can be cleared, quota-limited, unavailable, or evicted. Export backups regularly.
- No cloud backup or cross-device synchronization.
- The tutor is scripted, not a live AI tutor.
- Adaptive routing is an independent practice heuristic; it does not reproduce College Board's proprietary model or score conversion.
- Raw practice results are not official SAT scores.
- The calculator is SATPilot's tool, not the official Bluebook calculator.
- No verified GitHub Actions run, genuine committed lockfile, CI test results, build artifact, audit report, Lighthouse scores, or deployment is included in this source archive.
