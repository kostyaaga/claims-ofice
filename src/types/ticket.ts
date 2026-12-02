export type TicketStatus = 'new' | 'in-progress' | 'resolved';
export type TicketPriority = 'high' | 'medium' | 'low';

export type Ticket = {
  id: number;
  title: string;
  category: string;
  status: TicketStatus;
  priority: TicketPriority;
  created: string;
};
