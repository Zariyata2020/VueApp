<template>
  <div>
    <div class="card">
      <h3>{{ editing ? "Edit ticket" : "Create ticket" }}</h3>
      <form @submit.prevent="editing ? handleUpdate() : handleCreate()">
        <div class="form-row">
          <label>Title</label>
          <input v-model="form.title" />
        </div>
        <div class="form-row">
          <label>Status</label>
          <select v-model="form.status">
            <option value="open">Open</option>
            <option value="in_progress">In progress</option>
            <option value="closed">Closed</option>
          </select>
        </div>
        <div class="form-row">
          <label>Description</label>
          <textarea rows="3" v-model="form.description"></textarea>
        </div>
        <div v-if="error" style="color: crimson" role="alert">{{ error }}</div>
        <div style="display: flex; gap: 8px">
          <button class="btn" type="submit">
            {{ editing ? "Save" : "Create" }}
          </button>
          <button
            v-if="editing"
            type="button"
            class="btn secondary"
            @click="cancelEdit"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>

    <div style="margin-top: 12px">
      <div v-if="tickets.length === 0" class="card">
        No tickets yet — create one!
      </div>
      <div v-else class="tickets-grid">
        <TicketCard
          v-for="t in tickets"
          :key="t.id"
          :ticket="t"
          @edit="startEdit"
          @delete="handleDelete"
        />
      </div>
    </div>
  </div>
</template>

<script>
import TicketCard from "../components/TicketCard.vue";
const TICKETS_KEY = "ticketapp_tickets";
const VALID_STATUSES = ["open", "in_progress", "closed"];
function loadTickets() {
  try {
    return JSON.parse(localStorage.getItem(TICKETS_KEY) || "[]");
  } catch {
    return [];
  }
}

export default {
  components: { TicketCard },
  data() {
    return {
      tickets: loadTickets(),
      form: { title: "", status: "open", description: "" },
      editing: null,
      error: null,
    };
  },
  created() {
    window.addEventListener("storage", () => (this.tickets = loadTickets()));
  },
  methods: {
    saveTickets(next) {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(next));
      this.tickets = next;
    },
    validate(f) {
      if (!f.title || !f.title.trim()) return "Title is required.";
      if (!VALID_STATUSES.includes(f.status))
        return "Status must be open, in_progress or closed.";
      if (f.description && f.description.length > 1000)
        return "Description too long.";
      return null;
    },
    handleCreate() {
      const v = this.validate(this.form);
      if (v) {
        this.error = v;
        this.$toast(v, "error");
        return;
      }
      const newTicket = { ...this.form, id: Date.now() };
      const next = [newTicket, ...this.tickets];
      this.saveTickets(next);
      this.form = { title: "", status: "open", description: "" };
      this.error = null;
      this.$toast("Ticket created", "success");
    },
    startEdit(ticket) {
      this.editing = ticket;
      this.form = {
        title: ticket.title,
        status: ticket.status,
        description: ticket.description,
      };
    },
    handleUpdate() {
      const v = this.validate(this.form);
      if (v) {
        this.error = v;
        this.$toast(v, "error");
        return;
      }
      const next = this.tickets.map((t) =>
        t.id === this.editing.id ? { ...t, ...this.form } : t
      );
      this.saveTickets(next);
      this.editing = null;
      this.form = { title: "", status: "open", description: "" };
      this.error = null;
      this.$toast("Ticket updated", "success");
    },
    cancelEdit() {
      this.editing = null;
      this.form = { title: "", status: "open", description: "" };
      this.error = null;
    },
    handleDelete(ticket) {
      if (!confirm("Delete this ticket?")) return;
      const next = this.tickets.filter((t) => t.id !== ticket.id);
      this.saveTickets(next);
      this.$toast("Ticket deleted", "info");
    },
  },
};
</script>

<style scoped></style>
