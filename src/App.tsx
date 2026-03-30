import { useState, memo } from 'react';
import { TimerDisplay, TimerControls } from './components/Timer';
import { SessionTabs } from './components/SessionTabs';
import { ProgressIndicator } from './components/ProgressIndicator';
import { Pet } from './components/Pet';
import { SettingsModal } from './components/Settings';
import { GoalCelebration } from './components/GoalCelebration';
import { Wallpaper } from './components/Wallpaper';
import { Tasks } from './components/Tasks';
import { useTimer, useAudio, useDocumentTitle } from './hooks';
import { useTimerStore } from './store/timerStore';
import { useSettingsStore } from './store/settingsStore';
import styles from './App.module.css';

function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const sessionType = useTimerStore((state) => state.sessionType);
  const goalCelebrated = useTimerStore((state) => state.goalCelebrated);
  const dismissCelebration = useTimerStore((state) => state.dismissCelebration);
  const transparencyEnabled = useSettingsStore((state) => state.transparencyEnabled);
  const animationsEnabled = useSettingsStore((state) => state.animationsEnabled);
  const { playClickSound } = useAudio();

  // Initialize timer hook (handles intervals and notifications)
  useTimer();

  // Update document title with timer
  useDocumentTitle();

  const handleButtonClick = () => {
    playClickSound();
  };

  return (
    <div
      className={`${styles.app} ${styles[sessionType]}`}
      data-transparency={transparencyEnabled ? 'true' : undefined}
      data-animations={animationsEnabled ? 'true' : 'false'}
    >
      <Wallpaper />

      <header className={styles.header}>
        <div className={styles.logoContainer}>
          <img src="/tomato.png" alt="Pomochi" className={styles.logoImage} />
          <h1 className={styles.logo}>
            <span className={styles.logoP}>P</span>
            <span className={styles.logoO}>o</span>
            <span className={styles.logoM}>m</span>
            <span className={styles.logoO2}>o</span>
            <span className={styles.logoC}>c</span>
            <span className={styles.logoH}>h</span>
            <span className={styles.logoI}>i</span>
          </h1>
        </div>
        <div className={styles.headerCenter}>
          <Pet />
        </div>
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
        <div className={styles.petMobile}>
          <Pet />
        </div>
        <div className={styles.timerCard}>
          <SessionTabs onTabClick={handleButtonClick} />
          <TimerDisplay />
          <TimerControls onButtonClick={handleButtonClick} />
          <ProgressIndicator />
        </div>
        <Tasks />
        <footer className={styles.footer}>
          <p>Stay focused, stay cozy</p>
        </footer>
      </main>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

      {goalCelebrated && (
        <GoalCelebration onClose={dismissCelebration} />
      )}
    </div>
  );
}

const SettingsIcon = memo(function SettingsIcon() {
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
});

export default App;
