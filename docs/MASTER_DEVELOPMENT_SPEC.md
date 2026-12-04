# SATPilot — Frontend-only Master Specification

## Governing scope

This specification follows the latest SATPilot brief: **frontend only**. Do not create or connect a backend, database, external authentication, AI API, paid API, or server infrastructure. All demonstration behavior uses local data and browser storage.

## Brand
- Name: SATPilot
- Tagline: Your Path to SAT Success.
- Identity: premium, clear, academic EdTech; navy, electric blue, cyan accents, light/dark themes.

## Product surface
- Public website: Home, Features, Practice, Study Plans, About, FAQ, Contact, Login, Sign Up.
- Student experience: overview, practice, practice-test entry, planner, vocabulary, tutor demonstration, analytics, mistake review, profile.
- Local demonstration administration/content management may be added, but must not imply secure multi-user authorization.

## Technology
- Next.js, React, TypeScript, CSS/Tailwind, local JSON/TypeScript content.
- localStorage for small state; IndexedDB when content size warrants it.
- PWA manifest/service worker where browser support permits.
- Capacitor configuration for Android/iOS packaging.
- KaTeX and Recharts can be added when question math and chart visualizations are implemented.

## Strict exclusions
No Supabase, Firebase, SQL/NoSQL database, backend APIs, external auth, AI API, payment provider, paid key-based services, or runtime dependency on an external SAT question API.

## Cross-platform principles
- Mobile-first responsive layouts for Android phones/tablets, iPhones/iPads, and desktop browsers.
- Safe-area support, touch-sized controls, mobile navigation, readable math, no horizontal overflow.
- PWA install guidance must be platform-aware: Android browser install when available; iOS Safari Share → Add to Home Screen.
- Capacitor uses a shared web codebase. Native project generation and real device validation are separate build/release steps.

## Data and offline behavior
- Demo profile, practice attempts, planner tasks, vocabulary state, saved questions, mistake reviews, achievements, and preferences remain on the current device/browser.
- Offline availability depends on assets already cached and browser storage limits.
- No cross-device synchronization or cloud backup exists in this frontend-only scope.
- Do not imply offline AI or remote services.

## Educational integrity
- Use original sample questions or properly licensed material.
- Keep source/license metadata when importing content in a future permitted workflow.
- Do not copy official College Board questions or proprietary brand assets.
- Label demo scores as unofficial estimates.
- Do not claim to reproduce proprietary SAT scoring or adaptive routing.

## Completion criteria
Every visible control should work or be explicitly marked unavailable. Persist local state, validate forms, support refresh/recovery for active sessions, provide loading/empty/error states, and test mobile widths and keyboard behavior. Clearly label all prototype-only features.
