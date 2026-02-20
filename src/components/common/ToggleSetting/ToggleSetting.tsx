import { memo } from 'react';
import styles from '../../Settings/SettingsModal.module.css';

interface ToggleSettingProps {
  title: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  onLabel: string;
  offLabel: string;
}

export const ToggleSetting = memo(function ToggleSetting({
  title,
  checked,
  onChange,
  onLabel,
  offLabel,
}: ToggleSettingProps) {
  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <label className={styles.toggle}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className={styles.toggleSlider}></span>
        <span className={styles.toggleLabel}>
          {checked ? onLabel : offLabel}
        </span>
      </label>
    </section>
  );
});
