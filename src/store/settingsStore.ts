import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SettingsState, SettingsActions, ThemeType, PetType, WallpaperType } from '../domain/types';
import { themeService } from '../application/services';
import { clampDuration, validateVolume } from '../domain/utils/validation';
import { DURATION_LIMITS, DEFAULT_DURATIONS } from '../domain/constants/sessions';
import { DEFAULT_PET } from '../domain/constants/pets';
import { DEFAULT_WALLPAPER } from '../domain/constants/wallpapers';
import { DEFAULT_THEME } from '../domain/constants/themes';

const DEFAULT_SETTINGS: SettingsState = {
  pomodoroDuration: DEFAULT_DURATIONS.pomodoro,
  shortBreakDuration: DEFAULT_DURATIONS.shortBreak,
  longBreakDuration: DEFAULT_DURATIONS.longBreak,
  longBreakInterval: DEFAULT_DURATIONS.longBreakInterval,
  currentTheme: DEFAULT_THEME,
  selectedPet: DEFAULT_PET,
  selectedWallpaper: DEFAULT_WALLPAPER,
  soundEnabled: true,
  volume: 0.7,
  autoStart: false,
  transparencyEnabled: false,
  animationsEnabled: true,
};

export const useSettingsStore = create<SettingsState & SettingsActions>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,

      setPomodoroDuration: (duration: number) =>
        set({ pomodoroDuration: clampDuration(duration, DURATION_LIMITS.pomodoro.min, DURATION_LIMITS.pomodoro.max) }),

      setShortBreakDuration: (duration: number) =>
        set({ shortBreakDuration: clampDuration(duration, DURATION_LIMITS.shortBreak.min, DURATION_LIMITS.shortBreak.max) }),

      setLongBreakDuration: (duration: number) =>
        set({ longBreakDuration: clampDuration(duration, DURATION_LIMITS.longBreak.min, DURATION_LIMITS.longBreak.max) }),

      setLongBreakInterval: (interval: number) =>
        set({ longBreakInterval: clampDuration(interval, DURATION_LIMITS.interval.min, DURATION_LIMITS.interval.max) }),

      setTheme: (theme: ThemeType) => {
        themeService.applyTheme(theme);
        set({ currentTheme: theme });
      },

      setPet: (pet: PetType) => set({ selectedPet: pet }),

      setWallpaper: (wallpaper: WallpaperType) => set({ selectedWallpaper: wallpaper }),

      setSoundEnabled: (enabled: boolean) => set({ soundEnabled: enabled }),

      setVolume: (volume: number) => set({ volume: validateVolume(volume) }),

      setAutoStart: (enabled: boolean) => set({ autoStart: enabled }),

      setTransparencyEnabled: (enabled: boolean) => set({ transparencyEnabled: enabled }),

      setAnimationsEnabled: (enabled: boolean) => set({ animationsEnabled: enabled }),
    }),
    {
      name: 'poomo-settings',
      onRehydrateStorage: () => (state) => {
        if (state?.currentTheme) {
          themeService.applyTheme(state.currentTheme);
        }
      },
    }
  )
);
