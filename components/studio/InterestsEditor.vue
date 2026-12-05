<script setup lang="ts">
import type { Profile } from '~/types/profile'
import { createInterest } from '~/utils/content'

const props = defineProps<{ profile: Profile }>()
const { t, locale } = useI18n()
const list = computed(() => props.profile.interests)
const note = ref('')

const AI_CANDIDATES = [
  { name: '视觉叙事', nameEn: 'Visual storytelling', color: '#e4572e', keys: ['设计', '视觉', '品牌', '包装', '展览'] },
  { name: '品牌策略', nameEn: 'Brand strategy', color: '#2f6f5e', keys: ['品牌', '策略', '定位', '商业'] },
  { name: '字体设计', nameEn: 'Typography', color: '#4f7fbe', keys: ['字体', '排版', '海报'] },
  { name: '独立开发', nameEn: 'Indie development', color: '#b77697', keys: ['代码', '开发', '产品', '开源', '独立'] },
  { name: '内容创作', nameEn: 'Content creation', color: '#c0702c', keys: ['写作', '文章', '内容', '笔记', '周报'] },
  { name: '城市观察', nameEn: 'Urban observation', color: '#6b3550', keys: ['城市', '街道', '日常', '空间', '社区'] },
  { name: '影像记录', nameEn: 'Visual diaries', color: '#a58a52', keys: ['摄影', '影像', '胶片', '照片', '展览'] },
  { name: 'AI 产品', nameEn: 'AI products', color: '#1f5fbf', keys: ['AI', '模型', '智能', '产品'] },
  { name: '长期主义', nameEn: 'Long-term thinking', color: '#5c5447', keys: ['长期', '持续', '积累', '慢慢'] },
  { name: '生活方式', nameEn: 'Lifestyle', color: '#c9762b', keys: ['咖啡', '旅行', '生活', '阅读', '跑步', '网球'] }
]

function localizedName(item: { name: string; nameEn: string }): string {
  return locale.value === 'en' ? item.nameEn : item.name
}

function add() {
  list.value.push(createInterest({ name: t('editors.interests.newName'), weight: 3 }))
}

function remove(index: number) {
  list.value.splice(index, 1)
}

function suggest() {
  const p = props.profile
  const haystack = [
    p.name,
    p.subtitle,
    p.tagline,
    p.about,
    ...p.works.map((item) => `${item.title} ${item.description} ${item.tag}`),
    ...p.experiences.map((item) => `${item.title} ${item.description}`)
  ].join(' ')
  const existing = new Set(p.interests.map((tag) => tag.name))
  let picks = AI_CANDIDATES.filter(
    (item) => !existing.has(item.name) && item.keys.some((key) => haystack.includes(key))
  ).slice(0, 4)

  if (!picks.length) {
    picks = AI_CANDIDATES.filter((item) => !existing.has(item.name)).slice(0, 3)
  }

  picks.forEach((item) => {
    p.interests.push(
      createInterest({ name: localizedName(item), color: item.color, weight: 4 })
    )
  })

  const separator = locale.value === 'en' ? ', ' : '、'
  note.value = picks.length
    ? t('editors.interests.aiNote', {
        count: picks.length,
        names: picks.map((item) => localizedName(item)).join(separator)
      })
    : t('editors.interests.aiEmpty')
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>{{ t('editors.interests.heading') }}</h3>
      <span class="counter">{{ t('editors.interests.count', { count: list.length }) }}</span>
    </div>
    <p class="editor-tip">{{ t('editors.interests.tip') }}</p>

    <button type="button" class="ai-btn" @click="suggest">{{ t('editors.interests.ai') }}</button>
    <p v-if="note" class="ai-note">{{ note }}</p>

    <div class="spacer" />

    <div v-for="(tag, index) in list" :key="tag.id" class="tag-editor">
      <input v-model="tag.color" type="color" class="tag-color" :aria-label="t('editors.interests.colorAria')" />
      <input v-model="tag.name" class="input tag-name" :placeholder="t('editors.interests.namePlaceholder')" />
      <div class="weight">
        <input v-model.number="tag.weight" type="range" min="1" max="5" step="1" />
        <span>{{ tag.weight }}</span>
      </div>
      <button type="button" class="mini-btn danger" @click="remove(index)">{{ t('common.delete') }}</button>
    </div>

    <button type="button" class="add-btn" @click="add">{{ t('editors.interests.add') }}</button>
  </div>
</template>

<style scoped>
.spacer {
  height: 14px;
}

.tag-editor {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  margin-bottom: 8px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #fff;
}

.tag-color {
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: #fff;
  flex: none;
  cursor: pointer;
}

.tag-name {
  flex: 1;
  min-width: 0;
  padding: 7px 9px;
  font-size: 12.5px;
}

.weight {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 92px;
  flex: none;
}

.weight input {
  width: 62px;
  accent-color: var(--accent);
}

.weight span {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-faint);
}
</style>
