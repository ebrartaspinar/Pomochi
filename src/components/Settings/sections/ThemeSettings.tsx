import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { THEMES } from '../../../domain/constants/themes';
import type { ThemeType } from '../../../domain/types';
import styles from '../SettingsModal.module.css';

export const ThemeSettings = memo(function ThemeSettings() {
  const currentTheme = useSettingsStore((state) => state.currentTheme);
  const setTheme = useSettingsStore((state) => state.setTheme);

  return (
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
  );
});
