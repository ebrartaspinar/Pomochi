import { useEffect, useCallback } from 'react';
import { usePet } from '../../hooks/usePet';
import styles from './GoalCelebration.module.css';

interface GoalCelebrationProps {
  onClose: () => void;
}

export function GoalCelebration({ onClose }: GoalCelebrationProps) {
  const { imagePath, isVisible: hasPet } = usePet();

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [handleEscape]);

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.island} role="dialog" aria-modal="true" aria-label="Goal completed celebration">
        {hasPet && imagePath && (
          <img src={imagePath} alt="Pet" className={styles.petImage} />
        )}
        <div className={styles.content}>
          <h2 className={styles.title}>You did it!</h2>
          <button className={styles.closeButton} onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
