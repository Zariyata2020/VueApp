<template>
  <div class="ticket-card">
    <div
      style="display: flex; justify-content: space-between; align-items: center"
    >
      <h4 style="margin: 0">{{ ticket.title }}</h4>
      <span :class="['tag', statusClass]" aria-hidden>{{
        ticket.status.replace("_", " ")
      }}</span>
    </div>
    <p class="small-muted">{{ ticket.description || "—" }}</p>
    <div style="display: flex; gap: 8px; margin-top: 8px">
      <button class="btn secondary" @click="$emit('edit', ticket)">Edit</button>
      <button class="btn" @click="$emit('delete', ticket)">Delete</button>
    </div>
  </div>
</template>

<script>
export default {
  props: { ticket: { type: Object, required: true } },
  computed: {
    statusClass() {
      return this.ticket.status === "open"
        ? "open"
        : this.ticket.status === "in_progress"
        ? "in_progress"
        : "closed";
    },
  },
};
</script>

<style scoped></style>
