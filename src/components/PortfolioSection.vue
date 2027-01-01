<script setup lang="ts"></script>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { portfolioItems, type PortfolioEntry } from '@/data/portfolio'

interface ProjectLink {
  title: string
  url: string
}

const selectedId = ref<string>(portfolioItems[0]?.id ?? '')

const selectedItem = computed<PortfolioEntry | null>(
  () => portfolioItems.find((item) => item.id === selectedId.value) ?? portfolioItems[0] ?? null,
)

const selectedLinks = computed<ProjectLink[]>(() => {
  const item = selectedItem.value
  if (!item) return []

  return item.links
    .map((url, index) => ({
      title: item.link_titles[index] || url,
      url,
    }))
    .filter((entry) => entry.url.trim().length > 0)
})

function selectItem(id: string) {
  selectedId.value = id
}
</script>

<template>
  <div id="portfolio" class="page-section">
    <div class="portfolio-container">
      <nav class="project-nav" aria-label="Portfolio projects">
        <div class="project-list">
          <button
            v-for="item in portfolioItems"
            :key="item.id"
            type="button"
            class="project-item-btn"
            :class="{ active: item.id === selectedItem?.id }"
            :aria-current="item.id === selectedItem?.id ? 'true' : undefined"
            @click="selectItem(item.id)"
          >
            <span class="project-indicator" aria-hidden="true" />
            <span class="project-text">
              <span class="project-name">{{ item.name }}</span>
              <span class="project-tldr">{{ item.tldr }}</span>
            </span>
          </button>
        </div>
      </nav>

      <section class="details-pane" aria-label="Portfolio project details">
        <div class="details-card">
          <Transition name="details-fade" mode="out-in">
            <article v-if="selectedItem" :key="selectedItem.id" class="details-content">
              <h2 class="details-title">{{ selectedItem.name }}</h2>

              <p class="details-description">{{ selectedItem.description }}</p>

              <div class="meta-grid">
                <div v-if="selectedItem.languages.length > 0" class="meta-group">
                  <h3 class="meta-heading">Languages</h3>
                  <ul class="tag-list">
                    <li v-for="lang in selectedItem.languages" :key="lang" class="tag tag-lang">
                      {{ lang }}
                    </li>
                  </ul>
                </div>

                <div v-if="selectedItem.tools.length > 0" class="meta-group">
                  <h3 class="meta-heading">Tools</h3>
                  <ul class="tag-list">
                    <li v-for="tool in selectedItem.tools" :key="tool" class="tag tag-tool">
                      {{ tool }}
                    </li>
                  </ul>
                </div>
              </div>

              <div v-if="selectedLinks.length > 0" class="links-group">
                <h3 class="meta-heading">Links</h3>
                <div class="links-row">
                  <a
                    v-for="link in selectedLinks"
                    :key="link.url"
                    :href="link.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="project-link"
                  >
                    <span>{{ link.title }}</span>
                    <span class="link-arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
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
  background-color: var(--color-background-soft);
  border-bottom: 1px solid var(--color-border-subtle);
  overflow: hidden;
}

.portfolio-container {
  width: 100%;
  max-width: 1120px;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 3.5rem;
}

/* ==========================================================================
 * Left Project Selector (proportioned similarly to Resume timeline column)
 * ========================================================================== */

.project-nav {
  width: 340px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

.project-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.project-item-btn {
  width: 100%;
  display: flex;
  align-items: stretch;
  gap: 14px;
  padding: 0.45rem 0.5rem 0.45rem 0;
  background-color: transparent;
  border: none;
  border-radius: 0;
  text-align: left;
  cursor: pointer;
}

.project-item-btn:hover {
  background-color: transparent;
}

.project-indicator {
  width: 3px;
  flex-shrink: 0;
  border-radius: 2px;
  background-color: var(--border);
  transition:
    background-color 0.15s ease,
    box-shadow 0.15s ease;
}

.project-item-btn.active .project-indicator {
  background-color: var(--blue);
  box-shadow: 0 0 8px var(--blue);
}

.project-item-btn:hover .project-indicator {
  background-color: var(--purple);
  box-shadow: none;
}

.project-text {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.project-name {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--fg-muted);
  line-height: 1.3;
  transition: color 0.15s ease;
}

.project-tldr {
  font-size: 0.78rem;
  line-height: 1.4;
  color: var(--comment);
  transition: color 0.15s ease;
}

.project-item-btn.active .project-name {
  color: var(--fg-bright);
  font-weight: 600;
}

.project-item-btn.active .project-tldr {
  color: var(--fg-muted);
}

.project-item-btn:hover .project-name {
  color: var(--fg-bright);
}

.project-item-btn:hover .project-tldr {
  color: var(--purple);
}

/* ==========================================================================
 * Right & Center Details Panel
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
  margin-bottom: 0.45rem;
}

.details-tldr {
  font-size: 1.05rem;
  font-weight: 500;
  color: var(--cyan);
  margin-bottom: 1.25rem;
}

.details-description {
  font-size: 0.98rem;
  line-height: 1.65;
  color: var(--color-text);
  white-space: pre-line;
  margin-bottom: 1.5rem;
}

.meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.meta-heading {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--comment);
  margin-bottom: 0.55rem;
}

.tag-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.tag {
  font-size: 0.82rem;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  line-height: 1.4;
}

.tag-lang {
  color: var(--blue);
  background-color: color-mix(in srgb, var(--blue) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--blue) 28%, transparent);
}

.tag-tool {
  color: var(--teal);
  background-color: color-mix(in srgb, var(--teal) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--teal) 28%, transparent);
}

.links-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--blue);
  transition: color 0.15s ease;
}

.project-link:hover {
  color: var(--purple);
}

.link-arrow {
  font-size: 0.85em;
}

@media (max-width: 900px) {
  .page-section {
    padding: 1.5rem 3rem 1.5rem 1.25rem;
  }

  .portfolio-container {
    gap: 1.75rem;
  }

  .project-nav {
    width: 240px;
  }

  .details-card {
    padding: 1rem 1.25rem;
  }

  .details-title {
    font-size: 1.4rem;
  }

  .meta-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
