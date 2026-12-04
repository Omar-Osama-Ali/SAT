# SATPilot — Milestone 8 Build Report

**Status: NOT BUILT in this workspace.**

## Intended build

- Command: `npm run build`
- Framework: Next.js 15 static export
- Configuration: `next.config.ts` sets `output: 'export'` and `images.unoptimized: true`.
- Expected output: `out/`
- Preview: `npm run preview` serves `out/` using `scripts/serve.mjs`; it is not `next start`.

## CI checks configured

After dependencies and tests pass, workflow executes `npm run build` and checks for:

- `out/index.html`
- `out/404.html`
- `out/manifest.webmanifest`
- `out/sw.js`

It also records an output file inventory and uploads `out/` as part of the CI artifact. A Lighthouse CLI 12.8.2 browser audit is configured against the local static preview.

## Actual results

| Check | Result |
|---|---|
| `npm run build` | NOT RUN |
| Next.js production build | NOT VERIFIED |
| Static export generated | NO OUTPUT AVAILABLE |
| Output directory inspection | NOT RUN |
| Route/asset availability | NOT TESTED |
| Lighthouse | NOT RUN; no score |
| Production artifact uploaded | NO |
| GitHub Pages deployment | NOT PERFORMED |

## Deployment path risk

The public project site is under `/SAT/`. Current `next.config.ts` does not set `basePath: '/SAT'`. Do not assume that a successful root-path export will work at `/SAT/`. Verify generated JS/CSS/image/manifest/service-worker URLs and direct refresh behavior in a deployment-equivalent preview before publishing. No path change was made without an executable build to validate it.
