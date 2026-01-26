import { useEffect, useCallback } from 'react';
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
      <div className={styles.island} role="dialog" aria-modal="true" aria-label="Edit total pomodoros">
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
      </div>
    </div>
  );
}
