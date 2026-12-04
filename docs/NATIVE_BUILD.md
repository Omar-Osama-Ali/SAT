# SATPilot native packaging readiness

## Current state

- Capacitor 8 is configured with app ID `com.satpilot.app` and app name `SATPilot`.
- The web build is a Next.js static export in `out/`.
- Android and iOS Capacitor packages are declared as dependencies.
- Source icon and splash artwork are supplied in `resources/`.
- Safe-area viewport support, local persistence, service-worker caching, status-bar and keyboard configuration are present.
- **Native platform projects, APK/AAB files, and an iOS archive have not been generated or tested in this environment.**

## Generate Android project

```bash
npm install
npm run build
npx cap add android       # run once if android/ does not exist
npx cap sync android
npx cap open android
```

Use Android Studio to select a signing configuration and build a debug APK or signed AAB. Test app resume, keyboard resize, offline launch, safe areas, and active-test recovery on a physical Android device.

## Generate iOS project (macOS required)

```bash
npm install
npm run build
npx cap add ios           # run once if ios/ does not exist
npx cap sync ios
npx cap open ios
```

Use Xcode on macOS to configure signing, bundle identifiers, launch screens, and deployment target. Test on simulator and physical iPhone. A native iOS build cannot be produced on Windows or Linux.

## App icons and splash artwork

`resources/icon.png` (1024×1024) and `resources/splash.png` (2732×2732) are source assets based on the existing SATPilot icon. To generate platform-specific icon/splash sets, install the Capacitor asset generator as a development tool and run its documented Android/iOS generation command. Review safe zones and adaptive-icon masks before release.

## Important release limitations

- SATPilot stores progress on the current device/browser. No cloud backup or cross-device synchronization exists.
- The service worker provides best-effort cache/offline support; it is not a guarantee that every first-visit route is available offline.
- Offline progress is saved locally; there is no background server synchronization.
- Practice accommodations are local display/timing demonstrations, not approved College Board accommodations.
- SATPilot's calculator and adaptive routing are independent practice tools, not official Bluebook functionality.
