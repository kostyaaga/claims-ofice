import type { TicketPriority } from '../../types/ticket.ts';
import { priorityLabels } from '../../pages/requests/ticketLabels.ts';
import styles from './TicketPriorityLabel.module.scss';

type TicketPriorityLabelProps = {
  priority: TicketPriority;
};

export default function TicketPriorityLabel({ priority }: TicketPriorityLabelProps) {
  return (
    <span className={styles.priorityLabel} data-priority={priority}>
      {priorityLabels[priority]}
    </span>
  );
}
