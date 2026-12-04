# SATPilot Android build and testing notes

## GitHub Android build

The beginner workflow is documented in `INSTALLATION_GUIDE.md`.

Workflow: `.github/workflows/build-android.yml` (`Build SATPilot Android APK`). It runs on pushes to `main` and manual dispatch. It uses GitHub-hosted Ubuntu, Node.js 22, Java 21, Android API 36/build tools, Capacitor, and Gradle. It builds the Next.js static export, generates the Android platform project if missing, synchronizes assets, runs `assembleDebug`, verifies the APK file, and uploads `SATPilot-Android-APK`.

## Dependency lockfile handling

The supplied archive does not contain a package lockfile. The workflow generates a real `package-lock.json` from the project's `package.json` on the GitHub-hosted runner when one is absent, then runs `npm ci`. It uploads the generated lockfile separately as `SATPilot-package-lock` so it can be downloaded and committed to the repository. Once committed, subsequent runs use `npm ci` without regenerating the lockfile.

## Local commands (optional)

With Node.js 22, Java 21, Android SDK API 36/build tools, and dependencies installed:

```bash
npm ci
npm run build
npx cap add android   # only if android/ does not exist
npx --yes --package @capacitor/assets@3.0.5 capacitor-assets generate --android
npx cap sync android
cd android
./gradlew assembleDebug
```

Expected APK: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Honest validation status

This archive has been inspected and its workflow/configuration paths checked. No dependency install, Next.js production build, Gradle build, GitHub Actions execution, emulator test, or physical-device installation was performed while preparing it. A green GitHub Actions run and successful installation test are still required before claiming the APK is verified.
