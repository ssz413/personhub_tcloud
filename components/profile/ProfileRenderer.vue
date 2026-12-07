<script setup lang="ts">
import type { BlockKey, Profile, ShowcaseCard } from '~/types/profile'
import { motionOf } from '~/utils/motion'

const props = defineProps<{ profile: Profile; preview?: boolean }>()

const { t } = useI18n()

const ALL_BLOCKS: BlockKey[] = ['hero', 'about', 'experience', 'works', 'links', 'interests', 'contact']

const styleVars = computed(() => themeStyle(props.profile.theme))
const visibleBlocks = computed<BlockKey[]>(() => {
  const order = props.profile.blockOrder?.length ? props.profile.blockOrder : ALL_BLOCKS
  const merged = [...order.filter((key) => ALL_BLOCKS.includes(key))]
  ALL_BLOCKS.forEach((key) => {
    if (!merged.includes(key)) merged.push(key)
  })
  return merged.filter((key) => !props.profile.hiddenBlocks?.includes(key))
})
const nonHeroBlocks = computed(() => visibleBlocks.value.filter((key) => key !== 'hero'))
const year = new Date().getFullYear()

const motion = computed(() => motionOf(props.profile))
const storyEnabled = computed(() => motion.value.scrollStory)
const flashCut = computed(() => motion.value.flashCut)
const flipReveal = computed(() => motion.value.flipReveal)
const marqueeOn = computed(() => motion.value.marquee)
const revealActive = computed(
  () => motion.value.scrollReveal || motion.value.flashCut || motion.value.flipReveal
)
const marqueeItems = computed(() =>
  [props.profile.name, props.profile.subtitle || props.profile.tagline, 'PERSONHUB'].filter(Boolean)
)
const motionReady = ref(false)
let revealObserver: IntersectionObserver | null = null

function prefersReducedMotion(): boolean {
  return import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function teardownReveal() {
  revealObserver?.disconnect()
  revealObserver = null
  motionReady.value = false
  if (!import.meta.client) return
  document
    .querySelectorAll('.profile-root [data-reveal].is-visible')
    .forEach((el) => el.classList.remove('is-visible'))
}

function setupReveal() {
  if (!import.meta.client) return
  teardownReveal()
  if (!revealActive.value || prefersReducedMotion()) return
  if (typeof IntersectionObserver === 'undefined') return
  motionReady.value = true
  nextTick(() => {
    const root = document.querySelector('.profile-root')
    if (!root) return
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    root.querySelectorAll('[data-reveal]').forEach((el) => revealObserver?.observe(el))
  })
}

const activeBlock = ref<BlockKey>('')
const progress = ref(0)
const tocOpen = ref(false)
const selected = ref<{ card: ShowcaseCard; kind: 'experience' | 'works' } | null>(null)

const chapterIndex = computed(() =>
  activeBlock.value ? String(nonHeroBlocks.value.indexOf(activeBlock.value) + 1).padStart(2, '0') : '00'
)
const chapterLabel = computed(() =>
  activeBlock.value ? t(`blocks.${activeBlock.value}.label`) : t('profile.chapter.intro')
)
const chapterTotal = computed(() => String(nonHeroBlocks.value.length).padStart(2, '0'))

const showIntro = ref(false)
const showCursor = ref(false)
const cursorHover = ref(false)
const cursorEl = ref<HTMLElement | null>(null)
const introKey = computed(() => `personhub:intro:${props.profile.username}`)
let cursorRaf = 0
let cursorX = 0
let cursorY = 0
let introTimer: ReturnType<typeof setTimeout> | undefined

function finePointer(): boolean {
  return import.meta.client && window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

function playIntro() {
  if (!import.meta.client) return
  if (!motion.value.introCurtain || prefersReducedMotion()) return
  if (!props.preview) {
    try {
      if (sessionStorage.getItem(introKey.value)) return
      sessionStorage.setItem(introKey.value, '1')
    } catch {
      /* sessionStorage 不可用时每次播放 */
    }
  }
  showIntro.value = true
  if (introTimer) clearTimeout(introTimer)
  introTimer = setTimeout(() => {
    showIntro.value = false
  }, 1900)
}

function setupCursor() {
  showCursor.value = motion.value.cursorFollow && finePointer() && !prefersReducedMotion()
}

function applyCursor() {
  cursorRaf = 0
  if (!cursorEl.value) return
  cursorEl.value.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`
}

function resetTilt(el: HTMLElement) {
  el.style.removeProperty('--tilt-x')
  el.style.removeProperty('--tilt-y')
  el.style.removeProperty('--glare-x')
  el.style.removeProperty('--glare-y')
}

function resetMagnet(el: HTMLElement) {
  el.style.removeProperty('--mag-x')
  el.style.removeProperty('--mag-y')
}

function onPointerMove(event: PointerEvent) {
  if (!import.meta.client) return
  const target = event.target as HTMLElement | null
  if (!target) return

  if (showCursor.value) {
    cursorX = event.clientX
    cursorY = event.clientY
    if (!cursorRaf) cursorRaf = requestAnimationFrame(applyCursor)
    cursorHover.value = Boolean(target.closest('a, button, [data-tilt]'))
  }

  if (!motion.value.hoverLift || prefersReducedMotion()) return

  const tilt = target.closest<HTMLElement>('[data-tilt]')
  if (tilt) {
    const rect = tilt.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    tilt.style.setProperty('--tilt-x', `${(-py * 7).toFixed(2)}deg`)
    tilt.style.setProperty('--tilt-y', `${(px * 9).toFixed(2)}deg`)
    tilt.style.setProperty('--glare-x', `${((px + 0.5) * 100).toFixed(0)}%`)
    tilt.style.setProperty('--glare-y', `${((py + 0.5) * 100).toFixed(0)}%`)
  }

  const magnet = target.closest<HTMLElement>('[data-magnetic]')
  if (magnet) {
    const rect = magnet.getBoundingClientRect()
    const mx = event.clientX - (rect.left + rect.width / 2)
    const my = event.clientY - (rect.top + rect.height / 2)
    magnet.style.setProperty('--mag-x', `${(mx * 0.18).toFixed(1)}px`)
    magnet.style.setProperty('--mag-y', `${(my * 0.18).toFixed(1)}px`)
  }
}

function onPointerOut(event: PointerEvent) {
  const target = event.target as HTMLElement | null
  const next = event.relatedTarget instanceof HTMLElement ? event.relatedTarget : null
  const tilt = target?.closest<HTMLElement>('[data-tilt]')
  if (tilt && (!next || !tilt.contains(next))) resetTilt(tilt)
  const magnet = target?.closest<HTMLElement>('[data-magnetic]')
  if (magnet && (!next || !magnet.contains(next))) resetMagnet(magnet)
  if (showCursor.value) {
    cursorHover.value = Boolean(next?.closest('a, button, [data-tilt]'))
  }
}

function numberOf(key: BlockKey): number {
  return nonHeroBlocks.value.indexOf(key) + 1
}

function navigate(key: BlockKey) {
  tocOpen.value = false
  if (key === 'hero') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(`block-${key}`)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 66
  window.scrollTo({ top, behavior: 'smooth' })
}

function onScroll() {
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0

  let current: BlockKey = ''
  for (const key of nonHeroBlocks.value) {
    const el = document.getElementById(`block-${key}`)
    if (el && el.getBoundingClientRect().top <= 150) current = key
  }
  activeBlock.value = current
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (selected.value) selected.value = null
  else if (tocOpen.value) tocOpen.value = false
}

function openCard(payload: { card: ShowcaseCard; kind: 'experience' | 'works' }) {
  selected.value = payload
}

function coverStyle(card: ShowcaseCard) {
  return {
    backgroundImage: card.cover ? `url("${card.cover}"), ${card.gradient}` : card.gradient
  }
}

watch(selected, (value) => {
  if (!import.meta.client) return
  document.body.style.overflow = value ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerout', onPointerOut)
  onScroll()
  setupReveal()
  setupCursor()
  playIntro()
})

watch(
  () => [revealActive.value, nonHeroBlocks.value.join(',')],
  () => setupReveal()
)

watch(
  () => motion.value.cursorFollow,
  () => setupCursor()
)

watch(
  () => motion.value.introCurtain,
  (enabled) => {
    if (enabled) playIntro()
  }
)

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerout', onPointerOut)
  document.body.style.overflow = ''
  if (cursorRaf) cancelAnimationFrame(cursorRaf)
  if (introTimer) clearTimeout(introTimer)
  teardownReveal()
})
</script>

<template>
  <div
    class="profile-root"
    :class="{
      'is-preview': preview,
      'motion-reveal': motionReady && revealActive,
      'motion-flash': flashCut,
      'motion-flip': flipReveal,
      'motion-lift': motion.hoverLift
    }"
    :style="styleVars"
  >
    <div v-if="showIntro" class="motion-intro" aria-hidden="true">
      <div class="intro-inner">
        <span class="intro-mark" :style="{ background: profile.avatarGradient }">
          {{ initials(profile.name) }}
        </span>
        <span class="intro-name">{{ profile.name }}</span>
        <span class="intro-line" />
      </div>
    </div>

    <div
      v-if="showCursor"
      ref="cursorEl"
      class="motion-cursor"
      :class="{ 'is-hover': cursorHover }"
      aria-hidden="true"
    />

    <div class="scroll-progress" :style="{ width: `${progress}%` }" />

    <div v-if="storyEnabled" class="chapter" aria-hidden="true">
      <span class="chapter-num">{{ chapterIndex }}</span>
      <span class="chapter-line" />
      <span class="chapter-name">{{ chapterLabel }}</span>
      <span class="chapter-total">/ {{ chapterTotal }}</span>
    </div>

    <nav class="p-nav">
      <div class="nav-inner">
        <button type="button" class="nav-brand" @click="navigate('hero')">
          <span class="brand-mark" :style="{ background: profile.avatarGradient }">
            {{ initials(profile.name) }}
          </span>
          <span class="brand-name">{{ profile.name }}</span>
        </button>

        <div class="nav-links">
          <button
            v-for="key in nonHeroBlocks"
            :key="key"
            type="button"
            class="nav-link"
            :class="{ 'is-active': activeBlock === key }"
            @click="navigate(key)"
          >
            {{ t(`blocks.${key}.label`) }}
          </button>
        </div>

        <a v-if="!preview" href="/studio" class="nav-cta">{{ t('profile.nav.cta') }}</a>
        <button v-else type="button" class="nav-cta" @click="navigate('hero')">{{ t('profile.nav.preview') }}</button>
        <SiteLocaleSwitcher tone="theme" />
      </div>
    </nav>

    <main class="p-main">
      <section v-if="visibleBlocks.includes('hero')" id="block-hero" :class="{ 'hero-story': storyEnabled }">
        <ProfileHero :profile="profile" :story="storyEnabled" @navigate="navigate" />
      </section>

      <div v-if="marqueeOn && visibleBlocks.includes('hero')" class="motion-marquee" aria-hidden="true">
        <div class="marquee-track">
          <div v-for="copy in 2" :key="copy" class="marquee-group">
            <span v-for="(item, index) in marqueeItems" :key="`${copy}-${index}`" class="marquee-item">
              {{ item }}
              <i class="marquee-star">✦</i>
            </span>
          </div>
        </div>
      </div>

      <section
        v-for="key in nonHeroBlocks"
        :id="`block-${key}`"
        :key="key"
        class="p-sec"
        data-reveal
        :class="{ 'is-alt': key === 'works' || key === 'interests' }"
      >
        <ProfileAbout v-if="key === 'about'" :profile="profile" :index="numberOf(key)" />
        <ProfileShowcase
          v-else-if="key === 'experience'"
          :profile="profile"
          kind="experience"
          :index="numberOf(key)"
          @select="openCard"
        />
        <ProfileShowcase
          v-else-if="key === 'works'"
          :profile="profile"
          kind="works"
          :index="numberOf(key)"
          @select="openCard"
        />
        <ProfileLinks v-else-if="key === 'links'" :profile="profile" :index="numberOf(key)" />
        <ProfileInterests v-else-if="key === 'interests'" :profile="profile" :index="numberOf(key)" />
        <ProfileContact v-else-if="key === 'contact'" :profile="profile" :index="numberOf(key)" />
      </section>
    </main>

    <footer class="p-footer">
      <div class="p-section-inner footer-inner" data-reveal>
        <div class="footer-brand">
          <span class="brand-mark small" :style="{ background: profile.avatarGradient }">
            {{ initials(profile.name) }}
          </span>
          <div>
            <strong>{{ profile.name }}</strong>
            <small>© {{ year }} · {{ profile.subtitle || t('profile.footer.fallbackSubtitle') }}</small>
          </div>
        </div>
        <div class="footer-right">
          <a v-if="!preview" class="footer-link" href="/studio">{{ t('profile.footer.buildLink') }}</a>
          <span v-if="!profile.removeBranding" class="made">{{ t('profile.footer.madeBy') }}</span>
        </div>
      </div>
    </footer>

    <!-- 移动端目录 -->
    <button
      type="button"
      class="toc-fab"
      :class="{ 'is-open': tocOpen }"
      :aria-label="t('profile.toc.fabAria')"
      @click="tocOpen = !tocOpen"
    >
      <span class="toc-bars"><i /><i /><i /></span>
      <span>{{ t('profile.toc.button') }}</span>
    </button>

    <Transition name="fade">
      <div v-if="tocOpen" class="toc-mask" @click="tocOpen = false" />
    </Transition>
    <Transition name="toc">
      <div v-if="tocOpen" class="toc-panel">
        <p class="toc-title">{{ t('profile.toc.title') }}</p>
        <button
          v-for="(key, i) in nonHeroBlocks"
          :key="key"
          type="button"
          class="toc-item"
          :class="{ 'is-active': activeBlock === key }"
          @click="navigate(key)"
        >
          <span class="toc-index">{{ String(i + 1).padStart(2, '0') }}</span>
          {{ t(`blocks.${key}.label`) }}
        </button>
        <button type="button" class="toc-item toc-top" @click="navigate('hero')">{{ t('profile.toc.backTop') }}</button>
      </div>
    </Transition>

    <!-- 作品详情抽屉 -->
    <Transition name="fade">
      <div v-if="selected" class="drawer-mask" @click="selected = null" />
    </Transition>
    <Transition name="drawer">
      <aside v-if="selected" class="drawer" role="dialog" aria-modal="true">
        <button type="button" class="drawer-close" :aria-label="t('profile.drawer.close')" @click="selected = null">×</button>
        <div class="drawer-cover" :style="coverStyle(selected.card)">
          <span v-if="selected.card.tag" class="drawer-tag">{{ selected.card.tag }}</span>
        </div>
        <div class="drawer-body">
          <p class="drawer-kicker">
            {{ selected.kind === 'experience' ? t('profile.drawer.experience') : t('profile.drawer.works') }}
            <template v-if="selected.card.period"> · {{ selected.card.period }}</template>
          </p>
          <h3>{{ selected.card.title }}</h3>
          <p v-if="selected.card.subtitle" class="drawer-sub">{{ selected.card.subtitle }}</p>
          <p class="drawer-desc">{{ selected.card.description }}</p>
          <div class="drawer-detail">{{ selected.card.detail }}</div>
          <a
            v-if="selected.card.link"
            class="drawer-link"
            :href="selected.card.link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t('profile.drawer.link') }}
          </a>
        </div>
      </aside>
    </Transition>
  </div>
</template>

<style scoped>
.profile-root {
  min-height: 100vh;
  background: var(--p-bg);
  color: var(--p-text);
  font-family: var(--p-font);
  position: relative;
  overflow-x: clip;
}

/* ---------- scroll story ---------- */
.hero-story {
  position: relative;
}

@media (min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference) {
  .hero-story {
    height: 160vh;
  }

  .hero-story :deep(.hero) {
    position: sticky;
    top: 0;
    height: 100vh;
    min-height: 100vh;
  }
}

.chapter {
  position: fixed;
  top: 84px;
  left: clamp(16px, 3vw, 34px);
  z-index: 55;
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.04em;
  color: var(--p-faint);
  pointer-events: none;
}

.chapter-num {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--p-text);
}

.chapter-line {
  width: 26px;
  height: 1px;
  background: var(--p-border);
}

.chapter-name {
  color: var(--p-muted);
}

.chapter-total {
  color: var(--p-faint);
}

@media (max-width: 767px) {
  .chapter {
    display: none;
  }
}

/* ---------- motion pack ---------- */
.profile-root.motion-reveal [data-reveal] {
  opacity: 0;
  transform: translateY(44px);
  clip-path: inset(0 0 12% 0);
  filter: blur(5px);
  transition:
    opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.85s cubic-bezier(0.22, 1, 0.36, 1),
    clip-path 0.95s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.85s ease;
  will-change: opacity, transform, filter;
}

.profile-root.motion-reveal [data-reveal].is-visible {
  opacity: 1;
  transform: none;
  clip-path: inset(0);
  filter: none;
  will-change: auto;
}

.profile-root.motion-reveal [data-reveal] :deep(.p-num) {
  opacity: 0;
  transform: translateX(-16px);
  transition:
    opacity 0.6s ease 0.15s,
    transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s;
}

.profile-root.motion-reveal [data-reveal] :deep(.p-title) {
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.7s ease 0.22s,
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.22s;
}

.profile-root.motion-reveal [data-reveal] :deep(.p-lead) {
  opacity: 0;
  transform: translateY(14px);
  transition:
    opacity 0.7s ease 0.32s,
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.32s;
}

.profile-root.motion-reveal [data-reveal].is-visible :deep(.p-num),
.profile-root.motion-reveal [data-reveal].is-visible :deep(.p-title),
.profile-root.motion-reveal [data-reveal].is-visible :deep(.p-lead) {
  opacity: 1;
  transform: none;
}

.profile-root.motion-lift :deep([data-tilt]) {
  position: relative;
  transform-style: preserve-3d;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s ease;
  will-change: transform;
}

.profile-root.motion-lift :deep([data-tilt])::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(
    circle at var(--glare-x, 50%) var(--glare-y, 50%),
    rgba(255, 255, 255, 0.35),
    transparent 55%
  );
  mix-blend-mode: soft-light;
  transition: opacity 0.25s ease;
}

.profile-root.motion-lift :deep([data-tilt]:hover) {
  transform: perspective(900px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))
    translateY(-8px) scale(1.012);
  box-shadow: var(--p-shadow);
}

.profile-root.motion-lift :deep([data-tilt]:hover::after) {
  opacity: 1;
}

.profile-root.motion-lift :deep([data-magnetic]) {
  transform: translate3d(var(--mag-x, 0px), var(--mag-y, 0px), 0);
  transition: transform 0.18s ease-out;
}

/* ---------- flash cut（快闪切场） ---------- */
.profile-root.motion-reveal.motion-flash [data-reveal] {
  opacity: 0;
  transform: translate3d(-54px, 16px, 0) rotateY(9deg) scale(0.94);
  filter: blur(6px);
  transition:
    opacity 0.5s ease,
    transform 0.58s cubic-bezier(0.16, 1, 0.3, 1),
    filter 0.5s ease;
  will-change: opacity, transform, filter;
}

.profile-root.motion-reveal.motion-flash .p-main > section:nth-of-type(even)[data-reveal] {
  transform: translate3d(54px, -12px, 0) rotateY(-9deg) scale(0.94);
}

.profile-root.motion-reveal.motion-flash [data-reveal].is-visible {
  opacity: 1;
  transform: none;
  filter: none;
  will-change: auto;
}

.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.p-num) {
  transition:
    opacity 0.34s ease 0.04s,
    transform 0.42s cubic-bezier(0.16, 1, 0.3, 1) 0.04s;
}

.profile-root.motion-reveal.motion-flash [data-reveal]:not(.is-visible) :deep(.p-num) {
  opacity: 0;
  transform: translateX(-26px);
}

.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.p-title) {
  transition:
    opacity 0.46s ease 0.08s,
    transform 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.08s,
    filter 0.46s ease 0.08s;
}

.profile-root.motion-reveal.motion-flash [data-reveal]:not(.is-visible) :deep(.p-title) {
  opacity: 0;
  transform: translateY(30px) scale(1.05);
  filter: blur(6px);
}

.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.p-lead) {
  transition:
    opacity 0.44s ease 0.14s,
    transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.14s;
}

.profile-root.motion-reveal.motion-flash [data-reveal]:not(.is-visible) :deep(.p-lead) {
  opacity: 0;
  transform: translateY(20px);
}

.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.card:nth-child(odd)),
.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.link:nth-child(odd)),
.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.contact-card:nth-child(odd)),
.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.cloud .tag:nth-child(odd)) {
  --flash-x: -18px;
}

.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.card:nth-child(even)),
.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.link:nth-child(even)),
.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.contact-card:nth-child(even)),
.profile-root.motion-reveal.motion-flash [data-reveal] :deep(.cloud .tag:nth-child(even)) {
  --flash-x: 18px;
}

.profile-root.motion-reveal.motion-flash [data-reveal]:not(.is-visible) :deep(.card),
.profile-root.motion-reveal.motion-flash [data-reveal]:not(.is-visible) :deep(.link),
.profile-root.motion-reveal.motion-flash [data-reveal]:not(.is-visible) :deep(.contact-card),
.profile-root.motion-reveal.motion-flash [data-reveal]:not(.is-visible) :deep(.facts),
.profile-root.motion-reveal.motion-flash [data-reveal]:not(.is-visible) :deep(.radar-card),
.profile-root.motion-reveal.motion-flash [data-reveal]:not(.is-visible) :deep(.cloud .tag) {
  opacity: 0;
  transform: translate3d(var(--flash-x, 0px), 30px, 0) scale(0.9);
  filter: blur(4px);
}

.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.card),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.link),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.contact-card),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.facts),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.radar-card),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.cloud .tag) {
  animation: flashItemIn 0.55s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}

.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.card:nth-child(2)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.link:nth-child(2)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.contact-card:nth-child(2)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.cloud .tag:nth-child(2)) {
  animation-delay: 0.05s;
}

.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.card:nth-child(3)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.link:nth-child(3)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.contact-card:nth-child(3)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.cloud .tag:nth-child(3)) {
  animation-delay: 0.1s;
}

.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.card:nth-child(4)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.link:nth-child(4)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.contact-card:nth-child(4)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.cloud .tag:nth-child(4)) {
  animation-delay: 0.15s;
}

.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.card:nth-child(5)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.link:nth-child(5)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.contact-card:nth-child(5)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.cloud .tag:nth-child(5)) {
  animation-delay: 0.2s;
}

.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.card:nth-child(6)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.link:nth-child(6)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.contact-card:nth-child(6)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.cloud .tag:nth-child(6)) {
  animation-delay: 0.25s;
}

.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.card:nth-child(7)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.link:nth-child(7)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.contact-card:nth-child(7)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.cloud .tag:nth-child(7)) {
  animation-delay: 0.3s;
}

.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.card:nth-child(8)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.link:nth-child(8)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.contact-card:nth-child(8)),
.profile-root.motion-reveal.motion-flash [data-reveal].is-visible :deep(.cloud .tag:nth-child(8)) {
  animation-delay: 0.35s;
}

@keyframes flashItemIn {
  from {
    opacity: 0;
    transform: translate3d(var(--flash-x, 0px), 30px, 0) scale(0.9);
    filter: blur(4px);
  }
  to {
    opacity: 1;
    transform: none;
    filter: none;
  }
}

/* ---------- flip reveal（翻转登场） ---------- */
.profile-root.motion-reveal.motion-flip [data-reveal] :deep(.card:nth-child(odd)),
.profile-root.motion-reveal.motion-flip [data-reveal] :deep(.link:nth-child(odd)),
.profile-root.motion-reveal.motion-flip [data-reveal] :deep(.contact-card:nth-child(odd)),
.profile-root.motion-reveal.motion-flip [data-reveal] :deep(.facts) {
  --flip-angle: -22deg;
  transform-origin: left center;
}

.profile-root.motion-reveal.motion-flip [data-reveal] :deep(.card:nth-child(even)),
.profile-root.motion-reveal.motion-flip [data-reveal] :deep(.link:nth-child(even)),
.profile-root.motion-reveal.motion-flip [data-reveal] :deep(.contact-card:nth-child(even)),
.profile-root.motion-reveal.motion-flip [data-reveal] :deep(.radar-card) {
  --flip-angle: 22deg;
  transform-origin: right center;
}

.profile-root.motion-reveal.motion-flip [data-reveal]:not(.is-visible) :deep(.card),
.profile-root.motion-reveal.motion-flip [data-reveal]:not(.is-visible) :deep(.link),
.profile-root.motion-reveal.motion-flip [data-reveal]:not(.is-visible) :deep(.contact-card),
.profile-root.motion-reveal.motion-flip [data-reveal]:not(.is-visible) :deep(.facts),
.profile-root.motion-reveal.motion-flip [data-reveal]:not(.is-visible) :deep(.radar-card) {
  opacity: 0;
  transform: perspective(1000px) rotateY(var(--flip-angle, -22deg)) translateY(20px) scale(0.9);
  filter: none;
}

.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.card),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.link),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.contact-card),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.facts),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.radar-card) {
  animation: flipItemIn 0.68s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}

.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.card:nth-child(2)),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.link:nth-child(2)),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.contact-card:nth-child(2)) {
  animation-delay: 0.07s;
}

.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.card:nth-child(3)),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.link:nth-child(3)),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.contact-card:nth-child(3)) {
  animation-delay: 0.14s;
}

.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.card:nth-child(4)),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.link:nth-child(4)),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.contact-card:nth-child(4)) {
  animation-delay: 0.21s;
}

.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.card:nth-child(n + 5)),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.link:nth-child(n + 5)),
.profile-root.motion-reveal.motion-flip [data-reveal].is-visible :deep(.contact-card:nth-child(n + 5)) {
  animation-delay: 0.26s;
}

@keyframes flipItemIn {
  from {
    opacity: 0;
    transform: perspective(1000px) rotateY(var(--flip-angle, -22deg)) translateY(20px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* ---------- marquee（跑马灯） ---------- */
.motion-marquee {
  position: relative;
  overflow: hidden;
  background: var(--p-primary);
  color: var(--p-bg);
  border-top: 1px solid var(--p-border);
  border-bottom: 1px solid var(--p-border);
  user-select: none;
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marqueeScroll 28s linear infinite;
  will-change: transform;
}

.motion-marquee:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-group {
  display: flex;
  flex: none;
  align-items: center;
}

.marquee-item {
  display: inline-flex;
  align-items: center;
  gap: 24px;
  padding: 13px 24px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  white-space: nowrap;
}

.marquee-star {
  font-style: normal;
  font-size: 9px;
  opacity: 0.55;
}

@keyframes marqueeScroll {
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

/* ---------- intro curtain ---------- */
.motion-intro {
  position: fixed;
  inset: 0;
  z-index: 130;
  pointer-events: none;
  display: grid;
  place-items: center;
  background: var(--p-bg);
  color: var(--p-text);
  animation: introCurtain 1.8s cubic-bezier(0.76, 0, 0.24, 1) both;
}

.intro-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  animation: introContent 0.8s ease both;
}

.intro-mark {
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  color: #fff;
  font-family: var(--mono);
  font-size: 14px;
  font-weight: 700;
  box-shadow: 0 18px 50px -20px rgba(0, 0, 0, 0.8);
}

.intro-name {
  font-size: clamp(22px, 3vw, 34px);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.intro-line {
  width: 38px;
  height: 2px;
  background: currentColor;
  opacity: 0.45;
  transform-origin: left;
  animation: introLine 0.9s 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes introCurtain {
  0%,
  55% {
    clip-path: inset(0 0 0 0);
  }
  100% {
    clip-path: inset(0 0 100% 0);
  }
}

@keyframes introContent {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes introLine {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

/* ---------- cursor ---------- */
.motion-cursor {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 120;
  width: 30px;
  height: 30px;
  margin: -15px 0 0 -15px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.85);
  background: transparent;
  mix-blend-mode: difference;
  pointer-events: none;
  will-change: transform;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    opacity 0.2s ease;
}

.motion-cursor.is-hover {
  background: rgba(255, 255, 255, 0.22);
  border-color: transparent;
}

@media (prefers-reduced-motion: reduce) {
  .profile-root.motion-reveal [data-reveal] {
    opacity: 1;
    transform: none;
    clip-path: none;
    filter: none;
    transition: none;
  }

  .profile-root.motion-flash [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
  }

  .profile-root.motion-flash [data-reveal] :deep(.p-num),
  .profile-root.motion-flash [data-reveal] :deep(.p-title),
  .profile-root.motion-flash [data-reveal] :deep(.p-lead),
  .profile-root.motion-flash [data-reveal] :deep(.card),
  .profile-root.motion-flash [data-reveal] :deep(.link),
  .profile-root.motion-flash [data-reveal] :deep(.contact-card),
  .profile-root.motion-flash [data-reveal] :deep(.facts),
  .profile-root.motion-flash [data-reveal] :deep(.radar-card),
  .profile-root.motion-flash [data-reveal] :deep(.cloud .tag),
  .profile-root.motion-flip [data-reveal] :deep(.card),
  .profile-root.motion-flip [data-reveal] :deep(.link),
  .profile-root.motion-flip [data-reveal] :deep(.contact-card),
  .profile-root.motion-flip [data-reveal] :deep(.facts),
  .profile-root.motion-flip [data-reveal] :deep(.radar-card) {
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
    animation: none !important;
    transition: none !important;
  }

  .motion-marquee .marquee-track {
    animation: none;
  }

  .profile-root.motion-lift :deep([data-tilt]:hover) {
    transform: none;
  }

  .profile-root.motion-lift :deep([data-magnetic]) {
    transform: none;
  }

  .motion-intro {
    display: none;
  }

  .motion-cursor {
    display: none;
  }
}

.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 2px;
  z-index: 80;
  background: var(--p-primary);
  transition: width 0.1s linear;
}

.p-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  background: var(--p-nav);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--p-border);
}

.nav-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 10px clamp(16px, 4vw, 40px);
  display: flex;
  align-items: center;
  gap: 18px;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 4px 6px 4px 4px;
  border-radius: 999px;
}

.brand-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  font-family: var(--mono);
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.02em;
}

.brand-mark.small {
  width: 36px;
  height: 36px;
  font-size: 12px;
}

.brand-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--p-text);
  white-space: nowrap;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-left: auto;
}

.nav-link {
  position: relative;
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 12.5px;
  color: var(--p-muted);
  transition: color 0.18s ease, background 0.18s ease;
  white-space: nowrap;
}

.nav-link:hover {
  color: var(--p-text);
  background: var(--p-soft);
}

.nav-link.is-active {
  color: var(--p-primary);
  font-weight: 600;
}

.nav-cta {
  padding: 8px 15px;
  border-radius: 999px;
  border: 1px solid var(--p-border);
  font-size: 12px;
  font-weight: 600;
  color: var(--p-text);
  white-space: nowrap;
  transition: border-color 0.18s ease, background 0.18s ease;
}

.nav-cta:hover {
  border-color: var(--p-primary);
  background: var(--p-soft);
}

.p-sec {
  padding: var(--p-section) 0;
  scroll-margin-top: 66px;
}

.p-sec.is-alt {
  background: var(--p-surface);
  border-top: 1px solid var(--p-border);
  border-bottom: 1px solid var(--p-border);
}

.p-footer {
  padding: 34px 0 40px;
  border-top: 1px solid var(--p-border);
  background: var(--p-bg);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-brand strong {
  display: block;
  font-size: 14px;
  color: var(--p-text);
}

.footer-brand small {
  display: block;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.04em;
  color: var(--p-faint);
}

.footer-right {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.footer-link {
  font-size: 12px;
  color: var(--p-muted);
  border-bottom: 1px solid var(--p-border);
  padding-bottom: 1px;
}

.footer-link:hover {
  color: var(--p-primary);
  border-color: currentColor;
}

.made {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--p-faint);
  text-transform: uppercase;
}

/* ---------- TOC ---------- */
.toc-fab {
  display: none;
  position: fixed;
  right: 18px;
  bottom: 22px;
  z-index: 90;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 999px;
  background: var(--p-primary);
  color: var(--p-bg);
  font-size: 12px;
  font-weight: 700;
  box-shadow: var(--p-shadow);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.toc-fab:active {
  transform: scale(0.96);
}

.toc-bars {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.toc-bars i {
  display: block;
  width: 14px;
  height: 1.5px;
  background: currentColor;
  border-radius: 2px;
}

.toc-mask {
  position: fixed;
  inset: 0;
  z-index: 88;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(2px);
}

.toc-panel {
  position: fixed;
  right: 14px;
  bottom: 78px;
  z-index: 89;
  width: 220px;
  padding: 14px;
  border-radius: var(--p-radius);
  background: var(--p-surface-strong);
  border: 1px solid var(--p-border);
  box-shadow: var(--p-shadow);
}

.toc-title {
  margin: 2px 8px 10px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--p-faint);
}

.toc-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border-radius: 9px;
  font-size: 13px;
  color: var(--p-text);
  text-align: left;
  transition: background 0.16s ease;
}

.toc-item:hover {
  background: var(--p-soft);
}

.toc-item.is-active {
  color: var(--p-primary);
  font-weight: 600;
}

.toc-index {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--p-faint);
}

.toc-top {
  margin-top: 4px;
  border-top: 1px solid var(--p-border);
  padding-top: 11px;
  color: var(--p-muted);
  font-size: 12px;
}

/* ---------- drawer ---------- */
.drawer-mask {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(12, 10, 8, 0.5);
  backdrop-filter: blur(4px);
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 101;
  width: min(480px, 92vw);
  overflow-y: auto;
  background: var(--p-bg);
  border-left: 1px solid var(--p-border);
  box-shadow: -30px 0 80px -40px rgba(0, 0, 0, 0.6);
}

.drawer-close {
  position: sticky;
  top: 14px;
  margin-left: calc(100% - 54px);
  z-index: 2;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  font-size: 22px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(6px);
}

.drawer-cover {
  position: relative;
  aspect-ratio: 16 / 10;
  margin-top: -52px;
  background-size: cover, cover;
  background-position: center;
}

.drawer-cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.4));
}

.drawer-tag {
  position: absolute;
  left: 20px;
  bottom: 18px;
  z-index: 1;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  color: #241f19;
  font-size: 11px;
  font-weight: 600;
}

.drawer-body {
  padding: 26px clamp(20px, 5vw, 34px) 44px;
}

.drawer-kicker {
  margin: 0 0 10px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--p-faint);
}

.drawer-body h3 {
  margin: 0 0 6px;
  font-family: var(--p-font);
  font-size: clamp(24px, 3vw, 32px);
  line-height: 1.2;
  color: var(--p-text);
}

.drawer-sub {
  margin: 0 0 18px;
  font-size: 13px;
  color: var(--p-accent);
}

.drawer-desc {
  margin: 0 0 20px;
  font-size: 15px;
  line-height: 1.85;
  color: var(--p-text);
  opacity: 0.9;
}

.drawer-detail {
  padding: 18px 20px;
  border-radius: var(--p-radius-sm);
  background: var(--p-surface);
  border: 1px solid var(--p-border);
  font-size: 14px;
  line-height: 1.9;
  color: var(--p-muted);
  white-space: pre-wrap;
}

.drawer-link {
  display: inline-flex;
  margin-top: 22px;
  padding: 10px 20px;
  border-radius: 999px;
  background: var(--p-primary);
  color: var(--p-bg);
  font-size: 13px;
  font-weight: 700;
}

/* ---------- transitions ---------- */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.toc-enter-active,
.toc-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.toc-enter-from,
.toc-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}

.drawer-enter-active,
.drawer-leave-active {
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.drawer-enter-from,
.drawer-leave-to {
  transform: translateX(100%);
}

@media (max-width: 900px) {
  .nav-links {
    display: none;
  }
  .nav-cta {
    margin-left: auto;
  }
  .toc-fab {
    display: flex;
  }
  .drawer {
    top: auto;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    max-height: 88vh;
    border-left: none;
    border-top: 1px solid var(--p-border);
    border-radius: 24px 24px 0 0;
  }
  .drawer-close {
    position: absolute;
    top: 14px;
    right: 14px;
    margin-left: 0;
    z-index: 3;
  }
  .drawer-cover {
    margin-top: 0;
    aspect-ratio: 16 / 9;
  }
  .drawer-enter-from,
  .drawer-leave-to {
    transform: translateY(100%);
  }
}
</style>
