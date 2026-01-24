/**
 * AudioService - Centralized audio management
 * Consolidates audio logic from App.tsx, SettingsModal.tsx, and useTimer.ts
 */
class AudioServiceImpl {
  private clickAudio: HTMLAudioElement;
  private timerEndAudio: HTMLAudioElement;
  private volume: number = 0.7;
  private initialized: boolean = false;

  constructor() {
    this.clickAudio = new Audio('/sounds/click-1-94229.mp3');
    this.timerEndAudio = new Audio('/sounds/timer-terminer-342934.mp3');
  }

  /**
   * Initialize and preload all sounds
   */
  initialize(): void {
    if (this.initialized) return;

    this.clickAudio.preload = 'auto';
    this.timerEndAudio.preload = 'auto';
    this.clickAudio.load();
    this.timerEndAudio.load();
    this.initialized = true;
  }

  /**
   * Set the volume for all sounds
   */
  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  /**
   * Get the current volume
   */
  getVolume(): number {
    return this.volume;
  }

  /**
   * Play click sound for button interactions
   */
  playClickSound(): void {
    if (!this.initialized) {
      this.initialize();
    }

    const sound = this.clickAudio.cloneNode() as HTMLAudioElement;
    sound.volume = this.volume;
    sound.play().catch(() => {});
  }

  /**
   * Play timer end sound when session completes
   */
  playTimerEndSound(): void {
    if (!this.initialized) {
      this.initialize();
    }

    this.timerEndAudio.currentTime = 0;
    this.timerEndAudio.volume = this.volume;
    this.timerEndAudio.play().catch(() => {});
  }
}

// Singleton instance
export const audioService = new AudioServiceImpl();

// Initialize on module load
audioService.initialize();
