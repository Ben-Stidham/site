<script setup lang="ts">
import { onMounted, ref } from 'vue'
import init, { return_str } from '../pkg/backend'

onMounted(async () => {
  await init()
})
const thingy = ref(return_str('This is a String!'))
</script>

<template>
  <h1>{{ thingy }}</h1>
</template>

<style scoped></style>
