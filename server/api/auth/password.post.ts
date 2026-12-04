export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const body = await readBody(event)
  const currentPassword = typeof body?.currentPassword === 'string' ? body.currentPassword : ''
  const newPassword = validatePassword(body?.newPassword)

  if (!currentPassword) {
    throw createError({ statusCode: 400, statusMessage: '请输入当前密码' })
  }
  if (!newPassword) {
    throw createError({
      statusCode: 400,
      statusMessage: `新密码长度需为 ${PASSWORD_MIN}-${PASSWORD_MAX} 位`
    })
  }
  if (!(await verifyPassword(user, currentPassword))) {
    throw createError({ statusCode: 401, statusMessage: '当前密码不正确' })
  }
  if (currentPassword === newPassword) {
    throw createError({ statusCode: 400, statusMessage: '新密码不能与当前密码相同' })
  }

  await updateUserPassword(user, newPassword)
  return { ok: true }
})
