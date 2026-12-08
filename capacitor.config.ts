import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ragibbasar.hscultimateos',
  appName: 'HSC Ultimate OS',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    allowNavigation: [
      'applied-argon-bq7xb.firebaseapp.com',
      '*.firebaseapp.com',
      '*.googleapis.com',
      'accounts.google.com',
      'hsc-os.ai.studio',
    ],
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: '#09090b',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#09090b',
    },
  },
};

export default config;
