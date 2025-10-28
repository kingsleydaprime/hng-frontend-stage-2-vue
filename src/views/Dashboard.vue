<template>
  <div class="container">
    <header>
      <h1>Dashboard</h1>
      <button @click="authStore.logout">Logout</button>
    </header>
    <div class="decor-circle decor-circle-1"></div>
    <section class="stats-grid">
      <div class="card">
        <h3>Total Tickets</h3>
        <p>{{ ticketsStore.stats.total }}</p>
      </div>
      <div class="card">
        <h3>Open Tickets</h3>
        <p>{{ ticketsStore.stats.open }}</p>
      </div>
      <div class="card">
        <h3>Resolved Tickets</h3>
        <p>{{ ticketsStore.stats.resolved }}</p>
      </div>
    </section>
    <router-link to="/tickets">
      <button>Manage Tickets</button>
    </router-link>
    <footer>&copy; 2025 TicketMaster Pro</footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "../stores/auth";
import { useTicketsStore } from "../stores/tickets";

const authStore = useAuthStore();
const ticketsStore = useTicketsStore();
</script>
