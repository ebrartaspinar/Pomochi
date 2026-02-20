import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { useAudio } from '../../../hooks/useAudio';
import { ToggleSetting } from '../../common/ToggleSetting/ToggleSetting';

export const SoundSettings = memo(function SoundSettings() {
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const setSoundEnabled = useSettingsStore((state) => state.setSoundEnabled);
  const { playClickSound } = useAudio();

  const handleChange = (newValue: boolean) => {
    setSoundEnabled(newValue);
    if (newValue) {
      playClickSound();
    }
  };

  return (
    <ToggleSetting
      title="Sound"
      checked={soundEnabled}
      onChange={handleChange}
      onLabel="Sound On"
      offLabel="Sound Off"
    />
  );
});
