import type { MotionConfig, MotionPreset, Profile } from '~/types/profile'

export const DEFAULT_MOTION: MotionConfig = {
  preset: 'none',
  heroParallax: false,
  scrollReveal: false,
  hoverLift: false,
  textReveal: false,
  introCurtain: false,
  cursorFollow: false,
  scrollStory: false,
  flashCut: false,
  flipReveal: false,
  marquee: false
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
      scrollStory: false,
      flashCut: false,
      flipReveal: false,
      marquee: false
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
      scrollStory: false,
      flashCut: false,
      flipReveal: false,
      marquee: false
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
      scrollStory: true,
      flashCut: false,
      flipReveal: false,
      marquee: false
    }
  },
  {
    key: 'flash',
    effects: {
      heroParallax: true,
      scrollReveal: true,
      hoverLift: true,
      textReveal: true,
      introCurtain: true,
      cursorFollow: true,
      scrollStory: true,
      flashCut: true,
      flipReveal: true,
      marquee: true
    }
  }
]

export const MOTION_EFFECTS: MotionEffectKey[] = [
  'scrollReveal',
  'flashCut',
  'flipReveal',
  'heroParallax',
  'scrollStory',
  'textReveal',
  'hoverLift',
  'marquee',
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
