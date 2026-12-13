import { type SubmitEventHandler, useEffect, useId, useState } from 'react';

import type {
  TicketDetails,
  TicketCategory,
  CreateTicketInput,
  UpdateTicketInput,
} from '../../types/ticket';

import Button from '../Button/Button';
import Modal from '../Modal/Modal';

import type { UserSummary } from '../../types/auth.ts';
import { getUsers } from '../../api/authApi.ts';
import { useToast } from '../Toast/ToastContext.ts';

import Loader from '../Loader/Loader.tsx';
import Input from '../Input/Input.tsx';

import styles from './TicketModal.module.scss';
import Typography from '../Typography/Typography.tsx';

type TicketModalProps = {
  onClose: () => void;
  onUpdate?: (input: UpdateTicketInput) => Promise<void>;
  onDelete?: () => Promise<void>;
} & (
  | { mode: 'create'; ticket?: never; onCreate: (input: CreateTicketInput) => Promise<void> }
  | { mode: 'edit' | 'delete'; ticket: TicketDetails; onCreate?: never }
);

const categories: TicketCategory[] = ['Доступы', 'Сеть', 'Оборудование', 'Программы'];

export default function TicketModal({
  mode,
  ticket,
  onClose,
  onCreate,
  onUpdate,
  onDelete,
}: TicketModalProps) {
  const id = useId();
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [assigneeValue, setAssigneeValue] = useState(() => String(ticket?.assigneeId ?? ''));
  const [error, setError] = useState<string | null>(null);
  const [errorUsers, setErrorUsers] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const showToast = useToast();

  useEffect(() => {
    let cancelled = false;
    if (mode === 'delete') return;
    async function loadUsers() {
      setIsLoading(true);
      setErrorUsers(null);
      try {
        const result = await getUsers();
        if (!cancelled) {
          setUsers(result);
        }
      } catch (error) {
        if (!cancelled) {
          setErrorUsers(
            error instanceof Error ? error.message : 'Не удалось загрузить пользователей.',
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadUsers();

    return () => {
      cancelled = true;
    };
  }, [mode]);

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const title = formData.get('title');
    const description = formData.get('description');
    const categoryValue = formData.get('category');
    const priority = formData.get('priority');

    const category = categories.find((option) => option === categoryValue);

    if (
      typeof title !== 'string' ||
      typeof description !== 'string' ||
      category === undefined ||
      (priority !== 'low' && priority !== 'normal' && priority !== 'high')
    ) {
      return;
    }

    const input: CreateTicketInput = {
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      assigneeId: assigneeValue === '' ? null : Number(assigneeValue),
    };

    if (input.title.length < 5 || input.title.length > 100) {
      setError('Название должно содержать от 5 до 100 символов.');
      return;
    }

    if (input.description.length < 10 || input.description.length > 1000) {
      setError('Описание должно содержать от 10 до 1000 символов.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      if (mode === 'create') {
        await onCreate(input);
        showToast('success', 'Заявка создана.');
      } else if (mode === 'edit' && onUpdate) {
        const status = formData.get('status');

        if (status !== 'new' && status !== 'progress' && status !== 'done') {
          setError('Выберите статус заявки.');
          return;
        }

        await onUpdate({ ...input, status });
        showToast('success', 'Изменения сохранены.');
      }
    } catch (error) {
      const message =
        mode === 'edit' ? 'Не удалось сохранить изменения.' : 'Не удалось создать заявку.';

      setError(error instanceof Error ? error.message : message);
      showToast('error', message);
    } finally {
      setIsSubmitting(false);
    }
  };

  async function handleConfirmDelete() {
    if (!onDelete || isSubmitting) return;

    setError(null);
    setIsSubmitting(true);

    try {
      await onDelete();
      showToast('success', 'Заявка удалена.');
    } catch (error) {
      const message = 'Не удалось удалить заявку.';

      setError(error instanceof Error ? error.message : message);
      showToast('error', message);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (mode === 'delete') {
    return (
      <Modal title="Удалить заявку?" onClose={onClose}>
        <Typography as="p" variant="body" className={styles.message}>
          Заявка #{ticket.id} и её комментарии будут удалены.
        </Typography>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={handleConfirmDelete}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Удаляем…' : 'Удалить заявку'}
          </Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={mode === 'create' ? 'Новая заявка' : 'Редактировать заявку'} onClose={onClose}>
      {isLoading ? (
        <Loader />
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor={`${id}-title`}>Название</label>
            <Input
              id={`${id}-title`}
              name="title"
              placeholder="Что случилось?"
              defaultValue={ticket?.title ?? ''}
              required
              className={styles.titleInput}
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
                defaultValue={ticket?.priority ?? 'normal'}
              >
                <option value="low">Низкий</option>
                <option value="normal">Средний</option>
                <option value="high">Высокий</option>
              </select>
            </div>

            {mode === 'edit' && (
              <div className={styles.field}>
                <label htmlFor={`${id}-status`}>Статус</label>
                <select id={`${id}-status`} name="status" defaultValue={ticket.status}>
                  <option value="new">Новая</option>
                  <option value="progress">В работе</option>
                  <option value="done">Решена</option>
                </select>
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor={`${id}-assignee`}>Исполнитель</label>
              <select
                id={`${id}-assignee`}
                name="assigneeId"
                value={assigneeValue}
                onChange={(event) => setAssigneeValue(event.currentTarget.value)}
              >
                <option value="">Не назначен</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <Typography as="p" variant="small" className={styles.submitError} role="alert">
              {error}
            </Typography>
          )}

          {errorUsers && (
            <Typography as="p" variant="small" className={styles.submitError} role="alert">
              {errorUsers}
            </Typography>
          )}

          <div className={styles.actions}>
            <Button variant="secondary" onClick={onClose}>
              Отмена
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {mode === 'create'
                ? isSubmitting
                  ? 'Создаём заявку…'
                  : 'Создать заявку'
                : 'Сохранить изменения'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
