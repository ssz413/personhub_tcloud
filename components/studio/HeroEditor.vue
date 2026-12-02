<script setup lang="ts">
import type { Profile } from '~/types/profile'
import { GRADIENTS } from '~/utils/content'

const props = defineProps<{ profile: Profile }>()
const profile = props.profile
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>首屏 Hero</h3>
      <span class="counter" :class="{ 'is-over': profile.tagline.length > 80 }">
        {{ profile.tagline.length }}/80
      </span>
    </div>
    <p class="editor-tip">访客看到的第一屏。用一句话说清你是谁、在做什么，比堆砌头衔更有效。</p>

    <div class="field">
      <label>姓名</label>
      <input v-model="profile.name" class="input" maxlength="20" placeholder="你的名字" />
    </div>

    <div class="field">
      <label>一句话宣言 <span class="field-hint">最多 80 字</span></label>
      <textarea
        v-model="profile.tagline"
        class="textarea"
        maxlength="80"
        rows="3"
        placeholder="用一句你愿意反复读的话介绍自己"
      />
    </div>

    <div class="field">
      <label>副标题 / 当前职位</label>
      <input v-model="profile.subtitle" class="input" placeholder="例如：独立品牌设计师 · 上海" />
    </div>

    <div class="field">
      <label>头像图片 URL <span class="field-hint">留空使用渐变头像</span></label>
      <input v-model="profile.avatar" class="input" placeholder="https://..." />
    </div>

    <div class="field">
      <label>头像渐变</label>
      <div class="swatches">
        <button
          v-for="gradient in GRADIENTS"
          :key="gradient"
          type="button"
          class="swatch"
          :class="{ 'is-active': profile.avatarGradient === gradient }"
          :style="{ background: gradient }"
          aria-label="选择头像渐变"
          @click="profile.avatarGradient = gradient"
        />
      </div>
    </div>

    <div class="field">
      <label>首屏背景类型</label>
      <div class="seg">
        <button
          type="button"
          :class="{ 'is-active': profile.coverStyle === 'gradient' }"
          @click="profile.coverStyle = 'gradient'"
        >
          渐变背景
        </button>
        <button
          type="button"
          :class="{ 'is-active': profile.coverStyle === 'image' }"
          @click="profile.coverStyle = 'image'"
        >
          图片背景
        </button>
      </div>
    </div>

    <div v-if="profile.coverStyle === 'image'" class="field">
      <label>背景图片 URL</label>
      <input v-model="profile.cover" class="input" placeholder="https://..." />
    </div>

    <div class="field">
      <label>背景渐变</label>
      <div class="swatches">
        <button
          v-for="gradient in GRADIENTS"
          :key="gradient"
          type="button"
          class="swatch"
          :class="{ 'is-active': profile.coverGradient === gradient }"
          :style="{ background: gradient }"
          aria-label="选择背景渐变"
          @click="profile.coverGradient = gradient"
        />
      </div>
    </div>

    <div class="field">
      <label>
        暗色遮罩
        <span class="field-hint">{{ Math.round(profile.overlay * 100) }}%</span>
      </label>
      <div class="range-row">
        <input v-model.number="profile.overlay" type="range" min="0" max="0.8" step="0.02" />
      </div>
    </div>
  </div>
</template>
