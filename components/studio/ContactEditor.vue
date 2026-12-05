<script setup lang="ts">
import type { Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile }>()
const { t } = useI18n()
const contact = props.profile.contact

const rows = computed(
  () =>
    [
      {
        key: 'showEmail',
        field: 'email',
        label: t('editors.contact.email'),
        placeholder: t('editors.contact.emailPlaceholder')
      },
      {
        key: 'showWechat',
        field: 'wechat',
        label: t('editors.contact.wechat'),
        placeholder: t('editors.contact.wechatPlaceholder')
      },
      {
        key: 'showPhone',
        field: 'phone',
        label: t('editors.contact.phone'),
        placeholder: t('editors.contact.phonePlaceholder')
      },
      {
        key: 'showAddress',
        field: 'address',
        label: t('editors.contact.address'),
        placeholder: t('editors.contact.addressPlaceholder')
      }
    ] as const
)

function toggle(key: keyof typeof contact) {
  ;(contact[key] as boolean) = !(contact[key] as boolean)
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>{{ t('editors.contact.heading') }}</h3>
      <span class="counter">{{ t('editors.contact.counter') }}</span>
    </div>
    <p class="editor-tip">
      {{ t('editors.contact.tip') }}
    </p>

    <div v-for="row in rows" :key="row.key" class="contact-row">
      <div class="field contact-field">
        <label>{{ row.label }}</label>
        <input
          v-model="contact[row.field]"
          class="input"
          :placeholder="row.placeholder"
        />
      </div>
      <button
        type="button"
        class="toggle"
        :class="{ 'is-on': contact[row.key] }"
        :aria-label="t('editors.contact.toggleAria', { label: row.label })"
        @click="toggle(row.key)"
      />
    </div>
  </div>
</template>

<style scoped>
.contact-row {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding-bottom: 4px;
}

.contact-field {
  flex: 1;
  min-width: 0;
}

.contact-row .toggle {
  margin-bottom: 22px;
}
</style>
