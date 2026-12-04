import { requireUser } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const username = normalizeUsername(getRouterParam(event, 'username'))
  if (!username) {
    throw createError({ statusCode: 400, statusMessage: '用户名格式不正确' })
  }
  if (user.username !== username) {
    throw createError({ statusCode: 403, statusMessage: '只能删除自己的主页' })
  }

  await deleteProfile(username)
  setHeader(event, 'Cache-Control', 'no-store')
  return { ok: true, username }
})
