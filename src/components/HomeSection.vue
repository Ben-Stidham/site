<script setup lang="ts">
interface PageLink {
  id: string
  title: string
  description: string
}

const pageLinks: PageLink[] = [
  {
    id: 'portfolio',
    title: 'Portfolio',
    description: 'Portfolio stuff. idk. placeholder',
  },
  {
    id: 'resume',
    title: 'Resume',
    description: 'Resume stuff. idk. placeholder',
  },
  {
    id: 'links',
    title: 'Links',
    description: 'Links. idk. placeholder',
  },
]

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div id="home" class="page-section">
    <div id="info-container">
      <h1>Ben Stidham</h1>
    </div>

    <div id="section-links" class="section-links" role="navigation" aria-label="Section links">
      <div class="section-links-grid">
        <a
          v-for="page in pageLinks"
          :key="page.id"
          :href="`#${page.id}`"
          class="section-link"
          @click.prevent="scrollToSection(page.id)"
        >
          <h2 class="link-title">{{ page.title }}</h2>
          <p class="link-description">{{ page.description }}</p>
        </a>
      </div>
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
  flex-direction: column;
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-border-subtle);
  overflow: hidden;
}

#info-container {
  flex: 2;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 0 0;
}

.section-links {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 1.5rem 0 2rem;
}

.section-links-grid {
  width: 100%;
  display: flex;
  justify-content: space-evenly;
  align-items: flex-start;
}

.section-link,
.section-link:hover {
  display: block;
  width: min(22%, 340px);
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

.link-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-heading);
  margin-bottom: 0.5rem;
  transition: color 0.15s ease;
}

.section-link:hover .link-title {
  color: var(--purple);
}

.link-description {
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--fg-muted);
}

@media (max-width: 800px) {
  #info-container {
    padding: 1.5rem 0 0;
  }

  .section-links {
    padding: 1rem 0 1.25rem;
  }

  .section-link,
  .section-link:hover {
    width: 24%;
  }

  .link-title {
    font-size: 1.05rem;
  }

  .link-description {
    font-size: 0.8rem;
    line-height: 1.45;
  }
}
</style>
