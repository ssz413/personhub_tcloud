<script setup lang="ts">
import type { Profile } from '~/types/profile'
import { createInterest } from '~/utils/content'

const props = defineProps<{ profile: Profile }>()
const list = computed(() => props.profile.interests)
const note = ref('')

const AI_CANDIDATES = [
  { name: '视觉叙事', color: '#e4572e', keys: ['设计', '视觉', '品牌', '包装', '展览'] },
  { name: '品牌策略', color: '#2f6f5e', keys: ['品牌', '策略', '定位', '商业'] },
  { name: '字体设计', color: '#4f7fbe', keys: ['字体', '排版', '海报'] },
  { name: '独立开发', color: '#b77697', keys: ['代码', '开发', '产品', '开源', '独立'] },
  { name: '内容创作', color: '#c0702c', keys: ['写作', '文章', '内容', '笔记', '周报'] },
  { name: '城市观察', color: '#6b3550', keys: ['城市', '街道', '日常', '空间', '社区'] },
  { name: '影像记录', color: '#a58a52', keys: ['摄影', '影像', '胶片', '照片', '展览'] },
  { name: 'AI 产品', color: '#1f5fbf', keys: ['AI', '模型', '智能', '产品'] },
  { name: '长期主义', color: '#5c5447', keys: ['长期', '持续', '积累', '慢慢'] },
  { name: '生活方式', color: '#c9762b', keys: ['咖啡', '旅行', '生活', '阅读', '跑步', '网球'] }
]

function add() {
  list.value.push(createInterest({ name: '新标签', weight: 3 }))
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
    p.interests.push(createInterest({ name: item.name, color: item.color, weight: 4 }))
  })

  note.value = picks.length
    ? `AI 已根据你的内容推荐 ${picks.length} 个标签：${picks.map((item) => item.name).join('、')}。可继续手动调整名称、颜色与权重。`
    : '暂时没有新的推荐，试试补充「关于我」或作品描述后再生成。'
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>兴趣标签</h3>
      <span class="counter">{{ list.length }} 个标签</span>
    </div>
    <p class="editor-tip">权重会同时影响标签大小与兴趣雷达图。颜色用于区分不同维度的兴趣。</p>

    <button type="button" class="ai-btn" @click="suggest">✦ AI 生成标签建议</button>
    <p v-if="note" class="ai-note">{{ note }}</p>

    <div class="spacer" />

    <div v-for="(tag, index) in list" :key="tag.id" class="tag-editor">
      <input v-model="tag.color" type="color" class="tag-color" aria-label="标签颜色" />
      <input v-model="tag.name" class="input tag-name" placeholder="标签名称" />
      <div class="weight">
        <input v-model.number="tag.weight" type="range" min="1" max="5" step="1" />
        <span>{{ tag.weight }}</span>
      </div>
      <button type="button" class="mini-btn danger" @click="remove(index)">删除</button>
    </div>

    <button type="button" class="add-btn" @click="add">＋ 添加标签</button>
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
