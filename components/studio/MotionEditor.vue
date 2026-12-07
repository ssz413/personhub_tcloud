<script setup lang="ts">
import type { MotionConfig, MotionPreset, Profile } from '~/types/profile'
import {
  DEFAULT_MOTION,
  detectMotionPreset,
  MOTION_EFFECTS,
  MOTION_PRESETS,
  PRO_MOTION_PRESETS
} from '~/utils/motion'

const props = defineProps<{ profile: Profile }>()
const { t } = useI18n()

type MotionEffectKey = Exclude<keyof MotionConfig, 'preset'>

const motion = computed(() => ({ ...DEFAULT_MOTION, ...(props.profile.motion ?? {}) }))
const activePreset = computed(() => detectMotionPreset(motion.value))
const proKeys = new Set(PRO_MOTION_PRESETS.map((preset) => preset.key))
const basePresets = computed(() => MOTION_PRESETS.filter((preset) => !proKeys.has(preset.key)))
const proPresets = computed(() => MOTION_PRESETS.filter((preset) => proKeys.has(preset.key)))
const effectKeys = MOTION_EFFECTS

function ensureMotion(): MotionConfig {
  props.profile.motion = { ...DEFAULT_MOTION, ...(props.profile.motion ?? {}) }
  return props.profile.motion
}

function applyPreset(key: Exclude<MotionPreset, 'custom'>) {
  const preset = MOTION_PRESETS.find((item) => item.key === key)
  if (!preset) return
  Object.assign(ensureMotion(), { preset: key }, preset.effects)
}

function isEffectOn(key: MotionEffectKey): boolean {
  return Boolean(motion.value[key])
}

function toggleEffect(key: MotionEffectKey) {
  const target = ensureMotion()
  target[key] = !target[key]
  target.preset = detectMotionPreset(target)
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>{{ t('editors.motion.heading') }}</h3>
      <span class="motion-pro">{{ t('editors.motion.pro') }}</span>
    </div>
    <p class="editor-tip">{{ t('editors.motion.tip') }}</p>
    <p class="motion-pro-note">{{ t('editors.motion.proNote') }}</p>

    <div class="field">
      <label>
        {{ t('editors.motion.presetsLabel') }}
        <span v-if="activePreset === 'custom'" class="field-hint">{{ t('editors.motion.custom') }}</span>
      </label>
      <div class="motion-presets">
        <button
          v-for="preset in basePresets"
          :key="preset.key"
          type="button"
          class="motion-preset"
          :class="{ 'is-active': activePreset === preset.key }"
          @click="applyPreset(preset.key)"
        >
          <strong>{{ t(`editors.motion.presets.${preset.key}.label`) }}</strong>
          <small>{{ t(`editors.motion.presets.${preset.key}.desc`) }}</small>
        </button>
      </div>
    </div>

    <div class="field">
      <label class="motion-schemes-label">
        {{ t('editors.motion.schemesLabel') }}
        <span class="motion-pro">{{ t('editors.motion.pro') }}</span>
      </label>
      <p class="motion-schemes-tip">{{ t('editors.motion.schemesTip') }}</p>
      <div class="motion-schemes">
        <button
          v-for="preset in proPresets"
          :key="preset.key"
          type="button"
          class="motion-scheme-card"
          :class="{ 'is-active': activePreset === preset.key }"
          @click="applyPreset(preset.key)"
        >
          <span class="scheme-head">
            <strong>{{ t(`editors.motion.presets.${preset.key}.label`) }}</strong>
            <span class="scheme-dot" />
          </span>
          <small>{{ t(`editors.motion.presets.${preset.key}.desc`) }}</small>
        </button>
      </div>
    </div>

    <div class="field">
      <label>{{ t('editors.motion.effectsLabel') }}</label>
      <div class="motion-effects">
        <div v-for="key in effectKeys" :key="key" class="motion-row">
          <div class="motion-row-text">
            <strong>{{ t(`editors.motion.effects.${key}.label`) }}</strong>
            <small>{{ t(`editors.motion.effects.${key}.hint`) }}</small>
          </div>
          <button
            type="button"
            class="toggle"
            :class="{ 'is-on': isEffectOn(key) }"
            :aria-label="t(`editors.motion.effects.${key}.label`)"
            @click="toggleEffect(key)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.motion-pro {
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.1em;
}

.motion-pro-note {
  margin: -4px 0 16px;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px dashed rgba(228, 87, 46, 0.35);
  background: rgba(228, 87, 46, 0.05);
  font-size: 10.5px;
  line-height: 1.65;
  color: var(--accent);
}

.motion-presets {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.motion-preset {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: #fff;
  text-align: left;
  transition: border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;
}

.motion-preset:hover {
  border-color: var(--line-strong);
}

.motion-preset.is-active {
  border-color: var(--accent);
  background: rgba(228, 87, 46, 0.04);
  box-shadow: 0 0 0 2px rgba(228, 87, 46, 0.12);
}

.motion-preset strong {
  font-size: 12px;
  font-weight: 700;
  color: var(--ink);
}

.motion-preset small {
  font-size: 10px;
  line-height: 1.5;
  color: var(--ink-faint);
}

.motion-schemes-label {
  align-items: center;
  gap: 7px;
}

.motion-schemes-tip {
  margin: -2px 0 10px;
  font-size: 10.5px;
  line-height: 1.6;
  color: var(--ink-faint);
}

.motion-schemes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.motion-scheme-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 11px;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: linear-gradient(160deg, #fff, #faf7f0);
  text-align: left;
  overflow: hidden;
  transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;
}

.motion-scheme-card::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: linear-gradient(180deg, var(--accent), transparent);
  opacity: 0;
  transition: opacity 0.16s ease;
}

.motion-scheme-card:hover {
  border-color: var(--line-strong);
  transform: translateY(-1px);
}

.motion-scheme-card.is-active {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(228, 87, 46, 0.1);
}

.motion-scheme-card.is-active::before {
  opacity: 1;
}

.scheme-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.scheme-head strong {
  font-size: 12px;
  font-weight: 700;
  color: var(--ink);
}

.scheme-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0.25;
  transition: opacity 0.16s ease, box-shadow 0.16s ease;
}

.motion-scheme-card.is-active .scheme-dot {
  opacity: 1;
  box-shadow: 0 0 0 3px rgba(228, 87, 46, 0.14);
}

.motion-scheme-card small {
  font-size: 10px;
  line-height: 1.45;
  color: var(--ink-faint);
}

.motion-effects {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.motion-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 2px;
  border-bottom: 1px solid var(--line);
}

.motion-row:last-child {
  border-bottom: none;
}

.motion-row-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.motion-row-text strong {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink);
}

.motion-row-text small {
  font-size: 10px;
  line-height: 1.5;
  color: var(--ink-faint);
}
</style>
