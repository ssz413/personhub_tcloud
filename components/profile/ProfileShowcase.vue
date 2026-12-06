<script setup lang="ts">
import type { Profile, ShowcaseCard } from '~/types/profile'

const props = defineProps<{
  profile: Profile
  kind: 'experience' | 'works'
  index: number
}>()

const emit = defineEmits<{ (e: 'select', payload: { card: ShowcaseCard; kind: 'experience' | 'works' }): void }>()
const { t } = useI18n()

const items = computed(() => (props.kind === 'experience' ? props.profile.experiences : props.profile.works))
const num = computed(() => String(props.index).padStart(2, '0'))

const heading = computed(() =>
  props.kind === 'experience'
    ? t('profile.showcase.experienceHeading')
    : t('profile.showcase.worksHeading')
)
const lead = computed(() =>
  props.kind === 'experience'
    ? t('profile.showcase.experienceLead')
    : t('profile.showcase.worksLead')
)
const label = computed(() =>
  props.kind === 'experience'
    ? t('profile.showcase.experienceLabel')
    : t('profile.showcase.worksLabel')
)

function coverStyle(item: ShowcaseCard) {
  return {
    backgroundImage: item.cover ? `url("${item.cover}"), ${item.gradient}` : item.gradient
  }
}

function open(card: ShowcaseCard) {
  emit('select', { card, kind: props.kind })
}
</script>

<template>
  <div class="p-section-inner">
    <header class="p-block-head">
      <span class="p-num">{{ num }} — {{ label }}</span>
      <h2 class="p-title">{{ heading }}</h2>
      <p class="p-lead">{{ lead }}</p>
    </header>

    <div v-if="items.length" class="grid">
      <article
        v-for="item in items"
        :key="item.id"
        class="card"
        data-tilt
        role="button"
        tabindex="0"
        @click="open(item)"
        @keydown.enter.prevent="open(item)"
        @keydown.space.prevent="open(item)"
      >
        <div class="cover" :style="coverStyle(item)">
          <span v-if="item.tag" class="tag">{{ item.tag }}</span>
          <span v-if="item.period" class="period">{{ item.period }}</span>
        </div>
        <div class="body">
          <p v-if="item.subtitle" class="subtitle">{{ item.subtitle }}</p>
          <h3>{{ item.title }}</h3>
          <p class="desc">{{ item.description }}</p>
          <span class="more">{{ t('profile.showcase.more') }}<span class="arrow">→</span></span>
        </div>
      </article>
    </div>
    <p v-else class="p-empty">{{ t('profile.showcase.empty') }}</p>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: var(--p-gap);
}

.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--p-radius);
  border: 1px solid var(--p-border);
  background: var(--p-surface);
  cursor: pointer;
  outline: none;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease,
    border-color 0.24s ease;
}

.card:hover,
.card:focus-visible {
  transform: translateY(-5px);
  box-shadow: var(--p-shadow);
  border-color: color-mix(in srgb, var(--p-primary) 35%, var(--p-border));
}

.cover {
  position: relative;
  aspect-ratio: 3 / 2;
  background-size: cover, cover;
  background-position: center;
  transition: background-size 0.5s ease;
}

.card:hover .cover {
  background-size: 108%, 108%;
}

.cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.04) 40%, rgba(0, 0, 0, 0.35) 100%);
}

.tag {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.9);
  color: #241f19;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  backdrop-filter: blur(6px);
}

.period {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 1;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.85);
}

.body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 18px 20px 20px;
}

.subtitle {
  margin: 0 0 6px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--p-faint);
}

h3 {
  margin: 0 0 8px;
  font-family: var(--p-font);
  font-size: 19px;
  font-weight: 600;
  line-height: 1.35;
  color: var(--p-text);
}

.desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.75;
  color: var(--p-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 16px;
  font-size: 12px;
  font-weight: 600;
  color: var(--p-primary);
}

.arrow {
  transition: transform 0.2s ease;
}

.card:hover .arrow {
  transform: translateX(4px);
}

@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
