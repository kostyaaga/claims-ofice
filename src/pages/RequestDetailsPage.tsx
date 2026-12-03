import { Link, useParams } from 'react-router';
import Button from '../components/Button/Button.tsx';
import Header from '../components/Header/Header.tsx';
import { mockTicketDetails } from './mockTicketDetails';
import styles from './RequestDetailsPage.module.scss';
import { formatCommentTime, formatTicketDate, priorityLabels, statusLabels } from './ticketLabels';
import { useState } from 'react';
import TicketModal from '../components/TicketModal/TicketModal.tsx';

function getInitials(author: string) {
  return author
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

export default function RequestDetailsPage() {
  const { id } = useParams();
  const ticket = mockTicketDetails.find((item) => String(item.id) === id);

  const [modalMode, setModalMode] = useState<'edit' | 'delete' | null>(null);

  return (
    <>
      <Header userName="Анна Смирнова" />

      <main className={`container ${styles.page}`}>
        <Link to="/requests" className={styles.backLink}>
          <span aria-hidden="true">←</span> К заявкам
        </Link>

        {ticket ? (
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
                  Комментарии <span className={styles.commentCount}>{ticket.comments.length}</span>
                </h2>

                {ticket.comments.length > 0 ? (
                  <ul className={styles.commentList}>
                    {ticket.comments.map((comment) => (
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

                <div className={styles.commentForm}>
                  <label htmlFor="new-comment">Новый комментарий</label>
                  <textarea
                    id="new-comment"
                    name="comment"
                    rows={2}
                    placeholder="Напишите комментарий"
                  />
                  <Button type="button">Отправить</Button>
                </div>
              </section>
            </div>
          </>
        ) : (
          <div className={styles.pageHeading}>
            <h1 className={styles.title}>Заявка не найдена</h1>
          </div>
        )}
      </main>
      {ticket && modalMode && (
        <TicketModal mode={modalMode} ticket={ticket} onClose={() => setModalMode(null)} />
      )}
    </>
  );
}
