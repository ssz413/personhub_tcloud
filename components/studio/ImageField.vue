<script setup lang="ts">
const model = defineModel<string>({ default: '' })
const { t } = useI18n()

withDefaults(
  defineProps<{
    label: string
    hint?: string
    aspect?: 'square' | 'wide'
  }>(),
  { hint: '', aspect: 'wide' }
)

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
const MAX_SIZE = 5 * 1024 * 1024

const uploading = ref(false)
const error = ref('')
const broken = ref(false)

watch(model, () => {
  broken.value = false
  error.value = ''
})

function messageOf(value: unknown): string {
  const err = value as {
    data?: { statusMessage?: string; message?: string }
    statusMessage?: string
  }
  return (
    err?.data?.statusMessage ||
    err?.data?.message ||
    err?.statusMessage ||
    t('editors.image.uploadFailed')
  )
}

async function onFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return

  error.value = ''
  if (!ALLOWED.includes(file.type)) {
    error.value = t('editors.image.invalidType')
    return
  }
  if (file.size > MAX_SIZE) {
    error.value = t('editors.image.tooLarge')
    return
  }

  uploading.value = true
  try {
    const form = new FormData()
    form.append('file', file)
    const result = await $fetch<{ url: string }>('/api/uploads', {
      method: 'POST',
      body: form
    })
    model.value = result.url
  } catch (err) {
    error.value = messageOf(err)
  } finally {
    uploading.value = false
  }
}
</script>

<template>
  <div class="field">
    <label>
      {{ label }}
      <span v-if="hint" class="field-hint">{{ hint }}</span>
    </label>
    <div class="image-field">
      <div class="image-preview" :class="`is-${aspect}`">
        <img v-if="model && !broken" :src="model" alt="" @error="broken = true" />
        <span v-else>{{ broken ? t('editors.image.loadFailed') : t('editors.image.notSet') }}</span>
      </div>
      <div class="image-controls">
        <input v-model="model" class="input" :placeholder="t('editors.image.urlPlaceholder')" />
        <div class="image-actions">
          <label class="mini-btn upload-btn" :class="{ 'is-busy': uploading }">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              hidden
              :disabled="uploading"
              @change="onFile"
            />
            {{ uploading ? t('editors.image.uploading') : t('editors.image.upload') }}
          </label>
          <button v-if="model" type="button" class="mini-btn danger" @click="model = ''">{{ t('editors.image.remove') }}</button>
        </div>
        <p v-if="error" class="upload-error">{{ error }}</p>
        <p class="field-hint">{{ t('editors.image.hint') }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.image-field {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.image-preview {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--paper-2);
  color: var(--ink-faint);
  font-size: 10px;
}

.image-preview.is-square {
  width: 62px;
  height: 62px;
  border-radius: 50%;
}

.image-preview.is-wide {
  width: 104px;
  height: 64px;
  border-radius: 10px;
}

.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-controls {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.image-controls .input {
  padding: 8px 10px;
  font-size: 12px;
}

.image-actions {
  display: flex;
  gap: 6px;
}

.upload-btn {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}

.upload-btn.is-busy {
  opacity: 0.6;
  pointer-events: none;
}

.upload-error {
  margin: 0;
  font-size: 10.5px;
  line-height: 1.5;
  color: var(--accent);
}

@media (max-width: 480px) {
  .image-field {
    flex-direction: column;
  }
}
</style>
