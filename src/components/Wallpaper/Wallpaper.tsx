import { memo, useMemo } from 'react';
import { useSettingsStore } from '../../store/settingsStore';
import { WALLPAPER_IMAGE_PATHS } from '../../domain/constants/wallpapers';
import type { WallpaperType } from '../../domain/types';
import styles from './Wallpaper.module.css';

export const Wallpaper = memo(function Wallpaper() {
  const selectedWallpaper = useSettingsStore((state) => state.selectedWallpaper);

  const imagePath = useMemo(
    () => selectedWallpaper !== 'none'
      ? WALLPAPER_IMAGE_PATHS[selectedWallpaper as Exclude<WallpaperType, 'none'>]
      : null,
    [selectedWallpaper]
  );

  if (selectedWallpaper === 'none') {
    return null;
  }

  return (
    <div className={`${styles.wallpaper} ${styles[selectedWallpaper]}`}>
      <img
        src={imagePath!}
        alt={`${selectedWallpaper} wallpaper`}
        className={styles.image}
      />
      <div className={styles.overlay} />
    </div>
  );
});
