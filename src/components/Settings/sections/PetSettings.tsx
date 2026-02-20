import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { PETS } from '../../../domain/constants/pets';
import type { PetType } from '../../../domain/types';
import { SelectionGrid } from '../../common/SelectionGrid/SelectionGrid';
import styles from '../SettingsModal.module.css';

export const PetSettings = memo(function PetSettings() {
  const selectedPet = useSettingsStore((state) => state.selectedPet);
  const setPet = useSettingsStore((state) => state.setPet);

  return (
    <SelectionGrid
      items={PETS}
      selectedId={selectedPet}
      onSelect={(id) => setPet(id as PetType)}
      sectionTitle="Pet Companion"
      classNames={{
        grid: styles.petGrid,
        button: styles.petButton,
        emoji: styles.petIcon,
        name: styles.petName,
      }}
    />
  );
});
