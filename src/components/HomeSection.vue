<script setup lang="ts"></script>

<template>
  <div id="home" class="page-section">
    <h1>Home</h1>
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
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-border-subtle);
}
</style>
