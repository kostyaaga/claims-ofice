import { type SubmitEventHandler, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';

import type { TicketDetails, UpdateTicketInput } from '../../../types/ticket.ts';
import {
  addTicketComment,
  deleteTicket,
  getTicketById,
  updateTicket,
} from '../../../api/ticketsApi.ts';
import { usePageTitle } from '../../../hook/usePageTitle.ts';

import TicketModal from '../../../components/TicketModal/TicketModal.tsx';
import Loader from '../../../components/Loader/Loader.tsx';
import Typography from '../../../components/Typography/Typography.tsx';

import RequestDetailsInfo from './components/RequestDetailsInfo/RequestDetailsInfo.tsx';
import RequestCommentsList from './components/RequestCommentsList/RequestCommentsList.tsx';
import RequestCommentForm from './components/RequestCommentForm/RequestCommentForm.tsx';

import styles from './RequestDetailsPage.module.scss';
import RequestDetailsHeader from './components/RequestDetailsHeader/RequestDetailsHeader.tsx';

export default function RequestDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [ticket, setTicket] = useState<TicketDetails | null>();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [commentError, setCommentError] = useState<string | null>(null);
  const [isSendingComment, setIsSendingComment] = useState(false);

  const [modalMode, setModalMode] = useState<'edit' | 'delete' | null>(null);

  usePageTitle(ticket?.title ?? 'Заявка');

  useEffect(() => {
    let cancelled = false;

    async function loadTicket() {
      setIsLoading(true);
      setError(null);

      try {
        const ticketId = Number(id);

        if (!Number.isSafeInteger(ticketId) || ticketId <= 0) {
          setError('Заявка не найдена');
          return;
        }

        const result = await getTicketById(ticketId);

        if (!cancelled) {
          setTicket(result);
        }
      } catch (error) {
        if (!cancelled) {
          setError(error instanceof Error ? error.message : 'Не удалось загрузить заявку.');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadTicket();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleUpdateTicket(input: UpdateTicketInput) {
    if (!ticket) return;
    const result = await updateTicket(ticket.id, input);
    setTicket(result);
    setModalMode(null);
  }

  async function handleDeleteTicket() {
    if (!ticket) return;
    await deleteTicket(ticket.id);
    navigate('/requests', { replace: true });
  }

  const handleAddComment: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (!ticket || isSendingComment) return;

    const form = event.currentTarget;
    const value = new FormData(form).get('comment');
    const text = typeof value === 'string' ? value.trim() : '';

    if (!text) return;

    const ticketId = ticket.id;

    setCommentError(null);
    setIsSendingComment(true);

    try {
      const comment = await addTicketComment(ticketId, text);

      setTicket((previousTicket) => {
        if (!previousTicket || previousTicket.id !== ticketId) {
          return previousTicket;
        }

        return {
          ...previousTicket,
          comments: [...previousTicket.comments, comment],
        };
      });

      form.reset();
    } catch (error) {
      setCommentError(error instanceof Error ? error.message : 'Не удалось добавить комментарий.');
    } finally {
      setIsSendingComment(false);
    }
  };

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <main className={`container ${styles.page}`}>
          <Link to="/requests" className={styles.backLink}>
            <span aria-hidden="true">←</span> К заявкам
          </Link>

          {error || !ticket ? (
            <section className={styles.errorState} role={error ? 'alert' : 'status'}>
              <Typography as="h1" variant="stateTitle" className={styles.errorTitle}>
                {error ? 'Заявка недоступна' : 'Заявка не найдена'}
              </Typography>

              <Typography as="p" variant="body" className={styles.errorDescription}>
                {error ?? 'Проверьте номер заявки или вернитесь к списку.'}
              </Typography>
            </section>
          ) : (
            <>
              <RequestDetailsHeader
                ticketId={ticket.id}
                title={ticket.title}
                onEdit={() => setModalMode('edit')}
                onDelete={() => setModalMode('delete')}
              />
              <div className={styles.content}>
                <section className={`${styles.panel} ${styles.description}`}>
                  <Typography as="h2" variant="sectionTitle" className={styles.panelTitle}>
                    Описание
                  </Typography>
                  <Typography as="p" variant="body" className={styles.descriptionText}>
                    {ticket.description || 'Описание не добавлено'}
                  </Typography>
                </section>

                <RequestDetailsInfo
                  ticket={ticket}
                  className={`${styles.panel} ${styles.details}`}
                />

                <section className={`${styles.panel} ${styles.comments}`}>
                  <RequestCommentsList comments={ticket.comments} />
                  <RequestCommentForm
                    onSubmit={handleAddComment}
                    isSending={isSendingComment}
                    error={commentError}
                  />
                </section>
              </div>
            </>
          )}
        </main>
      )}
      {ticket && modalMode && (
        <TicketModal
          mode={modalMode}
          ticket={ticket}
          onClose={() => setModalMode(null)}
          onUpdate={modalMode === 'edit' ? handleUpdateTicket : undefined}
          onDelete={modalMode === 'delete' ? handleDeleteTicket : undefined}
        />
      )}
    </>
  );
}
