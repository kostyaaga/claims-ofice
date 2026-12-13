import { Link } from 'react-router';
import { useEffect, useState } from 'react';

import type {
  CreateTicketInput,
  TicketPriority,
  TicketsResponse,
  TicketStatus,
} from '../../types/ticket.ts';
import { formatTicketDate } from './ticketLabels.ts';
import { addTicket, getTickets } from '../../api/ticketsApi.ts';

import Button from '../../components/Button/Button.tsx';
import TicketModal from '../../components/TicketModal/TicketModal.tsx';
import TicketStatusBadge from '../../components/TicketStatusBadge/TicketStatusBadge.tsx';

import styles from './RequestsPage.module.scss';
import Loader from '../../components/Loader/Loader.tsx';
import TicketPriorityLabel from '../../components/TicketPriorityLabel/TicketPriorityLabel.tsx';
import Input from '../../components/Input/Input.tsx';
import Typography from '../../components/Typography/Typography.tsx';

const statusFilters: { id: TicketStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'new', label: 'Новые' },
  { id: 'progress', label: 'В работе' },
  { id: 'done', label: 'Решённые' },
];

export default function RequestsPage() {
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
  }, [selectedStatus, selectedPriority, debouncedSearch, sortOrder, page, reloadKey]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  async function handleCreateTicket(input: CreateTicketInput) {
    await addTicket(input);
    setIsCreateOpen(false);
    setReloadKey((previous) => previous + 1);
  }

  const toggleSort = () => {
    setSortOrder((previous) => (previous === 'asc' ? 'desc' : 'asc'));
    setPage(1);
  };

  const tickets = ticketsResponse?.items ?? [];

  let paginationText = '';

  if (ticketsResponse && ticketsResponse.items.length > 0) {
    const { page: responsePage, pageSize, items, total } = ticketsResponse;
    const offset = (responsePage - 1) * pageSize;

    paginationText = `Показано ${offset + 1}–${offset + items.length} из ${total}`;
  }

  return (
    <>
      <main className="container">
        <div className={styles.pageHeading}>
          <div>
            <Typography as="h1" variant="pageTitle">
              Заявки
            </Typography>

            <Typography as="p" variant="body" className={styles.description}>
              Обращения сотрудников в службу поддержки
            </Typography>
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
            <Input
              type="search"
              aria-label="Поиск заявок"
              placeholder="Поиск по номеру или названию"
              value={search}
              className={styles.searchInput}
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
            <Typography as="p" variant="small" className={styles.listError} role="alert">
              {error}
            </Typography>
          ) : tickets.length === 0 ? (
            <div className={styles.emptyState} role="status">
              <Typography as="h2" variant="stateTitle" className={styles.emptyTitle}>
                {hasActiveFilters ? 'Ничего не найдено' : 'Заявок пока нет'}
              </Typography>

              <Typography as="p" variant="body" className={styles.emptyDescription}>
                {hasActiveFilters
                  ? 'Попробуйте изменить поисковый запрос или выбрать другие фильтры.'
                  : 'Нажмите «Новая заявка», чтобы создать первую.'}
              </Typography>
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
          onClose={() => setIsCreateOpen(false)}
          onCreate={handleCreateTicket}
        />
      )}
    </>
  );
}
