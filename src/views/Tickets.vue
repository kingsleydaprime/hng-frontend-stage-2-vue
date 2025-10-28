<template>
  <div class="container">
    <header style="padding: 1rem">
      <h1>Manage Tickets</h1>
    </header>
    <div class="decor-circle decor-circle-2"></div>
    <form @submit.prevent="handleSubmit" class="card" style="margin: 1rem 0">
      <input
        v-model="form.title"
        type="text"
        placeholder="Title *"
        required
        aria-label="Ticket Title"
      />
      <p v-if="error && !form.title" class="error">{{ error }}</p>
      <textarea
        v-model="form.description"
        placeholder="Description (optional)"
        aria-label="Description"
        rows="3"
      ></textarea>
      <select v-model="form.status" required aria-label="Status">
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>
      <p
        v-if="error && !['open', 'in_progress', 'closed'].includes(form.status)"
        class="error"
      >
        {{ error }}
      </p>
      <input
        v-model="form.priority"
        type="text"
        placeholder="Priority (optional)"
        aria-label="Priority"
      />
      <button type="submit">{{ editing ? "Update" : "Create" }} Ticket</button>
      <p v-if="success" class="success">{{ success }}</p>
    </form>
    <section class="grid">
      <div
        v-for="ticket in ticketsStore.tickets"
        :key="ticket.id"
        class="card"
        role="article"
        :aria-label="`Ticket: ${ticket.title}`"
      >
        <h3>{{ ticket.title }}</h3>
        <p v-if="ticket.description">{{ ticket.description }}</p>
        <span :class="`status ${ticket.status}`">{{
          ticket.status.replace("_", " ")
        }}</span>
        <p>Priority: {{ ticket.priority || "None" }}</p>
        <button @click="editTicket(ticket)">Edit</button>
        <button @click="ticketsStore.deleteTicket(ticket.id)">Delete</button>
      </div>
    </section>
    <div v-if="toast" class="toast">{{ toast }}</div>
    <footer>&copy; 2025 TicketMaster Pro</footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useTicketsStore } from "../stores/tickets";
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";
import type { Ticket, TicketForm } from "../types";

const router = useRouter();
const ticketsStore = useTicketsStore();
const authStore = useAuthStore();
const form = ref<TicketForm>({
  title: "",
  description: "",
  status: "open",
  priority: "",
});
const editing = ref<boolean>(false);
const editId = ref<number | null>(null);
const error = ref<string>("");
const success = ref<string>("");
const toast = ref<string>("");

const handleSubmit = (): void => {
  const validationError = ticketsStore.validateTicket(form.value);
  if (validationError) {
    error.value = validationError;
    toast.value = validationError;
    setTimeout(() => {
      toast.value = "";
      error.value = "";
    }, 3000);
    return;
  }
  if (editing.value) {
    ticketsStore.updateTicket(editId.value!, form.value);
    success.value = "Ticket updated successfully";
    editing.value = false;
    editId.value = null;
  } else {
    ticketsStore.createTicket(form.value);
    success.value = "Ticket created successfully";
    form.value = { title: "", description: "", status: "open", priority: "" };
  }
  setTimeout(() => (success.value = ""), 3000);
};

const editTicket = (ticket: Ticket): void => {
  form.value = { ...ticket };
  editing.value = true;
  editId.value = ticket.id;
};

onMounted(() => {
  if (!authStore.user) {
    router.push("/auth/login");
  }
});

watch(
  () => ticketsStore.tickets,
  (newTickets) => {
    if (
      editing.value &&
      !newTickets.some((t: Ticket) => t.id === editId.value)
    ) {
      editing.value = false;
      editId.value = null;
      form.value = { title: "", description: "", status: "open", priority: "" };
    }
  },
  { deep: true },
);
</script>
