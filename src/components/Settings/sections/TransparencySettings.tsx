import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { useAudio } from '../../../hooks/useAudio';
import styles from '../SettingsModal.module.css';

export const TransparencySettings = memo(function TransparencySettings() {
  const transparencyEnabled = useSettingsStore((state) => state.transparencyEnabled);
  const setTransparencyEnabled = useSettingsStore((state) => state.setTransparencyEnabled);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const { playClickSound } = useAudio();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTransparencyEnabled(e.target.checked);
    if (soundEnabled) {
      playClickSound();
    }
  };

  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>Transparency</h3>
      <label className={styles.toggle}>
        <input
          type="checkbox"
          checked={transparencyEnabled}
          onChange={handleChange}
        />
        <span className={styles.toggleSlider}></span>
        <span className={styles.toggleLabel}>
          {transparencyEnabled ? 'Transparency On' : 'Transparency Off'}
        </span>
      </label>
    </section>
  );
});
