import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SettingsState, SettingsActions, ThemeType, PetType, WallpaperType } from '../types';

const DEFAULT_SETTINGS: SettingsState = {
  pomodoroDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  currentTheme: 'default',
  selectedPet: 'cat',
  selectedWallpaper: 'none',
  soundEnabled: true,
  volume: 0.7,
  autoStart: false,
};

export const useSettingsStore = create<SettingsState & SettingsActions>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,

      setPomodoroDuration: (duration: number) =>
        set({ pomodoroDuration: Math.max(1, Math.min(60, duration)) }),

      setShortBreakDuration: (duration: number) =>
        set({ shortBreakDuration: Math.max(1, Math.min(30, duration)) }),

      setLongBreakDuration: (duration: number) =>
        set({ longBreakDuration: Math.max(1, Math.min(60, duration)) }),

      setLongBreakInterval: (interval: number) =>
        set({ longBreakInterval: Math.max(1, Math.min(10, interval)) }),

      setTheme: (theme: ThemeType) => {
        document.documentElement.setAttribute('data-theme', theme === 'default' ? '' : theme);
        set({ currentTheme: theme });
      },

      setPet: (pet: PetType) => set({ selectedPet: pet }),

      setWallpaper: (wallpaper: WallpaperType) => set({ selectedWallpaper: wallpaper }),

      setSoundEnabled: (enabled: boolean) => set({ soundEnabled: enabled }),

      setVolume: (volume: number) => set({ volume: Math.max(0, Math.min(1, volume)) }),

      setAutoStart: (enabled: boolean) => set({ autoStart: enabled }),
    }),
    {
      name: 'poomo-settings',
      onRehydrateStorage: () => (state) => {
        if (state?.currentTheme && state.currentTheme !== 'default') {
          document.documentElement.setAttribute('data-theme', state.currentTheme);
        }
      },
    }
  )
);
