import { useEffect, useState } from 'react';

import type {
  CreateTicketInput,
  TicketPriority,
  TicketsResponse,
  TicketStatus,
} from '../../../types/ticket.ts';
import { addTicket, getTickets } from '../../../api/ticketsApi.ts';
import { usePageTitle } from '../../../hook/usePageTitle.ts';

import Button from '../../../components/Button/Button.tsx';
import TicketModal from '../../../components/TicketModal/TicketModal.tsx';

import Loader from '../../../components/Loader/Loader.tsx';
import Typography from '../../../components/Typography/Typography.tsx';

import RequestsList from './components/RequestsList/RequestsList.tsx';
import RequestsPagination from './components/RequestsPagination/RequestsPagination.tsx';
import RequestStatusFilter from './components/RequestStatusFilters/RequestStatusFilters.tsx';
import RequestsToolbar from './components/RequestsToolbar/RequestsToolbar.tsx';

import styles from './RequestsPage.module.scss';

function getPaginationText(response: TicketsResponse | null): string {
  if (!response || response.items.length === 0) {
    return '';
  }

  const { page, pageSize, items, total } = response;
  const offset = (page - 1) * pageSize;

  return `Показано ${offset + 1}–${offset + items.length} из ${total}`;
}

export default function RequestsPage() {
  const [ticketsResponse, setTicketsResponse] = useState<TicketsResponse | null>(null);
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

  usePageTitle('Заявки');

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
  const paginationText = getPaginationText(ticketsResponse);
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
          <RequestStatusFilter
            selectedStatus={selectedStatus}
            statusCounts={ticketsResponse?.statusCounts}
            onStatusChange={(status) => {
              setSelectedStatus(status);
              setPage(1);
            }}
          />

          <RequestsToolbar
            search={search}
            selectedPriority={selectedPriority}
            sortOrder={sortOrder}
            onSearchChange={setSearch}
            onPriorityChange={(priority) => {
              setSelectedPriority(priority);
              setPage(1);
            }}
            onSortToggle={toggleSort}
          />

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
              <RequestsList tickets={tickets} />
              <RequestsPagination
                page={page}
                pageCount={ticketsResponse?.pageCount ?? 1}
                paginationText={paginationText}
                onPageChange={setPage}
              />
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
