import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { Ticket, TicketForm, Stats } from "../types";

export const useTicketsStore = defineStore("tickets", () => {
  const tickets = ref<Ticket[]>(
    JSON.parse(localStorage.getItem("tickets") || "[]"),
  );

  const saveTickets = (newTickets: Ticket[]): void => {
    localStorage.setItem("tickets", JSON.stringify(newTickets));
    tickets.value = newTickets;
  };

  const stats = computed<Stats>(() => ({
    total: tickets.value.length,
    open: tickets.value.filter((t) => t.status === "open").length,
    resolved: tickets.value.filter((t) => t.status === "closed").length,
  }));

  const createTicket = (ticket: TicketForm): void => {
    const newTicket: Ticket = { ...ticket, id: Date.now() };
    saveTickets([...tickets.value, newTicket]);
  };

  const updateTicket = (id: number, ticket: TicketForm): void => {
    const updated = tickets.value.map((t) =>
      t.id === id ? { ...ticket, id } : t,
    );
    saveTickets(updated);
  };

  const deleteTicket = (id: number): void => {
    if (confirm("Delete this ticket?")) {
      saveTickets(tickets.value.filter((t) => t.id !== id));
    }
  };

  const validateTicket = (ticket: TicketForm): string => {
    if (!ticket.title) return "Title is required";
    if (!["open", "in_progress", "closed"].includes(ticket.status))
      return "Status must be open, in_progress, or closed";
    if (ticket.description && ticket.description.length > 500)
      return "Description too long";
    return "";
  };

  return {
    tickets,
    stats,
    createTicket,
    updateTicket,
    deleteTicket,
    validateTicket,
  };
});
