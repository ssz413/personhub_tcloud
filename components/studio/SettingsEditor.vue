<script setup lang="ts">
import type { Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile; savedAt: string }>()
const emit = defineEmits<{ (e: 'reset'): void; (e: 'export'): void }>()
const { t } = useI18n()

const profile = props.profile

function toggleBranding() {
  profile.removeBranding = !profile.removeBranding
}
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
</style>
