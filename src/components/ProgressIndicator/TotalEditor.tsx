import { Modal } from '../common/Modal/Modal';
import styles from './TotalEditor.module.css';

interface TotalEditorProps {
  currentTotal: number;
  onUpdateTotal: (newTotal: number) => void;
  onClose: () => void;
}

export function TotalEditor({ currentTotal, onUpdateTotal, onClose }: TotalEditorProps) {
  const handleIncrement = () => {
    onUpdateTotal(currentTotal + 1);
  };

  const handleDecrement = () => {
    if (currentTotal > 0) {
      onUpdateTotal(currentTotal - 1);
    }
  };

  const handleClear = () => {
    onUpdateTotal(0);
  };

  return (
    <Modal onClose={onClose} ariaLabel="Edit total pomodoros" contentClassName={styles.island}>
      <h3 className={styles.title}>Total Pomodoro</h3>
      <div className={styles.controls}>
        <button
          className={styles.controlButton}
          onClick={handleDecrement}
          disabled={currentTotal === 0}
          aria-label="Decrease total"
        >
          -
        </button>
        <span className={styles.countDisplay}>{currentTotal}</span>
        <button
          className={styles.controlButton}
          onClick={handleIncrement}
          aria-label="Increase total"
        >
          +
        </button>
      </div>
      <div className={styles.buttonRow}>
        <button
          className={styles.actionButton}
          onClick={handleClear}
          disabled={currentTotal === 0}
        >
          CLEAR
        </button>
        <button
          className={`${styles.actionButton} ${styles.okButton}`}
          onClick={onClose}
        >
          OK
        </button>
      </div>
    </Modal>
  );
}
