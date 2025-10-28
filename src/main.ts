import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import { createPinia } from "pinia";
import App from "./App.vue";
import Landing from "./views/Landing.vue";
import Login from "./views/Login.vue";
import Signup from "./views/Signup.vue";
import Dashboard from "./views/Dashboard.vue";
import Tickets from "./views/Tickets.vue";
import "./style.css";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Landing },
    { path: "/auth/login", component: Login },
    { path: "/auth/signup", component: Signup },
    { path: "/dashboard", component: Dashboard, meta: { requiresAuth: true } },
    { path: "/tickets", component: Tickets, meta: { requiresAuth: true } },
  ],
});

router.beforeEach(
  (
    to,
    // @ts-ignore allow the unused from
    from,
    next,
  ) => {
    const session = localStorage.getItem("ticketapp_session");
    if (to.meta.requiresAuth && !session) {
      next("/auth/login");
    } else {
      next();
    }
  },
);

const app = createApp(App);
app.use(router);
app.use(createPinia());
app.mount("#app");
