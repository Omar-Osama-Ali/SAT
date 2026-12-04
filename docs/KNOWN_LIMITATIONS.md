# SATPilot — Known Limitations at Milestone 5

1. **Dependency installation and lockfile:** npm registry DNS resolution fails with `EAI_AGAIN`. npm cache is empty. No lockfile exists in the supplied candidate or earlier milestone archives. `npm install`, offline lockfile generation, and clean `npm ci` remain blocked.
2. **Full application validation:** Next.js, React types, Capacitor, ESLint, Vitest, and Playwright packages are not installed. Full TypeScript, lint, unit test, E2E, and Next.js production build results are unknown/blocked.
3. **Browser validation:** Chromium is installed, but the Playwright runner and running SATPilot build are unavailable. No app journey or viewport matrix was tested.
4. **Offline behavior:** Service-worker source and syntax were inspected, but installation, cache updates, offline navigation, offline practice, and local recovery were not tested in a browser. Treat offline support as best-effort, not verified complete.
5. **Accessibility:** Focus-visible styling, reduced-motion handling, and preference controls exist in source. Keyboard-only, screen-reader, contrast, zoom, and assistive-technology checks were not performed.
6. **Performance:** No Lighthouse or equivalent performance audit was run. No scores, load-time measurements, or bundle metrics are available.
7. **Dependency security:** npm audit could not run because there is no lockfile; registry access is unavailable. Vulnerability counts are unknown, not zero.
8. **Educational content:** 500 items pass structural and canonical-answer checks, but all remain `humanReviewStatus: 'not-reviewed'`. A qualified SAT educator must review passage quality, rationale, skill alignment, difficulty, and ambiguity.
9. **Authentication:** Local demo identity is not secure authentication. Do not use real passwords or sensitive credentials.
10. **Data privacy/durability:** Student progress is local and unencrypted. Browser storage may be cleared, unavailable, quota-limited, or evicted. No cloud backup or cross-device sync exists.
11. **Adaptive model:** SATPilot's threshold-based practice routing is an independent heuristic, not College Board's proprietary algorithm, test delivery, or score conversion.
12. **Native builds:** Capacitor configuration and source icons/splash assets exist. No Android/iOS project is present, SDK toolchains were unavailable, and no APK/AAB/iOS archive was generated.
13. **Production preview:** The Node static server passed a temporary fixture smoke test only. No real Next.js static export was generated or previewed.
