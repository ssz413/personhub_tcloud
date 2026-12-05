<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'paper' | 'theme'
  }>(),
  { tone: 'paper' }
)

const { locale, locales, setLocale, t } = useI18n()
</script>

<template>
  <div
    class="locale-switcher"
    :class="`is-${tone}`"
    role="group"
    :aria-label="t('language.switch')"
  >
    <button
      v-for="item in locales"
      :key="item.code"
      type="button"
      class="locale-btn"
      :class="{ 'is-active': locale === item.code }"
      :aria-pressed="locale === item.code"
      :title="item.label"
      @click="setLocale(item.code)"
    >
      {{ item.short }}
    </button>
  </div>
</template>

<style scoped>
.locale-switcher {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 999px;
  border: 1px solid var(--line, rgba(27, 23, 18, 0.14));
  background: color-mix(in srgb, currentColor 4%, transparent);
}

.locale-btn {
  min-width: 28px;
  padding: 3px 7px;
  border-radius: 999px;
  font-family: var(--mono, ui-monospace, monospace);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--ink-faint, var(--p-muted, rgba(0, 0, 0, 0.5)));
  transition: color 0.16s ease, background 0.16s ease;
}

.locale-btn:hover {
  color: var(--ink, var(--p-text, inherit));
}

.locale-btn.is-active {
  background: var(--ink, var(--p-primary, #1b1712));
  color: var(--paper, var(--p-bg, #fff));
}

.locale-switcher.is-theme {
  border-color: var(--p-border);
  background: color-mix(in srgb, var(--p-text) 4%, transparent);
}

.locale-switcher.is-theme .locale-btn {
  color: var(--p-muted);
}

.locale-switcher.is-theme .locale-btn:hover {
  color: var(--p-text);
}

.locale-switcher.is-theme .locale-btn.is-active {
  background: var(--p-primary);
  color: var(--p-bg);
}
</style>
