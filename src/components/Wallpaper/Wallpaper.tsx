import { useSettingsStore } from '../../store/settingsStore';
import styles from './Wallpaper.module.css';

const wallpaperImages: Record<string, string> = {
  forest: '/wallpaper/forest.png',
  mountains: '/wallpaper/mountains.png',
  beach: '/wallpaper/beach.png',
  space: '/wallpaper/space.png',
  cozyRoom: '/wallpaper/cozy room.png',
  garden: '/wallpaper/garden.png',
  rain: '/wallpaper/rainy.png',
};

export function Wallpaper() {
  const selectedWallpaper = useSettingsStore((state) => state.selectedWallpaper);

  if (selectedWallpaper === 'none') {
    return null;
  }

  const imagePath = wallpaperImages[selectedWallpaper];

  return (
    <div className={`${styles.wallpaper} ${styles[selectedWallpaper]}`}>
      <img
        src={imagePath}
        alt={`${selectedWallpaper} wallpaper`}
        className={styles.image}
      />
      <div className={styles.overlay} />
    </div>
  );
}
