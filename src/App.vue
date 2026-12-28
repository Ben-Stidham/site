<script setup lang="ts">
import { onMounted, ref } from 'vue'
import init from '../pkg/backend'
import HomeSection from './components/HomeSection.vue'
import PortfolioSection from './components/PortfolioSection.vue'
import ResumeSection from './components/ResumeSection.vue'
import LinksSection from './components/LinksSection.vue'
import SectionNav from './components/SectionNav.vue'

const mainRef = ref<HTMLElement | null>(null)

onMounted(async () => {
  await init()
})
</script>

<template>
  <main ref="mainRef">
    <HomeSection />
    <PortfolioSection />
    <ResumeSection />
    <LinksSection />
  </main>
  <SectionNav :container="mainRef" />
</template>

<style scoped></style>
