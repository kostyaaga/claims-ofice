import type { TicketDetails } from '../../../../../types/ticket.ts';

import Typography from '../../../../../components/Typography/Typography.tsx';
import TicketStatusBadge from '../../../../../components/TicketStatusBadge/TicketStatusBadge.tsx';
import TicketPriorityLabel from '../../../../../components/TicketPriorityLabel/TicketPriorityLabel.tsx';

import { formatTicketDate } from '../../../ticketLabels.ts';

import styles from './RequestDetailsInfo.module.scss';

type RequestDetailsInfoProps = {
  ticket: TicketDetails;
  className: string;
};

export default function RequestDetailsInfo({ ticket, className }: RequestDetailsInfoProps) {
  return (
    <section className={className}>
      <Typography as="h2" variant="sectionTitle" className={styles.panelTitle}>
        Сведения о заявке
      </Typography>

      <dl className={styles.detailsList}>
        <div className={styles.detailRow}>
          <dt>Статус</dt>
          <dd>
            <TicketStatusBadge status={ticket.status} />
          </dd>
        </div>

        <div className={styles.detailRow}>
          <dt>Приоритет</dt>
          <dd>
            <TicketPriorityLabel priority={ticket.priority} />
          </dd>
        </div>

        <div className={styles.detailRow}>
          <dt>Категория</dt>
          <dd>{ticket.category}</dd>
        </div>

        <div className={styles.detailRow}>
          <dt>Исполнитель</dt>
          <dd>{ticket.assignee ?? 'Не назначен'}</dd>
        </div>

        <div className={styles.detailRow}>
          <dt>Создана</dt>
          <dd>
            <time dateTime={ticket.created}>{formatTicketDate(ticket.created)}</time>
          </dd>
        </div>
      </dl>
    </section>
  );
}
