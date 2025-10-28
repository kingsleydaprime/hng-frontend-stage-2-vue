import { defineStore } from "pinia";
import { ref } from "vue";
import { useRouter } from "vue-router";
import type { User } from "../types";

export const useAuthStore = defineStore("auth", () => {
  const router = useRouter();
  const user = ref<User | null>(
    localStorage.getItem("ticketapp_session")
      ? JSON.parse(localStorage.getItem("ticketapp_session")!)
      : null,
  );

  const login = (token: string): void => {
    const userData: User = { token };
    localStorage.setItem("ticketapp_session", JSON.stringify(userData));
    user.value = userData;
    router.push("/dashboard");
  };

  const logout = (): void => {
    localStorage.removeItem("ticketapp_session");
    user.value = null;
    router.push("/");
  };

  return { user, login, logout };
});
