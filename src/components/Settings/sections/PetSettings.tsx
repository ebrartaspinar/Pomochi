import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { PETS } from '../../../domain/constants/pets';
import type { PetType } from '../../../domain/types';
import styles from '../SettingsModal.module.css';

export const PetSettings = memo(function PetSettings() {
  const selectedPet = useSettingsStore((state) => state.selectedPet);
  const setPet = useSettingsStore((state) => state.setPet);

  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>Pet Companion</h3>
      <div className={styles.petGrid}>
        {PETS.map((pet) => (
          <button
            key={pet.id}
            className={`${styles.petButton} ${selectedPet === pet.id ? styles.active : ''}`}
            onClick={() => setPet(pet.id as PetType)}
          >
            <span className={styles.petIcon}>{pet.emoji}</span>
            <span className={styles.petName}>{pet.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
});
