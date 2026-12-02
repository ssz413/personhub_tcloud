export default defineEventHandler(async (event) => {
  const username = normalizeUsername(getRouterParam(event, 'username'))
  if (!username) {
    throw createError({ statusCode: 400, statusMessage: '用户名格式不正确' })
  }

  const profile = await readProfile(username)
  if (!profile) {
    throw createError({ statusCode: 404, statusMessage: '主页不存在' })
  }

  setHeader(event, 'Cache-Control', 'no-store')
  return profile
})
