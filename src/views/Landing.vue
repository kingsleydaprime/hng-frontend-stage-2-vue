<template>
  <div class="container">
    <header>
      <h1>TicketMaster Pro</h1>
      <button @click="toggleTheme">Toggle Theme</button>
    </header>
    <section class="hero">
      <div class="decor-circle decor-circle-1"></div>
      <div style="position: relative; z-index: 1">
        <h2>Streamline Your Ticket Management</h2>
        <p>Efficiently create, track, and resolve tickets with ease.</p>
        <div style="margin: 2rem 0">
          <router-link to="/auth/login">
            <button>Login</button>
          </router-link>
          <router-link to="/auth/signup" style="margin-left: 1rem">
            <button>Get Started</button>
          </router-link>
        </div>
      </div>
    </section>
    <section class="grid">
      <div class="card">
        <h3>Fast CRUD Operations</h3>
        <p>Seamlessly manage tickets.</p>
      </div>
      <div class="card">
        <h3>Secure Authentication</h3>
        <p>Protected access guaranteed.</p>
      </div>
    </section>
    <footer>&copy; 2025 TicketMaster Pro</footer>
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck Do not check this for now
const toggleTheme = window.toggleTheme;
</script>
