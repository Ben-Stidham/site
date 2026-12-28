<script setup lang="ts"></script>

<template>
  <div id="portfolio" class="page-section">
    <h2>Portfolio</h2>
  </div>
</template>

<style scoped>
.page-section {
  width: 100%;
  height: 100vh;
  height: 100dvh;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-background-soft);
  border-bottom: 1px solid var(--color-border-subtle);
}
</style>
