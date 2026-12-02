import type { Profile } from '~/types/profile'
import { mockProfiles, recommendedUsernames } from '~/data/mockProfiles'
import { deepClone } from '~/utils/content'

const DRAFT_KEY = 'personhub.draft.v1'

function fallbackProfile(username: string): Profile {
  return mockProfiles[username] ?? mockProfiles.linzhi
}

function fallbackRecommended(): Profile[] {
  return recommendedUsernames
    .map((username) => mockProfiles[username])
    .filter((profile): profile is Profile => Boolean(profile))
}

export function useProfiles() {
  async function fetchProfile(username: string): Promise<Profile> {
    try {
      const profile = await $fetch<Profile>(`/api/profiles/${encodeURIComponent(username)}`)
      return profile
    } catch {
      return deepClone(fallbackProfile(username))
    }
  }

  async function fetchRecommendedProfiles(): Promise<Profile[]> {
    try {
      const list = await $fetch<Profile[]>('/api/profiles/recommended')
      if (Array.isArray(list) && list.length) return list
    } catch {
      /* 后端不可用时回退到内置示例 */
    }
    return deepClone(fallbackRecommended())
  }

  async function publishProfile(profile: Profile): Promise<Profile> {
    return await $fetch<Profile>(`/api/profiles/${encodeURIComponent(profile.username)}`, {
      method: 'PUT',
      body: profile
    })
  }

  async function deleteProfile(username: string): Promise<void> {
    await $fetch(`/api/profiles/${encodeURIComponent(username)}`, { method: 'DELETE' })
  }

  function saveDraft(profile: Profile) {
    if (!import.meta.client) return
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(profile))
    } catch {
      /* ignore */
    }
  }

  function loadDraft(): Profile | null {
    if (!import.meta.client) return null
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (!raw) return null
      return JSON.parse(raw) as Profile
    } catch {
      return null
    }
  }

  function clearDraft() {
    if (!import.meta.client) return
    localStorage.removeItem(DRAFT_KEY)
  }

  return {
    fetchProfile,
    fetchRecommendedProfiles,
    publishProfile,
    deleteProfile,
    saveDraft,
    loadDraft,
    clearDraft
  }
}
