# SATPilot — GitHub Android APK Build Guide

This guide explains how to upload the project to GitHub, let GitHub build the Android application, and install the APK on your phone.

## Before you start

You need a GitHub account and access to the repository where SATPilot will be uploaded:

`https://github.com/Omar-Osama-Ali/SAT`

The workflow builds a **debug APK**. It does not publish the website or create a Play Store release.

## Step 1 — Extract the ZIP on Windows

1. Download `SATPilot-GitHub-Upload.zip` to your computer.
2. Open your **Downloads** folder in File Explorer.
3. Right-click the ZIP file.
4. Choose **Extract All…**.
5. Choose a folder you can find easily, such as `Documents\SATPilot`.
6. Click **Extract**.
7. Open the extracted folder. You should see files such as `package.json`, `README.md`, `app`, `lib`, `public`, and `.github` directly inside it.

Do not upload the ZIP file itself. Upload the extracted contents.

## Step 2 — Upload the project to GitHub

1. Open `https://github.com/Omar-Osama-Ali/SAT` and sign in.
2. Open the repository's **Code** tab.
3. If the repository already contains an older copy of this project, make sure you are comfortable replacing those files. Do not delete unrelated repository content.
4. Choose **Add file → Upload files**.
5. In File Explorer, open the extracted SATPilot folder.
6. Select all files and folders inside it, including hidden `.github` folder. On Windows, turn on **View → Show → Hidden items** if `.github` is not visible.
7. Drag the selected contents into GitHub's upload area. Keep the folders intact; do not upload only the files inside individual folders.
8. Wait for uploads to finish.
9. At the bottom, enter a message such as `Prepare SATPilot Android build` and choose **Commit changes** to the `main` branch.

If GitHub's browser upload does not accept a folder or hidden `.github` directory, use GitHub Desktop: clone the repository, copy the extracted project contents into the cloned folder, ensure `.github\workflows\build-android.yml` is present, then commit and push to `main`.

## Step 3 — Confirm the workflow file was uploaded

1. In the repository, open the **Code** tab.
2. Open `.github`, then `workflows`.
3. Confirm you can see `build-android.yml`.

The full path must be `.github/workflows/build-android.yml` (the leading dot is important).

## Step 4 — Open GitHub Actions

1. At the top of the repository, click **Actions**.
2. Find **Build SATPilot Android APK** in the workflow list.
3. If GitHub asks whether to enable workflows, choose the option to enable them.

## Step 5 — Run and wait for the build

- A push to the `main` branch starts the workflow automatically.
- To start it manually, open **Build SATPilot Android APK**, click **Run workflow**, select `main`, and click the green **Run workflow** button.
- Click the new run and watch its steps. Wait until the run shows a green check mark and **Success**.
- If it shows a red X or **Failure**, the APK was not successfully produced. Open the failed step and read the error; do not download an older artifact and assume it is from the failed run.

The first run can take several minutes because GitHub must download the Node, Java, Android, npm, and Gradle build dependencies.

## Step 6 — Download the APK artifact

1. Open the successful workflow run.
2. Scroll to the **Artifacts** section near the bottom.
3. Click **SATPilot-Android-APK** to download it.

GitHub downloads artifacts as a ZIP file. This downloaded ZIP is a container for the APK; it is not itself an Android installer.

## Step 7 — Extract and locate `app-debug.apk`

1. Find the downloaded `SATPilot-Android-APK.zip` (usually in Downloads).
2. Right-click it and choose **Extract All…**.
3. Open the extracted folder.
4. Locate `app-debug.apk`.

That `app-debug.apk` is the installable Android application package.

## Step 8 — Transfer and install on your Android phone

1. Transfer `app-debug.apk` to your phone using a USB cable, Google Drive, or another file-transfer method you trust.
2. On the phone, open the Files app and locate `app-debug.apk`.
3. Tap the APK file.
4. If Android asks, allow your file manager or browser to **Install unknown apps** for this installation.
5. Return to the APK and tap **Install**.
6. When installation finishes, tap **Open**.

Only install APKs you built yourself or obtained from a source you trust. Android menu wording differs by phone manufacturer and Android version.

## Important notes

- App name: **SATPilot**.
- Android application ID: `com.satpilot.app`.
- Build type: **Debug APK** (`app-debug.apk`).
- Student progress is stored locally on the device. This build does not add cloud synchronization or a backend.
- A debug APK is suitable for personal testing. It is not a signed Play Store release.
- The project ZIP and workflow have been prepared, but no GitHub Actions run or real APK build has been performed by the person preparing this archive. A green successful run is required before treating the APK as built.
- If the workflow also uploads `SATPilot-package-lock`, download that artifact and commit its `package-lock.json` to the repository. Future builds will then use deterministic `npm ci` directly.
