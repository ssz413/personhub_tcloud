<script setup lang="ts">
import type { BlockKey, Profile } from '~/types/profile'
import { hasMotion, motionOf } from '~/utils/motion'

const props = defineProps<{ profile: Profile; story?: boolean }>()
const emit = defineEmits<{ (e: 'navigate', block: BlockKey): void }>()
const { t } = useI18n()

const motion = computed(() => motionOf(props.profile))
const animated = computed(() => hasMotion(props.profile))
const parallaxEnabled = computed(() => motion.value.heroParallax)
const storyEnabled = computed(() => Boolean(props.story))
const textRevealEnabled = computed(() => motion.value.textReveal)
const flashEnabled = computed(() => motion.value.flashCut)
const nameChars = computed(() => [...props.profile.name])
const taglineChunks = computed(
  () => props.profile.tagline.match(/[\u4e00-\u9fa5]|[^\s\u4e00-\u9fa5]+|\s+/g) ?? []
)
const parallax = ref(0)
const storyProgress = ref(0)
const heroEl = ref<HTMLElement | null>(null)
let rafId = 0

const bg = computed(() => {
  if (props.profile.coverStyle === 'image' && props.profile.cover) {
    return { backgroundImage: `url("${props.profile.cover}")` }
  }
  return { backgroundImage: props.profile.coverGradient }
})

const scrim = computed(() => {
  const o = Math.min(Math.max(props.profile.overlay, 0), 0.8)
  return `linear-gradient(180deg, rgba(0,0,0,${0.18 + o * 0.4}) 0%, rgba(0,0,0,${0.1 + o * 0.25}) 38%, rgba(0,0,0,0.72) 100%)`
})

const avatarBg = computed(() => ({ background: props.profile.avatarGradient || 'var(--p-primary)' }))

function onImgError(event: Event) {
  ;(event.target as HTMLImageElement).style.display = 'none'
}

function onScrollFrame() {
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    rafId = 0
    if (parallaxEnabled.value) {
      parallax.value = Math.min(window.scrollY * 0.22, window.innerHeight)
    }
    if (storyEnabled.value && heroEl.value?.parentElement) {
      const parent = heroEl.value.parentElement
      const total = parent.offsetHeight - window.innerHeight
      const top = parent.getBoundingClientRect().top
      storyProgress.value = total > 0 ? Math.min(1, Math.max(0, -top / total)) : 0
    }
  })
}

function setupScroll() {
  if (!import.meta.client) return
  window.removeEventListener('scroll', onScrollFrame)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    parallax.value = 0
    storyProgress.value = 0
    return
  }
  if (!parallaxEnabled.value && !storyEnabled.value) {
    parallax.value = 0
    storyProgress.value = 0
    return
  }
  window.addEventListener('scroll', onScrollFrame, { passive: true })
  onScrollFrame()
}

onMounted(() => {
  setupScroll()
})

watch([parallaxEnabled, storyEnabled], () => setupScroll())

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScrollFrame)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <div
    ref="heroEl"
    class="hero"
    :class="{
      'is-animated': animated,
      'is-parallax': parallaxEnabled,
      'is-story': storyEnabled,
      'is-flash': flashEnabled,
      'has-text-reveal': textRevealEnabled
    }"
    :style="{ '--hero-parallax': `${parallax}px`, '--story-progress': storyProgress }"
  >
    <div class="hero-bg" :style="bg" />
    <div class="hero-scrim" :style="{ background: scrim }" />
    <div class="hero-texture" />
    <div v-if="flashEnabled" class="hero-flash-sweep" aria-hidden="true" />
    <div v-if="parallaxEnabled" class="hero-aurora" aria-hidden="true">
      <span class="aurora a" />
      <span class="aurora b" />
      <span class="aurora c" />
    </div>

    <div class="hero-inner">
      <div class="hero-avatar">
        <img
          v-if="profile.avatar"
          :src="profile.avatar"
          :alt="profile.name"
          loading="eager"
          @error="onImgError"
        />
        <span v-else class="hero-avatar-fallback" :style="avatarBg">{{ initials(profile.name) }}</span>
      </div>

      <p v-if="profile.subtitle" class="hero-kicker">{{ profile.subtitle }}</p>
      <h1 class="hero-name">
        <template v-if="textRevealEnabled">
          <span
            v-for="(char, index) in nameChars"
            :key="index"
            class="hero-char"
            :style="{ '--char-delay': `${index * 45}ms` }"
          >{{ char === ' ' ? '\u00A0' : char }}</span>
        </template>
        <template v-else>{{ profile.name }}</template>
      </h1>
      <p v-if="profile.tagline" class="hero-tagline">
        <template v-if="textRevealEnabled">
          <span
            v-for="(chunk, index) in taglineChunks"
            :key="index"
            class="tagline-word"
            :style="{ animationDelay: `${280 + index * 26}ms` }"
          >{{ /^\s+$/.test(chunk) ? '\u00A0' : chunk }}</span>
        </template>
        <template v-else>{{ profile.tagline }}</template>
      </p>

      <div class="hero-actions">
        <button type="button" class="hero-btn is-solid" data-magnetic @click="emit('navigate', 'works')">
          {{ t('profile.hero.works') }}
        </button>
        <button type="button" class="hero-btn is-ghost" data-magnetic @click="emit('navigate', 'contact')">
          {{ t('profile.hero.contact') }}
        </button>
      </div>
    </div>

    <button
      type="button"
      class="hero-scroll"
      :aria-label="t('profile.hero.scrollAria')"
      @click="emit('navigate', 'about')"
    >
      <span>{{ t('profile.hero.scroll') }}</span>
      <i />
    </button>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  color: #fff;
  padding: 96px 24px 96px;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transform: scale(1.02);
}

.hero.is-animated .hero-bg {
  animation: heroZoom 18s ease-out both;
}

.hero.is-parallax .hero-bg {
  animation: none;
  transform: translate3d(0, var(--hero-parallax, 0px), 0) scale(1.1);
  will-change: transform;
}

.hero.is-story .hero-bg {
  animation: none;
}

.hero.is-story:not(.is-parallax) .hero-bg {
  transform: scale(calc(1.02 + var(--story-progress, 0) * 0.14));
  will-change: transform;
}

.hero.is-story.is-parallax .hero-bg {
  transform: translate3d(0, var(--hero-parallax, 0px), 0) scale(calc(1.1 + var(--story-progress, 0) * 0.12));
  will-change: transform;
}

.hero.is-flash:not(.is-parallax) .hero-bg {
  animation: flashZoom 1.3s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.hero.is-story .hero-inner {
  transform: translateY(calc(var(--story-progress, 0) * -26px)) scale(calc(1 - var(--story-progress, 0) * 0.06));
  opacity: calc(1 - var(--story-progress, 0) * 0.55);
  will-change: transform, opacity;
}

.hero.is-story .hero-scroll {
  opacity: calc(1 - var(--story-progress, 0) * 1.8);
}

.hero-aurora {
  position: absolute;
  inset: -20%;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
  opacity: 0.6;
}

.aurora {
  position: absolute;
  display: block;
  border-radius: 50%;
  filter: blur(60px);
  mix-blend-mode: screen;
}

.aurora.a {
  width: 58%;
  height: 58%;
  left: 2%;
  top: 4%;
  background: radial-gradient(circle, var(--p-accent), transparent 66%);
  animation: auroraA 16s ease-in-out infinite alternate;
}

.aurora.b {
  width: 48%;
  height: 48%;
  right: 2%;
  top: 18%;
  background: radial-gradient(circle, var(--p-primary), transparent 66%);
  animation: auroraB 20s ease-in-out infinite alternate;
}

.aurora.c {
  width: 42%;
  height: 42%;
  left: 32%;
  bottom: -6%;
  opacity: 0.4;
  background: radial-gradient(circle, #fff, transparent 62%);
  animation: auroraC 24s ease-in-out infinite alternate;
}

.hero-char {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.5em) rotateX(-70deg) scale(0.94);
  transform-origin: 50% 100%;
  filter: blur(6px);
  animation: charRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero.is-animated.has-text-reveal .hero-name {
  animation: none;
}

.hero.is-animated.has-text-reveal .hero-char {
  background: linear-gradient(100deg, #fff 10%, var(--p-accent) 50%, #fff 90%);
  background-size: 220% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  animation:
    charRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both,
    nameShimmer 6s 1.6s ease-in-out infinite;
  animation-delay: var(--char-delay, 0ms), 1.6s;
}

.hero.is-animated.has-text-reveal .hero-tagline {
  animation: none;
}

.tagline-word {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.7em);
  animation: wordRise 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes charRise {
  to {
    opacity: 1;
    transform: none;
    filter: blur(0);
  }
}

@keyframes wordRise {
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes nameShimmer {
  0%,
  55% {
    background-position: 100% 50%;
  }
  85%,
  100% {
    background-position: 0% 50%;
  }
}

@keyframes auroraA {
  to {
    transform: translate3d(9%, 7%, 0) scale(1.18);
  }
}

@keyframes auroraB {
  to {
    transform: translate3d(-8%, 10%, 0) scale(1.12);
  }
}

@keyframes auroraC {
  to {
    transform: translate3d(6%, -8%, 0) scale(1.2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-aurora {
    display: none;
  }

  .hero-char {
    animation: none;
    opacity: 1;
    transform: none;
    filter: none;
    background: none;
    -webkit-text-fill-color: currentColor;
    color: inherit;
  }

  .tagline-word {
    animation: none;
    opacity: 1;
    transform: none;
  }

  .hero.is-animated .hero-bg {
    animation: none;
  }

  .hero.is-flash:not(.is-parallax) .hero-bg {
    animation: none !important;
    transform: scale(1.02);
    filter: none;
  }

  .hero.is-flash .hero-kicker,
  .hero.is-flash .hero-name,
  .hero.is-flash .hero-tagline,
  .hero.is-flash .hero-actions,
  .hero.is-flash .hero-avatar {
    animation: none !important;
    opacity: 1;
    transform: none;
    filter: none;
  }

  .hero-flash-sweep {
    display: none;
  }

  .hero.is-story .hero-inner {
    transform: none;
    opacity: 1;
  }

  .hero.is-story .hero-bg {
    transform: scale(1.02);
    animation: none;
  }
}

.hero-scrim {
  position: absolute;
  inset: 0;
}

.hero-texture {
  position: absolute;
  inset: 0;
  opacity: 0.35;
  background-image: radial-gradient(rgba(255, 255, 255, 0.16) 0.5px, transparent 0.6px);
  background-size: 5px 5px;
  mix-blend-mode: overlay;
  pointer-events: none;
}

.hero-flash-sweep {
  position: absolute;
  inset: -20%;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    105deg,
    transparent 42%,
    rgba(255, 255, 255, 0.26) 50%,
    transparent 58%
  );
  transform: translate3d(-120%, 0, 0);
  animation: flashSweep 1.15s 0.12s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.hero-inner {
  position: relative;
  z-index: 2;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 860px;
}

.hero-avatar {
  width: clamp(96px, 11vw, 132px);
  height: clamp(96px, 11vw, 132px);
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid rgba(255, 255, 255, 0.65);
  box-shadow: 0 20px 60px -18px rgba(0, 0, 0, 0.7);
  background: rgba(255, 255, 255, 0.12);
}

.hero.is-animated .hero-avatar {
  animation: riseIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-avatar-fallback {
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  font-family: var(--p-font);
  font-size: clamp(32px, 4vw, 44px);
  color: #fff;
  letter-spacing: 0.02em;
}

.hero-kicker {
  margin: 26px 0 0;
  padding: 5px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(8px);
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero.is-animated .hero-kicker {
  animation: riseIn 0.7s 0.08s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero-name {
  margin: 18px 0 0;
  font-family: var(--p-font);
  font-size: clamp(46px, 9vw, 104px);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.03em;
  text-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.hero.is-animated .hero-name {
  animation: riseIn 0.8s 0.14s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero-tagline {
  margin: 20px 0 0;
  max-width: 660px;
  font-size: clamp(16px, 2vw, 19px);
  line-height: 1.85;
  color: rgba(255, 255, 255, 0.92);
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.35);
}

.hero.is-animated .hero-tagline {
  animation: riseIn 0.8s 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 34px;
}

.hero.is-animated .hero-actions {
  animation: riseIn 0.8s 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* ---------- flash（快闪首屏） ---------- */
.hero.is-flash .hero-kicker {
  animation: flashRiseLeft 0.55s 0.06s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.hero.is-flash .hero-name {
  animation: flashRiseName 0.65s 0.1s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.hero.is-flash .hero-tagline {
  animation: flashRiseRight 0.6s 0.16s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.hero.is-flash .hero-actions {
  animation: flashRiseName 0.6s 0.22s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.hero.is-flash .hero-avatar {
  animation: flashPop 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes flashZoom {
  from {
    transform: scale(1.22);
    filter: blur(10px) brightness(1.12);
  }
  to {
    transform: scale(1.02);
    filter: none;
  }
}

@keyframes flashSweep {
  to {
    transform: translate3d(120%, 0, 0);
  }
}

@keyframes flashPop {
  from {
    opacity: 0;
    transform: scale(0.55) rotate(-8deg);
    filter: blur(8px);
  }
  to {
    opacity: 1;
    transform: none;
    filter: none;
  }
}

@keyframes flashRiseLeft {
  from {
    opacity: 0;
    transform: translateX(-26px);
    filter: blur(5px);
  }
  to {
    opacity: 1;
    transform: none;
    filter: none;
  }
}

@keyframes flashRiseRight {
  from {
    opacity: 0;
    transform: translateX(26px);
    filter: blur(5px);
  }
  to {
    opacity: 1;
    transform: none;
    filter: none;
  }
}

@keyframes flashRiseName {
  from {
    opacity: 0;
    transform: translateY(30px) scale(1.08);
    filter: blur(8px);
  }
  to {
    opacity: 1;
    transform: none;
    filter: none;
  }
}

.hero-btn {
  padding: 12px 24px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.18s ease, background 0.18s ease, color 0.18s ease;
}

.hero-btn:hover {
  transform: translateY(-2px);
}

.hero-btn.is-solid {
  background: #fff;
  color: #1b1712;
  border: 1px solid #fff;
}

.hero-btn.is-solid:hover {
  background: rgba(255, 255, 255, 0.86);
}

.hero-btn.is-ghost {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(6px);
}

.hero-btn.is-ghost:hover {
  background: rgba(255, 255, 255, 0.18);
}

.hero-scroll {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  color: rgba(255, 255, 255, 0.75);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.hero-scroll i {
  display: block;
  width: 1px;
  height: 34px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.75), rgba(255, 255, 255, 0));
}

.hero.is-animated .hero-scroll i {
  animation: scrollCue 2.2s ease-in-out infinite;
}

@keyframes riseIn {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes heroZoom {
  from {
    transform: scale(1.08);
  }
  to {
    transform: scale(1.02);
  }
}

@keyframes scrollCue {
  0%,
  100% {
    opacity: 0.35;
    transform: scaleY(0.6);
    transform-origin: top;
  }
  50% {
    opacity: 1;
    transform: scaleY(1);
    transform-origin: top;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 88px 18px 88px;
  }
  .hero-tagline {
    font-size: 15px;
  }
  .hero-actions {
    width: 100%;
    flex-direction: column;
  }
  .hero-btn {
    width: 100%;
  }
}
</style>
