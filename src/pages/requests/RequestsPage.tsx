import { Link } from 'react-router';
import { useEffect, useState } from 'react';

import type {
  CreateTicketInput,
  TicketPriority,
  TicketsResponse,
  TicketStatus,
} from '../../types/ticket.ts';
import { formatTicketDate, priorityLabels, statusLabels } from './ticketLabels.ts';
import { addTicket, getTickets } from '../../api/ticketsApi.ts';

import Button from '../../components/Button/Button.tsx';
import TicketModal from '../../components/TicketModal/TicketModal.tsx';

import styles from './RequestsPage.module.scss';
import Loader from '../../components/Loader/Loader.tsx';

type RequestDetailsPageProps = {
  token: string;
};

const statusFilters: { id: TicketStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'new', label: 'Новые' },
  { id: 'progress', label: 'В работе' },
  { id: 'done', label: 'Решённые' },
];

export default function RequestsPage({ token }: RequestDetailsPageProps) {
  const [ticketsResponse, setTicketsResponse] = useState<TicketsResponse | null>();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const [selectedStatus, setSelectedStatus] = useState<TicketStatus | 'all'>('all');
  const [selectedPriority, setSelectedPriority] = useState<TicketPriority | 'all'>('all');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const [page, setPage] = useState(1);

  const hasActiveFilters =
    selectedStatus !== 'all' || selectedPriority !== 'all' || debouncedSearch.length > 0;

  useEffect(() => {
    let cancelled = false;

    async function loadTickets() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await getTickets(
          token,
          selectedStatus,
          selectedPriority,
          debouncedSearch,
          sortOrder,
          page,
        );

        if (!cancelled) {
          setTicketsResponse(result);
        }
      } catch (error) {
        if (!cancelled) {
          setError(error instanceof Error ? error.message : 'Не удалось загрузить заявки.');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadTickets();

    return () => {
      cancelled = true;
    };
  }, [token, selectedStatus, selectedPriority, debouncedSearch, sortOrder, page, reloadKey]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  async function handleCreateTicket(input: CreateTicketInput) {
    await addTicket(token, input);
    setIsCreateOpen(false);
    setReloadKey((previous) => previous + 1);
  }

  const toggleSort = () => {
    setSortOrder((previous) => (previous === 'asc' ? 'desc' : 'asc'));
    setPage(1);
  };

  const tickets = ticketsResponse?.items ?? [];

  let paginationText;
  //TODO лучше вынести в функцию
  if (ticketsResponse && ticketsResponse.items.length > 0) {
    const { page: responsePage, pageSize, items, total } = ticketsResponse;
    const offset = (responsePage - 1) * pageSize;

    paginationText = `Показано ${offset + 1}–${offset + items.length} из ${total}`;
  }

  //TODO разбить на компоненты
  return (
    <>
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
                onClick={() => {
                  setSelectedStatus(filter.id);
                  setPage(1);
                }}
                aria-pressed={filter.id === selectedStatus}
              >
                {filter.label}
                <span className={styles.count}>
                  {ticketsResponse?.statusCounts[filter.id] ?? '—'}
                </span>
              </button>
            ))}
          </div>

          <div className={styles.toolbar}>
            <input
              type="search"
              aria-label="Поиск заявок"
              placeholder="Поиск по номеру или названию"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              aria-label="Приоритет заявки"
              value={selectedPriority}
              onChange={(event) => {
                const value = event.target.value;
                if (value === 'all' || value === 'low' || value === 'normal' || value === 'high') {
                  setSelectedPriority(value);
                  setPage(1);
                }
              }}
            >
              <option value="all">Все приоритеты</option>
              <option value="high">Высокий</option>
              <option value="normal">Средний</option>
              <option value="low">Низкий</option>
            </select>

            <div className={styles.mobileSort}>
              <Button onClick={toggleSort} variant="secondary">
                Дата {sortOrder === 'asc' ? '↑' : '↓'}
              </Button>
            </div>
          </div>

          {isLoading ? (
            <Loader label="Загружаем заявки" />
          ) : error ? (
            <p className={styles.listError} role="alert">
              {error}
            </p>
          ) : tickets.length === 0 ? (
            <div className={styles.emptyState} role="status">
              <h2>{hasActiveFilters ? 'Ничего не найдено' : 'Заявок пока нет'}</h2>
              <p>
                {hasActiveFilters
                  ? 'Попробуйте изменить поисковый запрос или выбрать другие фильтры.'
                  : 'Нажмите «Новая заявка», чтобы создать первую.'}
              </p>
            </div>
          ) : (
            <>
              {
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
                              <span className={styles.statusBadge} data-status={ticket.status}>
                                {statusLabels[ticket.status]}
                              </span>
                            </td>

                            <td>
                              <span
                                className={styles.priorityLabel}
                                data-priority={ticket.priority}
                              >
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
                    <span>{paginationText}</span>

                    <div className={styles.paginationControls}>
                      <button
                        type="button"
                        className={styles.pageButton}
                        aria-label="Предыдущая страница"
                        onClick={() => {
                          setPage(page - 1);
                        }}
                        disabled={page === 1}
                      >
                        ←
                      </button>

                      <span>
                        {page} / {ticketsResponse?.pageCount}
                      </span>

                      <button
                        type="button"
                        className={styles.pageButton}
                        aria-label="Следующая страница"
                        onClick={() => {
                          setPage(page + 1);
                        }}
                        disabled={page >= (ticketsResponse?.pageCount ?? 1)}
                      >
                        →
                      </button>
                    </div>
                  </nav>
                </>
              }
            </>
          )}
        </div>
      </main>
      {isCreateOpen && (
        <TicketModal
          mode="create"
          token={token}
          onClose={() => setIsCreateOpen(false)}
          onCreate={handleCreateTicket}
        />
      )}
    </>
  );
}
