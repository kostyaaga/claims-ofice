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

export type TicketComment = {
  id: number;
  author: string;
  authorId: number;
  text: string;
  time: string;
};

export type TicketDetails = Ticket & {
  assignee: string | null;
  assigneeId: number | null;
  description: string;
  comments: TicketComment[];
};
