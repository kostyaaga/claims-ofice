import { Link } from 'react-router';
import Button from '../components/Button/Button.tsx';
import Header from '../components/Header/Header.tsx';
import { mockTickets } from './mockTickets';
import styles from './RequestsPage.module.scss';
import { formatTicketDate, priorityLabels, statusLabels } from './ticketLabels';
import { useState } from 'react';
import TicketModal from '../components/TicketModal/TicketModal.tsx';

const statusFilters = [
  { id: 'all', label: 'Все', count: 9 },
  { id: 'new', label: 'Новые', count: 3 },
  { id: 'in-progress', label: 'В работе', count: 4 },
  { id: 'resolved', label: 'Решённые', count: 2 },
];

const previewTickets = mockTickets.slice(0, 6);

export default function RequestsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <>
      <Header userName="Анна Смирнова" />

      <main className="container">
        <div className={styles.pageHeading}>
          <div>
            <h1 className={styles.title}>Заявки</h1>
            <p className={styles.description}>Обращения сотрудников в службу поддержки</p>
          </div>

          <Button onClick={() => setIsCreateOpen(true)}>+ Новая заявка</Button>
        </div>

        <div className={styles.listPanel}>
          <div className={styles.statusFilters} role="group" aria-label="Статус заявки">
            {statusFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={styles.statusFilter}
                aria-pressed={filter.id === 'all'}
              >
                {filter.label}
                <span className={styles.count}>{filter.count}</span>
              </button>
            ))}
          </div>

          <div className={styles.toolbar}>
            <input
              type="search"
              aria-label="Поиск заявок"
              placeholder="Поиск по номеру или названию"
            />

            <select aria-label="Приоритет заявки" defaultValue="all">
              <option value="all">Все приоритеты</option>
              <option value="high">Высокий</option>
              <option value="medium">Средний</option>
              <option value="low">Низкий</option>
            </select>

            <div className={styles.mobileSort}>
              <Button variant="secondary">Дата ↓</Button>
            </div>
          </div>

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
                {previewTickets.map((ticket) => (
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
                      <span className={styles.statusBadge} data-status={ticket.status}>
                        {statusLabels[ticket.status]}
                      </span>
                    </td>

                    <td>
                      <span className={styles.priorityLabel} data-priority={ticket.priority}>
                        {priorityLabels[ticket.priority]}
                      </span>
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
            {previewTickets.map((ticket) => (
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
                  <span className={styles.statusBadge} data-status={ticket.status}>
                    {statusLabels[ticket.status]}
                  </span>
                  <span className={styles.priorityLabel} data-priority={ticket.priority}>
                    {priorityLabels[ticket.priority]}
                  </span>
                  <time className={styles.ticketDate} dateTime={ticket.created}>
                    {formatTicketDate(ticket.created)}
                  </time>
                </div>
              </li>
            ))}
          </ul>

          <nav className={styles.pagination} aria-label="Страницы списка заявок">
            <span>Показано 1–6 из 9</span>

            <div className={styles.paginationControls}>
              <button
                type="button"
                className={styles.pageButton}
                aria-label="Предыдущая страница"
                disabled
              >
                ←
              </button>

              <span>1 / 2</span>

              <button type="button" className={styles.pageButton} aria-label="Следующая страница">
                →
              </button>
            </div>
          </nav>
        </div>
      </main>
      {isCreateOpen && <TicketModal mode="create" onClose={() => setIsCreateOpen(false)} />}
    </>
  );
}
