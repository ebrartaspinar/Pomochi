import type { ThemeType, ThemeConfig } from '../types';

// Theme configurations
export const THEMES: ThemeConfig[] = [
  { id: 'default', name: 'Cozy', emoji: '🏠' },
  { id: 'sunset', name: 'Sunset', emoji: '🌅' },
  { id: 'forest', name: 'Forest', emoji: '🌲' },
  { id: 'ocean', name: 'Ocean', emoji: '🌊' },
  { id: 'night', name: 'Night', emoji: '🌙' },
  { id: 'sakura', name: 'Sakura', emoji: '🌸' },
  { id: 'lavender', name: 'Lavender', emoji: '💜' },
  { id: 'mint', name: 'Mint', emoji: '🍃' },
  { id: 'peach', name: 'Peach', emoji: '🍑' },
  { id: 'gothic', name: 'Gothic', emoji: '🦇' },
];

// Default theme
export const DEFAULT_THEME: ThemeType = 'default';
