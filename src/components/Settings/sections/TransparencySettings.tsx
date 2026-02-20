import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { useAudio } from '../../../hooks/useAudio';
import { ToggleSetting } from '../../common/ToggleSetting/ToggleSetting';

export const TransparencySettings = memo(function TransparencySettings() {
  const transparencyEnabled = useSettingsStore((state) => state.transparencyEnabled);
  const setTransparencyEnabled = useSettingsStore((state) => state.setTransparencyEnabled);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const { playClickSound } = useAudio();

  const handleChange = (newValue: boolean) => {
    setTransparencyEnabled(newValue);
    if (soundEnabled) {
      playClickSound();
    }
  };

  return (
    <ToggleSetting
      title="Transparency"
      checked={transparencyEnabled}
      onChange={handleChange}
      onLabel="Transparency On"
      offLabel="Transparency Off"
    />
  );
});
