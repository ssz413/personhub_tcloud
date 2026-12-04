<script setup lang="ts">
useHead({ title: '登录 | PersonHub' })

const route = useRoute()
const { user, ensureSession, login } = useAuth()

const email = ref('')
const password = ref('')
const error = ref('')
const submitting = ref(false)

const redirectTarget = computed(() => {
  const target = typeof route.query.redirect === 'string' ? route.query.redirect : '/studio'
  return target.startsWith('/') ? target : '/studio'
})

onMounted(async () => {
  const current = await ensureSession()
  if (current) await navigateTo(redirectTarget.value, { replace: true })
})

async function submit() {
  if (submitting.value) return
  error.value = ''

  if (!email.value.trim() || !password.value) {
    error.value = '请输入邮箱和密码'
    return
  }

  submitting.value = true
  try {
    await login(email.value.trim(), password.value)
    await navigateTo(redirectTarget.value, { replace: true })
  } catch (err) {
    error.value = authErrorMessage(err)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="auth-shell">
    <aside class="auth-brand">
      <a class="auth-brand-logo" href="/">
        <span class="auth-logo-mark"><i /><i /><i /></span>
        <span class="auth-logo-text">Person<em>Hub</em></span>
      </a>

      <div class="auth-brand-copy">
        <p class="auth-brand-eyebrow">PERSONHUB ACCOUNT</p>
        <h1>登录之后，<br />继续搭建你的主页。</h1>
        <p>你的主页、草稿与账号都安全地关联在一起。换一台设备登录，也能接着编辑。</p>
        <ul class="auth-points">
          <li>邮箱注册与登录</li>
          <li>随时修改密码</li>
          <li>管理并发布属于你的个人主页</li>
        </ul>
      </div>

      <p class="auth-brand-foot">一个链接，展示全部的你。</p>
    </aside>

    <main class="auth-main">
      <div class="auth-card">
        <a class="auth-back" href="/">← 返回首页</a>

        <div class="auth-head">
          <span class="auth-kicker">Welcome back</span>
          <h2>欢迎回来</h2>
          <p>使用注册邮箱登录，进入 Studio 继续编辑你的主页。</p>
        </div>

        <form class="auth-form" @submit.prevent="submit">
          <p v-if="error" class="auth-error">{{ error }}</p>

          <div class="field">
            <label for="login-email">邮箱</label>
            <input
              id="login-email"
              v-model="email"
              class="input"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
            />
          </div>

          <div class="field">
            <label for="login-password">密码</label>
            <input
              id="login-password"
              v-model="password"
              class="input"
              type="password"
              autocomplete="current-password"
              placeholder="请输入密码"
            />
          </div>

          <button class="btn btn-accent auth-submit" type="submit" :disabled="submitting">
            {{ submitting ? '登录中…' : '登录' }}
          </button>
        </form>

        <p class="auth-switch">还没有账号？<a href="/register">免费注册</a></p>
        <p class="auth-note">登录即表示你同意 PersonHub 的账号使用规范。密码仅以加密哈希形式保存。</p>
      </div>
    </main>
  </div>
</template>
