<template>
  <div class="container" style="padding: 2rem 0">
    <div class="decor-circle decor-circle-2"></div>
    <div class="card" style="max-width: 400px; margin: 0 auto">
      <h2>Login</h2>
      <form @submit.prevent="handleSubmit">
        <input
          v-model="form.username"
          type="text"
          placeholder="Username"
          required
          aria-label="Username"
        />
        <p v-if="error && !form.username" class="error">{{ error }}</p>
        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          required
          aria-label="Password"
        />
        <p v-if="error" class="error">{{ error }}</p>
        <button type="submit">Login</button>
      </form>
      <router-link to="/auth/signup">Don't have an account? Signup</router-link>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
    <footer>&copy; 2025 TicketMaster Pro</footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "../stores/auth";

interface LoginForm {
  username: string;
  password: string;
}

const authStore = useAuthStore();
const form = ref<LoginForm>({ username: "", password: "" });
const error = ref<string>("");
const toast = ref<string>("");

const handleSubmit = (): void => {
  if (form.value.username === "user" && form.value.password === "testpass") {
    authStore.login("mocktoken");
  } else {
    error.value = "Invalid credentials";
    toast.value = "Login failed. Please try again.";
    setTimeout(() => {
      toast.value = "";
      error.value = "";
    }, 3000);
  }
};
</script>
