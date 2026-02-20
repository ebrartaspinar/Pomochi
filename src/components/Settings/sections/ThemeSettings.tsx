import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { THEMES } from '../../../domain/constants/themes';
import type { ThemeType } from '../../../domain/types';
import { SelectionGrid } from '../../common/SelectionGrid/SelectionGrid';
import styles from '../SettingsModal.module.css';

export const ThemeSettings = memo(function ThemeSettings() {
  const currentTheme = useSettingsStore((state) => state.currentTheme);
  const setTheme = useSettingsStore((state) => state.setTheme);

  return (
    <SelectionGrid
      items={THEMES}
      selectedId={currentTheme}
      onSelect={(id) => setTheme(id as ThemeType)}
      sectionTitle="Theme"
      classNames={{
        grid: styles.themeGrid,
        button: styles.themeButton,
        emoji: styles.themeEmoji,
        name: styles.themeName,
      }}
    />
  );
});
