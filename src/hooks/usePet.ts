import { useMemo } from 'react';
import { useSettingsStore } from '../store/settingsStore';
import { useTimerStore } from '../store/timerStore';
import { calculatePetHappiness } from '../domain/entities/Pet';
import { PET_IMAGE_PATHS } from '../domain/constants/pets';
import type { PetType } from '../domain/types';

/**
 * Custom hook for pet state management
 * Extracts business logic from Pet component
 */
export function usePet() {
  const selectedPet = useSettingsStore((state) => state.selectedPet);
  const timeRemaining = useTimerStore((state) => state.timeRemaining);
  const isRunning = useTimerStore((state) => state.isRunning);

  const isHappy = useMemo(
    () => calculatePetHappiness(timeRemaining, isRunning),
    [timeRemaining, isRunning]
  );

  const imagePath = useMemo(
    () => (selectedPet !== 'none' ? PET_IMAGE_PATHS[selectedPet as Exclude<PetType, 'none'>] : null),
    [selectedPet]
  );

  const isVisible = selectedPet !== 'none';

  return {
    selectedPet,
    isHappy,
    imagePath,
    isVisible,
  };
}
