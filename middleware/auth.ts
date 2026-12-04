export default defineNuxtRouteMiddleware(async (to) => {
  const { ensureSession } = useAuth()
  const user = await ensureSession()

  if (!user) {
    return navigateTo(`/login?redirect=${encodeURIComponent(to.fullPath)}`)
  }
})
