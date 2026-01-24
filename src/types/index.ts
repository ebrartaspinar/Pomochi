// Re-export all types and constants from domain for backward compatibility
export type {
  SessionType,
  PetType,
  ThemeType,
  WallpaperType,
  TimerState,
  TimerActions,
  SettingsState,
  SettingsActions,
  ThemeConfig as Theme,
  PetConfig,
  WallpaperConfig,
  SessionConfig,
} from '../domain/types';

export { THEMES } from '../domain/constants/themes';
export { PETS } from '../domain/constants/pets';
export { WALLPAPERS } from '../domain/constants/wallpapers';
