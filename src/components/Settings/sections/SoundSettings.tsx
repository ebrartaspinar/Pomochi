import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { useAudio } from '../../../hooks/useAudio';
import styles from '../SettingsModal.module.css';

export const SoundSettings = memo(function SoundSettings() {
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const setSoundEnabled = useSettingsStore((state) => state.setSoundEnabled);
  const { playClickSound } = useAudio();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.checked;
    setSoundEnabled(newValue);
    if (newValue) {
      playClickSound();
    }
  };

  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>Sound</h3>
      <label className={styles.toggle}>
        <input
          type="checkbox"
          checked={soundEnabled}
          onChange={handleChange}
        />
        <span className={styles.toggleSlider}></span>
        <span className={styles.toggleLabel}>
          {soundEnabled ? 'Sound On' : 'Sound Off'}
        </span>
      </label>
    </section>
  );
});
