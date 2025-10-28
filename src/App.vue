<template>
  <div class="app-root">
    <Header :authed="authed" @logout="handleLogout" />
    <main class="container">
      <router-view />
    </main>
    <Toast />
    <Footer />
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from "vue";
import Header from "./components/Header.vue";
import Footer from "./components/Footer.vue";
import Toast from "./components/Toast.vue";

const SESSION_KEY = "ticketapp_session";

export default {
  components: { Header, Footer, Toast },
  setup() {
    const authed = ref(!!localStorage.getItem(SESSION_KEY));

    const onStorage = () => {
      authed.value = !!localStorage.getItem(SESSION_KEY);
    };
    onMounted(() => window.addEventListener("storage", onStorage));
    onBeforeUnmount(() => window.removeEventListener("storage", onStorage));

    function handleLogout() {
      localStorage.removeItem(SESSION_KEY);
      authed.value = false;
      window.location.href = "/";
    }

    return { authed, handleLogout };
  },
};
</script>

<style scoped>
/* component-level spacing kept minimal; global styles in styles.css */
</style>
