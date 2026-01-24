import { useSettingsStore } from '../../store/settingsStore';
import { useTimerStore } from '../../store/timerStore';
import styles from './Pet.module.css';

const petImages: Record<string, string> = {
  cat: '/pets/cat.png',
  dog: '/pets/dog.png',
  bird: '/pets/bird.png',
  bunny: '/pets/bunny.png',
  hamster: '/pets/hamster.png',
  fox: '/pets/fox.png',
};

export function Pet() {
  const selectedPet = useSettingsStore((state) => state.selectedPet);
  const timeRemaining = useTimerStore((state) => state.timeRemaining);
  const isRunning = useTimerStore((state) => state.isRunning);

  if (selectedPet === 'none') {
    return null;
  }

  // Pet is happy when timer just completed (timeRemaining is 0 and not running)
  const isHappy = timeRemaining === 0 && !isRunning;

  const imagePath = petImages[selectedPet];

  return (
    <div className={styles.petContainer}>
      <div
        className={`${styles.pet} ${styles[selectedPet]} ${isHappy ? styles.happy : styles.idle}`}
        aria-label={`${selectedPet} pet`}
      >
        <img
          src={imagePath}
          alt={`${selectedPet} pet`}
          className={styles.petImage}
        />
      </div>
      <div className={styles.shadow} />
    </div>
  );
}
