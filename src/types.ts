export interface User {
  token: string;
}

export interface Ticket {
  id: number;
  title: string;
  description?: string;
  status: "open" | "in_progress" | "closed";
  priority?: string;
}

export interface TicketForm {
  title: string;
  description?: string;
  status: "open" | "in_progress" | "closed";
  priority?: string;
}

export interface Stats {
  total: number;
  open: number;
  resolved: number;
}
