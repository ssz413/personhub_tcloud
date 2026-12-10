<script setup lang="ts">
import type { Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile; savedAt: string }>()
const emit = defineEmits<{
  (e: 'reset'): void
  (e: 'export'): void
  (e: 'notify', message: string): void
}>()
const { t } = useI18n()

const profile = props.profile

function toggleBranding() {
  profile.removeBranding = !profile.removeBranding
}

const qrPreview = ref('')
const qrLoading = ref(false)
const qrError = ref(false)
const publicUrl = ref('')
const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

async function makeQr(size: number): Promise<string> {
  const { default: QRCode } = await import('qrcode')
  return QRCode.toDataURL(publicUrl.value, {
    width: size,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: { dark: '#1b1712', light: '#ffffff' }
  })
}

async function renderQr() {
  if (!import.meta.client) return
  publicUrl.value = `${window.location.origin}/u/${props.profile.username}`
  qrLoading.value = true
  qrError.value = false
  try {
    qrPreview.value = await makeQr(360)
  } catch {
    qrError.value = true
  } finally {
    qrLoading.value = false
  }
}

async function downloadQr() {
  if (!publicUrl.value) return
  try {
    const dataUrl = await makeQr(1024)
    const anchor = document.createElement('a')
    anchor.href = dataUrl
    anchor.download = `personhub-${props.profile.username}-qr.png`
    anchor.click()
    emit('notify', t('editors.settings.qr.downloaded'))
  } catch {
    emit('notify', t('editors.settings.qr.failed'))
  }
}

async function copyLink() {
  if (!publicUrl.value) return
  try {
    await navigator.clipboard.writeText(publicUrl.value)
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    emit('notify', t('editors.settings.qr.failed'))
  }
}

onMounted(renderQr)

onBeforeUnmount(() => {
  clearTimeout(copiedTimer)
})
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>{{ t('editors.settings.heading') }}</h3>
      <span class="counter">{{ t('editors.settings.version') }}</span>
    </div>
    <p class="editor-tip">{{ t('editors.settings.tip') }}</p>

    <div class="field">
      <label>{{ t('editors.settings.address') }} <span class="field-hint">{{ t('editors.settings.addressHint') }}</span></label>
      <div class="url-field readonly">
        <span>personhub.site/u/</span>
        <strong>{{ profile.username }}</strong>
      </div>
      <p class="field-hint">{{ t('editors.settings.addressLocked') }}</p>
    </div>

    <div class="field">
      <label>
        {{ t('editors.settings.qr.heading') }}
        <span class="field-hint">{{ t('editors.settings.qr.badge') }}</span>
      </label>
      <div class="qr-card">
        <div class="qr-frame">
          <img
            v-if="qrPreview"
            :src="qrPreview"
            :alt="t('editors.settings.qr.alt')"
            width="148"
            height="148"
          />
          <span v-else class="qr-placeholder">
            {{ qrError ? t('editors.settings.qr.failed') : t('editors.settings.qr.generating') }}
          </span>
        </div>
        <div class="qr-info">
          <p class="qr-desc">{{ t('editors.settings.qr.desc') }}</p>
          <code class="qr-url">{{ publicUrl || `…/u/${profile.username}` }}</code>
          <div class="qr-actions">
            <button
              type="button"
              class="btn btn-ghost btn-sm"
              :disabled="qrLoading || !qrPreview"
              @click="downloadQr"
            >
              {{ t('editors.settings.qr.download') }}
            </button>
            <button
              type="button"
              class="btn btn-ghost btn-sm"
              :disabled="!publicUrl"
              @click="copyLink"
            >
              {{ copied ? t('editors.settings.qr.copied') : t('editors.settings.qr.copy') }}
            </button>
          </div>
          <p class="field-hint">{{ t('editors.settings.qr.hint') }}</p>
        </div>
      </div>
    </div>

    <div class="field">
      <label>
        {{ t('editors.settings.seoTitle') }}
        <span class="field-hint">{{ profile.seo.title.length }}/60</span>
      </label>
      <input v-model="profile.seo.title" class="input" maxlength="60" :placeholder="t('editors.settings.seoTitlePlaceholder')" />
    </div>

    <div class="field">
      <label>
        {{ t('editors.settings.seoDesc') }}
        <span class="field-hint">{{ profile.seo.description.length }}/160</span>
      </label>
      <textarea
        v-model="profile.seo.description"
        class="textarea"
        rows="3"
        maxlength="160"
        :placeholder="t('editors.settings.seoDescPlaceholder')"
      />
    </div>

    <div class="field">
      <label>{{ t('editors.settings.branding') }}</label>
      <div class="toggle-row">
        <span class="toggle-label">{{ t('editors.settings.removeBranding') }}</span>
        <button
          type="button"
          class="toggle"
          :class="{ 'is-on': profile.removeBranding }"
          :aria-label="t('editors.settings.brandingAria')"
          @click="toggleBranding"
        />
      </div>
    </div>

    <div class="field">
      <label>{{ t('editors.settings.data') }}</label>
      <div class="data-actions">
        <button type="button" class="btn btn-ghost btn-sm" @click="emit('export')">{{ t('editors.settings.export') }}</button>
        <button type="button" class="btn btn-ghost btn-sm danger" @click="emit('reset')">
          {{ t('editors.settings.reset') }}
        </button>
      </div>
      <p class="field-hint saved-line">
        {{ savedAt ? t('editors.settings.saved', { time: savedAt }) : t('editors.settings.savedIdle') }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.url-field.readonly {
  background: var(--paper-2);
}

.url-field.readonly strong {
  flex: 1;
  min-width: 0;
  padding: 10px 12px 10px 2px;
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.data-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.danger {
  color: var(--accent);
  border-color: rgba(228, 87, 46, 0.35);
}

.danger:hover {
  border-color: var(--accent);
  background: rgba(228, 87, 46, 0.05);
}

.saved-line {
  margin-top: 10px;
  line-height: 1.7;
}

.qr-card {
  display: flex;
  gap: 13px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: #fff;
}

.qr-frame {
  flex: none;
  display: grid;
  place-items: center;
  width: 148px;
  height: 148px;
  border-radius: 9px;
  border: 1px solid var(--line);
  background: #fff;
  overflow: hidden;
}

.qr-frame img {
  display: block;
  width: 100%;
  height: 100%;
}

.qr-placeholder {
  padding: 0 10px;
  font-size: 10px;
  line-height: 1.5;
  text-align: center;
  color: var(--ink-faint);
}

.qr-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.qr-desc {
  margin: 0;
  font-size: 11px;
  line-height: 1.6;
  color: var(--ink-soft);
}

.qr-url {
  display: block;
  padding: 5px 8px;
  border-radius: 6px;
  background: var(--paper-2);
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.qr-actions {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
  margin-top: auto;
}

@media (max-width: 380px) {
  .qr-card {
    flex-direction: column;
  }
}
</style>
