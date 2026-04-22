import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.franciscoruiz.hypertrophyv2',
  appName: 'Hypertrophy V2',
  webDir: 'dist',
  server: {
    iosScheme: 'https'
  }
};

export default config;
