export default defineEventHandler(async (event) => {
  const token = getCookie(event, SESSION_COOKIE)
  if (token) await destroySession(token)
  clearSessionCookie(event)
  return { ok: true }
})
