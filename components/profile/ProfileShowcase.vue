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
const layout = computed(() => props.profile.theme.layout ?? 'grid')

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

const storyEnabled = computed(
  () => props.kind === 'works' && Boolean(props.profile.motion?.scrollStory)
)
const storyOuter = ref<HTMLElement | null>(null)
const storyTrack = ref<HTMLElement | null>(null)
const storyActive = ref(false)
const shift = ref(0)
const maxShift = ref(0)
let storyRaf = 0

const storyProgress = computed(() => (maxShift.value > 0 ? shift.value / maxShift.value : 0))
const storyIndex = computed(() =>
  items.value.length > 1
    ? Math.min(items.value.length - 1, Math.round(storyProgress.value * (items.value.length - 1)))
    : 0
)

function storyMediaOk(): boolean {
  if (!import.meta.client) return false
  return (
    window.matchMedia('(min-width: 768px) and (hover: hover)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

async function measureStory() {
  if (!import.meta.client) return
  const active = storyEnabled.value && items.value.length > 1 && storyMediaOk()
  storyActive.value = active
  await nextTick()
  const outer = storyOuter.value
  const track = storyTrack.value
  if (!active || !outer || !track) {
    outer?.style.removeProperty('height')
    shift.value = 0
    maxShift.value = 0
    return
  }
  maxShift.value = Math.max(0, track.scrollWidth - window.innerWidth)
  outer.style.height = `${window.innerHeight + maxShift.value}px`
  updateStory()
}

function updateStory() {
  const outer = storyOuter.value
  if (!storyActive.value || !outer) return
  const total = outer.offsetHeight - window.innerHeight
  const top = outer.getBoundingClientRect().top
  const progress = total > 0 ? Math.min(1, Math.max(0, -top / total)) : 0
  shift.value = progress * maxShift.value
}

function onStoryScroll() {
  if (!storyActive.value || storyRaf) return
  storyRaf = requestAnimationFrame(() => {
    storyRaf = 0
    updateStory()
  })
}

function onStoryResize() {
  void measureStory()
}

onMounted(() => {
  void measureStory()
  window.addEventListener('resize', onStoryResize)
  window.addEventListener('scroll', onStoryScroll, { passive: true })
})

watch(
  () => [storyEnabled.value, items.value.length],
  () => {
    void measureStory()
  }
)

onBeforeUnmount(() => {
  window.removeEventListener('resize', onStoryResize)
  window.removeEventListener('scroll', onStoryScroll)
  if (storyRaf) cancelAnimationFrame(storyRaf)
})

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

    <div
      v-if="items.length"
      ref="storyOuter"
      class="works-story"
      :class="{ 'is-story': storyActive }"
    >
      <div class="story-sticky">
        <div
          ref="storyTrack"
          class="grid"
          :class="[`layout-${layout}`, { 'story-track': storyActive }]"
          :style="storyActive ? { transform: `translate3d(-${shift}px, 0, 0)` } : undefined"
        >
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

        <div v-if="storyActive" class="story-meta">
          <span class="story-hint">{{ t('profile.showcase.storyHint') }}</span>
          <span class="story-meter"><i :style="{ width: `${storyProgress * 100}%` }" /></span>
          <span class="story-count">
            {{
              t('profile.showcase.storyProgress', {
                current: String(storyIndex + 1).padStart(2, '0'),
                total: String(items.length).padStart(2, '0')
              })
            }}
          </span>
        </div>
      </div>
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

/* ---------- 版式变体 ---------- */
.grid.layout-masonry:not(.story-track) {
  display: block;
  columns: 3;
  column-gap: var(--p-gap);
}

.grid.layout-masonry:not(.story-track) .card {
  display: inline-flex;
  width: 100%;
  margin-bottom: var(--p-gap);
  break-inside: avoid;
}

.grid.layout-masonry:not(.story-track) .cover {
  aspect-ratio: 4 / 5;
}

.grid.layout-masonry:not(.story-track) .card:nth-child(3n + 2) .cover {
  aspect-ratio: 3 / 2;
}

.grid.layout-masonry:not(.story-track) .card:nth-child(3n) .cover {
  aspect-ratio: 1 / 1;
}

.grid.layout-list:not(.story-track) {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.grid.layout-list:not(.story-track) .card {
  flex-direction: row;
  align-items: stretch;
}

.grid.layout-list:not(.story-track) .cover {
  flex: 0 0 32%;
  aspect-ratio: auto;
  min-height: 168px;
}

.grid.layout-list:not(.story-track) .body {
  padding: 18px 22px;
}

.grid.layout-list:not(.story-track) h3 {
  font-size: 21px;
}

.grid.layout-spotlight:not(.story-track) {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.grid.layout-spotlight:not(.story-track) .card:first-child {
  grid-column: span 2;
  grid-row: span 2;
}

.grid.layout-spotlight:not(.story-track) .card:first-child .cover {
  aspect-ratio: 16 / 10;
}

.grid.layout-spotlight:not(.story-track) .card:first-child h3 {
  font-size: clamp(22px, 2.4vw, 30px);
}

.grid.layout-spotlight:not(.story-track) .card:first-child .desc {
  -webkit-line-clamp: 3;
  font-size: 14px;
}

@media (max-width: 1100px) {
  .grid.layout-masonry:not(.story-track) {
    columns: 2;
  }
}

@media (max-width: 900px) {
  .grid.layout-spotlight:not(.story-track) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .grid.layout-spotlight:not(.story-track) .card:first-child {
    grid-column: span 2;
    grid-row: span 1;
  }
}

.works-story.is-story {
  position: relative;
  width: 100vw;
  margin-left: calc(50% - 50vw);
}

.works-story.is-story .story-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.works-story.is-story .grid.story-track {
  display: flex;
  grid-template-columns: none;
  width: max-content;
  gap: clamp(16px, 2vw, 28px);
  padding: 0 clamp(20px, 5vw, 64px);
  will-change: transform;
}

.works-story.is-story .card {
  width: min(58vw, 560px);
  flex: 0 0 auto;
}

.works-story.is-story .story-meta {
  position: absolute;
  left: clamp(20px, 5vw, 64px);
  right: clamp(20px, 5vw, 64px);
  bottom: 28px;
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.05em;
  color: var(--p-muted);
  pointer-events: none;
}

.story-hint {
  white-space: nowrap;
}

.story-meter {
  position: relative;
  flex: 1;
  height: 1px;
  background: var(--p-border);
}

.story-meter i {
  position: absolute;
  inset: 0 auto 0 0;
  background: var(--p-primary);
  transition: width 0.1s linear;
}

.story-count {
  white-space: nowrap;
  color: var(--p-text);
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

  .grid.layout-masonry:not(.story-track) {
    columns: 1;
  }

  .grid.layout-list:not(.story-track) .card {
    flex-direction: column;
  }

  .grid.layout-list:not(.story-track) .cover {
    flex: none;
    aspect-ratio: 16 / 9;
    min-height: 0;
  }

  .grid.layout-spotlight:not(.story-track) {
    grid-template-columns: 1fr;
  }

  .grid.layout-spotlight:not(.story-track) .card:first-child {
    grid-column: span 1;
  }
}
</style>
