<script setup lang="ts">
import type { Profile } from '~/types/profile'
import { GRADIENTS } from '~/utils/content'

const props = defineProps<{ profile: Profile }>()
const { t } = useI18n()
const profile = props.profile
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>{{ t('editors.hero.heading') }}</h3>
      <span class="counter" :class="{ 'is-over': profile.tagline.length > 80 }">
        {{ profile.tagline.length }}/80
      </span>
    </div>
    <p class="editor-tip">{{ t('editors.hero.tip') }}</p>

    <div class="field">
      <label>{{ t('editors.hero.name') }}</label>
      <input v-model="profile.name" class="input" maxlength="20" :placeholder="t('editors.hero.namePlaceholder')" />
    </div>

    <div class="field">
      <label>{{ t('editors.hero.tagline') }} <span class="field-hint">{{ t('editors.hero.taglineHint') }}</span></label>
      <textarea
        v-model="profile.tagline"
        class="textarea"
        maxlength="80"
        rows="3"
        :placeholder="t('editors.hero.taglinePlaceholder')"
      />
    </div>

    <div class="field">
      <label>{{ t('editors.hero.subtitle') }}</label>
      <input v-model="profile.subtitle" class="input" :placeholder="t('editors.hero.subtitlePlaceholder')" />
    </div>

    <StudioImageField
      v-model="profile.avatar"
      :label="t('editors.hero.avatar')"
      :hint="t('editors.hero.avatarHint')"
      aspect="square"
    />

    <div class="field">
      <label>{{ t('editors.hero.avatarGradient') }}</label>
      <div class="swatches">
        <button
          v-for="gradient in GRADIENTS"
          :key="gradient"
          type="button"
          class="swatch"
          :class="{ 'is-active': profile.avatarGradient === gradient }"
          :style="{ background: gradient }"
          :aria-label="t('editors.hero.avatarGradientAria')"
          @click="profile.avatarGradient = gradient"
        />
      </div>
    </div>

    <div class="field">
      <label>{{ t('editors.hero.coverType') }}</label>
      <div class="seg">
        <button
          type="button"
          :class="{ 'is-active': profile.coverStyle === 'gradient' }"
          @click="profile.coverStyle = 'gradient'"
        >
          {{ t('editors.hero.coverGradientOption') }}
        </button>
        <button
          type="button"
          :class="{ 'is-active': profile.coverStyle === 'image' }"
          @click="profile.coverStyle = 'image'"
        >
          {{ t('editors.hero.coverImageOption') }}
        </button>
      </div>
    </div>

    <StudioImageField
      v-if="profile.coverStyle === 'image'"
      v-model="profile.cover"
      :label="t('editors.hero.coverImage')"
      :hint="t('editors.hero.coverImageHint')"
      aspect="wide"
    />

    <div class="field">
      <label>{{ t('editors.hero.coverGradient') }}</label>
      <div class="swatches">
        <button
          v-for="gradient in GRADIENTS"
          :key="gradient"
          type="button"
          class="swatch"
          :class="{ 'is-active': profile.coverGradient === gradient }"
          :style="{ background: gradient }"
          :aria-label="t('editors.hero.coverGradientAria')"
          @click="profile.coverGradient = gradient"
        />
      </div>
    </div>

    <div class="field">
      <label>
        {{ t('editors.hero.overlay') }}
        <span class="field-hint">{{ Math.round(profile.overlay * 100) }}%</span>
      </label>
      <div class="range-row">
        <input v-model.number="profile.overlay" type="range" min="0" max="0.8" step="0.02" />
      </div>
    </div>
  </div>
</template>
