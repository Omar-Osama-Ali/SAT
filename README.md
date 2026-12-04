# SATPilot — Android APK build package

SATPilot is the existing frontend-only Digital SAT preparation application. This package preserves the supplied Next.js/React application, SATPilot content, styling, local storage model, PWA files, tests, and Capacitor configuration.

## Build Android APK with GitHub Actions

1. Extract `SATPilot-GitHub-Upload.zip` on Windows.
2. Upload **all extracted contents**, including the hidden `.github` folder, to the `main` branch of your GitHub repository.
3. Confirm `.github/workflows/build-android.yml` exists in the repository.
4. Open the repository's **Actions** tab and select **Build SATPilot Android APK**.
5. A push to `main` starts it automatically. You can also use **Run workflow** for a manual run.
6. Wait for a green **Success** result.
7. Download the `SATPilot-Android-APK` artifact and extract that downloaded ZIP.
8. Install the extracted `app-debug.apk` on your Android phone.

See [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md) for Windows upload and Android installation steps.

## Android configuration

- App name: `SATPilot`
- Application ID: `com.satpilot.app`
- Capacitor web directory: `out`
- Android output: `android/app/build/outputs/apk/debug/app-debug.apk`
- Artifact name: `SATPilot-Android-APK`
- Build: debug APK; no automatic deployment or Play Store publishing.

## Dependency installation and lockfile

The supplied source did not include a `package-lock.json`. The workflow handles this safely: if a lockfile exists it runs `npm ci`; otherwise it generates a genuine lockfile on the GitHub-hosted runner from the declared `package.json`, then runs `npm ci`. It uploads that generated lockfile separately as `SATPilot-package-lock` so it can be committed to the repository for deterministic future builds. No lockfile has been fabricated in this archive.

## Preserved project boundaries

- Frontend-only; no backend, database, cloud authentication, Firebase, Supabase, paid APIs, or external AI services.
- Student data remains local to the device/browser; no cross-device sync is added.
- The existing question bank and its `not-reviewed` human review status are preserved.
- Adaptive practice remains SATPilot's independent practice model, not College Board proprietary routing or scoring.

## Validation status

The source package, workflow paths, Capacitor app ID/name/web directory, Gradle command, APK output path, and artifact path have been inspected. The workflow has **not** been executed on GitHub from this preparation environment. Therefore no APK, successful Android build, emulator/device installation, or runtime verification is claimed. The first successful GitHub Actions run is the required build evidence.
