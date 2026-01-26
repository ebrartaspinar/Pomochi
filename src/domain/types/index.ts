// Session Types
export type SessionType = 'pomodoro' | 'shortBreak' | 'longBreak';

// Pet Types
export type PetType = 'cat' | 'dog' | 'bird' | 'bunny' | 'hamster' | 'fox' | 'blackCat' | 'none';

// Theme Types
export type ThemeType = 'default' | 'sunset' | 'forest' | 'ocean' | 'night' | 'sakura' | 'lavender' | 'mint' | 'peach' | 'gothic';

// Wallpaper Types
export type WallpaperType = 'none' | 'forest' | 'mountains' | 'beach' | 'space' | 'cozyRoom' | 'garden' | 'rain';

// Timer State Interface
export interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  sessionType: SessionType;
  completedPomodoros: number;
  totalPomodoros: number;
  goalCelebrated: boolean; // True when long break cycle completed, triggers celebration
  endTime: number | null; // Wall-clock timestamp when timer should end (ms)
}

// Timer Actions Interface
export interface TimerActions {
  start: () => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
  setSessionType: (type: SessionType) => void;
  completeSession: () => void;
  setTimeRemaining: (time: number) => void;
  setTotalPomodoros: (count: number) => void;
  markGoalCelebrated: () => void;
  dismissCelebration: () => void;
}

// Settings State Interface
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
  transparencyEnabled: boolean;
  animationsEnabled: boolean;
}

// Settings Actions Interface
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
  setTransparencyEnabled: (enabled: boolean) => void;
  setAnimationsEnabled: (enabled: boolean) => void;
}

// Config Interfaces
export interface ThemeConfig {
  id: ThemeType;
  name: string;
  emoji: string;
}

export interface PetConfig {
  id: PetType;
  name: string;
  emoji: string;
}

export interface WallpaperConfig {
  id: WallpaperType;
  name: string;
  emoji: string;
}

export interface SessionConfig {
  type: SessionType;
  label: string;
}

// Task Types
export type { Task, TasksState, TasksActions } from './task';
