export default defineEventHandler(async (event) => {
  const username = normalizeUsername(getRouterParam(event, 'username'))
  if (!username) {
    throw createError({ statusCode: 400, statusMessage: '用户名格式不正确' })
  }

  await deleteProfile(username)
  setHeader(event, 'Cache-Control', 'no-store')
  return { ok: true, username }
})
