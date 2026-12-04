# SATPilot — Milestone 8 Testing and CI Guide

**Current evidence status:** CI workflow authored locally; no GitHub Actions run or remote runner output was available while preparing this archive. The source still has no genuine `package-lock.json`; normal CI intentionally requires one and will fail at `npm ci` until it is generated on GitHub and committed.

## Required environment

| Item | Requirement |
|---|---|
| OS | GitHub-hosted `ubuntu-latest` or supported local workstation |
| Node.js | 22 |
| npm | 10.9.x (package declares `npm@10.9.2`) |
| Registry | Official `https://registry.npmjs.org/` |
| Install | `npm ci` after a genuine lockfile is committed |
| Browser | Playwright Chromium with system dependencies |

## GitHub Actions usage

Workflow: `.github/workflows/satpilot-ci.yml`.

- Triggers: push, pull request, manual `workflow_dispatch`.
- Permissions: `contents: read` only.
- Deployment: none; GitHub Pages is never published or modified.
- Artifacts: generated lockfile (bootstrap path), test reports, Playwright screenshots/traces/videos, command logs, static `out/` export, Lighthouse JSON when the corresponding stages execute.

### Bootstrap the missing lockfile

Run the workflow manually with `bootstrap_lockfile` enabled. The GitHub-hosted runner generates `package-lock.json` using `npm install --package-lock-only`, verifies it with `npm ci` and `npm ls`, and uploads it as `satpilot-generated-package-lock`. Download, review, and commit the file yourself. The workflow deliberately does not have permission to write or push repository contents.

### Normal CI

After the lockfile is committed, run the workflow normally. It executes `npm ci`, lockfile verification, `npm run typecheck`, `npm run lint`, `npm test -- --reporter=verbose`, `npx playwright install --with-deps chromium`, `npm run test:e2e`, `npm run build`, static export checks, Lighthouse, and `npm audit`.

## Current source test inventory (not execution results)

| Suite | Files | Cases represented in source | Actual Milestone 8 execution in this workspace |
|---|---:|---:|---|
| Vitest | 7 | 34 | 0 — not executed |
| Playwright | 2 | 11 (4 existing + 7 responsive viewport checks) | 0 — not executed |

The seven new viewport cases check initial page render, horizontal overflow, uncaught page errors, and capture a full-page screenshot at each requested viewport. They do not constitute a complete visual audit of every component.

## Requested user journeys: current coverage status

| Journey | Existing automated browser coverage in source |
|---|---|
| Application loads | Yes — entry and responsive smoke tests |
| Registration / local profile creation | Partial — existing entry flow, persistence not separately asserted |
| Profile persistence after reload | Not separately asserted |
| Dashboard navigation | Partial — existing tests navigate to Practice tests |
| Reading & Writing practice | Not covered by dedicated E2E test |
| Math practice | Not covered by dedicated E2E test |
| Question answering | Not covered by dedicated E2E test |
| Explanation display | Not covered by dedicated E2E test |
| Adaptive simulator | Partial — existing test starts a full practice test and checks module 1 |
| Interrupted examination recovery | Yes — existing refresh/resume test |
| Mistake review | Not covered by dedicated E2E test |
| Vocabulary review | Not covered by dedicated E2E test |
| Data export | Not covered by dedicated E2E test |
| Data import | Not covered by dedicated E2E test |
| Local data reset | Not covered by dedicated E2E test |
| Calculator | Yes — existing calculator expression test |
| Offline shell reload | Yes — existing offline-shell test; execution still pending |

Do not mark any source-listed test as passed until the named framework executes it in a real CI/browser run. The workflow preserves the real command exit codes.

## Responsive matrix

The Playwright responsive smoke suite is configured for 320×568, 375×667, 390×844, 430×932, 768×1024, 1366×768, and 1920×1080. For each viewport it checks document/body horizontal overflow and uncaught page errors, then saves a screenshot. These tests have not yet executed. Typography, touch-target dimensions, modal positioning, tables, mathematical notation, calculator controls, navigation ergonomics, and footer layout still require screenshot/manual review.

## Build, security, performance, PWA

- Build: `npm run build`; CI verifies `out/index.html`, `out/404.html`, `out/manifest.webmanifest`, and `out/sw.js` and uploads `out/`.
- Security: `npm audit` runs only after a lockfile-based clean install. No audit result is available yet.
- Performance: CI runs pinned Lighthouse CLI `12.8.2` against the local static preview and uploads JSON output. No score is available until a real run.
- PWA: existing Playwright test checks cached-shell reload after first online visit; cache update lifecycle and offline practice/recovery remain additional manual/automated coverage gaps.

## Release gate

Milestone 8 remains a **QA candidate** until a real GitHub Actions run has completed the lockfile bootstrap, the generated lockfile is reviewed and committed, normal `npm ci` passes, TypeScript/ESLint/Vitest/Playwright/build/security/performance stages produce actual results, browser evidence is reviewed, and `/SAT/` deployment-path behavior is verified. CI does not deploy.
