import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import Landing from "./pages/Landing.vue";
import Login from "./pages/auth/Login.vue";
import Signup from "./pages/auth/Signup.vue";
import Dashboard from "./pages/Dashboard.vue";
import Tickets from "./pages/Tickets.vue";
import "./styles.css";

const SESSION_KEY = "ticketapp_session";

function requireAuth() {
  return !!localStorage.getItem(SESSION_KEY);
}

const routes = [
  { path: "/", component: Landing },
  { path: "/auth/login", component: Login },
  { path: "/auth/signup", component: Signup },
  { path: "/dashboard", component: Dashboard, meta: { requiresAuth: true } },
  {
    path: "/tickets/:catchAll(.*)*",
    component: Tickets,
    meta: { requiresAuth: true },
  },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !requireAuth()) {
    return next("/auth/login");
  }
  next();
});

const app = createApp(App);
// simple toast helper that dispatches a global event listened by Toast.vue
app.config.globalProperties.$toast = (message, type = "info") => {
  window.dispatchEvent(
    new CustomEvent("ticketapp:toast", { detail: { message, type } })
  );
};

app.use(router).mount("#app");
