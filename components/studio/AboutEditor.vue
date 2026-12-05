<script setup lang="ts">
import type { Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile }>()
const { t } = useI18n()
const profile = props.profile
const area = ref<HTMLTextAreaElement | null>(null)

function insert(before: string, after = '', placeholder = '') {
  const el = area.value
  if (!el) return
  const start = el.selectionStart
  const end = el.selectionEnd
  const selected = profile.about.slice(start, end) || placeholder
  profile.about = profile.about.slice(0, start) + before + selected + after + profile.about.slice(end)
  nextTick(() => {
    el.focus()
    el.setSelectionRange(start + before.length, start + before.length + selected.length)
  })
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>{{ t('editors.about.heading') }}</h3>
      <span class="counter" :class="{ 'is-over': profile.about.length > 500 }">
        {{ profile.about.length }}/500
      </span>
    </div>
    <p class="editor-tip">
      {{ t('editors.about.tip') }}
    </p>

    <div class="toolbar">
      <button type="button" class="mini-btn" @click="insert('**', '**', t('editors.about.boldPlaceholder'))">
        {{ t('editors.about.bold') }}
      </button>
      <button type="button" class="mini-btn" @click="insert('*', '*', t('editors.about.italicPlaceholder'))">
        {{ t('editors.about.italic') }}
      </button>
      <button
        type="button"
        class="mini-btn"
        @click="insert('[', '](https://)', t('editors.about.linkPlaceholder'))"
      >
        {{ t('editors.about.link') }}
      </button>
      <button type="button" class="mini-btn" @click="insert('- ', '', t('editors.about.listPlaceholder'))">
        {{ t('editors.about.list') }}
      </button>
    </div>

    <div class="field">
      <textarea
        ref="area"
        v-model="profile.about"
        class="textarea"
        rows="10"
        maxlength="500"
        :placeholder="t('editors.about.placeholder')"
      />
    </div>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
</style>
