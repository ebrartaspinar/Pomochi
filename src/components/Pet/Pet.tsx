import { memo } from 'react';
import { usePet } from '../../hooks/usePet';
import styles from './Pet.module.css';

export const Pet = memo(function Pet() {
  const { selectedPet, isHappy, imagePath, isVisible } = usePet();

  if (!isVisible) {
    return null;
  }

  return (
    <div className={styles.petContainer}>
      <div
        className={`${styles.pet} ${styles[selectedPet]} ${isHappy ? styles.happy : styles.idle}`}
        aria-label={`${selectedPet} pet`}
      >
        <img
          src={imagePath!}
          alt={`${selectedPet} pet`}
          className={styles.petImage}
        />
      </div>
      <div className={styles.shadow} />
    </div>
  );
});
