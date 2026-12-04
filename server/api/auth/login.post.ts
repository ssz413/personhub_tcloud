export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = normalizeEmail(body?.email)
  const password = typeof body?.password === 'string' ? body.password : ''

  if (!email || !password) {
    throw createError({ statusCode: 400, statusMessage: '请输入邮箱和密码' })
  }

  const user = await findUserByEmail(email)
  if (!user || !(await verifyPassword(user, password))) {
    throw createError({ statusCode: 401, statusMessage: '邮箱或密码不正确' })
  }

  const token = await createSession(user.id)
  setSessionCookie(event, token)

  return { user: toPublicUser(user) }
})
