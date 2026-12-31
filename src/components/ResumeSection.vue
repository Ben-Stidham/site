<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { resumeTimeline, utdEducation, type TimelineEntry } from '@/data/resume'

interface TextSegment {
  text: string
  bold: boolean
}

const selectedId = ref<string>(resumeTimeline[0]?.id ?? utdEducation.id)
const highlightPercent = ref<number>(0)
const skipPositionTransition = ref(false)
const spineRef = ref<HTMLElement | null>(null)
let selectionSeq = 0

const isUtdSelected = computed(() => selectedId.value === utdEducation.id)

const selectedTimelineIndex = computed(() =>
  resumeTimeline.findIndex((entry) => entry.id === selectedId.value),
)

const selectedEntry = computed<TimelineEntry | null>(() => {
  const index = selectedTimelineIndex.value
  return index >= 0 ? (resumeTimeline[index] ?? null) : null
})

function getItemPercent(index: number): number {
  const count = resumeTimeline.length
  if (count <= 1) return 50
  return (index / (count - 1)) * 100
}

const utdSpan = computed(() => {
  const indices = resumeTimeline
    .map((entry, index) => (entry.duringUtd ? index : -1))
    .filter((index) => index >= 0)

  const firstIndex = indices[0] ?? 0
  const lastIndex = indices[indices.length - 1] ?? 0
  return {
    start: getItemPercent(firstIndex),
    end: getItemPercent(lastIndex),
  }
})

const activePosition = computed(() => `${highlightPercent.value}%`)

const utdBracketStyle = computed(() => {
  const { start, end } = utdSpan.value

  return {
    top: `calc(${start}% - 10px)`,
    height: `calc(${Math.max(0, end - start)}% + 20px)`,
  }
})

function getNearestUtdEdge(percent: number): number {
  const { start, end } = utdSpan.value
  const distToTop = Math.abs(percent - start)
  const distToBottom = Math.abs(percent - end)
  return distToTop <= distToBottom ? start : end
}

async function selectItem(id: string) {
  if (id === selectedId.value) return
  const seq = ++selectionSeq

  if (id === utdEducation.id) {
    const currentIndex = selectedTimelineIndex.value
    const currentPercent = currentIndex >= 0 ? getItemPercent(currentIndex) : highlightPercent.value
    highlightPercent.value = getNearestUtdEdge(currentPercent)
    selectedId.value = id
    return
  }

  const targetIndex = resumeTimeline.findIndex((entry) => entry.id === id)
  if (targetIndex < 0) return
  const targetPercent = getItemPercent(targetIndex)

  if (isUtdSelected.value) {
    const entryEdge = getNearestUtdEdge(targetPercent)
    if (highlightPercent.value !== entryEdge) {
      skipPositionTransition.value = true
      highlightPercent.value = entryEdge
      await nextTick()
      if (seq !== selectionSeq) return
      void spineRef.value?.offsetHeight
      skipPositionTransition.value = false
    }
  }

  highlightPercent.value = targetPercent
  selectedId.value = id
}

function parseInlineBold(text: string): TextSegment[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts
    .filter((part) => part.length > 0)
    .map((part) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return { text: part.slice(2, -2), bold: true }
      }
      return { text: part, bold: false }
    })
}
</script>

<template>
  <div id="resume" class="page-section">
    <div class="resume-container">
      <nav class="timeline-nav" aria-label="Resume timeline">
        <div class="timeline-rail">
          <button
            type="button"
            class="utd-bracket-btn"
            :class="{ active: isUtdSelected }"
            :style="utdBracketStyle"
            :aria-current="isUtdSelected ? 'true' : undefined"
            @click="selectItem(utdEducation.id)"
          >
            <span class="utd-label-group">
              <span class="utd-label">{{ utdEducation.label }}</span>
              <span class="utd-dates">{{ utdEducation.shortDate }}</span>
              <span class="utd-sub">Coursework</span>
            </span>
            <span class="utd-connector" aria-hidden="true" />
            <span class="utd-bracket" aria-hidden="true" />
          </button>

          <div ref="spineRef" class="timeline-spine">
            <div class="timeline-track" aria-hidden="true">
              <div
                class="timeline-track-highlight"
                :class="{ visible: !isUtdSelected, 'no-transition': skipPositionTransition }"
                :style="{ top: activePosition }"
              />
            </div>
            <div
              class="timeline-glow"
              :class="{ visible: !isUtdSelected, 'no-transition': skipPositionTransition }"
              :style="{ top: activePosition }"
              aria-hidden="true"
            />

            <button
              v-for="(entry, index) in resumeTimeline"
              :key="entry.id"
              type="button"
              class="timeline-item-btn"
              :class="{ active: entry.id === selectedId }"
              :style="{ top: `${getItemPercent(index)}%` }"
              :aria-current="entry.id === selectedId ? 'true' : undefined"
              @click="selectItem(entry.id)"
            >
              <span class="timeline-bar-slot" aria-hidden="true">
                <span class="timeline-bar" />
              </span>
              <span class="timeline-text">
                <span class="timeline-label">{{ entry.label }}</span>
                <span class="timeline-date">{{ entry.shortDate }}</span>
                <span class="timeline-kind">{{ entry.kind }}</span>
              </span>
            </button>
          </div>
        </div>
      </nav>

      <section class="details-pane" aria-label="Resume entry details">
        <div class="details-card">
          <Transition name="details-fade" mode="out-in">
            <article v-if="isUtdSelected" :key="utdEducation.id" class="details-content">
              <p class="details-category">{{ utdEducation.category }}</p>
              <h2 class="details-title">{{ utdEducation.title }}</h2>
              <div class="details-meta">
                <span class="details-location">{{ utdEducation.location }}</span>
                <span class="details-date">{{ utdEducation.date }}</span>
              </div>
              <p class="details-gpa">{{ utdEducation.gpa }}</p>

              <div class="coursework-grid">
                <div
                  v-for="group in utdEducation.coursework"
                  :key="group.name"
                  class="coursework-group"
                >
                  <h3 class="coursework-heading">{{ group.name }}</h3>
                  <ul class="details-list compact">
                    <li v-for="course in group.courses" :key="course">{{ course }}</li>
                  </ul>
                </div>
              </div>
            </article>

            <article v-else-if="selectedEntry" :key="selectedEntry.id" class="details-content">
              <p class="details-category">{{ selectedEntry.category }}</p>
              <h2 class="details-title">{{ selectedEntry.title }}</h2>
              <div class="details-meta">
                <span class="details-location">{{ selectedEntry.location }}</span>
                <span class="details-date">{{ selectedEntry.date }}</span>
              </div>

              <ul class="details-list">
                <li v-for="(bullet, index) in selectedEntry.bullets" :key="index">
                  <div class="bullet-text">
                    <template
                      v-for="(segment, segIndex) in parseInlineBold(bullet.text)"
                      :key="segIndex"
                    >
                      <strong v-if="segment.bold">{{ segment.text }}</strong>
                      <template v-else>{{ segment.text }}</template>
                    </template>
                  </div>
                  <p v-if="bullet.description?.trim()" class="bullet-description">
                    <template
                      v-for="(segment, segIndex) in parseInlineBold(bullet.description)"
                      :key="segIndex"
                    >
                      <strong v-if="segment.bold">{{ segment.text }}</strong>
                      <template v-else>{{ segment.text }}</template>
                    </template>
                  </p>
                </li>
              </ul>
            </article>
          </Transition>
        </div>
      </section>
    </div>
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
  padding: 2.5rem 4rem 2.5rem 2.5rem;
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-border-subtle);
  overflow: hidden;
}

.resume-container {
  width: 100%;
  max-width: 1120px;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 3.5rem;
}

/* ==========================================================================
 * Timeline Navigation (left column)
 * ========================================================================== */

.timeline-nav {
  flex-shrink: 0;
  height: min(64vh, 520px);
  display: flex;
  align-items: center;
}

.timeline-rail {
  position: relative;
  height: 100%;
  display: flex;
  align-items: stretch;
  padding-left: 132px;
}

/* UT Dallas Encompassing Side Bracket */
.utd-bracket-btn {
  position: absolute;
  left: 0;
  width: 126px;
  min-height: 44px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0;
  background-color: transparent;
  border: none;
  border-radius: 0;
  cursor: pointer;
  color: var(--comment);
  transition: color 0.15s ease;
}

.utd-bracket-btn:hover {
  background-color: transparent;
  color: var(--purple);
}

.utd-bracket-btn.active {
  color: var(--blue);
}

.utd-label-group {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  padding-right: 8px;
  line-height: 1.25;
}

.utd-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--fg-muted);
  transition: color 0.15s ease;
}

.utd-dates {
  font-size: 0.7rem;
  color: var(--comment);
  transition: color 0.15s ease;
}

.utd-sub {
  font-size: 0.68rem;
  color: var(--comment);
  opacity: 0.85;
  transition: color 0.15s ease;
}

.utd-bracket-btn.active .utd-label {
  color: var(--fg-bright);
}

.utd-bracket-btn.active .utd-dates,
.utd-bracket-btn.active .utd-sub {
  color: var(--blue);
}

.utd-bracket-btn:hover .utd-label {
  color: var(--fg-bright);
}

.utd-bracket-btn:hover .utd-dates,
.utd-bracket-btn:hover .utd-sub {
  color: var(--purple);
}

.utd-connector {
  width: 8px;
  height: 2px;
  background-color: var(--border);
  flex-shrink: 0;
  transition:
    background-color 0.15s ease,
    box-shadow 0.15s ease;
}

.utd-bracket {
  width: 11px;
  height: 100%;
  flex-shrink: 0;
  border-left: 2px solid var(--border);
  border-top: 2px solid var(--border);
  border-bottom: 2px solid var(--border);
  border-radius: 5px 0 0 5px;
  transition:
    border-color 0.15s ease,
    filter 0.15s ease;
}

.utd-bracket-btn.active .utd-connector {
  background-color: var(--blue);
  box-shadow: 0 0 8px var(--blue);
}

.utd-bracket-btn.active .utd-bracket {
  border-color: var(--blue);
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--blue) 75%, transparent));
}

.utd-bracket-btn:hover .utd-connector {
  background-color: var(--purple);
  box-shadow: none;
}

.utd-bracket-btn:hover .utd-bracket {
  border-color: var(--purple);
  filter: none;
}

/* Vertical Track & Horizontal Bars */
.timeline-spine {
  position: relative;
  width: 220px;
  height: 100%;
}

.timeline-track {
  position: absolute;
  left: 14px;
  top: 0;
  bottom: 0;
  width: 2px;
  transform: translateX(-50%);
  background-color: var(--border);
  border-radius: 1px;
  overflow: hidden;
  z-index: 1;
}

.timeline-track-highlight {
  position: absolute;
  left: 0;
  width: 100%;
  height: 54px;
  transform: translateY(-50%);
  background: linear-gradient(to bottom, transparent 0%, var(--blue) 50%, transparent 100%);
  opacity: 0;
  transition:
    top 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.35s cubic-bezier(0.5, 0, 0.75, 0);
}

.timeline-track-highlight.visible {
  opacity: 1;
  transition:
    top 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease-out;
}

.timeline-glow {
  position: absolute;
  left: 14px;
  transform: translate(-50%, -50%);
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--blue) 80%, transparent) 0%,
    transparent 70%
  );
  filter: blur(3px);
  pointer-events: none;
  opacity: 0;
  z-index: 2;
  transition:
    top 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.35s cubic-bezier(0.5, 0, 0.75, 0);
}

.timeline-glow.visible {
  opacity: 1;
  transition:
    top 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease-out;
}

.no-transition {
  transition: none !important;
}

.timeline-item-btn {
  position: absolute;
  left: 0;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 4px 6px 0;
  background-color: transparent;
  border: none;
  border-radius: 0;
  text-align: left;
  cursor: pointer;
  z-index: 3;
}

.timeline-item-btn:hover {
  background-color: transparent;
}

.timeline-bar-slot {
  width: 28px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.timeline-bar {
  display: block;
  width: 14px;
  height: 3px;
  border-radius: 2px;
  background-color: var(--comment);
  transition:
    background-color 0.15s ease,
    box-shadow 0.15s ease;
}

.timeline-item-btn.active .timeline-bar {
  background-color: var(--blue);
  box-shadow: 0 0 8px var(--blue);
}

.timeline-item-btn:hover .timeline-bar {
  background-color: var(--purple);
  box-shadow: none;
}

.timeline-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.timeline-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--fg-muted);
  white-space: nowrap;
  transition: color 0.15s ease;
}

.timeline-date {
  font-size: 0.7rem;
  color: var(--comment);
  white-space: nowrap;
  transition: color 0.15s ease;
}

.timeline-kind {
  font-size: 0.68rem;
  color: var(--comment);
  opacity: 0.85;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.timeline-item-btn.active .timeline-label {
  color: var(--fg-bright);
  font-weight: 600;
}

.timeline-item-btn.active .timeline-date,
.timeline-item-btn.active .timeline-kind {
  color: var(--blue);
}

.timeline-item-btn:hover .timeline-label {
  color: var(--fg-bright);
}

.timeline-item-btn:hover .timeline-date,
.timeline-item-btn:hover .timeline-kind {
  color: var(--purple);
}

/* ==========================================================================
 * Details Panel (right column — clean, no Markdown styling)
 * ========================================================================== */

.details-pane {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
}

.details-card {
  width: 100%;
  padding: 1.75rem 2rem;
  border-left: 2px solid var(--border);
}

.details-fade-leave-active {
  transition: opacity 0.175s ease-in;
}

.details-fade-enter-active {
  transition: opacity 0.175s cubic-bezier(0.22, 1, 0.36, 1);
}

.details-fade-enter-from,
.details-fade-leave-to {
  opacity: 0;
}

.details-category {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--purple);
  margin-bottom: 0.4rem;
}

.details-title {
  font-size: 1.85rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--fg-bright);
  margin-bottom: 0.55rem;
}

.details-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.4rem 1.5rem;
  font-size: 1.05rem;
  margin-bottom: 1.25rem;
}

.details-location {
  color: var(--cyan);
  font-weight: 500;
}

.details-date {
  color: var(--fg-muted);
}

.details-gpa {
  font-size: 0.9rem;
  color: var(--fg-muted);
  margin-top: -0.75rem;
  margin-bottom: 1.35rem;
}

.details-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  font-size: 0.98rem;
  line-height: 1.6;
  color: var(--color-text);
}

.details-list.compact {
  gap: 0.35rem;
  font-size: 0.9rem;
  line-height: 1.45;
}

.details-list li {
  position: relative;
  padding-left: 1.1rem;
}

.details-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.65em;
  width: 5px;
  height: 2px;
  border-radius: 1px;
  background-color: var(--blue);
}

.details-list.compact li::before {
  top: 0.62em;
}

.details-list strong {
  color: var(--fg-bright);
  font-weight: 600;
}

.bullet-description {
  margin-top: 0.3rem;
  padding-left: 0.75rem;
  border-left: 1px solid var(--border);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--fg-muted);
  white-space: pre-line;
}

.coursework-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.coursework-heading {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--fg-bright);
  margin-bottom: 0.6rem;
}

@media (max-width: 900px) {
  .page-section {
    padding: 1.5rem 3rem 1.5rem 1.25rem;
  }

  .resume-container {
    gap: 1.75rem;
  }

  .timeline-rail {
    padding-left: 108px;
  }

  .utd-bracket-btn {
    width: 102px;
  }

  .timeline-spine {
    width: 180px;
  }

  .details-card {
    padding: 1rem 1.25rem;
  }

  .details-title {
    font-size: 1.4rem;
  }

  .coursework-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
