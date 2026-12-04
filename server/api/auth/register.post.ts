import { createBlankProfile } from '~/utils/content'
import { normalizeUsername } from '../../utils/profileStore'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = normalizeEmail(body?.email)
  const username = normalizeUsername(body?.username)
  const password = validatePassword(body?.password)

  if (!email) {
    throw createError({ statusCode: 400, statusMessage: '请输入有效的邮箱地址' })
  }
  if (!username) {
    throw createError({
      statusCode: 400,
      statusMessage: '用户名需为 1-24 位小写字母、数字或连字符'
    })
  }
  if (isReservedUsername(username)) {
    throw createError({ statusCode: 409, statusMessage: '该用户名不可用，请换一个' })
  }
  if (!password) {
    throw createError({
      statusCode: 400,
      statusMessage: `密码长度需为 ${PASSWORD_MIN}-${PASSWORD_MAX} 位`
    })
  }

  if (await findUserByEmail(email)) {
    throw createError({ statusCode: 409, statusMessage: '该邮箱已注册，请直接登录' })
  }
  if (await findUserByUsername(username)) {
    throw createError({ statusCode: 409, statusMessage: '该用户名已被占用' })
  }
  if (await readProfile(username)) {
    throw createError({ statusCode: 409, statusMessage: '该用户名已被占用' })
  }

  const rawName = typeof body?.name === 'string' ? body.name.trim().slice(0, 40) : ''
  const name = rawName || username

  const user = await createUser({ email, username, name, password })
  await writeProfile(createBlankProfile(username, name))

  const token = await createSession(user.id)
  setSessionCookie(event, token)

  return { user: toPublicUser(user) }
})
