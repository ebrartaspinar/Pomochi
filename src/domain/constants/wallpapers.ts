import type { WallpaperType, WallpaperConfig } from '../types';

// Wallpaper image paths
export const WALLPAPER_IMAGE_PATHS: Record<Exclude<WallpaperType, 'none'>, string> = {
  forest: '/wallpaper/forest.png',
  mountains: '/wallpaper/mountains.png',
  beach: '/wallpaper/beach.png',
  space: '/wallpaper/space.png',
  cozyRoom: '/wallpaper/cozy room.png',
  garden: '/wallpaper/garden.png',
  rain: '/wallpaper/rainy.png',
};

// Wallpaper configurations
export const WALLPAPERS: WallpaperConfig[] = [
  { id: 'none', name: 'None', emoji: '⬜' },
  { id: 'forest', name: 'Forest', emoji: '🌲' },
  { id: 'mountains', name: 'Mountains', emoji: '🏔️' },
  { id: 'beach', name: 'Beach', emoji: '🏖️' },
  { id: 'space', name: 'Space', emoji: '🌌' },
  { id: 'cozyRoom', name: 'Cozy Room', emoji: '🛋️' },
  { id: 'garden', name: 'Garden', emoji: '🌻' },
  { id: 'rain', name: 'Rainy', emoji: '🌧️' },
];

// Default wallpaper
export const DEFAULT_WALLPAPER: WallpaperType = 'none';
