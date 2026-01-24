export type SessionType = 'pomodoro' | 'shortBreak' | 'longBreak';

export type PetType = 'cat' | 'dog' | 'bird' | 'bunny' | 'hamster' | 'fox' | 'none';

export type ThemeType = 'default' | 'sunset' | 'forest' | 'ocean' | 'night' | 'sakura' | 'lavender' | 'mint' | 'peach';

export type WallpaperType = 'none' | 'forest' | 'mountains' | 'beach' | 'space' | 'cozyRoom' | 'garden' | 'rain';

export interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  sessionType: SessionType;
  completedPomodoros: number;
  totalPomodoros: number;
}

export interface TimerActions {
  start: () => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
  setSessionType: (type: SessionType) => void;
  completeSession: () => void;
  setTimeRemaining: (time: number) => void;
}

export interface SettingsState {
  pomodoroDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
  currentTheme: ThemeType;
  selectedPet: PetType;
  selectedWallpaper: WallpaperType;
  soundEnabled: boolean;
  volume: number;
  autoStart: boolean;
}

export interface SettingsActions {
  setPomodoroDuration: (duration: number) => void;
  setShortBreakDuration: (duration: number) => void;
  setLongBreakDuration: (duration: number) => void;
  setLongBreakInterval: (interval: number) => void;
  setTheme: (theme: ThemeType) => void;
  setPet: (pet: PetType) => void;
  setWallpaper: (wallpaper: WallpaperType) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setVolume: (volume: number) => void;
  setAutoStart: (enabled: boolean) => void;
}

export interface Theme {
  id: ThemeType;
  name: string;
  emoji: string;
}

export const THEMES: Theme[] = [
  { id: 'default', name: 'Cozy', emoji: '🏠' },
  { id: 'sunset', name: 'Sunset', emoji: '🌅' },
  { id: 'forest', name: 'Forest', emoji: '🌲' },
  { id: 'ocean', name: 'Ocean', emoji: '🌊' },
  { id: 'night', name: 'Night', emoji: '🌙' },
  { id: 'sakura', name: 'Sakura', emoji: '🌸' },
  { id: 'lavender', name: 'Lavender', emoji: '💜' },
  { id: 'mint', name: 'Mint', emoji: '🍃' },
  { id: 'peach', name: 'Peach', emoji: '🍑' },
];

export const PETS: { id: PetType; name: string; emoji: string }[] = [
  { id: 'none', name: 'None', emoji: '❌' },
  { id: 'cat', name: 'Cat', emoji: '🐱' },
  { id: 'dog', name: 'Dog', emoji: '🐕' },
  { id: 'bird', name: 'Bird', emoji: '🐦' },
  { id: 'bunny', name: 'Bunny', emoji: '🐰' },
  { id: 'hamster', name: 'Hamster', emoji: '🐹' },
  { id: 'fox', name: 'Fox', emoji: '🦊' },
];

export const WALLPAPERS: { id: WallpaperType; name: string; emoji: string }[] = [
  { id: 'none', name: 'None', emoji: '⬜' },
  { id: 'forest', name: 'Forest', emoji: '🌲' },
  { id: 'mountains', name: 'Mountains', emoji: '🏔️' },
  { id: 'beach', name: 'Beach', emoji: '🏖️' },
  { id: 'space', name: 'Space', emoji: '🌌' },
  { id: 'cozyRoom', name: 'Cozy Room', emoji: '🛋️' },
  { id: 'garden', name: 'Garden', emoji: '🌻' },
  { id: 'rain', name: 'Rainy', emoji: '🌧️' },
];

