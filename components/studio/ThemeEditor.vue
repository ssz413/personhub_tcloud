<script setup lang="ts">
import type { Density, FontKey, Profile, TemplateKey, ThemeConfig } from '~/types/profile'
import { DENSITIES, FONTS, TEMPLATE_HERO, TEMPLATES } from '~/utils/theme'

const props = defineProps<{ profile: Profile }>()
const { t } = useI18n()
const theme = props.profile.theme
const themeRef = computed(() => props.profile.theme)

const colorFields = computed<{ key: 'primary' | 'accent' | 'text' | 'background'; label: string }[]>(() => [
  { key: 'primary', label: t('editors.theme.primary') },
  { key: 'accent', label: t('editors.theme.accent') },
  { key: 'text', label: t('editors.theme.text') },
  { key: 'background', label: t('editors.theme.background') }
])

const fontEntries = Object.keys(FONTS) as FontKey[]
const densityEntries = Object.keys(DENSITIES) as Density[]

function applyTemplate(template: { key: TemplateKey; theme: ThemeConfig }) {
  Object.assign(themeRef.value, template.theme)
  const hero = TEMPLATE_HERO[template.key]
  if (hero) {
    props.profile.avatarGradient = hero.avatar
    if (props.profile.coverStyle === 'gradient') {
      props.profile.coverGradient = hero.cover
    }
  }
}

function setColor(key: 'primary' | 'accent' | 'text' | 'background', value: string) {
  themeRef.value[key] = value
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>{{ t('editors.theme.heading') }}</h3>
      <span class="counter">{{ t(`templates.${themeRef.template}.name`) }}</span>
    </div>
    <p class="editor-tip">{{ t('editors.theme.tip') }}</p>

    <div class="field">
      <label>{{ t('editors.theme.templates') }}</label>
      <div class="template-grid">
        <button
          v-for="tpl in TEMPLATES"
          :key="tpl.key"
          type="button"
          class="template-card"
          :class="{ 'is-active': themeRef.template === tpl.key }"
          :style="{ background: tpl.theme.background }"
          @click="applyTemplate(tpl)"
        >
          <span class="tpl-dots">
            <i :style="{ background: tpl.theme.primary }" />
            <i :style="{ background: tpl.theme.accent }" />
            <i :style="{ background: tpl.theme.text }" />
          </span>
          <strong :style="{ color: tpl.theme.text }">{{ t(`templates.${tpl.key}.name`) }}</strong>
          <small :style="{ color: tpl.theme.text }">{{ t(`templates.${tpl.key}.desc`) }}</small>
        </button>
      </div>
    </div>

    <div class="field">
      <label>{{ t('editors.theme.colors') }}</label>
      <div class="color-list">
        <div v-for="item in colorFields" :key="item.key" class="color-item">
          <span>{{ item.label }}</span>
          <input
            type="color"
            :value="theme[item.key]"
            @input="setColor(item.key, ($event.target as HTMLInputElement).value)"
          />
          <code>{{ theme[item.key] }}</code>
        </div>
      </div>
    </div>

    <div class="field">
      <label>{{ t('editors.theme.fonts') }}</label>
      <div class="font-list">
        <button
          v-for="key in fontEntries"
          :key="key"
          type="button"
          class="font-btn"
          :class="{ 'is-active': theme.font === key }"
          :style="{ fontFamily: FONTS[key].stack }"
          @click="theme.font = key"
        >
          {{ t(`fonts.${key}`) }}
        </button>
      </div>
    </div>

    <div class="field">
      <label>{{ t('editors.theme.density') }}</label>
      <div class="seg">
        <button
          v-for="key in densityEntries"
          :key="key"
          type="button"
          :class="{ 'is-active': theme.density === key }"
          @click="theme.density = key"
        >
          {{ t(`densities.${key}`) }}
        </button>
      </div>
    </div>

    <div class="field">
      <label>{{ t('editors.theme.radius') }} <span class="field-hint">{{ theme.radius }}px</span></label>
      <div class="range-row">
        <input v-model.number="theme.radius" type="range" min="4" max="32" step="1" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.template-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.template-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  padding: 12px;
  border-radius: 11px;
  border: 1px solid var(--line);
  text-align: left;
  transition: border-color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
}

.template-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.template-card.is-active {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(228, 87, 46, 0.14);
}

.tpl-dots {
  display: flex;
  gap: 3px;
  margin-bottom: 6px;
}

.tpl-dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.template-card strong {
  font-size: 12px;
  font-weight: 700;
}

.template-card small {
  font-size: 9.5px;
  line-height: 1.5;
  opacity: 0.6;
}

.color-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.color-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: #fff;
}

.color-item span {
  font-size: 11px;
  color: var(--ink-soft);
}

.color-item input[type='color'] {
  width: 26px;
  height: 24px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 6px;
  margin-left: auto;
  cursor: pointer;
}

.color-item code {
  font-family: var(--mono);
  font-size: 9.5px;
  color: var(--ink-faint);
  text-transform: uppercase;
}

.font-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.font-btn {
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: #fff;
  font-size: 11.5px;
  color: var(--ink-soft);
  transition: border-color 0.16s ease, color 0.16s ease;
}

.font-btn.is-active {
  border-color: var(--accent);
  color: var(--accent);
  background: rgba(228, 87, 46, 0.05);
}
</style>
