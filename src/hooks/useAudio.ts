import { useCallback, useEffect } from 'react';
import { audioService } from '../application/services';
import { useSettingsStore } from '../store/settingsStore';

/**
 * Custom hook for audio playback
 * Centralizes all audio logic and syncs with settings
 */
export function useAudio() {
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const volume = useSettingsStore((state) => state.volume);

  // Sync volume with audio service when it changes
  useEffect(() => {
    audioService.setVolume(volume);
  }, [volume]);

  const playClickSound = useCallback(() => {
    if (soundEnabled) {
      audioService.playClickSound();
    }
  }, [soundEnabled]);

  const playTimerEndSound = useCallback(() => {
    if (soundEnabled) {
      audioService.playTimerEndSound();
    }
  }, [soundEnabled]);

  return {
    playClickSound,
    playTimerEndSound,
    soundEnabled,
  };
}
