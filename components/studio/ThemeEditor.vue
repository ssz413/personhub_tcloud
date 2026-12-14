<script setup lang="ts">
import type { Density, FontKey, LayoutKey, Profile, TemplateKey, ThemeConfig } from '~/types/profile'
import {
  BASIC_TEMPLATES,
  BRAND_FONT_FAMILY,
  CURATED_FONT_KEYS,
  DENSITIES,
  FONTS,
  LAYOUTS,
  PREMIUM_TEMPLATES,
  TEMPLATE_HERO
} from '~/utils/theme'

const props = defineProps<{ profile: Profile }>()
const { t } = useI18n()
const theme = props.profile.theme
const themeRef = computed(() => props.profile.theme)
const layout = computed<LayoutKey>(() => themeRef.value.layout ?? 'grid')
const curatedFontKeys = CURATED_FONT_KEYS
const brandFont = computed(() => themeRef.value.customFont)
const cssLength = computed(() => themeRef.value.customCss?.length ?? 0)
const fontUploading = ref(false)
const fontError = ref('')
// 用户必须先确认已获得字体授权，才能上传品牌字体（服务端会二次校验 x-font-auth 头）
const fontAuthorized = ref(false)

const colorFields = computed<{ key: 'primary' | 'accent' | 'text' | 'background'; label: string }[]>(() => [
  { key: 'primary', label: t('editors.theme.primary') },
  { key: 'accent', label: t('editors.theme.accent') },
  { key: 'text', label: t('editors.theme.text') },
  { key: 'background', label: t('editors.theme.background') }
])

const fontEntries = (Object.keys(FONTS) as FontKey[]).filter(
  (key) => !FONTS[key].source && key !== 'custom'
)
const densityEntries = Object.keys(DENSITIES) as Density[]

function applyTemplate(template: { key: TemplateKey; theme: ThemeConfig }) {
  const keepLayout = themeRef.value.layout ?? 'grid'
  Object.assign(themeRef.value, template.theme, { layout: keepLayout })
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

function setLayout(key: LayoutKey) {
  themeRef.value.layout = key
}

/** 编辑器按钮同步加载精选字体，让按钮本身也能显示真实字形 */
function ensureCuratedFont(key: FontKey) {
  if (!import.meta.client) return
  const source = FONTS[key]?.source
  if (!source) return
  const id = `personhub-font-${key}`
  if (document.getElementById(id)) return
  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  link.href = source
  document.head.appendChild(link)
}

function selectFont(key: FontKey) {
  themeRef.value.font = key
  ensureCuratedFont(key)
}

function fontErrorMessage(value: unknown): string {
  const err = value as { data?: { statusMessage?: string; message?: string } }
  return (
    err?.data?.statusMessage || err?.data?.message || t('editors.theme.fontUploadFailed')
  )
}

async function onFontFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return

  fontError.value = ''
  // 双保险：即便绕过禁用态，未确认授权也直接终止
  if (!fontAuthorized.value) {
    fontError.value = t('editors.theme.fontAuthRequired')
    return
  }
  if (!file.name.toLowerCase().endsWith('.woff2')) {
    fontError.value = t('editors.theme.fontInvalidType')
    return
  }
  if (file.size > 10 * 1024 * 1024) {
    fontError.value = t('editors.theme.fontTooLarge')
    return
  }

  fontUploading.value = true
  try {
    const form = new FormData()
    form.append('file', file)
    const result = await $fetch<{ url: string }>('/api/uploads', {
      method: 'POST',
      body: form,
      // 携带授权确认头，服务端仅对 woff2 校验，图片上传不受影响
      headers: { 'x-font-auth': '1' }
    })
    // 魔数只能证明文件头，再用浏览器 FontFace 验证字体可以真正解码
    try {
      const face = new FontFace(BRAND_FONT_FAMILY, `url("${result.url}") format("woff2")`)
      await face.load()
      document.fonts.add(face)
    } catch {
      fontError.value = t('editors.theme.fontInvalidFile')
      return
    }
    themeRef.value.customFont = {
      name: file.name.replace(/\.woff2$/i, ''),
      url: result.url
    }
    themeRef.value.font = 'custom'
  } catch (err) {
    fontError.value = fontErrorMessage(err)
  } finally {
    fontUploading.value = false
  }
}

function removeBrandFont() {
  themeRef.value.customFont = undefined
  if (themeRef.value.font === 'custom') themeRef.value.font = 'sans'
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
      <label>{{ t('editors.theme.basicTemplates') }}</label>
      <div class="template-grid">
        <button
          v-for="tpl in BASIC_TEMPLATES"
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
      <label class="premium-label">
        {{ t('editors.theme.premiumTemplates') }}
        <span class="tpl-pro">{{ t('editors.theme.pro') }}</span>
      </label>
      <p class="premium-note">{{ t('editors.theme.proNote') }}</p>
      <div class="template-grid">
        <button
          v-for="tpl in PREMIUM_TEMPLATES"
          :key="tpl.key"
          type="button"
          class="template-card"
          :class="{ 'is-active': themeRef.template === tpl.key }"
          :style="{ background: tpl.theme.background }"
          @click="applyTemplate(tpl)"
        >
          <span class="tpl-tag">PRO</span>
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
      <label>
        {{ t('editors.theme.layout') }}
        <span class="field-hint">{{ t(`layouts.${layout}.desc`) }}</span>
      </label>
      <div class="layout-grid">
        <button
          v-for="item in LAYOUTS"
          :key="item.key"
          type="button"
          class="layout-card"
          :class="{ 'is-active': layout === item.key }"
          @click="setLayout(item.key)"
        >
          <span class="layout-preview" :class="`is-${item.key}`" aria-hidden="true">
            <i /><i /><i /><i />
          </span>
          <strong>{{ t(`layouts.${item.key}.label`) }}</strong>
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
          @click="selectFont(key)"
        >
          {{ t(`fonts.${key}`) }}
        </button>
      </div>
    </div>

    <div class="field">
      <label class="premium-label">
        {{ t('editors.theme.curatedFonts') }}
        <span class="tpl-pro">{{ t('editors.theme.pro') }}</span>
      </label>
      <p class="premium-note">{{ t('editors.theme.fontProNote') }}</p>
      <div class="font-list">
        <button
          v-for="key in curatedFontKeys"
          :key="key"
          type="button"
          class="font-btn"
          :class="{ 'is-active': theme.font === key }"
          :style="{ fontFamily: FONTS[key].stack }"
          @click="selectFont(key)"
        >
          {{ t(`fonts.${key}`) }}
        </button>
      </div>
    </div>

    <div class="field">
      <label class="premium-label">
        {{ t('editors.theme.brandFont') }}
        <span class="tpl-pro">{{ t('editors.theme.pro') }}</span>
      </label>
      <div class="brand-font">
        <label class="font-consent">
          <input type="checkbox" v-model="fontAuthorized" />
          <span>{{ t('editors.theme.fontAuthLabel') }}</span>
        </label>
        <div class="brand-font-row">
          <label
            class="mini-btn upload-btn"
            :class="{ 'is-busy': fontUploading, 'is-disabled': !fontAuthorized }"
          >
            <input
              type="file"
              accept=".woff2,font/woff2"
              hidden
              :disabled="fontUploading || !fontAuthorized"
              @change="onFontFile"
            />
            {{ fontUploading ? t('editors.theme.uploading') : t('editors.theme.uploadFont') }}
          </label>
          <button v-if="brandFont" type="button" class="mini-btn danger" @click="removeBrandFont">
            {{ t('editors.theme.removeFont') }}
          </button>
        </div>
        <p v-if="brandFont" class="brand-font-current">
          <strong>{{ brandFont.name }}</strong>
          <span v-if="theme.font === 'custom'">{{ t('editors.theme.brandFontActive') }}</span>
        </p>
        <p
          v-if="brandFont && theme.font === 'custom'"
          class="brand-font-sample"
          :style="{ fontFamily: FONTS.custom.stack }"
        >
          {{ t('editors.theme.fontSample') }}
        </p>
        <p v-if="fontError" class="upload-error">{{ fontError }}</p>
        <p class="field-hint">{{ t('editors.theme.brandFontHint') }}</p>
      </div>
    </div>

    <div class="field">
      <label class="premium-label">
        {{ t('editors.theme.customCss') }}
        <span class="tpl-pro">{{ t('editors.theme.pro') }}</span>
        <span class="field-hint">{{ cssLength }}/6000</span>
      </label>
      <textarea
        v-model="themeRef.customCss"
        class="custom-css"
        rows="7"
        spellcheck="false"
        :placeholder="t('editors.theme.customCssPlaceholder')"
      />
      <p class="field-hint">{{ t('editors.theme.customCssHint') }}</p>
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
  position: relative;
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

.brand-font {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.brand-font-row {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
}

.brand-font-current {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  font-size: 11px;
  color: var(--ink-soft);
}

.brand-font-current strong {
  font-size: 12px;
  color: var(--ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.brand-font-current span {
  font-size: 10px;
  color: var(--accent);
}

.brand-font-sample {
  margin: 0;
  padding: 9px 10px;
  border-radius: 8px;
  background: var(--paper-2);
  font-size: 18px;
  line-height: 1.5;
  color: var(--ink);
}

.upload-error {
  margin: 0;
  font-size: 10.5px;
  line-height: 1.5;
  color: var(--accent);
}

.font-consent {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 10.5px;
  line-height: 1.55;
  color: var(--ink-soft);
  cursor: pointer;
  user-select: none;
}

.font-consent input {
  margin-top: 2px;
  accent-color: var(--accent);
  cursor: pointer;
}

.upload-btn.is-disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.custom-css {
  width: 100%;
  min-height: 130px;
  resize: vertical;
  padding: 10px 11px;
  border-radius: 9px;
  border: 1px solid var(--line);
  background: #171512;
  color: #e9e4da;
  font-family: var(--mono);
  font-size: 11px;
  line-height: 1.6;
}

.custom-css:focus {
  outline: none;
  border-color: var(--accent);
}

.custom-css::placeholder {
  color: rgba(233, 228, 218, 0.32);
}

.premium-label {
  align-items: center;
  gap: 7px;
}

.tpl-pro {
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: 0.1em;
}

.premium-note {
  margin: -2px 0 9px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px dashed rgba(228, 87, 46, 0.35);
  background: rgba(228, 87, 46, 0.05);
  font-size: 10px;
  line-height: 1.6;
  color: var(--accent);
}

.tpl-tag {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(20, 18, 15, 0.62);
  color: #fff;
  font-family: var(--mono);
  font-size: 7.5px;
  letter-spacing: 0.08em;
  backdrop-filter: blur(4px);
}

.layout-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 7px;
}

.layout-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 9px 4px;
  border-radius: 9px;
  border: 1px solid var(--line);
  background: #fff;
  transition: border-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
}

.layout-card.is-active {
  border-color: var(--accent);
  color: var(--accent);
  box-shadow: 0 0 0 2px rgba(228, 87, 46, 0.12);
}

.layout-card strong {
  font-size: 10.5px;
  font-weight: 600;
  color: inherit;
}

.layout-preview {
  display: grid;
  gap: 2px;
  width: 42px;
  height: 30px;
  padding: 3px;
  border-radius: 5px;
  background: var(--paper-2);
}

.layout-preview i {
  display: block;
  border-radius: 2px;
  background: rgba(27, 23, 18, 0.3);
}

.layout-preview.is-grid {
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
}

.layout-preview.is-masonry {
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 5px;
}

.layout-preview.is-masonry i:nth-child(1) {
  grid-row: span 3;
}

.layout-preview.is-masonry i:nth-child(2) {
  grid-row: span 2;
}

.layout-preview.is-masonry i:nth-child(3) {
  grid-row: span 2;
}

.layout-preview.is-masonry i:nth-child(4) {
  grid-row: span 3;
}

.layout-preview.is-list {
  grid-template-columns: 1fr;
  grid-template-rows: repeat(4, 1fr);
}

.layout-preview.is-spotlight {
  grid-template-columns: 1.5fr 1fr;
  grid-template-rows: 1fr 1fr;
}

.layout-preview.is-spotlight i:first-child {
  grid-row: span 2;
}
</style>
