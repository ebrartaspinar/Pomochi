import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { useAudio } from '../../../hooks/useAudio';
import styles from '../SettingsModal.module.css';

export const AutoStartSettings = memo(function AutoStartSettings() {
  const autoStart = useSettingsStore((state) => state.autoStart);
  const setAutoStart = useSettingsStore((state) => state.setAutoStart);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const { playClickSound } = useAudio();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAutoStart(e.target.checked);
    if (soundEnabled) {
      playClickSound();
    }
  };

  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>Auto-Start</h3>
      <label className={styles.toggle}>
        <input
          type="checkbox"
          checked={autoStart}
          onChange={handleChange}
        />
        <span className={styles.toggleSlider}></span>
        <span className={styles.toggleLabel}>
          {autoStart ? 'Auto-Start On' : 'Auto-Start Off'}
        </span>
      </label>
    </section>
  );
});
