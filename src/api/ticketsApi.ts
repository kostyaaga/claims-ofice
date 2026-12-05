import type { TicketsResponse } from '../types/ticket.ts';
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
