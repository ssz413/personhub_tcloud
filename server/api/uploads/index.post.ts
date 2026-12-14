import { requireUser } from '../../utils/auth'

const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const MAX_FONT_SIZE = 10 * 1024 * 1024
const MIME_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
  'font/woff2': 'woff2',
  'application/font-woff2': 'woff2',
  'application/x-font-woff2': 'woff2'
}

function ascii(bytes: Uint8Array, start: number, end: number): string {
  return String.fromCharCode(...bytes.subarray(start, end))
}

function matchesSignature(bytes: Uint8Array, ext: string): boolean {
  switch (ext) {
    case 'jpg':
      return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
    case 'png':
      return bytes[0] === 0x89 && ascii(bytes, 1, 4) === 'PNG'
    case 'gif':
      return ascii(bytes, 0, 4) === 'GIF8'
    case 'webp':
      return ascii(bytes, 0, 4) === 'RIFF' && ascii(bytes, 8, 12) === 'WEBP'
    case 'avif':
      return ascii(bytes, 4, 8) === 'ftyp' && ['avif', 'avis'].includes(ascii(bytes, 8, 12))
    case 'woff2':
      return ascii(bytes, 0, 4) === 'wOF2'
    default:
      return false
  }
}

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)

  const declared = Number(getHeader(event, 'content-length') || 0)
  if (declared > MAX_FONT_SIZE + 256 * 1024) {
    throw createError({ statusCode: 413, statusMessage: '文件不能超过 10MB' })
  }

  const parts = await readMultipartFormData(event)
  const file = parts?.find((part) => part.name === 'file' && part.filename)
  if (!file) {
    throw createError({ statusCode: 400, statusMessage: '请选择要上传的文件' })
  }

  const mime = (file.type || '').toLowerCase()
  const ext = MIME_EXT[mime] || (file.filename?.toLowerCase().endsWith('.woff2') ? 'woff2' : '')
  if (!ext) {
    throw createError({ statusCode: 415, statusMessage: '仅支持 JPG / PNG / WebP / GIF / AVIF / WOFF2' })
  }

  // 品牌字体必须先在编辑器确认已获得授权，缺少授权头的请求直接拒绝
  if (ext === 'woff2' && getHeader(event, 'x-font-auth') !== '1') {
    throw createError({ statusCode: 400, statusMessage: '请先确认已获得该字体的授权' })
  }

  const maxSize = ext === 'woff2' ? MAX_FONT_SIZE : MAX_IMAGE_SIZE
  if (file.data.length > maxSize) {
    throw createError({
      statusCode: 413,
      statusMessage: ext === 'woff2' ? '字体不能超过 10MB' : '图片不能超过 5MB'
    })
  }

  const bytes = new Uint8Array(file.data)
  if (!matchesSignature(bytes, ext)) {
    throw createError({ statusCode: 415, statusMessage: '文件内容与格式不符' })
  }

  const now = new Date()
  const month = String(now.getUTCMonth() + 1).padStart(2, '0')
  const folder = ext === 'woff2' ? 'fonts' : 'images'
  const key = `${folder}/${user.username}/${now.getUTCFullYear()}/${month}/${crypto.randomUUID()}.${ext}`

  await useStorage('uploads').setItemRaw(key, bytes)

  // 留存授权审计记录到 PROFILES KV（useStorage('profiles') 已在 nuxt.config 配置），
  // 用于后续核对用户是否已确认获得字体授权；key 前缀与 profile:${username} 不冲突
  if (ext === 'woff2') {
    await useStorage('profiles').setItem(`fonts-auth:${user.username}:${crypto.randomUUID()}`, {
      username: user.username,
      fontName: file.filename,
      key,
      agreedAt: new Date().toISOString()
    })
  }

  return {
    url: `/api/uploads/${key}`,
    key,
    type: ext === 'woff2' ? 'font/woff2' : mime,
    size: bytes.byteLength
  }
})
