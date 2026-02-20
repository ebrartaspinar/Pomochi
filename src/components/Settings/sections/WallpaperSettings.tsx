import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { WALLPAPERS } from '../../../domain/constants/wallpapers';
import type { WallpaperType } from '../../../domain/types';
import { SelectionGrid } from '../../common/SelectionGrid/SelectionGrid';
import styles from '../SettingsModal.module.css';

export const WallpaperSettings = memo(function WallpaperSettings() {
  const selectedWallpaper = useSettingsStore((state) => state.selectedWallpaper);
  const setWallpaper = useSettingsStore((state) => state.setWallpaper);

  return (
    <SelectionGrid
      items={WALLPAPERS}
      selectedId={selectedWallpaper}
      onSelect={(id) => setWallpaper(id as WallpaperType)}
      sectionTitle="Wallpaper"
      classNames={{
        grid: styles.wallpaperGrid,
        button: styles.wallpaperButton,
        emoji: styles.wallpaperEmoji,
        name: styles.wallpaperName,
      }}
    />
  );
});
