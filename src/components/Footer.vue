<template>
  <footer class="footer">
    <div class="container">
      © {{ year }} TicketApp — built with care. Accessible, responsive UI.
    </div>
  </footer>
</template>

<script>
export default {
  data() {
    return { year: new Date().getFullYear() };
  },
};
</script>

<style scoped></style>
