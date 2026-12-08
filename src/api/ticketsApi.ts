import type {
  TicketsResponse,
  TicketDetails,
  TicketComment,
  CreateTicketInput,
  UpdateTicketInput,
} from '../types/ticket.ts';
import { authorizedFetch } from './apiClient.ts';

export async function getTickets(
  token: string,
  status: string,
  priority: string,
  q: string,
  sort: string,
  page: number,
): Promise<TicketsResponse> {
  const params = new URLSearchParams({ status, priority, q, sort, page: String(page) });
  const response = await authorizedFetch(`/api/bid?${params.toString()}`, token);

  if (!response.ok) {
    throw new Error('Ошибка получения заявок');
  }

  return response.json();
}

export async function getTicketById(token: string, id: number): Promise<TicketDetails | null> {
  const response = await authorizedFetch(`/api/bid/${id}`, token);

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error('Не удалось загрузить заявку');
  }

  return response.json();
}

export async function addTicket(token: string, input: CreateTicketInput): Promise<TicketDetails> {
  const response = await authorizedFetch(`/api/bid`, token, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error('Не удалось создать заявку');
  }

  return response.json();
}

export async function updateTicket(
  token: string,
  ticketId: number,
  input: UpdateTicketInput,
): Promise<TicketDetails> {
  const response = await authorizedFetch(`/api/bid/${ticketId}`, token, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error('Не удалось изменить заявку');
  }

  return response.json();
}

export async function deleteTicket(token: string, ticketId: number): Promise<void> {
  const response = await authorizedFetch(`/api/bid/${ticketId}`, token, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Не удалось удалить заявку');
  }
}

export async function addTicketComment(
  token: string,
  ticketId: number,
  text: string,
): Promise<TicketComment> {
  const response = await authorizedFetch(`/api/bid/${ticketId}/comments`, token, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error('Не удалось создать коментарий');
  }

  return response.json();
}
