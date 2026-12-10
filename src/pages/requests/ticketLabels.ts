import type { TicketPriority, TicketStatus } from '../../types/ticket.ts';

export const statusLabels: Record<TicketStatus, string> = {
  new: 'Новая',
  progress: 'В работе',
  done: 'Решена',
};

export const priorityLabels: Record<TicketPriority, string> = {
  low: 'Низкий',
  normal: 'Средний',
  high: 'Высокий',
};

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
  timeZone: 'Asia/Tomsk', //TODO тут надо не томск смотреть, а текущий пояс пользователя
});

const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Tomsk',
});

export function formatTicketDate(value: string) {
  return dateFormatter.format(new Date(value));
}

export function formatCommentTime(value: string) {
  const date = new Date(value);
  return `${dateFormatter.format(date)}, ${timeFormatter.format(date)}`;
}
