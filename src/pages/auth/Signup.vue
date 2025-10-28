<template>
  <div class="card" style="max-width: 520px; margin: 0 auto">
    <h2>Create account</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-row">
        <label>Email</label>
        <input v-model="email" />
      </div>
      <div class="form-row">
        <label>Password</label>
        <input type="password" v-model="password" />
      </div>
      <div v-if="error" style="color: crimson">{{ error }}</div>
      <button class="btn" type="submit">Create account</button>
    </form>
  </div>
</template>

<script>
const SESSION_KEY = "ticketapp_session";
export default {
  data() {
    return { email: "", password: "", error: null };
  },
  methods: {
    handleSubmit() {
      if (!this.email || !this.password) {
        this.error = "Please provide email and password.";
        this.$toast("Please provide email and password.", "error");
        return;
      }
      const token = btoa(this.email + "::token");
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ token, email: this.email })
      );
      this.$toast("Account created — signed in", "success");
      this.$router.push("/dashboard");
    },
  },
};
</script>

<style scoped></style>
