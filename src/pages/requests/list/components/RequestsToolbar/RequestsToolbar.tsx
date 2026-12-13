import type { TicketPriority } from '../../../../../types/ticket.ts';

import Input from '../../../../../components/Input/Input.tsx';
import Button from '../../../../../components/Button/Button.tsx';

import styles from './RequestsToolbar.module.scss';

type PriorityFilter = TicketPriority | 'all';

type RequestsToolbarProps = {
  search: string;
  selectedPriority: PriorityFilter;
  sortOrder: 'asc' | 'desc';
  onSearchChange: (value: string) => void;
  onPriorityChange: (value: PriorityFilter) => void;
  onSortToggle: () => void;
};

export default function RequestsToolbar({
  search,
  selectedPriority,
  sortOrder,
  onSearchChange,
  onPriorityChange,
  onSortToggle,
}: RequestsToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <Input
        type="search"
        aria-label="Поиск заявок"
        placeholder="Поиск по номеру или названию"
        value={search}
        className={styles.searchInput}
        onChange={(event) => onSearchChange(event.currentTarget.value)}
      />

      <select
        aria-label="Приоритет заявки"
        value={selectedPriority}
        onChange={(event) => {
          const value = event.target.value;
          if (value === 'all' || value === 'low' || value === 'normal' || value === 'high') {
            onPriorityChange(value);
          }
        }}
      >
        <option value="all">Все приоритеты</option>
        <option value="high">Высокий</option>
        <option value="normal">Средний</option>
        <option value="low">Низкий</option>
      </select>

      <div className={styles.mobileSort}>
        <Button onClick={onSortToggle} variant="secondary">
          Дата {sortOrder === 'asc' ? '↑' : '↓'}
        </Button>
      </div>
    </div>
  );
}
