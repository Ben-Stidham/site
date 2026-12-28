<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

interface SectionItem {
  el: HTMLElement
  label: string
}

const props = defineProps<{
  container: HTMLElement | null
}>()

const sections = ref<SectionItem[]>([])
const scrollProgress = ref(0)

const activeIndex = computed(() => {
  const count = sections.value.length
  if (count <= 1) return 0
  return Math.round(scrollProgress.value * (count - 1))
})

const scrollPosition = computed(() => {
  if (sections.value.length <= 1) return '50%'
  return `${scrollProgress.value * 100}%`
})

let mutationObserver: MutationObserver | null = null
let rafId: number | null = null

function formatLabel(el: HTMLElement, index: number): string {
  if (el.id) {
    return el.id.charAt(0).toUpperCase() + el.id.slice(1)
  }
  return `Section ${index + 1}`
}

function getBarPosition(index: number): string {
  const count = sections.value.length
  if (count <= 1) return '50%'
  return `${(index / (count - 1)) * 100}%`
}

function getBarIntensity(index: number): number {
  const count = sections.value.length
  if (count <= 1) return 1
  const distance = Math.abs(scrollProgress.value * (count - 1) - index)
  const raw = Math.max(0, 1 - distance * 2.5)
  return raw * raw * (3 - 2 * raw)
}

function updateScrollProgress() {
  rafId = null
  const items = sections.value
  const count = items.length

  if (count <= 1) {
    scrollProgress.value = 0
    return
  }

  const tops = items.map((item) => item.el.getBoundingClientRect().top)
  const firstTop = tops[0] ?? 0
  const lastTop = tops[count - 1] ?? 0

  if (firstTop >= 0) {
    scrollProgress.value = 0
    return
  }

  if (lastTop <= 0) {
    scrollProgress.value = 1
    return
  }

  for (let i = 0; i < count - 1; i++) {
    const currentTop = tops[i] ?? 0
    const nextTop = tops[i + 1] ?? 0
    if (currentTop <= 0 && nextTop > 0) {
      const span = nextTop - currentTop
      const fraction = span > 0 ? -currentTop / span : 0
      scrollProgress.value = Math.min(1, Math.max(0, (i + fraction) / (count - 1)))
      return
    }
  }
}

function scheduleUpdate() {
  if (rafId !== null) return
  rafId = window.requestAnimationFrame(updateScrollProgress)
}

function syncSections(container: HTMLElement) {
  const elements = Array.from(container.children).filter(
    (child): child is HTMLElement => child instanceof HTMLElement,
  )

  sections.value = elements.map((el, index) => ({
    el,
    label: formatLabel(el, index),
  }))

  updateScrollProgress()
}

function cleanupMutationObserver() {
  mutationObserver?.disconnect()
  mutationObserver = null
}

watch(
  () => props.container,
  (container) => {
    cleanupMutationObserver()
    if (!container) return

    syncSections(container)

    mutationObserver = new MutationObserver(() => {
      syncSections(container)
    })
    mutationObserver.observe(container, { childList: true })
  },
  { immediate: true },
)

onMounted(() => {
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate, { passive: true })
  updateScrollProgress()
})

onBeforeUnmount(() => {
  cleanupMutationObserver()
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
})

function scrollToSection(index: number) {
  const target = sections.value[index]
  if (!target) return
  target.el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div v-if="sections.length > 0" class="section-nav" role="navigation" aria-label="Page sections">
    <div class="nav-inner" :style="{ '--scroll-pos': scrollPosition }">
      <div v-if="sections.length > 1" class="nav-track" aria-hidden="true" />
      <div class="nav-glow" aria-hidden="true" />
      <button
        v-for="(section, index) in sections"
        :key="section.label + index"
        type="button"
        class="nav-bar-btn"
        :style="{
          top: getBarPosition(index),
          '--highlight-amount': `${getBarIntensity(index) * 100}%`,
        }"
        :title="section.label"
        :aria-label="`Scroll to ${section.label}`"
        :aria-current="index === activeIndex ? 'true' : undefined"
        @click="scrollToSection(index)"
      >
        <span class="nav-bar" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.section-nav {
  position: fixed;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  height: 25vh;
  height: 25dvh;
  width: 28px;
  padding: 10px 0;
  background-color: transparent;
  z-index: 100;
}

.nav-inner {
  position: relative;
  width: 100%;
  height: 100%;
}

.nav-track {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  transform: translateX(-50%);
  background: linear-gradient(
    to bottom,
    var(--border) calc(var(--scroll-pos) - 22px),
    var(--blue) var(--scroll-pos),
    var(--border) calc(var(--scroll-pos) + 22px)
  );
  border-radius: 1px;
  z-index: 1;
}

.nav-glow {
  position: absolute;
  left: 50%;
  top: var(--scroll-pos);
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--blue) 80%, transparent) 0%,
    transparent 70%
  );
  filter: blur(3px);
  pointer-events: none;
  z-index: 2;
}

.nav-bar-btn {
  position: absolute;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  padding: 8px 4px;
  background-color: transparent;
  border: none;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}

.nav-bar-btn:hover {
  background-color: transparent;
}

.nav-bar {
  display: block;
  width: 14px;
  height: 3px;
  border-radius: 2px;
  background-color: color-mix(in srgb, var(--blue) var(--highlight-amount, 0%), var(--comment));
  box-shadow: 0 0 8px color-mix(in srgb, var(--blue) var(--highlight-amount, 0%), transparent);
  transition: background-color 0.15s ease;
}

.nav-bar-btn:hover .nav-bar {
  background-color: var(--purple);
  box-shadow: none;
}
</style>
