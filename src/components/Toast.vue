<template>
  <div class="toast-container" aria-hidden="toasts.length === 0">
    <div
      v-for="t in toasts"
      :key="t.id"
      :class="['toast', t.type]"
      role="status"
      aria-live="polite"
    >
      {{ t.message }}
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return { toasts: [] };
  },
  created() {
    window.addEventListener("ticketapp:toast", this.onToast);
  },
  beforeUnmount() {
    window.removeEventListener("ticketapp:toast", this.onToast);
  },
  methods: {
    onToast(e) {
      const id = Date.now() + Math.random();
      const t = {
        id,
        message: e.detail.message,
        type: e.detail.type || "info",
      };
      this.toasts.unshift(t);
      setTimeout(() => {
        this.toasts = this.toasts.filter((x) => x.id !== id);
      }, 4200);
    },
  },
};
</script>

<style scoped></style>
