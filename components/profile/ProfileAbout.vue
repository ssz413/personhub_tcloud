<script setup lang="ts">
import type { Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile; index: number }>()
const { t } = useI18n()

const html = computed(() => renderRichText(props.profile.about))
const num = computed(() => String(props.index).padStart(2, '0'))

const facts = computed(() => {
  const p = props.profile
  const rows: { label: string; value: string }[] = []
  if (p.subtitle) rows.push({ label: t('profile.about.role'), value: p.subtitle })
  if (p.contact.showAddress && p.contact.address)
    rows.push({ label: t('profile.about.location'), value: p.contact.address })
  if (p.works[0]?.title) rows.push({ label: t('profile.about.recent'), value: p.works[0].title })
  if (p.contact.showEmail && p.contact.email)
    rows.push({ label: t('profile.about.contact'), value: p.contact.email })
  return rows
})
</script>

<template>
  <div class="p-section-inner">
    <div class="about-grid">
      <div>
        <header class="p-block-head">
          <span class="p-num">{{ num }} — {{ t('profile.about.kicker') }}</span>
          <h2 class="p-title">{{ t('profile.about.title', { name: profile.name }) }}</h2>
        </header>
        <div class="p-prose about-prose" v-html="html" />
        <p class="signature">— {{ profile.name }}</p>
      </div>

      <aside v-if="facts.length" class="facts">
        <p class="facts-title">{{ t('profile.about.factsTitle') }}</p>
        <dl>
          <div v-for="row in facts" :key="row.label" class="fact">
            <dt>{{ row.label }}</dt>
            <dd>{{ row.value }}</dd>
          </div>
        </dl>
        <div class="facts-stamp">{{ initials(profile.name) }}</div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(240px, 0.75fr);
  gap: clamp(32px, 6vw, 80px);
  align-items: start;
}

.about-prose {
  max-width: 680px;
}

.signature {
  margin: 30px 0 0;
  font-family: var(--p-font);
  font-size: 15px;
  letter-spacing: 0.04em;
  color: var(--p-faint);
}

.facts {
  position: sticky;
  top: 96px;
  padding: 26px;
  border-radius: var(--p-radius);
  border: 1px solid var(--p-border);
  background: var(--p-surface);
  overflow: hidden;
}

.facts-title {
  margin: 0 0 18px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--p-faint);
}

.facts dl {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.fact dt {
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--p-faint);
  margin-bottom: 3px;
}

.fact dd {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--p-text);
  word-break: break-word;
}

.facts-stamp {
  position: absolute;
  right: -10px;
  bottom: -18px;
  font-family: var(--p-font);
  font-size: 96px;
  line-height: 1;
  color: var(--p-primary);
  opacity: 0.07;
  pointer-events: none;
  user-select: none;
}

@media (max-width: 860px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
  .facts {
    position: static;
    order: 2;
  }
}
</style>
