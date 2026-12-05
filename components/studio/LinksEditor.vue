<script setup lang="ts">
import type { PlatformKey, Profile, SocialLink } from '~/types/profile'
import { createLink, platformMeta, PLATFORMS } from '~/utils/content'

const props = defineProps<{ profile: Profile }>()
const { t } = useI18n()
const list = computed(() => props.profile.links)

const platformOptions = Object.keys(PLATFORMS) as PlatformKey[]

function add() {
  list.value.push(createLink({ label: t('editors.links.newLabel') }))
}

function remove(index: number) {
  list.value.splice(index, 1)
}

function onPlatformChange(link: SocialLink, platform: PlatformKey) {
  link.platform = platform
  link.color = PLATFORMS[platform].color
  if (!link.label || link.label === t('editors.links.newLabel')) {
    link.label = t(`platforms.${platform}`)
  }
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
      <h3>{{ t('editors.links.heading') }}</h3>
      <span class="counter">{{ t('editors.links.count', { count: list.length }) }}</span>
    </div>
    <p class="editor-tip">
      {{ t('editors.links.tip') }}
    </p>

    <div v-for="(link, index) in list" :key="link.id" class="sub-block">
      <div class="sub-head">
        <span class="glyph" :style="glyphStyle(link)">{{ platformMeta(link.platform).glyph }}</span>
        <strong>{{ link.label || t('editors.links.unnamed') }}</strong>
        <button type="button" class="mini-btn danger" @click="remove(index)">{{ t('common.delete') }}</button>
      </div>

      <div class="field">
        <label>{{ t('editors.links.platform') }}</label>
        <select
          class="select"
          :value="link.platform"
          @change="onPlatformChange(link, ($event.target as HTMLSelectElement).value as PlatformKey)"
        >
          <option v-for="key in platformOptions" :key="key" :value="key">{{ t(`platforms.${key}`) }}</option>
        </select>
      </div>

      <div class="field">
        <label>{{ t('editors.links.label') }}</label>
        <input v-model="link.label" class="input" :placeholder="t('editors.links.labelPlaceholder')" />
      </div>

      <div class="field">
        <label>{{ t('editors.links.url') }}</label>
        <input v-model="link.url" class="input" placeholder="https://..." />
      </div>

      <div class="field">
        <label>{{ t('editors.links.color') }}</label>
        <div class="color-row">
          <input v-model="link.color" type="color" />
          <code>{{ link.color }}</code>
        </div>
      </div>
    </div>

    <button type="button" class="add-btn" @click="add">{{ t('editors.links.add') }}</button>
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
