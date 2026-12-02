<script setup lang="ts">
import type { Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile }>()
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
      <h3>关于我</h3>
      <span class="counter" :class="{ 'is-over': profile.about.length > 500 }">
        {{ profile.about.length }}/500
      </span>
    </div>
    <p class="editor-tip">
      500 字以内，鼓励精炼表达。支持 **粗体**、*斜体*、[链接](https://) 与「- 」无序列表。
    </p>

    <div class="toolbar">
      <button type="button" class="mini-btn" @click="insert('**', '**', '加粗文字')">粗体</button>
      <button type="button" class="mini-btn" @click="insert('*', '*', '斜体文字')">斜体</button>
      <button type="button" class="mini-btn" @click="insert('[', '](https://)', '链接文字')">链接</button>
      <button type="button" class="mini-btn" @click="insert('- ', '', '列表条目')">列表</button>
    </div>

    <div class="field">
      <textarea
        ref="area"
        v-model="profile.about"
        class="textarea"
        rows="10"
        maxlength="500"
        placeholder="介绍你的经历、关注的事，以及你希望别人记住的部分。"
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
