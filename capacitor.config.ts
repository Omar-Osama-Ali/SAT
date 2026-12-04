import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.satpilot.app',
  appName: 'SATPilot',
  webDir: 'out',
  bundledWebRuntime: false,
  plugins: { SplashScreen: { launchShowDuration: 1200, backgroundColor: '#111827' }, StatusBar: { overlaysWebView: false, backgroundColor: '#111827' }, Keyboard: { resize: 'body' } }
};
export default config;
