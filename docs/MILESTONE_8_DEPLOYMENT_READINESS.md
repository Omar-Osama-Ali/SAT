# SATPilot — Milestone 8 Deployment Readiness

**Decision: NOT READY FOR VERIFIED RELEASE OR DEPLOYMENT.**

## CI and source readiness

- GitHub Actions workflow source is present at `.github/workflows/satpilot-ci.yml`.
- Workflow is configured for push, pull request, and manual dispatch on `ubuntu-latest` with Node.js 22.
- A manual lockfile bootstrap path is included. It uploads the generated file for manual review; it does not write to the repository.
- The archive does not contain `package-lock.json`.
- No workflow has been executed or verified. No actual run URL exists.

## Release gates

| Gate | Status |
|---|---|
| Workflow source created | PASS (local source inspection only) |
| Workflow committed to target repository | NOT DONE |
| GitHub-hosted runner execution | NOT RUN |
| Genuine lockfile generated and committed | NOT DONE |
| Clean `npm ci` | NOT RUN |
| Full TypeScript | NOT RUN |
| ESLint | NOT RUN |
| Vitest | NOT RUN — 34 cases inventoried, 0 executed |
| Playwright | NOT RUN — 11 cases inventoried, 0 executed |
| Requested 15 user journeys | INCOMPLETE — several have no dedicated E2E assertion |
| Seven responsive viewport checks | TESTS AUTHORED, NOT RUN |
| Static export | NOT RUN |
| `/SAT/` asset/base-path and refresh behavior | NOT TESTED; basePath not configured in current Next config |
| PWA/offline browser validation | NOT RUN in this milestone |
| npm audit | NOT RUN |
| Lighthouse/performance | NOT RUN |
| Native Android/iOS builds | NOT IN SCOPE / NOT TESTED |
| Automated deployment | DISABLED / NOT CONFIGURED |

## Deployment policy

The workflow uploads static output for manual inspection only. It has no Pages deployment action and no repository write permission. No commit, push, public website change, or deployment was performed by this work.

## Required sequence before release

1. Commit the workflow to the target repository.
2. Trigger manual lockfile bootstrap and inspect the generated artifact.
3. Commit the genuine `package-lock.json` in a reviewed change.
4. Run normal CI and resolve actual failures without suppressing them.
5. Complete missing E2E journeys and review responsive screenshots.
6. Review Lighthouse and npm audit outputs.
7. Validate `/SAT/` base-path behavior, asset paths, service-worker scope, navigation, and direct refresh against the generated static export.
8. Obtain explicit authorization before any deployment.

Until all critical gates pass with recorded evidence, use only the archive name `satpilot-milestone-8-qa-candidate.zip`.
