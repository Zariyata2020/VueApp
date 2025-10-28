<template>
  <header class="header container">
    <div class="brand">Ticket<span style="color: #0f172a">App</span></div>
    <nav class="nav" aria-label="Main navigation">
      <router-link to="/">Home</router-link>
      <template v-if="authed">
        <router-link to="/dashboard">Dashboard</router-link>
        <router-link to="/tickets">Tickets</router-link>
        <button class="btn" @click="$emit('logout')" style="margin-left: 12px">
          Logout
        </button>
      </template>
      <template v-else>
        <router-link to="/auth/login">Login</router-link>
        <router-link to="/auth/signup">Sign up</router-link>
      </template>
    </nav>
  </header>
</template>

<script>
export default {
  props: { authed: { type: Boolean, default: false } },
};
</script>

<style scoped></style>
