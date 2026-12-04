# SATPilot — Milestone 7 Security Report

## Dependency audit

Command: `npm audit --no-fix`  
Result: **BLOCKED** — exit 1, `ENOLOCK` because no lockfile exists. Registry DNS also fails with `EAI_AGAIN`. Vulnerability counts by severity are **unknown**, not zero. No package upgrades were performed.

## Source and architecture review

- Frontend-only architecture retained; no backend, database, cloud authentication, sync, tracking, or external AI service introduced.
- Local demo authentication is not secure authentication and must not be used for real credentials.
- Student data is stored in browser storage, is not encrypted, and is accessible to code executing in the same origin. It may be cleared or evicted.
- JSON import uses parsing, schema/data validation, and a 10 MB limit in the existing storage module. The browser file-input journey was not tested.
- Export writes a local JSON backup; import/reset UI flows were not browser-tested.
- The calculator uses a dedicated expression parser rather than JavaScript `eval()` or `new Function()`.
- No application source changes were made in Milestone 7; no new vulnerability was reproduced.

## Remaining risks

1. Dependency vulnerability status is unknown until a real lockfile and `npm audit` run are available.
2. Local browser data is not encrypted or synchronized.
3. Demo profile behavior is not a security boundary.
4. Browser UI import/export and destructive-action flows need E2E verification.
5. This review is not a penetration test or formal security assessment.
