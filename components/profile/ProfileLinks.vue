<script setup lang="ts">
import type { Profile, SocialLink } from '~/types/profile'

const props = defineProps<{ profile: Profile; index: number }>()

const num = computed(() => String(props.index).padStart(2, '0'))

function glyphStyle(link: SocialLink) {
  const color = link.color || platformMeta(link.platform).color
  return {
    background: color,
    color: isDarkColor(color) ? '#ffffff' : '#1b1712'
  }
}

function isExternal(url: string) {
  return /^https?:\/\//i.test(url)
}

function host(url: string) {
  if (!url) return '待补充链接'
  if (url.startsWith('mailto:')) return url.replace('mailto:', '')
  return shortUrl(url)
}
</script>

<template>
  <div class="p-section-inner">
    <header class="p-block-head">
      <span class="p-num">{{ num }} — 链接聚合</span>
      <h2 class="p-title">在这些地方，继续认识我。</h2>
      <p class="p-lead">把散落在不同平台的数字身份收进一个入口。点击即可跳转，不需要关注或添加好友。</p>
    </header>

    <div v-if="profile.links.length" class="links">
      <a
        v-for="link in profile.links"
        :key="link.id"
        class="link"
        :href="link.url || '#'"
        :target="isExternal(link.url) ? '_blank' : undefined"
        :rel="isExternal(link.url) ? 'noopener noreferrer' : undefined"
      >
        <span class="glyph" :style="glyphStyle(link)">{{ platformMeta(link.platform).glyph }}</span>
        <span class="txt">
          <strong>{{ link.label }}</strong>
          <small>{{ host(link.url) }}</small>
        </span>
        <span class="go">↗</span>
      </a>
    </div>
    <p v-else class="p-empty">还没有添加链接，可以在 Studio 中补充。</p>
  </div>
</template>

<style scoped>
.links {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}

.link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: var(--p-radius);
  border: 1px solid var(--p-border);
  background: var(--p-surface);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.link:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--p-primary) 40%, var(--p-border));
  box-shadow: var(--p-shadow);
}

.glyph {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  font-family: var(--mono);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.txt {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 2px;
}

.txt strong {
  font-size: 14px;
  font-weight: 600;
  color: var(--p-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.txt small {
  font-family: var(--mono);
  font-size: 10.5px;
  color: var(--p-faint);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.go {
  margin-left: auto;
  font-size: 14px;
  color: var(--p-faint);
  transition: transform 0.2s ease, color 0.2s ease;
}

.link:hover .go {
  transform: translate(2px, -2px);
  color: var(--p-primary);
}

@media (max-width: 640px) {
  .links {
    grid-template-columns: 1fr;
  }
}
</style>
