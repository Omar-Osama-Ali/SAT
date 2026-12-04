# SATPilot Known Limitations

## Product and privacy

- Demo profile only; not secure authentication. Do not enter real credentials.
- Student data is browser-local, unencrypted, and may be cleared or evicted.
- No backend, database, cloud backup, cross-device sync, or cloud student-data storage.
- Tutor responses are scripted examples, not live AI.
- Practice results are not official SAT scores.
- Calculator is SATPilot's implementation, not the official Bluebook calculator.

## Educational content

- 500 original SATPilot questions: 250 Reading & Writing and 250 Math.
- All question records remain `humanReviewStatus: 'not-reviewed'`.
- Automated checks do not replace qualified educator review.
- No College Board endorsement or affiliation is claimed.
- Adaptive routing is an independent SATPilot Practice Adaptive Model, not the proprietary College Board model.

## PWA and platform

- Service-worker caching is best-effort; first visit requires network access.
- A previously visited resource may be cached, but complete offline coverage is not guaranteed.
- Capacitor configuration exists; native Android/iOS projects and builds are not included in this archive.

## Milestone 8 CI and release limitations

- The archive has no genuine `package-lock.json`. The manual GitHub Actions bootstrap job is provided to generate one on a network-enabled GitHub-hosted runner. A human must review and commit the uploaded artifact.
- The Android workflow creates a genuine package-lock.json on its hosted runner if the repository does not yet contain one, then installs with npm ci. It uploads the generated lockfile separately for manual commit; no lockfile is included in this source archive.
- The workflow has been authored but has not been observed executing on GitHub. No CI URL or successful run is claimed.
- Vitest source inventory is 34 cases; Playwright source inventory is 4 existing user-flow tests plus 7 viewport smoke tests. None have executed in this workspace.
- The additional requested flows for independent RW/Math practice, answer/explanation behavior, mistake review, vocabulary review, import/export, reset, and profile persistence are not yet covered by dedicated E2E assertions.
- Responsive tests check horizontal overflow and uncaught page errors only; manual visual review of all specified component types remains required.
- Lighthouse and npm audit are configured in CI but have no results until a successful workflow run.
- The GitHub Pages `/SAT/` project path remains unverified. `next.config.ts` currently does not define `basePath: '/SAT'`; no unreviewed path change has been made.
- CI uploads build output but never deploys or changes the public website.
