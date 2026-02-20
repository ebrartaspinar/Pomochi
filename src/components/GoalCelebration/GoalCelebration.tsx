import { usePet } from '../../hooks/usePet';
import { Modal } from '../common/Modal/Modal';
import styles from './GoalCelebration.module.css';

interface GoalCelebrationProps {
  onClose: () => void;
}

export function GoalCelebration({ onClose }: GoalCelebrationProps) {
  const { imagePath, isVisible: hasPet } = usePet();

  return (
    <Modal onClose={onClose} ariaLabel="Goal completed celebration" contentClassName={styles.island}>
      {hasPet && imagePath && (
        <img src={imagePath} alt="Pet" className={styles.petImage} />
      )}
      <div className={styles.content}>
        <h2 className={styles.title}>You did it!</h2>
        <button className={styles.closeButton} onClick={onClose}>
          OK
        </button>
      </div>
    </Modal>
  );
}
