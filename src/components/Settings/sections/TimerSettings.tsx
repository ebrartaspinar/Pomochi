import { memo, useState, useEffect } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { validateDuration } from '../../../domain/utils/validation';
import { DEFAULT_DURATIONS, DURATION_LIMITS } from '../../../domain/constants/sessions';
import styles from '../SettingsModal.module.css';

interface TimerSettingsProps {
  isOpen: boolean;
}

export const TimerSettings = memo(function TimerSettings({ isOpen }: TimerSettingsProps) {
  const {
    pomodoroDuration,
    shortBreakDuration,
    longBreakDuration,
    longBreakInterval,
    setPomodoroDuration,
    setShortBreakDuration,
    setLongBreakDuration,
    setLongBreakInterval,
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
    const validated = validateDuration(value, defaultValue);
    setter(validated);
    setInput(String(validated));
  };

  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>Timer (minutes)</h3>
      <div className={styles.timerGrid}>
        <div className={styles.inputGroup}>
          <label htmlFor="pomodoro">Pomodoro</label>
          <input
            type="number"
            id="pomodoro"
            min={DURATION_LIMITS.pomodoro.min}
            max={DURATION_LIMITS.pomodoro.max}
            value={pomodoroInput}
            onChange={(e) => setPomodoroInput(e.target.value)}
            onBlur={() => handleBlur(pomodoroInput, setPomodoroDuration, setPomodoroInput, DEFAULT_DURATIONS.pomodoro)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="shortBreak">Short Break</label>
          <input
            type="number"
            id="shortBreak"
            min={DURATION_LIMITS.shortBreak.min}
            max={DURATION_LIMITS.shortBreak.max}
            value={shortBreakInput}
            onChange={(e) => setShortBreakInput(e.target.value)}
            onBlur={() => handleBlur(shortBreakInput, setShortBreakDuration, setShortBreakInput, DEFAULT_DURATIONS.shortBreak)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="longBreak">Long Break</label>
          <input
            type="number"
            id="longBreak"
            min={DURATION_LIMITS.longBreak.min}
            max={DURATION_LIMITS.longBreak.max}
            value={longBreakInput}
            onChange={(e) => setLongBreakInput(e.target.value)}
            onBlur={() => handleBlur(longBreakInput, setLongBreakDuration, setLongBreakInput, DEFAULT_DURATIONS.longBreak)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="interval">Long Break After</label>
          <input
            type="number"
            id="interval"
            min={DURATION_LIMITS.interval.min}
            max={DURATION_LIMITS.interval.max}
            value={intervalInput}
            onChange={(e) => setIntervalInput(e.target.value)}
            onBlur={() => handleBlur(intervalInput, setLongBreakInterval, setIntervalInput, DEFAULT_DURATIONS.longBreakInterval)}
          />
        </div>
      </div>
    </section>
  );
});
