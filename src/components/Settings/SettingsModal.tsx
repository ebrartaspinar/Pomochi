import { useEffect, useRef } from 'react';
import { TimerSettings } from './sections/TimerSettings';
import { ThemeSettings } from './sections/ThemeSettings';
import { WallpaperSettings } from './sections/WallpaperSettings';
import { PetSettings } from './sections/PetSettings';
import { SoundSettings } from './sections/SoundSettings';
import { AutoStartSettings } from './sections/AutoStartSettings';
import { TransparencySettings } from './sections/TransparencySettings';
import { AnimationSettings } from './sections/AnimationSettings';
import styles from './SettingsModal.module.css';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.modal} ref={modalRef} role="dialog" aria-modal="true">
        <div className={styles.header}>
          <h2 className={styles.title}>Settings</h2>
          <button className={styles.closeButton} onClick={onClose} aria-label="Close settings">
            X
          </button>
        </div>

        <div className={styles.content}>
          <TimerSettings isOpen={isOpen} />
          <ThemeSettings />
          <WallpaperSettings />
          <PetSettings />
          <TransparencySettings />
          <AnimationSettings />
          <SoundSettings />
          <AutoStartSettings />
        </div>
      </div>
    </div>
  );
}
