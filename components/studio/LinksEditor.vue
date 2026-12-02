<script setup lang="ts">
import type { PlatformKey, Profile, SocialLink } from '~/types/profile'
import { createLink, platformMeta, PLATFORMS } from '~/utils/content'

const props = defineProps<{ profile: Profile }>()
const list = computed(() => props.profile.links)

const platformOptions = Object.entries(PLATFORMS) as [PlatformKey, { label: string; glyph: string; color: string }][]

function add() {
  list.value.push(createLink({ label: '新的链接' }))
}

function remove(index: number) {
  list.value.splice(index, 1)
}

function onPlatformChange(link: SocialLink, platform: PlatformKey) {
  link.platform = platform
  link.color = PLATFORMS[platform].color
  if (!link.label || link.label === '新的链接') link.label = PLATFORMS[platform].label
}

function glyphStyle(link: SocialLink) {
  return {
    background: link.color,
    color: isDarkColor(link.color) ? '#fff' : '#1b1712'
  }
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>链接聚合</h3>
      <span class="counter">{{ list.length }} 个链接</span>
    </div>
    <p class="editor-tip">
      把社交媒体、个人网站、店铺与联系方式收进一个入口。免费层可添加任意数量的链接。
    </p>

    <div v-for="(link, index) in list" :key="link.id" class="sub-block">
      <div class="sub-head">
        <span class="glyph" :style="glyphStyle(link)">{{ platformMeta(link.platform).glyph }}</span>
        <strong>{{ link.label || '未命名链接' }}</strong>
        <button type="button" class="mini-btn danger" @click="remove(index)">删除</button>
      </div>

      <div class="field">
        <label>平台</label>
        <select
          class="select"
          :value="link.platform"
          @change="onPlatformChange(link, ($event.target as HTMLSelectElement).value as PlatformKey)"
        >
          <option v-for="[key, meta] in platformOptions" :key="key" :value="key">{{ meta.label }}</option>
        </select>
      </div>

      <div class="field">
        <label>显示名称</label>
        <input v-model="link.label" class="input" placeholder="例如：小红书 · 设计手记" />
      </div>

      <div class="field">
        <label>链接地址</label>
        <input v-model="link.url" class="input" placeholder="https://..." />
      </div>

      <div class="field">
        <label>图标颜色</label>
        <div class="color-row">
          <input v-model="link.color" type="color" />
          <code>{{ link.color }}</code>
        </div>
      </div>
    </div>

    <button type="button" class="add-btn" @click="add">＋ 添加链接</button>
  </div>
</template>

<style scoped>
.glyph {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  font-family: var(--mono);
  font-size: 10px;
  font-weight: 700;
  flex: none;
}
</style>
