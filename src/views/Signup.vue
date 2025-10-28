<template>
  <div class="container" style="padding: 2rem 0">
    <div class="decor-circle decor-circle-2"></div>
    <div class="card" style="max-width: 400px; margin: 0 auto">
      <h2>Signup</h2>
      <form @submit.prevent="handleSubmit">
        <input
          v-model="form.username"
          type="text"
          placeholder="Username"
          required
          aria-label="Username"
        />
        <input
          v-model="form.email"
          type="email"
          placeholder="Email"
          required
          aria-label="Email"
        />
        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          required
          aria-label="Password"
        />
        <p v-if="error" class="error">{{ error }}</p>
        <button type="submit">Signup</button>
      </form>
      <router-link to="/auth/login">Already have an account? Login</router-link>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
    <footer>&copy; 2025 TicketMaster Pro</footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "../stores/auth";
// import { useRouter } from "vue-router";

interface SignupForm {
  username: string;
  email: string;
  password: string;
}

// const router = useRouter();
const authStore = useAuthStore();
const form = ref<SignupForm>({ username: "", email: "", password: "" });
const error = ref<string>("");
const toast = ref<string>("");

const handleSubmit = (): void => {
  if (form.value.password.length < 6) {
    error.value = "Password must be at least 6 characters";
    toast.value = "Signup failed.";
    setTimeout(() => {
      toast.value = "";
      error.value = "";
    }, 3000);
    return;
  }
  setTimeout(() => {
    authStore.login("mocktoken");
    toast.value = "Signup successful!";
    setTimeout(() => (toast.value = ""), 2000);
  }, 1000);
};
</script>
