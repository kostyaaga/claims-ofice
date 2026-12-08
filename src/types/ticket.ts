export type TicketStatus = 'new' | 'progress' | 'done';
export type TicketPriority = 'low' | 'normal' | 'high';
export type TicketCategory = 'Доступы' | 'Оборудование' | 'Программы' | 'Сеть';

export type Ticket = {
  id: number;
  title: string;
  category: TicketCategory;
  status: TicketStatus;
  priority: TicketPriority;
  assignee: string;
  assigneeId: number | null;
  created: string;
};

export type TicketsResponse = {
  items: Ticket[];
  total: number;
  totalAll: number;
  page: number;
  pageSize: number;
  pageCount: number;
  statusCounts: Record<TicketStatus | 'all', number>;
};

export type TicketDetails = Ticket & {
  assignee: string | null;
  assigneeId: number | null;
  description: string;
  comments: TicketComment[];
};

export type CreateTicketInput = {
  category: TicketCategory;
  description: string;
  priority?: TicketPriority;
  title: string;
  assigneeId?: number | null;
};

export type UpdateTicketInput = Partial<CreateTicketInput> & { status?: TicketStatus };

export type TicketComment = {
  id: number;
  author: string;
  authorId: number | null;
  text: string;
  time: string;
};
