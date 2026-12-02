<script setup lang="ts">
import type { Profile, ShowcaseCard } from '~/types/profile'
import { createCard, GRADIENTS } from '~/utils/content'

const props = defineProps<{ profile: Profile; kind: 'experience' | 'works' }>()

const LIMIT = 3

const list = computed<ShowcaseCard[]>(() =>
  props.kind === 'experience' ? props.profile.experiences : props.profile.works
)
const label = computed(() => (props.kind === 'experience' ? '职业履历' : '作品项目'))
const expanded = ref<string>(list.value[0]?.id ?? '')

function toggle(id: string) {
  expanded.value = expanded.value === id ? '' : id
}

function add() {
  if (list.value.length >= LIMIT) return
  const card = createCard({
    title: props.kind === 'experience' ? '新的履历' : '新的作品',
    gradient: GRADIENTS[list.value.length % GRADIENTS.length]
  })
  list.value.push(card)
  expanded.value = card.id
}

function remove(index: number) {
  list.value.splice(index, 1)
  if (!list.value.some((item) => item.id === expanded.value)) {
    expanded.value = list.value[0]?.id ?? ''
  }
}

function move(index: number, delta: number) {
  const target = index + delta
  if (target < 0 || target >= list.value.length) return
  const [item] = list.value.splice(index, 1)
  list.value.splice(target, 0, item)
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>{{ label }}</h3>
      <span class="counter">{{ list.length }}/{{ LIMIT }}</span>
    </div>
    <p class="editor-tip">
      免费层最多展示 {{ LIMIT }} 个{{ label }}，升级后可无限添加。点击条目展开编辑，使用 ↑ ↓ 调整顺序。
    </p>

    <div v-for="(item, index) in list" :key="item.id" class="sub-block">
      <div class="sub-head">
        <button type="button" class="mini-btn" @click="toggle(item.id)">
          {{ expanded === item.id ? '收起' : '编辑' }}
        </button>
        <strong>{{ item.title || '未命名' }}</strong>
        <button type="button" class="mini-btn" :disabled="index === 0" @click="move(index, -1)">↑</button>
        <button
          type="button"
          class="mini-btn"
          :disabled="index === list.length - 1"
          @click="move(index, 1)"
        >
          ↓
        </button>
        <button type="button" class="mini-btn danger" @click="remove(index)">删除</button>
      </div>

      <div v-if="expanded === item.id">
        <div class="field">
          <label>标题</label>
          <input v-model="item.title" class="input" placeholder="项目 / 职位名称" />
        </div>
        <div class="input-row">
          <div class="field">
            <label>副标题 / 角色</label>
            <input v-model="item.subtitle" class="input" placeholder="例如：主理人 / 视觉设计" />
          </div>
          <div class="field">
            <label>时间</label>
            <input v-model="item.period" class="input" placeholder="2024 或 2021 — 至今" />
          </div>
        </div>
        <div class="field">
          <label>标签</label>
          <input v-model="item.tag" class="input" placeholder="例如：品牌设计" />
        </div>
        <div class="field">
          <label>简短描述</label>
          <textarea v-model="item.description" class="textarea" rows="2" placeholder="一句话说清它是什么。" />
        </div>
        <div class="field">
          <label>详情</label>
          <textarea
            v-model="item.detail"
            class="textarea"
            rows="4"
            placeholder="补充背景、你的角色、关键过程与结果。"
          />
        </div>
        <div class="field">
          <label>外部链接 <span class="field-hint">可选</span></label>
          <input v-model="item.link" class="input" placeholder="https://..." />
        </div>
        <div class="field">
          <label>封面图片 URL <span class="field-hint">留空使用渐变封面</span></label>
          <input v-model="item.cover" class="input" placeholder="https://..." />
        </div>
        <div class="field">
          <label>封面渐变</label>
          <div class="swatches">
            <button
              v-for="gradient in GRADIENTS"
              :key="gradient"
              type="button"
              class="swatch"
              :class="{ 'is-active': item.gradient === gradient }"
              :style="{ background: gradient }"
              aria-label="选择封面渐变"
              @click="item.gradient = gradient"
            />
          </div>
        </div>
      </div>
    </div>

    <button type="button" class="add-btn" :disabled="list.length >= LIMIT" @click="add">
      {{ list.length >= LIMIT ? `已达到免费层上限（${LIMIT} 个）` : `＋ 添加${label}` }}
    </button>
  </div>
</template>
