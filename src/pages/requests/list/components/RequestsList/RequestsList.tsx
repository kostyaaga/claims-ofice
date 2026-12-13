import { Link } from 'react-router';

import type { Ticket } from '../../../../../types/ticket.ts';

import { formatTicketDate } from '../../../ticketLabels.ts';

import TicketPriorityLabel from '../../../../../components/TicketPriorityLabel/TicketPriorityLabel.tsx';
import TicketStatusBadge from '../../../../../components/TicketStatusBadge/TicketStatusBadge.tsx';

import styles from './RequestsList.module.scss';

type RequestsListProps = {
  tickets: Ticket[];
};

export default function ({ tickets }: RequestsListProps) {
  return (
    <>
      <div className={styles.tableWrapper}>
        <table className={styles.table} aria-label="Список заявок">
          <thead>
            <tr>
              <th scope="col">Заявка</th>
              <th scope="col">Статус</th>
              <th scope="col">Приоритет</th>
              <th scope="col" aria-sort="descending">
                Создана <span aria-hidden="true">↓</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>
                  <Link to={`/requests/${ticket.id}`} className={styles.ticketTitle}>
                    {ticket.title}
                  </Link>
                  <div className={styles.ticketMeta}>
                    #{ticket.id} · {ticket.category}
                  </div>
                </td>

                <td>
                  <TicketStatusBadge status={ticket.status} />
                </td>

                <td>
                  <TicketPriorityLabel priority={ticket.priority} />
                </td>

                <td>
                  <time className={styles.ticketDate} dateTime={ticket.created}>
                    {formatTicketDate(ticket.created)}
                  </time>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className={styles.mobileTickets} aria-label="Список заявок">
        {tickets.map((ticket) => (
          <li key={ticket.id} className={styles.ticketCard}>
            <Link to={`/requests/${ticket.id}`} className={styles.cardHeading}>
              <span className={styles.ticketTitle}>{ticket.title}</span>
              <span className={styles.cardArrow} aria-hidden="true">
                ›
              </span>
            </Link>

            <div className={styles.ticketMeta}>
              #{ticket.id} · {ticket.category}
            </div>

            <div className={styles.cardFooter}>
              <TicketStatusBadge status={ticket.status} />
              <TicketPriorityLabel priority={ticket.priority} />
              <time className={styles.ticketDate} dateTime={ticket.created}>
                {formatTicketDate(ticket.created)}
              </time>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
