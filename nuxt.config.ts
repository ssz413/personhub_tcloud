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
      title: 'PersonHub · 一个链接，展示全部的你',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        {
          name: 'description',
          content: 'PersonHub 是一个以个体为中心的内容聚合与形象呈现平台。像搭积木一样搭建个人主页，聚合履历、作品、链接、兴趣与联系方式。'
        },
        { name: 'theme-color', content: '#f6f2e9' },
        { property: 'og:title', content: 'PersonHub · 一个链接，展示全部的你' },
        { property: 'og:description', content: '像搭积木一样搭建你的个人主页，聚合履历、作品、链接、兴趣与联系方式。' },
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
    preset: "cloudflare_module",
    cloudflare: { deployConfig: true, nodeCompat: true },
    storage: {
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
    },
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
