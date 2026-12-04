# SATPilot Release Notes — Milestone 5

## Release designation

**Milestone 5 QA candidate — not production-ready.** This is a release-engineering verification pass, not a feature release. The supplied Milestone 4 source was extracted and retained; the application was not rebuilt or redesigned.

## Milestone 5 work

- Re-inspected the exact Milestone 4 QA candidate ZIP and extracted the existing application to a clean work directory.
- Rechecked Node.js/npm versions, npm registry, DNS, proxy configuration, npm cache, package-manager metadata, dependency declarations, and prior ZIPs for a recoverable lockfile.
- Confirmed npm registry resolution still fails with `EAI_AGAIN`; no proxy is configured; npm cache has zero entries; no previous milestone ZIP contains a lockfile.
- Attempted offline lockfile generation; npm returned `ENOTCACHED`.
- Attempted dependency installation with bounded retries/timeouts; npm log showed package manifest fetches failing with `EAI_AGAIN`.
- Re-ran strict standalone TypeScript compilation for framework-independent libraries.
- Re-ran direct question bank, adaptive engine, calculator, exam configuration, and timer checks.
- Re-ran actual project commands to capture current TypeScript, ESLint, Vitest, Playwright, build, and audit blockers.
- Smoke-tested the static preview server using an explicitly temporary fixture: GET 200, HEAD 200, missing route 404, POST 405, and traversal guard 403. This is not a Next.js production preview.
- Updated README, testing instructions/results, architecture, limitations, and this release record.

## Defects fixed

No application defect was safely changed in this milestone because the required framework dependencies and runtime were unavailable. The static server fixture checks passed. Existing source-level fixes from Milestone 4 remain intact.

## Dependencies

No dependency versions were changed. No package was removed. No lockfile could be generated. A reproducible clean install remains a release blocker.

## Tests and build results

- Standalone core TypeScript compilation: PASS.
- Direct question bank: PASS — 500 canonical answers, 500 unique IDs/prompts, 0 invalid MC records, all human-review states not-reviewed.
- Adaptive engine: PASS — route thresholds, deterministic selection, module counts, no repeated questions.
- Calculator: PASS — 8 valid and 4 invalid expression checks.
- Exam configuration/timer: PASS.
- Static server fixture: PASS.
- Vitest: BLOCKED — 34 declared tests, 0 executed.
- Playwright: BLOCKED — 4 declared tests, 0 executed.
- Full TypeScript, ESLint, Next.js build, production preview: BLOCKED.
- npm audit: BLOCKED — no lockfile and registry DNS failure.
- Responsive, offline, accessibility, Lighthouse, and native testing: NOT PERFORMED.

## Remaining limitations

See `KNOWN_LIMITATIONS.md` and `MILESTONE_5_COMPLETION_REPORT.md`. The candidate must not be released as production-ready until dependency installation, full project checks, browser/offline/accessibility testing, and educational review are complete.
