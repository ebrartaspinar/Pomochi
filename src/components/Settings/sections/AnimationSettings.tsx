import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { useAudio } from '../../../hooks/useAudio';
import { ToggleSetting } from '../../common/ToggleSetting/ToggleSetting';

export const AnimationSettings = memo(function AnimationSettings() {
  const animationsEnabled = useSettingsStore((state) => state.animationsEnabled);
  const setAnimationsEnabled = useSettingsStore((state) => state.setAnimationsEnabled);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const { playClickSound } = useAudio();

  const handleChange = (newValue: boolean) => {
    setAnimationsEnabled(newValue);
    if (soundEnabled) {
      playClickSound();
    }
  };

  return (
    <ToggleSetting
      title="Animations"
      checked={animationsEnabled}
      onChange={handleChange}
      onLabel="Animations On"
      offLabel="Animations Off"
    />
  );
});
