<script setup lang="ts">
import type { Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile; index: number }>()

const num = computed(() => String(props.index).padStart(2, '0'))
const copied = ref('')

const items = computed(() => {
  const c = props.profile.contact
  const list: { key: string; label: string; value: string; href?: string; copy?: boolean }[] = []
  if (c.showEmail && c.email) list.push({ key: 'email', label: 'EMAIL', value: c.email, href: `mailto:${c.email}` })
  if (c.showWechat && c.wechat) list.push({ key: 'wechat', label: 'WECHAT', value: c.wechat, copy: true })
  if (c.showPhone && c.phone) list.push({ key: 'phone', label: 'PHONE', value: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` })
  if (c.showAddress && c.address) list.push({ key: 'address', label: 'ADDRESS', value: c.address })
  return list
})

async function copy(text: string, key: string) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = key
    window.setTimeout(() => {
      if (copied.value === key) copied.value = ''
    }, 1600)
  } catch {
    /* 剪贴板不可用时忽略 */
  }
}
</script>

<template>
  <div class="p-section-inner">
    <header class="p-block-head">
      <span class="p-num">{{ num }} — 联系我</span>
      <h2 class="p-title">如果你也想聊聊，写信给我。</h2>
      <p class="p-lead">这里没有即时通讯，也没有在线状态。邮件是我最喜欢的联系方式，通常会在两天内回复。</p>
    </header>

    <div v-if="items.length" class="contact-grid">
      <component
        :is="item.href ? 'a' : 'div'"
        v-for="item in items"
        :key="item.key"
        class="contact-card"
        :href="item.href"
        :class="{ 'is-copy': item.copy }"
        @click="item.copy ? copy(item.value, item.key) : undefined"
      >
        <span class="label">{{ item.label }}</span>
        <span class="value">{{ item.value }}</span>
        <span v-if="item.copy" class="hint">{{ copied === item.key ? '已复制' : '点击复制' }}</span>
        <span v-else-if="item.href" class="hint">点击联系</span>
      </component>
    </div>
    <p v-else class="p-empty">暂时没有公开联系方式。</p>

    <div v-if="profile.contact.email" class="cta">
      <div>
        <p class="cta-title">有项目、合作，或者只是想打个招呼？</p>
        <p class="cta-sub">写一封简短的邮件，比任何即时消息都更有效。</p>
      </div>
      <a class="cta-btn" :href="`mailto:${profile.contact.email}`">写邮件 →</a>
    </div>
  </div>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 12px;
}

.contact-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 20px;
  border-radius: var(--p-radius);
  border: 1px solid var(--p-border);
  background: var(--p-surface);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.contact-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--p-primary) 40%, var(--p-border));
}

.is-copy {
  cursor: pointer;
}

.label {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.18em;
  color: var(--p-faint);
}

.value {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--p-text);
  word-break: break-word;
}

.hint {
  font-size: 11px;
  color: var(--p-accent);
}

.cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 28px;
  padding: 26px 28px;
  border-radius: var(--p-radius);
  background: var(--p-soft);
  border: 1px solid var(--p-border);
}

.cta-title {
  margin: 0;
  font-family: var(--p-font);
  font-size: clamp(17px, 2vw, 21px);
  font-weight: 600;
  color: var(--p-text);
}

.cta-sub {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--p-muted);
}

.cta-btn {
  flex: none;
  padding: 11px 22px;
  border-radius: 999px;
  background: var(--p-primary);
  color: var(--p-bg);
  font-size: 13px;
  font-weight: 700;
  transition: transform 0.18s ease, opacity 0.18s ease;
}

.cta-btn:hover {
  transform: translateY(-2px);
  opacity: 0.9;
}

@media (max-width: 640px) {
  .cta {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
