import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pomochi.app',
  appName: 'Pomochi',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor',
    allowNavigation: ['*'],
  },
  loggingBehavior: 'debug',
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_tomato',
      iconColor: '#E8A59A',
      sound: 'timer_end.wav',
    },
    SplashScreen: {
      launchShowDuration: 0,
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#FFF8F0',
    },
  },
};

export default config;
