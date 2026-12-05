<script setup lang="ts">
import type { InterestTag, Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile; index: number }>()
const { t } = useI18n()

const num = computed(() => String(props.index).padStart(2, '0'))
const darkBg = computed(() => isDarkColor(props.profile.theme.background))
const tags = computed(() => [...props.profile.interests].sort((a, b) => b.weight - a.weight))
const radarTags = computed(() => tags.value.slice(0, 6))

const CX = 170
const CY = 150
const R = 100

function point(index: number, total: number, ratio: number): [number, number] {
  const angle = ((-90 + (360 / total) * index) * Math.PI) / 180
  return [CX + Math.cos(angle) * R * ratio, CY + Math.sin(angle) * R * ratio]
}

function polygon(ratio: number): string {
  const n = radarTags.value.length
  return Array.from({ length: n }, (_, i) => point(i, n, ratio).join(',')).join(' ')
}

const dataPolygon = computed(() => {
  const n = radarTags.value.length
  if (n < 3) return ''
  return radarTags.value
    .map((tag, i) => point(i, n, Math.min(Math.max(tag.weight, 1), 5) / 5).join(','))
    .join(' ')
})

const axisLines = computed(() => {
  const n = radarTags.value.length
  return Array.from({ length: n }, (_, i) => {
    const [x, y] = point(i, n, 1)
    return { x1: CX, y1: CY, x2: x, y2: y }
  })
})

const labels = computed(() => {
  const n = radarTags.value.length
  return radarTags.value.map((tag, i) => {
    const [x, y] = point(i, n, 1.19)
    const anchor = x > CX + 6 ? 'start' : x < CX - 6 ? 'end' : 'middle'
    return { text: tag.name, x, y, anchor }
  })
})

function tagStyle(tag: InterestTag) {
  const color = tag.color || '#e4572e'
  const textColor = darkBg.value && isDarkColor(color) ? `color-mix(in srgb, ${color} 35%, #ffffff)` : color
  return {
    color: textColor,
    background: `${color}1c`,
    borderColor: `${color}3d`,
    fontSize: `${12 + tag.weight * 1.5}px`
  }
}
</script>

<template>
  <div class="p-section-inner">
    <header class="p-block-head">
      <span class="p-num">{{ num }} — {{ t('profile.interests.kicker') }}</span>
      <h2 class="p-title">{{ t('profile.interests.heading') }}</h2>
      <p class="p-lead">{{ t('profile.interests.lead') }}</p>
    </header>

    <div v-if="tags.length" class="interest-grid">
      <div class="cloud">
        <span v-for="tag in tags" :key="tag.id" class="tag" :style="tagStyle(tag)">
          {{ tag.name }}
          <i class="dot" :style="{ background: tag.color }" />
        </span>
      </div>

      <div v-if="radarTags.length >= 3" class="radar-card p-card">
        <p class="radar-title">{{ t('profile.interests.radarTitle') }}</p>
        <svg viewBox="0 0 340 300" role="img" :aria-label="t('profile.interests.radarAria')">
          <polygon
            v-for="ratio in [0.25, 0.5, 0.75, 1]"
            :key="ratio"
            :points="polygon(ratio)"
            fill="none"
            stroke="var(--p-border)"
            stroke-width="1"
          />
          <line
            v-for="(line, i) in axisLines"
            :key="i"
            :x1="line.x1"
            :y1="line.y1"
            :x2="line.x2"
            :y2="line.y2"
            stroke="var(--p-border)"
            stroke-width="1"
          />
          <polygon
            :points="dataPolygon"
            fill="var(--p-primary)"
            fill-opacity="0.16"
            stroke="var(--p-primary)"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <circle
            v-for="(tag, i) in radarTags"
            :key="tag.id"
            :cx="point(i, radarTags.length, tag.weight / 5)[0]"
            :cy="point(i, radarTags.length, tag.weight / 5)[1]"
            r="3"
            fill="var(--p-primary)"
          />
          <text
            v-for="(label, i) in labels"
            :key="i"
            :x="label.x"
            :y="label.y"
            :text-anchor="label.anchor"
            dominant-baseline="middle"
            class="radar-label"
          >
            {{ label.text }}
          </text>
        </svg>
      </div>
    </div>
    <p v-else class="p-empty">{{ t('profile.interests.empty') }}</p>
  </div>
</template>

<style scoped>
.interest-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
  gap: clamp(24px, 4vw, 48px);
  align-items: center;
}

.cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-content: flex-start;
  padding: 8px 0;
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 15px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-weight: 600;
  line-height: 1.3;
  transition: transform 0.2s ease;
}

.tag:hover {
  transform: translateY(-2px);
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  opacity: 0.85;
}

.radar-card {
  padding: 20px 16px 12px;
}

.radar-title {
  margin: 0 0 6px;
  padding: 0 6px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--p-faint);
}

.radar-card svg {
  width: 100%;
  height: auto;
  display: block;
}

.radar-label {
  font-family: var(--p-font);
  font-size: 11px;
  fill: var(--p-muted);
}

@media (max-width: 820px) {
  .interest-grid {
    grid-template-columns: 1fr;
  }
}
</style>
