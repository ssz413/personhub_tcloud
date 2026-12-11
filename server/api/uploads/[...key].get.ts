const EXT_MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  avif: 'image/avif',
  woff2: 'font/woff2'
}

const KEY_PATTERN =
  /^(images|fonts)\/[a-z0-9-]{1,24}\/\d{4}\/\d{2}\/[a-f0-9-]{36}\.(jpg|png|webp|gif|avif|woff2)$/

export default defineEventHandler(async (event) => {
  const key = getRouterParam(event, 'key') || ''
  if (!KEY_PATTERN.test(key)) {
    throw createError({ statusCode: 404, statusMessage: '文件不存在' })
  }

  let raw: unknown
  try {
    raw = await useStorage('uploads').getItemRaw(key)
  } catch {
    throw createError({ statusCode: 404, statusMessage: '文件不存在' })
  }
  if (!raw) {
    throw createError({ statusCode: 404, statusMessage: '文件不存在' })
  }

  let bytes: Uint8Array
  if (raw instanceof ArrayBuffer) bytes = new Uint8Array(raw)
  else if (raw instanceof Uint8Array) bytes = raw
  else if (ArrayBuffer.isView(raw)) bytes = new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength)
  else bytes = new Uint8Array(raw as ArrayBuffer)

  const ext = key.slice(key.lastIndexOf('.') + 1)

  return new Response(bytes, {
    status: 200,
    headers: {
      'content-type': EXT_MIME[ext] || 'application/octet-stream',
      'content-length': String(bytes.byteLength),
      'cache-control': 'public, max-age=31536000, immutable',
      'x-content-type-options': 'nosniff'
    }
  })
})
