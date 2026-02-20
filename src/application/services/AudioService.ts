/**
 * AudioService - Centralized audio management.
 * Singleton with lazy initialization for sound preloading.
 * Consolidates audio logic from App.tsx, SettingsModal.tsx, and useTimer.ts.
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
   * Initialize and preload all audio assets.
   * Safe to call multiple times — subsequent calls are no-ops.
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
   * Set the volume for all subsequent sound playback.
   * @param volume - Value between 0 (silent) and 1 (full volume). Clamped automatically.
   */
  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  /**
   * Get the current volume level.
   * @returns The current volume between 0 and 1.
   */
  getVolume(): number {
    return this.volume;
  }

  /**
   * Play a short click sound for UI interactions (button presses, toggles).
   * Creates a cloned audio node to allow overlapping plays.
   * Silently catches playback errors (e.g., autoplay policy).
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
   * Play the timer completion sound when a session ends.
   * Resets playback position before playing to handle rapid replays.
   * Silently catches playback errors (e.g., autoplay policy).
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
