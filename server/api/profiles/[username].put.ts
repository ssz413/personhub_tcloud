import { requireUser } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const username = normalizeUsername(getRouterParam(event, 'username'))
  if (!username) {
    throw createError({ statusCode: 400, statusMessage: '用户名格式不正确' })
  }
  if (user.username !== username) {
    throw createError({ statusCode: 403, statusMessage: '只能修改自己的主页' })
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
