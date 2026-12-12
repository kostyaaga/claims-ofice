import type { TicketStatus } from '../../types/ticket.ts';
import { statusLabels } from '../../pages/requests/ticketLabels.ts';
import styles from './TicketStatusBadge.module.scss';

type TicketStatusBadgeProps = {
  status: TicketStatus;
};

export default function ticketStatusBadge({ status }: TicketStatusBadgeProps) {
  return (
    <span className={styles.statusBadge} data-status={status}>
      {statusLabels[status]}
    </span>
  );
}
