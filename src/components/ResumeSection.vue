<script setup lang="ts">
import { ref } from 'vue'
import ExplorerTreeItem from './ExplorerTreeItem.vue'
import { resumeHomeNode, resumeTree, type ResumeFileNode } from '@/data/resume'
import readmeIcon from '@/assets/oieicons/OieIcons/scalable/mimetypes/text-x-texinfo.svg'

interface TextSegment {
  text: string
  bold: boolean
}

const expandedIds = ref<Set<string>>(new Set())
const selectedFile = ref<ResumeFileNode>(resumeHomeNode)

function toggleFolder(id: string) {
  const next = new Set(expandedIds.value)
  if (next.has(id)) {
    next.delete(id)
  } else {
    next.add(id)
  }
  expandedIds.value = next
}

function selectFile(file: ResumeFileNode) {
  selectedFile.value = file
}

function parseMarkdownInline(text: string): TextSegment[] {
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
    <div class="resume-layout">
      <aside class="explorer-sidebar" aria-label="Resume Explorer">
        <div class="explorer-root-label">RESUME</div>
        <div class="explorer-tree" role="tree">
          <ExplorerTreeItem
            v-for="node in resumeTree"
            :key="node.id"
            :node="node"
            :depth="0"
            :expanded-ids="expandedIds"
            :selected-file-id="selectedFile.id"
            @toggle="toggleFolder"
            @select="selectFile"
          />
        </div>
        <div class="explorer-credits">
          Icons:
          <a
            href="https://www.opencode.net/adhe/oieicons"
            target="_blank"
            rel="noopener noreferrer"
          >
            OieIcons
          </a>
          by adhe (LGPL-3.0)
        </div>
      </aside>

      <section class="markdown-pane" aria-label="Resume details">
        <div class="github-readme">
          <div class="readme-bar">
            <img :src="readmeIcon" alt="" class="readme-icon" />
            <span class="readme-path">{{ selectedFile.path }}</span>
          </div>

          <article class="markdown-body">
            <h1 class="md-h1">{{ selectedFile.content.title }}</h1>

            <h2 class="md-h2 md-meta-row">
              <span class="md-location">{{ selectedFile.content.location }}</span>
              <span class="md-date">{{ selectedFile.content.date }}</span>
            </h2>

            <p v-if="selectedFile.content.summary" class="md-summary">
              {{ selectedFile.content.summary }}
            </p>

            <ul class="md-list">
              <li v-for="(bullet, index) in selectedFile.content.bullets" :key="index">
                <template
                  v-for="(segment, segIndex) in parseMarkdownInline(bullet)"
                  :key="segIndex"
                >
                  <strong v-if="segment.bold">{{ segment.text }}</strong>
                  <template v-else>{{ segment.text }}</template>
                </template>
              </li>
            </ul>
          </article>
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
  padding: 2rem 3.5rem 2rem 2rem;
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-border-subtle);
}

.resume-layout {
  width: 100%;
  height: 100%;
  display: flex;
  min-height: 0;
  background-color: var(--bg);
  border: 0px solid var(--border-dark);
}

.explorer-sidebar {
  width: 300px;
  flex-shrink: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-dark);
  border-right: 1px solid var(--border-dark);
  min-height: 0;
}

.explorer-root-label {
  padding: 0.55rem 0.9rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--fg-muted);
  background-color: color-mix(in srgb, var(--bg-highlight) 45%, transparent);
  border-bottom: 1px solid var(--border-dark);
}

.explorer-tree {
  flex: 1;
  overflow-y: auto;
  padding: 0.35rem 0;
}

.explorer-credits {
  padding: 0.55rem 0.9rem;
  border-top: 1px solid var(--border-dark);
  font-size: 0.72rem;
  color: var(--comment);
}

.markdown-pane {
  flex: 1;
  min-width: 0;
  height: 100%;
  overflow-y: auto;
  padding: 1.5rem 2rem;
  background-color: var(--bg);
}

.github-readme {
  border: 1px solid var(--border);
  border-radius: 6px;
  background-color: var(--bg);
  overflow: hidden;
}

.readme-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1rem;
  background-color: var(--bg-dark);
  border-bottom: 1px solid var(--border);
  color: var(--fg-muted);
  font-size: 0.8rem;
  font-family: var(--font-mono);
}

.readme-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  display: block;
  object-fit: contain;
}

.readme-path {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.markdown-body {
  padding: 1.75rem 2rem 2rem;
  font-size: 16px;
  line-height: 1.65;
  color: var(--color-text);
}

.md-h1 {
  font-size: 2em;
  font-weight: 600;
  line-height: 1.25;
  color: var(--color-heading);
  padding-bottom: 0.3em;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}

.md-h2 {
  font-size: 1.5em;
  font-weight: 600;
  line-height: 1.25;
  padding-bottom: 0.3em;
  margin-top: 0.25rem;
  margin-bottom: 1.15rem;
  border-bottom: 1px solid color-mix(in srgb, var(--border) 65%, transparent);
}

.md-meta-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
}

.md-location {
  color: var(--cyan);
}

.md-date {
  color: var(--fg-muted);
  font-weight: 500;
}

.md-summary {
  margin-bottom: 1rem;
  color: var(--fg-muted);
  font-size: 0.95rem;
}

.md-list {
  padding-left: 1.5em;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.md-list li::marker {
  color: var(--comment);
}

.md-list strong {
  color: var(--fg-bright);
  font-weight: 600;
}

@media (max-width: 800px) {
  .page-section {
    padding: 1rem 2.75rem 1rem 1rem;
  }

  .resume-layout {
    flex-direction: column;
  }

  .explorer-sidebar {
    width: 100%;
    height: auto;
    max-height: 40%;
    border-right: none;
    border-bottom: 1px solid var(--border-dark);
  }

  .markdown-pane {
    padding: 1rem;
  }

  .markdown-body {
    padding: 1.25rem;
    font-size: 14px;
  }
}
</style>
