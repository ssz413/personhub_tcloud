<script setup lang="ts">
import { BLOCKS } from '~/utils/theme'
import type { BlockKey, Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile; selected: BlockKey }>()
const emit = defineEmits<{
  (e: 'select', key: BlockKey): void
  (e: 'toggle', key: BlockKey): void
  (e: 'reorder', order: BlockKey[]): void
}>()

const dragIndex = ref<number | null>(null)
const overIndex = ref<number | null>(null)
const { t } = useI18n()

function label(key: BlockKey): string {
  return t(`blocks.${key}.label`)
}

const ordered = computed<BlockKey[]>(() => {
  const order = props.profile.blockOrder?.length ? [...props.profile.blockOrder] : []
  BLOCKS.forEach((block) => {
    if (!order.includes(block.key)) order.push(block.key)
  })
  return order.filter((key) => BLOCKS.some((block) => block.key === key))
})

function meta(key: BlockKey) {
  return BLOCKS.find((block) => block.key === key) ?? BLOCKS[0]
}

function isHidden(key: BlockKey) {
  return props.profile.hiddenBlocks?.includes(key)
}

function onDragStart(event: DragEvent, index: number) {
  dragIndex.value = index
  event.dataTransfer?.setData('text/plain', String(index))
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'
}

function onDragOver(event: DragEvent, index: number) {
  event.preventDefault()
  overIndex.value = index
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'
}

function onDrop(event: DragEvent, index: number) {
  event.preventDefault()
  if (dragIndex.value === null || dragIndex.value === index) {
    dragIndex.value = null
    overIndex.value = null
    return
  }
  const next = [...ordered.value]
  const [moved] = next.splice(dragIndex.value, 1)
  next.splice(index, 0, moved)
  emit('reorder', next)
  dragIndex.value = null
  overIndex.value = null
}

function onDragEnd() {
  dragIndex.value = null
  overIndex.value = null
}
</script>

<template>
  <div class="block-list">
    <div class="list-head">
      <span>{{ t('editors.blockList.title') }}</span>
      <span class="hint">{{ t('editors.blockList.hint') }}</span>
    </div>

    <div
      v-for="(key, index) in ordered"
      :key="key"
      class="block-row"
      :class="{
        'is-selected': selected === key,
        'is-hidden': isHidden(key),
        'is-dragging': dragIndex === index,
        'is-over': overIndex === index && dragIndex !== index
      }"
      draggable="true"
      @click="emit('select', key)"
      @dragstart="onDragStart($event, index)"
      @dragover="onDragOver($event, index)"
      @drop="onDrop($event, index)"
      @dragend="onDragEnd"
    >
      <span class="grip" aria-hidden="true">⠿</span>
      <span class="icon">{{ meta(key).icon }}</span>
      <span class="label">{{ label(key) }}</span>
      <span v-if="isHidden(key)" class="hidden-badge">{{ t('editors.blockList.hidden') }}</span>
      <button
        type="button"
        class="eye"
        :aria-label="isHidden(key) ? t('editors.blockList.showAria') : t('editors.blockList.hideAria')"
        @click.stop="emit('toggle', key)"
      >
        <svg v-if="!isHidden(key)" viewBox="0 0 24 24" width="15" height="15" fill="none">
          <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" stroke="currentColor" stroke-width="1.6" />
          <circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.6" />
        </svg>
        <svg v-else viewBox="0 0 24 24" width="15" height="15" fill="none">
          <path d="M3 3l18 18M10.6 5.7A10.9 10.9 0 0 1 12 5.5c6.4 0 10 6.5 10 6.5a17.6 17.6 0 0 1-3.3 3.8M6.3 7.9A17 17 0 0 0 2 12s3.6 6.5 10 6.5c1.6 0 3-.4 4.2-1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.block-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.list-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 0 4px 8px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--ink-soft);
  text-transform: uppercase;
}

.hint {
  font-weight: 400;
  letter-spacing: 0;
  text-transform: none;
  color: var(--ink-faint);
  font-size: 10.5px;
}

.block-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 10px;
  border-radius: 10px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
}

.block-row:hover {
  background: rgba(27, 23, 18, 0.04);
}

.block-row.is-selected {
  background: #fff;
  border-color: var(--line-strong);
  box-shadow: var(--shadow-sm);
}

.block-row.is-hidden {
  opacity: 0.5;
}

.block-row.is-dragging {
  opacity: 0.35;
}

.block-row.is-over {
  border-color: var(--accent);
  background: rgba(228, 87, 46, 0.06);
}

.grip {
  color: var(--ink-faint);
  font-size: 13px;
  line-height: 1;
  cursor: grab;
  user-select: none;
}

.icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--paper-2);
  font-size: 11px;
  color: var(--ink-soft);
  flex: none;
}

.label {
  font-size: 13px;
  color: var(--ink);
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hidden-badge {
  margin-left: auto;
  font-size: 9px;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--paper-3);
  color: var(--ink-faint);
}

.eye {
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  color: var(--ink-faint);
  flex: none;
  transition: background 0.15s ease, color 0.15s ease;
}

.hidden-badge + .eye {
  margin-left: 0;
}

.eye:hover {
  background: var(--paper-2);
  color: var(--ink);
}
</style>
