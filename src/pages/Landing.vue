<template>
  <section>
    <div class="hero">
      <div
        style="position: absolute; right: 20px; top: 10px; opacity: 0.95"
        aria-hidden
      >
        <img
          src="/assets/circle-1.svg"
          alt="decorative circle"
          style="width: 120px; height: 120px"
        />
      </div>
      <div class="inner">
        <h1>TicketApp — Track issues, deliver faster</h1>
        <p>
          Beautiful, accessible ticket manager with a clean UI and powerful
          workflows. Manage tickets, update status, and keep your team in sync.
        </p>
        <div class="cta">
          <router-link to="/auth/login"
            ><button class="btn">Login</button></router-link
          >
          <router-link to="/auth/signup"
            ><button class="btn secondary">Get Started</button></router-link
          >
        </div>
      </div>
      <div style="position: absolute; left: 0; right: 0; bottom: 0" aria-hidden>
        <img src="/assets/wave.svg" alt="wave background" style="width: 100%" />
      </div>
    </div>

    <div class="stats">
      <div class="card">
        <h3>Total tickets</h3>
        <p class="small-muted">Create and manage your backlog</p>
      </div>
      <div class="card">
        <h3>Open tickets</h3>
        <p class="small-muted">Work in progress items</p>
      </div>
      <div class="card">
        <h3>Resolved</h3>
        <p class="small-muted">Closed and archived</p>
      </div>
    </div>
  </section>
</template>

<script>
export default { name: "Landing" };
</script>

<style scoped></style>
