<template>
  <div>
    <div class="stats">
      <div class="card">
        <h3>Total tickets</h3>
        <p class="small-muted">{{ total }}</p>
      </div>
      <div class="card">
        <h3>Open</h3>
        <p class="small-muted">{{ open }}</p>
      </div>
      <div class="card">
        <h3>Resolved</h3>
        <p class="small-muted">{{ closed }}</p>
      </div>
    </div>

    <div class="card">
      <h3>Quick actions</h3>
      <p class="small-muted">Manage your tickets:</p>
      <router-link to="/tickets"
        ><button class="btn">Open Ticket Manager</button></router-link
      >
    </div>
  </div>
</template>

<script>
const TICKETS_KEY = "ticketapp_tickets";
function loadTickets() {
  try {
    return JSON.parse(localStorage.getItem(TICKETS_KEY) || "[]");
  } catch {
    return [];
  }
}
export default {
  data() {
    return { tickets: loadTickets() };
  },
  computed: {
    total() {
      return this.tickets.length;
    },
    open() {
      return this.tickets.filter((t) => t.status === "open").length;
    },
    closed() {
      return this.tickets.filter((t) => t.status === "closed").length;
    },
  },
  created() {
    window.addEventListener("storage", () => (this.tickets = loadTickets()));
  },
};
</script>

<style scoped></style>
