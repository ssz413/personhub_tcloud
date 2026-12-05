import type { MotionConfig, MotionPreset, Profile } from '~/types/profile'

export const DEFAULT_MOTION: MotionConfig = {
  preset: 'none',
  heroParallax: false,
  scrollReveal: false,
  hoverLift: false,
  textReveal: false
}

type MotionEffectKey = Exclude<keyof MotionConfig, 'preset'>

export interface MotionPresetMeta {
  key: Exclude<MotionPreset, 'custom'>
  effects: Pick<MotionConfig, MotionEffectKey>
}

export const MOTION_PRESETS: MotionPresetMeta[] = [
  {
    key: 'none',
    effects: {
      heroParallax: false,
      scrollReveal: false,
      hoverLift: false,
      textReveal: false
    }
  },
  {
    key: 'subtle',
    effects: {
      heroParallax: false,
      scrollReveal: true,
      hoverLift: true,
      textReveal: false
    }
  },
  {
    key: 'cinematic',
    effects: {
      heroParallax: true,
      scrollReveal: true,
      hoverLift: true,
      textReveal: true
    }
  }
]

export const MOTION_EFFECTS: MotionEffectKey[] = [
  'scrollReveal',
  'heroParallax',
  'textReveal',
  'hoverLift'
]

export function motionOf(profile: Profile): MotionConfig {
  return profile.motion ?? DEFAULT_MOTION
}

export function hasMotion(profile: Profile): boolean {
  const motion = motionOf(profile)
  return (
    motion.heroParallax || motion.scrollReveal || motion.hoverLift || motion.textReveal
  )
}

/** 根据已开启的效果反推当前预设，便于编辑器高亮 */
export function detectMotionPreset(motion: MotionConfig): MotionPreset {
  const matched = MOTION_PRESETS.find((preset) =>
    MOTION_EFFECTS.every((key) => preset.effects[key] === motion[key])
  )
  return matched ? matched.key : 'custom'
}
