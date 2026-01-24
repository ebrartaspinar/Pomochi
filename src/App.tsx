import { useState, useCallback } from 'react';
import { TimerDisplay, TimerControls } from './components/Timer';
import { SessionTabs } from './components/SessionTabs';
import { ProgressIndicator } from './components/ProgressIndicator';
import { Pet } from './components/Pet';
import { SettingsModal } from './components/Settings';
import { Wallpaper } from './components/Wallpaper';
import { useTimer } from './hooks/useTimer';
import { useTimerStore } from './store/timerStore';
import { useSettingsStore } from './store/settingsStore';
import styles from './App.module.css';

// Click sound - preload for instant playback
const clickAudio = new Audio('/sounds/click-1-94229.mp3');
clickAudio.preload = 'auto';
clickAudio.volume = 0.5;
clickAudio.load();

function playClickSound() {
  // Clone the audio for overlapping plays and zero delay
  const sound = clickAudio.cloneNode() as HTMLAudioElement;
  sound.volume = 0.5;
  sound.play().catch(() => {});
}

function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const sessionType = useTimerStore((state) => state.sessionType);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);

  // Initialize timer hook (handles intervals and notifications)
  useTimer();

  const handleButtonClick = useCallback(() => {
    if (soundEnabled) {
      playClickSound();
    }
  }, [soundEnabled]);

  return (
    <div className={`${styles.app} ${styles[sessionType]}`}>
      <Wallpaper />

      <header className={styles.header}>
        <h1 className={styles.logo}>
          <span className={styles.logoP}>P</span>
          <span className={styles.logoO}>o</span>
          <span className={styles.logoO2}>o</span>
          <span className={styles.logoM}>m</span>
          <span className={styles.logoO3}>o</span>
        </h1>
        <button
          className={styles.settingsButton}
          onClick={() => {
            handleButtonClick();
            setIsSettingsOpen(true);
          }}
          aria-label="Open settings"
        >
          <SettingsIcon />
        </button>
      </header>

      <main className={styles.main}>
        <div className={styles.timerCard}>
          <SessionTabs onTabClick={handleButtonClick} />
          <TimerDisplay />
          <TimerControls onButtonClick={handleButtonClick} />
          <ProgressIndicator />
        </div>

        <Pet />
      </main>

      <footer className={styles.footer}>
        <p>Stay focused, stay cozy</p>
      </footer>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
}

function SettingsIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

export default App;
