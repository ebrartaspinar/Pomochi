import { TimerSettings } from './sections/TimerSettings';
import { ThemeSettings } from './sections/ThemeSettings';
import { WallpaperSettings } from './sections/WallpaperSettings';
import { PetSettings } from './sections/PetSettings';
import { SoundSettings } from './sections/SoundSettings';
import { AutoStartSettings } from './sections/AutoStartSettings';
import { TransparencySettings } from './sections/TransparencySettings';
import { AnimationSettings } from './sections/AnimationSettings';
import { Modal } from '../common/Modal/Modal';
import styles from './SettingsModal.module.css';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} ariaLabel="Settings" contentClassName={styles.modal} preventBodyScroll>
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
    </Modal>
  );
}
