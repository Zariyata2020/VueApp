<template>
  <div class="card" style="max-width: 520px; margin: 0 auto">
    <h2>Login</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-row">
        <label for="email">Email</label>
        <input id="email" v-model="email" />
      </div>
      <div class="form-row">
        <label for="password">Password</label>
        <input id="password" type="password" v-model="password" />
      </div>
      <div v-if="error" style="color: crimson; margin-bottom: 8px" role="alert">
        {{ error }}
      </div>
      <div style="display: flex; gap: 8px; align-items: center">
        <button class="btn" type="submit">Sign in</button>
        <div class="small-muted">
          or <router-link to="/auth/signup">create an account</router-link>
        </div>
      </div>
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
      try {
        const token = btoa(this.email + "::token");
        localStorage.setItem(
          SESSION_KEY,
          JSON.stringify({ token, email: this.email })
        );
        this.$toast("Signed in successfully", "success");
        this.$router.push("/dashboard");
      } catch (e) {
        this.error = "Failed to log in. Please try again.";
        this.$toast("Failed to log in. Please try again.", "error");
      }
    },
  },
};
</script>

<style scoped></style>
