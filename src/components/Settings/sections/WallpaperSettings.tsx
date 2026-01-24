import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { WALLPAPERS } from '../../../domain/constants/wallpapers';
import type { WallpaperType } from '../../../domain/types';
import styles from '../SettingsModal.module.css';

export const WallpaperSettings = memo(function WallpaperSettings() {
  const selectedWallpaper = useSettingsStore((state) => state.selectedWallpaper);
  const setWallpaper = useSettingsStore((state) => state.setWallpaper);

  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>Wallpaper</h3>
      <div className={styles.wallpaperGrid}>
        {WALLPAPERS.map((wallpaper) => (
          <button
            key={wallpaper.id}
            className={`${styles.wallpaperButton} ${selectedWallpaper === wallpaper.id ? styles.active : ''}`}
            onClick={() => setWallpaper(wallpaper.id as WallpaperType)}
          >
            <span className={styles.wallpaperEmoji}>{wallpaper.emoji}</span>
            <span className={styles.wallpaperName}>{wallpaper.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
});
