export default defineEventHandler(async (event) => {
  const user = await currentUser(event)
  setHeader(event, 'Cache-Control', 'no-store')
  return { user: user ? toPublicUser(user) : null }
})
