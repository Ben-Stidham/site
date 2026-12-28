<script setup lang="ts">
import { computed } from 'vue'
import type { ResumeFileNode, ResumeNode } from '@/data/resume'
import folderClosedIcon from '@/assets/oieicons/OieIcons/scalable/apps/file-manager-blue.svg'
import folderOpenIcon from '@/assets/oieicons/OieIcons/scalable/apps/file-manager-green.svg'
import markdownFileIcon from '@/assets/oieicons/OieIcons/scalable/mimetypes/text-x-markdown.svg'
import readmeHomeIcon from '@/assets/oieicons/OieIcons/scalable/mimetypes/text-x-texinfo.svg'

const props = defineProps<{
  node: ResumeNode
  depth: number
  expandedIds: Set<string>
  selectedFileId: string | null
}>()

const emit = defineEmits<{
  toggle: [id: string]
  select: [file: ResumeFileNode]
}>()

const isFolder = computed(() => props.node.type === 'folder')
const isExpanded = computed(() => isFolder.value && props.expandedIds.has(props.node.id))
const isSelected = computed(() => !isFolder.value && props.selectedFileId === props.node.id)

const iconSrc = computed(() => {
  if (props.node.type === 'folder') {
    return isExpanded.value ? folderOpenIcon : folderClosedIcon
  }
  return props.node.icon === 'home' ? readmeHomeIcon : markdownFileIcon
})

function handleClick() {
  if (props.node.type === 'folder') {
    emit('toggle', props.node.id)
  } else {
    emit('select', props.node)
  }
}
</script>

<template>
  <div class="tree-node">
    <button
      type="button"
      class="tree-row"
      :class="{ selected: isSelected, folder: isFolder }"
      :style="{ paddingLeft: `${10 + depth * 16}px` }"
      :aria-expanded="isFolder ? isExpanded : undefined"
      :title="node.name"
      @click="handleClick"
    >
      <span
        v-for="guideIndex in depth"
        :key="guideIndex"
        class="indent-guide"
        :style="{ left: `${16 + (guideIndex - 1) * 16}px` }"
        aria-hidden="true"
      />

      <span class="chevron-slot" aria-hidden="true">
        <svg
          v-if="isFolder"
          class="chevron-icon"
          :class="{ expanded: isExpanded }"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M6 4L10 8L6 12"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>

      <span class="item-icon" aria-hidden="true">
        <img :src="iconSrc" alt="" class="oie-icon" />
      </span>

      <span class="item-label">{{ node.name }}</span>
    </button>

    <div v-if="node.type === 'folder' && isExpanded" class="tree-children" role="group">
      <ExplorerTreeItem
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        :depth="depth + 1"
        :expanded-ids="expandedIds"
        :selected-file-id="selectedFileId"
        @toggle="emit('toggle', $event)"
        @select="emit('select', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.tree-row {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 5px;
  padding-bottom: 5px;
  padding-right: 12px;
  border: none;
  border-radius: 0;
  background-color: transparent;
  color: var(--color-text);
  font-size: 0.875rem;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
  user-select: none;
  transition:
    background-color 0.12s ease,
    color 0.12s ease;
}

.tree-row:hover {
  background-color: var(--bg-highlight);
  color: var(--fg-bright);
}

.tree-row.selected {
  background-color: var(--bg-surface);
  color: var(--fg-bright);
  box-shadow: inset 2px 0 0 var(--blue);
}

.indent-guide {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background-color: color-mix(in srgb, var(--border) 55%, transparent);
  pointer-events: none;
}

.chevron-slot {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--comment);
}

.chevron-icon {
  width: 13px;
  height: 13px;
  transition: transform 0.15s ease;
}

.chevron-icon.expanded {
  transform: rotate(90deg);
}

.item-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.oie-icon {
  width: 18px;
  height: 18px;
  display: block;
  object-fit: contain;
}

.item-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
