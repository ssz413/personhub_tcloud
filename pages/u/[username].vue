<script setup lang="ts">
import type { Profile } from '~/types/profile'
import { mockProfiles } from '~/data/mockProfiles'
import { deepClone } from '~/utils/content'

const route = useRoute()
const { fetchProfile } = useProfiles()
const { t } = useI18n()

const username = computed(() => String(route.params.username || 'linzhi'))
const isPreview = computed(() => route.query.preview === '1')

const initial = deepClone(mockProfiles[username.value] ?? mockProfiles.linzhi)

const { data } = await useAsyncData<Profile>(
  () => `profile-${username.value}`,
  () => fetchProfile(username.value),
  {
    immediate: !isPreview.value,
    default: () => initial
  }
)

const profile = ref<Profile>(data.value ?? initial)

watch(data, (value) => {
  if (value) profile.value = value
})

function onMessage(event: MessageEvent) {
  const payload = event.data
  if (payload && payload.type === 'personhub:profile' && payload.profile) {
    profile.value = payload.profile as Profile
  }
}

onMounted(() => {
  if (isPreview.value && window.parent) {
    window.parent.postMessage({ type: 'personhub:ready' }, '*')
  }
  window.addEventListener('message', onMessage)
})

onBeforeUnmount(() => {
  window.removeEventListener('message', onMessage)
})

useHead(() => ({
  title: profile.value.seo.title
    ? `${profile.value.seo.title} | PersonHub`
    : `${profile.value.name} · ${profile.value.subtitle || t('meta.profileFallback')} | PersonHub`,
  meta: [
    {
      name: 'description',
      content: profile.value.seo.description || profile.value.tagline
    },
    { property: 'og:title', content: `${profile.value.name} · ${profile.value.subtitle}` },
    { property: 'og:description', content: profile.value.seo.description || profile.value.tagline },
    { property: 'og:type', content: 'profile' },
    { property: 'og:image', content: profile.value.cover || '/favicon.svg' }
  ]
}))
</script>

<template>
  <ProfileRenderer :profile="profile" :preview="isPreview" />
</template>
