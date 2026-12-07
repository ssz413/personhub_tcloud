<script setup lang="ts">
import type { MotionPreset } from '~/types/profile'
import { PRO_MOTION_PRESETS } from '~/utils/motion'

const props = defineProps<{ active: MotionPreset }>()
const emit = defineEmits<{ (e: 'select', key: Exclude<MotionPreset, 'custom'>): void }>()
const { t } = useI18n()

const open = ref(false)
const options = PRO_MOTION_PRESETS
const activeLabel = computed(() => t(`editors.motion.presets.${props.active}.label`))

function choose(key: Exclude<MotionPreset, 'custom'>) {
  emit('select', key)
  open.value = false
}
</script>

<template>
  <div class="scheme-switcher" :class="{ 'is-open': open }">
    <button
      type="button"
      class="scheme-toggle"
      :aria-expanded="open"
      :aria-label="open ? t('profile.motionPreview.collapse') : t('profile.motionPreview.expand')"
      @click="open = !open"
    >
      <span class="scheme-pulse" aria-hidden="true" />
      <span class="scheme-toggle-text">
        <small>{{ t('profile.motionPreview.title') }}</small>
        <strong>{{ activeLabel }}</strong>
      </span>
      <span class="scheme-chevron" aria-hidden="true">{{ open ? '×' : '↑' }}</span>
    </button>

    <Transition name="scheme-pop">
      <div v-if="open" class="scheme-panel">
        <p class="scheme-panel-hint">{{ t('profile.motionPreview.hint') }}</p>
        <button
          v-for="preset in options"
          :key="preset.key"
          type="button"
          class="scheme-item"
          :class="{ 'is-active': active === preset.key }"
          @click="choose(preset.key)"
        >
          <span class="scheme-item-dot" aria-hidden="true" />
          <span class="scheme-item-text">
            <strong>{{ t(`editors.motion.presets.${preset.key}.label`) }}</strong>
            <small>{{ t(`editors.motion.presets.${preset.key}.desc`) }}</small>
          </span>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.scheme-switcher {
  position: fixed;
  left: 18px;
  bottom: 22px;
  z-index: 95;
  font-family: 'PingFang SC', 'Hiragino Sans GB', system-ui, -apple-system, sans-serif;
  color: #f6f2e9;
}

.scheme-toggle {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px 9px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(18, 16, 14, 0.78);
  box-shadow: 0 18px 44px -22px rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(14px);
  cursor: pointer;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.scheme-toggle:hover {
  border-color: rgba(255, 255, 255, 0.34);
  transform: translateY(-1px);
}

.scheme-pulse {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #5eead4;
  box-shadow: 0 0 0 0 rgba(94, 234, 212, 0.5);
  animation: schemePulse 2.4s ease-out infinite;
}

@keyframes schemePulse {
  0% {
    box-shadow: 0 0 0 0 rgba(94, 234, 212, 0.5);
  }
  70%,
  100% {
    box-shadow: 0 0 0 9px rgba(94, 234, 212, 0);
  }
}

.scheme-toggle-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  text-align: left;
  line-height: 1.2;
}

.scheme-toggle-text small {
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(246, 242, 233, 0.55);
}

.scheme-toggle-text strong {
  font-size: 12px;
  font-weight: 600;
}

.scheme-chevron {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 11px;
  color: rgba(246, 242, 233, 0.8);
  transition: transform 0.2s ease;
}

.scheme-switcher.is-open .scheme-chevron {
  transform: rotate(180deg);
}

.scheme-panel {
  position: absolute;
  left: 0;
  bottom: calc(100% + 10px);
  width: 268px;
  padding: 10px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(18, 16, 14, 0.9);
  box-shadow: 0 30px 70px -30px rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(18px);
}

.scheme-panel-hint {
  margin: 2px 8px 8px;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(246, 242, 233, 0.45);
}

.scheme-item {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  width: 100%;
  padding: 9px 10px;
  border-radius: 10px;
  text-align: left;
  cursor: pointer;
  transition: background 0.16s ease;
}

.scheme-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.scheme-item.is-active {
  background: rgba(94, 234, 212, 0.1);
}

.scheme-item-dot {
  flex: 0 0 auto;
  width: 6px;
  height: 6px;
  margin-top: 5px;
  border-radius: 50%;
  background: rgba(246, 242, 233, 0.28);
  transition: background 0.16s ease, box-shadow 0.16s ease;
}

.scheme-item.is-active .scheme-item-dot {
  background: #5eead4;
  box-shadow: 0 0 0 3px rgba(94, 234, 212, 0.18);
}

.scheme-item-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.scheme-item-text strong {
  font-size: 12px;
  font-weight: 600;
  color: #f6f2e9;
}

.scheme-item-text small {
  font-size: 10px;
  line-height: 1.45;
  color: rgba(246, 242, 233, 0.5);
}

.scheme-pop-enter-active,
.scheme-pop-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
  transform-origin: left bottom;
}

.scheme-pop-enter-from,
.scheme-pop-leave-to {
  opacity: 0;
  transform: translateY(6px) scale(0.97);
}

@media (max-width: 640px) {
  .scheme-switcher {
    left: 12px;
    bottom: 14px;
  }

  .scheme-panel {
    width: min(268px, calc(100vw - 24px));
  }
}
</style>
