import { memo } from 'react';
import settingsStyles from '../../Settings/SettingsModal.module.css';

interface SelectionItem {
  id: string;
  name: string;
  emoji: string;
}

interface SelectionGridProps<T extends SelectionItem> {
  items: T[];
  selectedId: string;
  onSelect: (id: T['id']) => void;
  sectionTitle: string;
  classNames: {
    grid: string;
    button: string;
    emoji: string;
    name: string;
  };
}

function SelectionGridInner<T extends SelectionItem>({
  items,
  selectedId,
  onSelect,
  sectionTitle,
  classNames,
}: SelectionGridProps<T>) {
  return (
    <section className={settingsStyles.section}>
      <h3 className={settingsStyles.sectionTitle}>{sectionTitle}</h3>
      <div className={classNames.grid}>
        {items.map((item) => (
          <button
            key={item.id}
            className={`${classNames.button} ${selectedId === item.id ? settingsStyles.active : ''}`}
            onClick={() => onSelect(item.id)}
          >
            <span className={classNames.emoji}>{item.emoji}</span>
            <span className={classNames.name}>{item.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export const SelectionGrid = memo(SelectionGridInner) as typeof SelectionGridInner;
