# SATPilot Android APK

This source package includes a GitHub Actions workflow that builds a debug APK on a GitHub-hosted Android build runner.

## Build the APK

1. Upload/extract the contents of this project into a GitHub repository (the project files must be at the repository root).
2. Open the repository's **Actions** tab.
3. Select **Build SATPilot Android APK**.
4. Select **Run workflow**.
5. Wait for the `build-apk` job to finish successfully.
6. Open that workflow run, scroll to **Artifacts**, and download **SATPilot-Android-APK**.
7. Extract the downloaded artifact ZIP. The APK inside is `app-debug.apk`.

The workflow builds the static Next.js app, packages it with Capacitor, and runs Android Gradle `assembleDebug`. It does not publish the website or create a Play Store release. A debug APK is suitable for personal testing, not Play Store distribution.

## Important

- The first run installs dependencies from the official npm registry and may take several minutes.
- The workflow requires GitHub Actions to be enabled for the repository.
- If the build fails, open the failed workflow run and inspect the failing step's log. Do not treat the source ZIP as an APK.
- Student progress is stored locally on the device. There is no cloud sync or secure account system.
