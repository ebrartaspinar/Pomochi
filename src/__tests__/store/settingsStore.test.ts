import { useSettingsStore } from '../../store/settingsStore';

const defaultSettings = {
  pomodoroDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  currentTheme: 'default' as const,
  selectedPet: 'cat' as const,
  selectedWallpaper: 'none' as const,
  soundEnabled: true,
  volume: 0.7,
  autoStart: false,
  transparencyEnabled: false,
  animationsEnabled: true,
};

beforeEach(() => {
  localStorage.clear();
  useSettingsStore.setState(defaultSettings);
});

describe('settingsStore', () => {
  describe('default values', () => {
    it('has correct default pomodoro duration', () => {
      expect(useSettingsStore.getState().pomodoroDuration).toBe(25);
    });

    it('has correct default short break duration', () => {
      expect(useSettingsStore.getState().shortBreakDuration).toBe(5);
    });

    it('has correct default long break duration', () => {
      expect(useSettingsStore.getState().longBreakDuration).toBe(15);
    });

    it('has correct default long break interval', () => {
      expect(useSettingsStore.getState().longBreakInterval).toBe(4);
    });

    it('has correct default theme', () => {
      expect(useSettingsStore.getState().currentTheme).toBe('default');
    });

    it('has correct default pet', () => {
      expect(useSettingsStore.getState().selectedPet).toBe('cat');
    });
  });

  describe('duration setters with clamping', () => {
    it('clamps pomodoro duration to max 60', () => {
      useSettingsStore.getState().setPomodoroDuration(100);
      expect(useSettingsStore.getState().pomodoroDuration).toBe(60);
    });

    it('clamps pomodoro duration to min 1', () => {
      useSettingsStore.getState().setPomodoroDuration(0);
      expect(useSettingsStore.getState().pomodoroDuration).toBe(1);
    });

    it('sets valid pomodoro duration', () => {
      useSettingsStore.getState().setPomodoroDuration(30);
      expect(useSettingsStore.getState().pomodoroDuration).toBe(30);
    });

    it('clamps short break duration to max 30', () => {
      useSettingsStore.getState().setShortBreakDuration(50);
      expect(useSettingsStore.getState().shortBreakDuration).toBe(30);
    });

    it('clamps long break duration to max 60', () => {
      useSettingsStore.getState().setLongBreakDuration(100);
      expect(useSettingsStore.getState().longBreakDuration).toBe(60);
    });

    it('clamps long break interval to max 10', () => {
      useSettingsStore.getState().setLongBreakInterval(20);
      expect(useSettingsStore.getState().longBreakInterval).toBe(10);
    });

    it('clamps long break interval to min 1', () => {
      useSettingsStore.getState().setLongBreakInterval(0);
      expect(useSettingsStore.getState().longBreakInterval).toBe(1);
    });
  });

  describe('theme', () => {
    it('sets theme', () => {
      useSettingsStore.getState().setTheme('ocean');
      expect(useSettingsStore.getState().currentTheme).toBe('ocean');
    });

    it('applies theme to document', () => {
      useSettingsStore.getState().setTheme('sunset');
      expect(document.documentElement.getAttribute('data-theme')).toBe('sunset');
    });
  });

  describe('volume', () => {
    it('sets valid volume', () => {
      useSettingsStore.getState().setVolume(0.5);
      expect(useSettingsStore.getState().volume).toBe(0.5);
    });

    it('clamps volume above 1 to 1', () => {
      useSettingsStore.getState().setVolume(1.5);
      expect(useSettingsStore.getState().volume).toBe(1);
    });

    it('clamps negative volume to 0', () => {
      useSettingsStore.getState().setVolume(-0.5);
      expect(useSettingsStore.getState().volume).toBe(0);
    });
  });

  describe('boolean toggles', () => {
    it('toggles sound', () => {
      useSettingsStore.getState().setSoundEnabled(false);
      expect(useSettingsStore.getState().soundEnabled).toBe(false);
    });

    it('toggles auto-start', () => {
      useSettingsStore.getState().setAutoStart(true);
      expect(useSettingsStore.getState().autoStart).toBe(true);
    });

    it('toggles transparency', () => {
      useSettingsStore.getState().setTransparencyEnabled(true);
      expect(useSettingsStore.getState().transparencyEnabled).toBe(true);
    });

    it('toggles animations', () => {
      useSettingsStore.getState().setAnimationsEnabled(false);
      expect(useSettingsStore.getState().animationsEnabled).toBe(false);
    });
  });

  describe('pet and wallpaper', () => {
    it('sets pet', () => {
      useSettingsStore.getState().setPet('dog');
      expect(useSettingsStore.getState().selectedPet).toBe('dog');
    });

    it('sets wallpaper', () => {
      useSettingsStore.getState().setWallpaper('forest');
      expect(useSettingsStore.getState().selectedWallpaper).toBe('forest');
    });
  });
});
