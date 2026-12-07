const nodeTarget = process.env.PERSONHUB_DEPLOY_TARGET === 'node'
const nodeDataBase = process.env.PERSONHUB_DATA_DIR || '/tmp/personhub'

const cloudflareStorage = {
  profiles: {
    driver: 'cloudflare-kv-binding',
    binding: 'PROFILES'
  },
  users: {
    driver: 'cloudflare-kv-binding',
    binding: 'USERS'
  },
  uploads: {
    driver: 'cloudflare-r2-binding',
    binding: 'UPLOADS'
  }
}

const nodeStorage = {
  profiles: {
    driver: 'fs',
    base: `${nodeDataBase}/profiles`
  },
  users: {
    driver: 'fs',
    base: `${nodeDataBase}/users`
  },
  uploads: {
    driver: 'fs',
    base: `${nodeDataBase}/uploads`
  }
}

export default defineNuxtConfig({
  compatibilityDate: "2025-07-17",
  devtools: { enabled: false },
  css: [
    '~/assets/css/main.css',
    '~/assets/css/profile.css',
    '~/assets/css/studio.css',
    '~/assets/css/auth.css'
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#f6f2e9' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'apple-touch-icon', href: '/favicon.svg' }
      ]
    }
  },
  nitro: {
    preset: nodeTarget ? 'node-server' : 'cloudflare_module',
    cloudflare: { deployConfig: true, nodeCompat: true },
    storage: nodeTarget ? nodeStorage : cloudflareStorage,
    devStorage: {
      profiles: {
        driver: 'fs',
        base: './.data/profiles'
      },
      users: {
        driver: 'fs',
        base: './.data/users'
      },
      uploads: {
        driver: 'fs',
        base: './.data/uploads'
      }
    }
  },
  runtimeConfig: {
    public: {
      siteName: 'PersonHub',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://personhub.example.com'
    }
  }
})
