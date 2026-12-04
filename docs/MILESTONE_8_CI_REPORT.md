# SATPilot — Milestone 8 CI Report

**Status: QA candidate — workflow configuration created; remote execution not verified.**

## Scope and source preservation

The Milestone 7 application source and architecture were retained. No UI redesign, feature removal, dependency upgrade, backend, database, cloud authentication, cloud student-data storage, paid API, or external AI service was introduced. The only test-source addition is a responsive viewport smoke suite; the only application-adjacent configuration change is Playwright report/evidence retention.

## Workflow

File: `.github/workflows/satpilot-ci.yml`

Triggers:

- `push`
- `pull_request`
- `workflow_dispatch`

Runner and permissions:

- `ubuntu-latest`
- Node.js 22
- npm cache configured using `package.json` as the cache dependency path while the lockfile is being bootstrapped
- `contents: read` only
- No secrets required
- No contents write, commit, push, Pages deploy, or other publish action

## Lockfile bootstrap

Because the source contains no genuine `package-lock.json`, a manual opt-in bootstrap job is included. Run Actions → SATPilot CI → Run workflow and enable `bootstrap_lockfile`. The GitHub-hosted runner checks the official npm registry, runs `npm install --package-lock-only --ignore-scripts --no-audit --no-fund`, validates lockfile metadata, performs `npm ci`, and runs `npm ls --depth=0`. It uploads `satpilot-generated-package-lock` for human review and manual commit. The workflow cannot commit it because repository permissions are read-only.

This is a genuine generation process configured in the workflow, not evidence that a lockfile has already been generated. The archive still does not contain `package-lock.json`.

## Normal pipeline stages

1. Environment setup and checkout.
2. Deterministic dependency installation via `npm ci`.
3. Lockfile/manifest consistency and dependency-tree verification.
4. TypeScript validation via `npm run typecheck`.
5. ESLint via `npm run lint`.
6. Vitest via `npm test -- --reporter=verbose`.
7. Playwright Chromium installation and `npm run test:e2e`.
8. Next.js production static export via `npm run build` and output checks.
9. Lighthouse CLI `12.8.2` against the static preview; `npm audit`.
10. Artifact upload with `if: always()` so available diagnostics and reports remain downloadable after a failed stage.

A failed command is not converted to success. The workflow has no deployment job.

## Actual execution record

| Item | Status |
|---|---|
| Workflow YAML authored in source archive | DONE |
| Workflow committed to GitHub | NOT DONE / NOT AUTHORIZED |
| Workflow triggered on GitHub | NOT RUN |
| GitHub Actions run URL | NONE AVAILABLE |
| Lockfile bootstrap job | NOT RUN |
| Genuine package-lock committed | NO |
| Normal `npm ci` | NOT RUN in this workspace; CI will require committed lockfile |
| Actual unit/E2E/build/audit/Lighthouse output | NONE AVAILABLE |
| Public website deployment | NOT PERFORMED |

## Artifact behavior

- Bootstrap job: `satpilot-generated-package-lock` (14-day retention).
- Normal pipeline: `satpilot-ci-artifacts-<run_number>` (30-day retention), including generated static export, test-results, Playwright report, and available logs/evidence.

## Remaining work

The repository owner must commit this workflow, manually bootstrap and review/commit the lockfile, and run the normal workflow. The actual logs must then be used to resolve genuine defects. Requested user journeys not covered by existing browser assertions need further dedicated E2E tests before the complete journey gate can pass.
