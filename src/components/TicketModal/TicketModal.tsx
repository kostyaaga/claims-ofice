import { useId } from 'react';
import type { TicketDetails } from '../../types/ticket';
import Button from '../Button/Button';
import Modal from '../Modal/Modal';
import styles from './TicketModal.module.scss';

type TicketModalProps = { onClose: () => void } & (
  { mode: 'create'; ticket?: never } | { mode: 'edit' | 'delete'; ticket: TicketDetails }
);

const categories = ['Доступы', 'Сеть', 'Оборудование', 'Программы'];

export default function TicketModal({ mode, ticket, onClose }: TicketModalProps) {
  const id = useId();

  if (mode === 'delete') {
    return (
      <Modal title="Удалить заявку?" onClose={onClose}>
        <p className={styles.message}>Заявка #{ticket.id} и её комментарии будут удалены.</p>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button variant="danger">Удалить заявку</Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={mode === 'create' ? 'Новая заявка' : 'Редактировать заявку'} onClose={onClose}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <div className={styles.field}>
          <label htmlFor={`${id}-title`}>Название</label>
          <input
            id={`${id}-title`}
            name="title"
            placeholder="Что случилось?"
            defaultValue={ticket?.title ?? ''}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor={`${id}-description`}>Описание</label>
          <textarea
            id={`${id}-description`}
            name="description"
            rows={3}
            placeholder="Опишите проблему"
            defaultValue={ticket?.description ?? ''}
            required
          />
        </div>

        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <label htmlFor={`${id}-category`}>Категория</label>
            <select
              id={`${id}-category`}
              name="category"
              defaultValue={ticket?.category ?? ''}
              required
            >
              <option value="" disabled>
                Выберите
              </option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor={`${id}-priority`}>Приоритет</label>
            <select
              id={`${id}-priority`}
              name="priority"
              defaultValue={ticket?.priority ?? 'medium'}
            >
              <option value="low">Низкий</option>
              <option value="medium">Средний</option>
              <option value="high">Высокий</option>
            </select>
          </div>

          {mode === 'edit' && (
            <div className={styles.field}>
              <label htmlFor={`${id}-status`}>Статус</label>
              <select id={`${id}-status`} name="status" defaultValue={ticket.status}>
                <option value="new">Новая</option>
                <option value="in-progress">В работе</option>
                <option value="resolved">Решена</option>
              </select>
            </div>
          )}

          <div className={styles.field}>
            <label htmlFor={`${id}-assignee`}>Исполнитель</label>
            <select id={`${id}-assignee`} name="assigneeId" defaultValue={ticket?.assigneeId ?? ''}>
              <option value="">Не назначен</option>
              {ticket?.assigneeId != null && (
                <option value={ticket.assigneeId}>{ticket.assignee}</option>
              )}
              {ticket?.assigneeId !== 1 && <option value="1">Анна Волкова</option>}
            </select>
          </div>
        </div>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button type="submit">
            {mode === 'create' ? 'Создать заявку' : 'Сохранить изменения'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
