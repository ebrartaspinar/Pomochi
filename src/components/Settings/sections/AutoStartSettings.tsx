import { memo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { useAudio } from '../../../hooks/useAudio';
import { ToggleSetting } from '../../common/ToggleSetting/ToggleSetting';

export const AutoStartSettings = memo(function AutoStartSettings() {
  const autoStart = useSettingsStore((state) => state.autoStart);
  const setAutoStart = useSettingsStore((state) => state.setAutoStart);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const { playClickSound } = useAudio();

  const handleChange = (newValue: boolean) => {
    setAutoStart(newValue);
    if (soundEnabled) {
      playClickSound();
    }
  };

  return (
    <ToggleSetting
      title="Auto-Start"
      checked={autoStart}
      onChange={handleChange}
      onLabel="Auto-Start On"
      offLabel="Auto-Start Off"
    />
  );
});
