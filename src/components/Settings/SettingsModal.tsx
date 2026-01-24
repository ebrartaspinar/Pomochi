import { useEffect, useRef, useState } from 'react';
import { useSettingsStore } from '../../store/settingsStore';
import { THEMES, PETS, WALLPAPERS } from '../../types';
import type { ThemeType, PetType, WallpaperType } from '../../types';
import styles from './SettingsModal.module.css';

// Click sound - preload for instant playback
const clickAudio = new Audio('/sounds/click-1-94229.mp3');
clickAudio.preload = 'auto';
clickAudio.volume = 0.5;
clickAudio.load();

function playClickSound() {
  const sound = clickAudio.cloneNode() as HTMLAudioElement;
  sound.volume = 0.5;
  sound.play().catch(() => {});
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  const {
    pomodoroDuration,
    shortBreakDuration,
    longBreakDuration,
    longBreakInterval,
    currentTheme,
    selectedPet,
    selectedWallpaper,
    soundEnabled,
    autoStart,
    setPomodoroDuration,
    setShortBreakDuration,
    setLongBreakDuration,
    setLongBreakInterval,
    setTheme,
    setPet,
    setWallpaper,
    setSoundEnabled,
    setAutoStart,
  } = useSettingsStore();

  // Local state for input values (allows empty while typing)
  const [pomodoroInput, setPomodoroInput] = useState(String(pomodoroDuration));
  const [shortBreakInput, setShortBreakInput] = useState(String(shortBreakDuration));
  const [longBreakInput, setLongBreakInput] = useState(String(longBreakDuration));
  const [intervalInput, setIntervalInput] = useState(String(longBreakInterval));

  // Sync local state when modal opens
  useEffect(() => {
    if (isOpen) {
      setPomodoroInput(String(pomodoroDuration));
      setShortBreakInput(String(shortBreakDuration));
      setLongBreakInput(String(longBreakDuration));
      setIntervalInput(String(longBreakInterval));
    }
  }, [isOpen, pomodoroDuration, shortBreakDuration, longBreakDuration, longBreakInterval]);

  // Commit value to store on blur, with validation
  const handleBlur = (
    value: string,
    setter: (n: number) => void,
    setInput: (s: string) => void,
    defaultValue: number
  ) => {
    const num = parseInt(value, 10);
    if (isNaN(num) || num < 1) {
      setter(defaultValue);
      setInput(String(defaultValue));
    } else {
      setter(num);
    }
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.modal} ref={modalRef} role="dialog" aria-modal="true">
        <div className={styles.header}>
          <h2 className={styles.title}>Settings</h2>
          <button className={styles.closeButton} onClick={onClose} aria-label="Close settings">
            X
          </button>
        </div>

        <div className={styles.content}>
          {/* Timer Settings */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Timer (minutes)</h3>
            <div className={styles.timerGrid}>
              <div className={styles.inputGroup}>
                <label htmlFor="pomodoro">Pomodoro</label>
                <input
                  type="number"
                  id="pomodoro"
                  min="1"
                  max="60"
                  value={pomodoroInput}
                  onChange={(e) => setPomodoroInput(e.target.value)}
                  onBlur={() => handleBlur(pomodoroInput, setPomodoroDuration, setPomodoroInput, 25)}
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="shortBreak">Short Break</label>
                <input
                  type="number"
                  id="shortBreak"
                  min="1"
                  max="30"
                  value={shortBreakInput}
                  onChange={(e) => setShortBreakInput(e.target.value)}
                  onBlur={() => handleBlur(shortBreakInput, setShortBreakDuration, setShortBreakInput, 5)}
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="longBreak">Long Break</label>
                <input
                  type="number"
                  id="longBreak"
                  min="1"
                  max="60"
                  value={longBreakInput}
                  onChange={(e) => setLongBreakInput(e.target.value)}
                  onBlur={() => handleBlur(longBreakInput, setLongBreakDuration, setLongBreakInput, 15)}
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="interval">Long Break After</label>
                <input
                  type="number"
                  id="interval"
                  min="1"
                  max="10"
                  value={intervalInput}
                  onChange={(e) => setIntervalInput(e.target.value)}
                  onBlur={() => handleBlur(intervalInput, setLongBreakInterval, setIntervalInput, 4)}
                />
              </div>
            </div>
          </section>

          {/* Theme Settings */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Theme</h3>
            <div className={styles.themeGrid}>
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  className={`${styles.themeButton} ${currentTheme === theme.id ? styles.active : ''}`}
                  onClick={() => setTheme(theme.id as ThemeType)}
                >
                  <span className={styles.themeEmoji}>{theme.emoji}</span>
                  <span className={styles.themeName}>{theme.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Wallpaper Settings */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Wallpaper</h3>
            <div className={styles.wallpaperGrid}>
              {WALLPAPERS.map((wallpaper) => (
                <button
                  key={wallpaper.id}
                  className={`${styles.wallpaperButton} ${selectedWallpaper === wallpaper.id ? styles.active : ''}`}
                  onClick={() => setWallpaper(wallpaper.id as WallpaperType)}
                >
                  <span className={styles.wallpaperEmoji}>{wallpaper.emoji}</span>
                  <span className={styles.wallpaperName}>{wallpaper.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Pet Settings */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Pet Companion</h3>
            <div className={styles.petGrid}>
              {PETS.map((pet) => (
                <button
                  key={pet.id}
                  className={`${styles.petButton} ${selectedPet === pet.id ? styles.active : ''}`}
                  onClick={() => setPet(pet.id as PetType)}
                >
                  <span className={styles.petIcon}>{pet.emoji}</span>
                  <span className={styles.petName}>{pet.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Sound Settings */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Sound</h3>
            <label className={styles.toggle}>
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => {
                  const newValue = e.target.checked;
                  setSoundEnabled(newValue);
                  if (newValue) {
                    playClickSound();
                  }
                }}
              />
              <span className={styles.toggleSlider}></span>
              <span className={styles.toggleLabel}>
                {soundEnabled ? 'Sound On' : 'Sound Off'}
              </span>
            </label>
          </section>

          {/* Auto-Start Settings */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Auto-Start</h3>
            <label className={styles.toggle}>
              <input
                type="checkbox"
                checked={autoStart}
                onChange={(e) => {
                  setAutoStart(e.target.checked);
                  if (soundEnabled) {
                    playClickSound();
                  }
                }}
              />
              <span className={styles.toggleSlider}></span>
              <span className={styles.toggleLabel}>
                {autoStart ? 'Auto-Start On' : 'Auto-Start Off'}
              </span>
            </label>
          </section>
        </div>
      </div>
    </div>
  );
}
