export default defineEventHandler(async (event) => {
  const username = normalizeUsername(getRouterParam(event, 'username'))
  if (!username) {
    throw createError({ statusCode: 400, statusMessage: '用户名格式不正确' })
  }

  const body = await readBody(event)
  const profile = sanitizeProfile(body)
  if (!profile) {
    throw createError({ statusCode: 400, statusMessage: '主页数据格式不正确' })
  }

  profile.username = username
  const saved = await writeProfile(profile)
  return saved
})
