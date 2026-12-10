import { type SubmitEventHandler, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';

import {
  formatCommentTime,
  formatTicketDate,
  priorityLabels,
  statusLabels,
} from './ticketLabels.ts';
import type { TicketDetails, UpdateTicketInput } from '../../types/ticket.ts';
import {
  addTicketComment,
  deleteTicket,
  getTicketById,
  updateTicket,
} from '../../api/ticketsApi.ts';

import Button from '../../components/Button/Button.tsx';
import TicketModal from '../../components/TicketModal/TicketModal.tsx';
import Loader from '../../components/Loader/Loader.tsx';

import styles from './RequestDetailsPage.module.scss';

type RequestDetailsPageProps = {
  token: string;
};

function getInitials(author: string) {
  return author
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

export default function RequestDetailsPage({ token }: RequestDetailsPageProps) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [ticket, setTicket] = useState<TicketDetails | null>();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [commentError, setCommentError] = useState<string | null>(null);
  const [isSendingComment, setIsSendingComment] = useState(false);

  const [modalMode, setModalMode] = useState<'edit' | 'delete' | null>(null);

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

        const result = await getTicketById(token, ticketId);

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
  }, [token, id]);

  async function handleUpdateTicket(input: UpdateTicketInput) {
    if (!ticket) return;
    const result = await updateTicket(token, ticket.id, input);
    setTicket(result);
    setModalMode(null);
  }

  async function handleDeleteTicket() {
    if (!ticket) return;
    await deleteTicket(token, ticket.id);
    //TODO если не удастся удалить заявку?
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
      const comment = await addTicketComment(token, ticketId, text);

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

  //TODO разбить на компоненты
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
              <h1>{error ? 'Заявка недоступна' : 'Заявка не найдена'}</h1>
              <p>{error ?? 'Проверьте номер заявки или вернитесь к списку.'}</p>
            </section>
          ) : (
            <>
              <div className={styles.pageHeading}>
                <div className={styles.headingText}>
                  <p className={styles.ticketNumber}>Заявка #{ticket.id}</p>
                  <h1 className={styles.title}>{ticket.title}</h1>
                </div>

                <div className={styles.actions}>
                  <Button variant="secondary" onClick={() => setModalMode('edit')}>
                    Редактировать
                  </Button>
                  <Button variant="danger" onClick={() => setModalMode('delete')}>
                    Удалить
                  </Button>
                </div>
              </div>

              <div className={styles.content}>
                <section className={`${styles.panel} ${styles.description}`}>
                  <h2 className={styles.panelTitle}>Описание</h2>
                  {/*//TODO вынести в ui*/}
                  <p className={styles.descriptionText}>
                    {ticket.description || 'Описание не добавлено'}
                  </p>
                </section>

                <section className={`${styles.panel} ${styles.details}`}>
                  <h2 className={styles.panelTitle}>Сведения о заявке</h2>

                  <dl className={styles.detailsList}>
                    <div className={styles.detailRow}>
                      <dt>Статус</dt>
                      <dd>
                        <span className={styles.statusBadge} data-status={ticket.status}>
                          {statusLabels[ticket.status]}
                        </span>
                      </dd>
                    </div>

                    <div className={styles.detailRow}>
                      <dt>Приоритет</dt>
                      <dd>
                        <span className={styles.priorityLabel} data-priority={ticket.priority}>
                          {priorityLabels[ticket.priority]}
                        </span>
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

                <section className={`${styles.panel} ${styles.comments}`}>
                  <h2 className={styles.panelTitle}>
                    Комментарии{' '}
                    <span className={styles.commentCount}>{ticket.comments.length}</span>
                  </h2>

                  {ticket.comments.length > 0 ? (
                    <ul className={styles.commentList}>
                      {ticket.comments.map((comment) => (
                        //TODO в отдельный компонент
                        <li key={comment.id} className={styles.comment}>
                          <span className={styles.avatar} aria-hidden="true">
                            {getInitials(comment.author)}
                          </span>

                          <div className={styles.commentBody}>
                            <div className={styles.commentMeta}>
                              <strong>{comment.author}</strong>
                              <time dateTime={comment.time}>{formatCommentTime(comment.time)}</time>
                            </div>
                            <p className={styles.commentText}>{comment.text}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={styles.emptyComments}>Комментариев пока нет</p>
                  )}

                  <form className={styles.commentForm} onSubmit={handleAddComment}>
                    <label htmlFor="new-comment">Новый комментарий</label>
                    <textarea
                      id="new-comment"
                      name="comment"
                      rows={2}
                      placeholder="Напишите комментарий"
                      disabled={isSendingComment}
                      maxLength={500}
                    />
                    <Button type="submit" disabled={isSendingComment}>
                      {isSendingComment ? 'Отправляем…' : 'Отправить'}
                    </Button>
                    {commentError && <p role="alert">{commentError}</p>}
                  </form>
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
          token={token}
          onClose={() => setModalMode(null)}
          onUpdate={modalMode === 'edit' ? handleUpdateTicket : undefined}
          onDelete={modalMode === 'delete' ? handleDeleteTicket : undefined}
        />
      )}
    </>
  );
}
