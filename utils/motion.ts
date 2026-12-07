import type { MotionConfig, MotionPreset, Profile } from '~/types/profile'

export const DEFAULT_MOTION: MotionConfig = {
  preset: 'none',
  heroParallax: false,
  scrollReveal: false,
  hoverLift: false,
  textReveal: false,
  introCurtain: false,
  cursorFollow: false,
  scrollStory: false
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
      textReveal: false,
      introCurtain: false,
      cursorFollow: false,
      scrollStory: false
    }
  },
  {
    key: 'subtle',
    effects: {
      heroParallax: false,
      scrollReveal: true,
      hoverLift: true,
      textReveal: false,
      introCurtain: false,
      cursorFollow: false,
      scrollStory: false
    }
  },
  {
    key: 'cinematic',
    effects: {
      heroParallax: true,
      scrollReveal: true,
      hoverLift: true,
      textReveal: true,
      introCurtain: true,
      cursorFollow: true,
      scrollStory: true
    }
  },
  {
    key: 'editorial',
    effects: {
      heroParallax: false,
      scrollReveal: true,
      hoverLift: true,
      textReveal: true,
      introCurtain: false,
      cursorFollow: false,
      scrollStory: false
    }
  },
  {
    key: 'neon',
    effects: {
      heroParallax: true,
      scrollReveal: true,
      hoverLift: true,
      textReveal: true,
      introCurtain: false,
      cursorFollow: true,
      scrollStory: false
    }
  },
  {
    key: 'aurora',
    effects: {
      heroParallax: true,
      scrollReveal: true,
      hoverLift: true,
      textReveal: false,
      introCurtain: true,
      cursorFollow: false,
      scrollStory: false
    }
  },
  {
    key: 'kinetic',
    effects: {
      heroParallax: false,
      scrollReveal: true,
      hoverLift: true,
      textReveal: true,
      introCurtain: true,
      cursorFollow: false,
      scrollStory: true
    }
  }
]

/** Pro 动效方案（不含关闭与轻盈） */
export const PRO_MOTION_KEYS: MotionPreset[] = [
  'cinematic',
  'editorial',
  'neon',
  'aurora',
  'kinetic'
]

export const PRO_MOTION_PRESETS: MotionPresetMeta[] = MOTION_PRESETS.filter((preset) =>
  PRO_MOTION_KEYS.includes(preset.key)
)

export const MOTION_EFFECTS: MotionEffectKey[] = [
  'scrollReveal',
  'heroParallax',
  'scrollStory',
  'textReveal',
  'hoverLift',
  'introCurtain',
  'cursorFollow'
]

export function motionOf(profile: Profile): MotionConfig {
  if (!profile.motion) return DEFAULT_MOTION
  return { ...DEFAULT_MOTION, ...profile.motion }
}

export function hasMotion(profile: Profile): boolean {
  const motion = motionOf(profile)
  return MOTION_EFFECTS.some((key) => motion[key])
}

/** 根据已开启的效果反推当前预设，便于编辑器高亮 */
export function detectMotionPreset(motion: MotionConfig): MotionPreset {
  const matched = MOTION_PRESETS.find((preset) =>
    MOTION_EFFECTS.every((key) => preset.effects[key] === motion[key])
  )
  return matched ? matched.key : 'custom'
}
