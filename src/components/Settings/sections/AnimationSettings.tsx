import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { useAudio } from '../../../hooks/useAudio';
import styles from '../SettingsModal.module.css';

export const AnimationSettings = memo(function AnimationSettings() {
  const animationsEnabled = useSettingsStore((state) => state.animationsEnabled);
  const setAnimationsEnabled = useSettingsStore((state) => state.setAnimationsEnabled);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const { playClickSound } = useAudio();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAnimationsEnabled(e.target.checked);
    if (soundEnabled) {
      playClickSound();
    }
  };

  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>Animations</h3>
      <label className={styles.toggle}>
        <input
          type="checkbox"
          checked={animationsEnabled}
          onChange={handleChange}
        />
        <span className={styles.toggleSlider}></span>
        <span className={styles.toggleLabel}>
          {animationsEnabled ? 'Animations On' : 'Animations Off'}
        </span>
      </label>
    </section>
  );
});
