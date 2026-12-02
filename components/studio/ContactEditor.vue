<script setup lang="ts">
import type { Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile }>()
const contact = props.profile.contact

const rows = [
  { key: 'showEmail', field: 'email', label: '邮箱', placeholder: 'hello@example.com' },
  { key: 'showWechat', field: 'wechat', label: '微信号', placeholder: 'your_wechat' },
  { key: 'showPhone', field: 'phone', label: '电话', placeholder: '138 0000 0000' },
  { key: 'showAddress', field: 'address', label: '地址', placeholder: '城市 · 区域' }
] as const

function toggle(key: keyof typeof contact) {
  ;(contact[key] as boolean) = !(contact[key] as boolean)
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>联系我</h3>
      <span class="counter">按需公开</span>
    </div>
    <p class="editor-tip">
      不提供即时通讯，只保留低压力联系方式。你可以自由选择公开哪些渠道，未开启的渠道不会显示在主页上。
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
        :aria-label="`切换${row.label}显示`"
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
