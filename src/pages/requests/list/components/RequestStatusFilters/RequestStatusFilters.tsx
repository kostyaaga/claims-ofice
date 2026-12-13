import type { TicketsResponse, TicketStatus } from '../../../../../types/ticket.ts';
import styles from './RequestStatusFilters.module.scss';

const statusFilters: { id: TicketStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'new', label: 'Новые' },
  { id: 'progress', label: 'В работе' },
  { id: 'done', label: 'Решённые' },
];

type StatusFilter = TicketStatus | 'all';

type RequestStatusFiltersProps = {
  selectedStatus: StatusFilter;
  statusCounts: TicketsResponse['statusCounts'] | undefined;
  onStatusChange: (status: StatusFilter) => void;
};

export default function RequestStatusFilter({
  selectedStatus,
  statusCounts,
  onStatusChange,
}: RequestStatusFiltersProps) {
  return (
    <div className={styles.statusFilters} role="group" aria-label="Статус заявки">
      {statusFilters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={styles.statusFilter}
          onClick={() => {
            onStatusChange(filter.id);
          }}
          aria-pressed={filter.id === selectedStatus}
        >
          {filter.label}
          <span className={styles.count}>{statusCounts?.[filter.id] ?? '—'}</span>
        </button>
      ))}
    </div>
  );
}
