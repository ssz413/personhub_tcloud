<script setup lang="ts">
onMounted(() => {
  if (import.meta.dev) return
  if (!('serviceWorker' in navigator)) return
  navigator.serviceWorker.register('/sw.js').catch(() => undefined)
})
</script>

<template>
  <NuxtPage />
</template>
