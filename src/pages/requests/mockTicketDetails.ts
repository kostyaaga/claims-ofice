import type { TicketDetails } from '../../types/ticket.ts';
import { mockTickets } from './mockTickets.ts';

type DetailsFields = Pick<TicketDetails, 'assignee' | 'assigneeId' | 'description' | 'comments'>;

const vpnDetails: DetailsFields = {
  assignee: 'Анна Волкова',
  assigneeId: 1,
  description:
    'После обновления клиента VPN подключение обрывается на этапе авторизации. ' +
    'Проблема повторяется дома и в офисе.',
  comments: [
    {
      id: 1,
      author: 'Олег Смирнов',
      authorId: 2,
      text: 'Приложение показывает ошибку после ввода кода подтверждения.',
      time: '2026-12-03T03:35:00.000Z',
    },
    {
      id: 2,
      author: 'Анна Волкова',
      authorId: 1,
      text: 'Взяла в работу, проверю журнал подключения.',
      time: '2026-12-03T04:03:00.000Z',
    },
  ],
};

export const mockTicketDetails: TicketDetails[] = mockTickets.map((ticket) => {
  if (ticket.id === 108) {
    return { ...ticket, ...vpnDetails };
  }

  return {
    ...ticket,
    assignee: null,
    assigneeId: null,
    description: '',
    comments: [],
  };
});
