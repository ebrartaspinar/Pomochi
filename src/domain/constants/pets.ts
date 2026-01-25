import type { PetType, PetConfig } from '../types';

// Pet image paths
export const PET_IMAGE_PATHS: Record<Exclude<PetType, 'none'>, string> = {
  cat: '/pets/cat.png',
  dog: '/pets/dog.png',
  bird: '/pets/bird.png',
  bunny: '/pets/bunny.png',
  hamster: '/pets/hamster.png',
  fox: '/pets/fox.png',
  blackCat: '/pets/blackCat.png',
};

// Pet configurations
export const PETS: PetConfig[] = [
  { id: 'none', name: 'None', emoji: '❌' },
  { id: 'cat', name: 'Cat', emoji: '🐱' },
  { id: 'dog', name: 'Dog', emoji: '🐕' },
  { id: 'bird', name: 'Bird', emoji: '🐦' },
  { id: 'bunny', name: 'Bunny', emoji: '🐰' },
  { id: 'hamster', name: 'Hamster', emoji: '🐹' },
  { id: 'fox', name: 'Fox', emoji: '🦊' },
  { id: 'blackCat', name: 'Black Cat', emoji: '🐈‍⬛' },
];

// Default pet
export const DEFAULT_PET: PetType = 'cat';
