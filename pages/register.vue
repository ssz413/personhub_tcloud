<script setup lang="ts">
useHead({ title: '注册 | PersonHub' })

const { user, ensureSession, register } = useAuth()

const email = ref('')
const username = ref('')
const name = ref('')
const password = ref('')
const confirm = ref('')
const error = ref('')
const submitting = ref(false)

onMounted(async () => {
  const current = await ensureSession()
  if (current) await navigateTo('/studio', { replace: true })
})

function onUsernameInput(event: Event) {
  username.value = (event.target as HTMLInputElement).value
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, 24)
}

async function submit() {
  if (submitting.value) return
  error.value = ''

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    error.value = '请输入有效的邮箱地址'
    return
  }
  if (!/^[a-z0-9-]{1,24}$/.test(username.value)) {
    error.value = '用户名需为 1-24 位小写字母、数字或连字符'
    return
  }
  if (password.value.length < 8) {
    error.value = '密码至少需要 8 位'
    return
  }
  if (password.value !== confirm.value) {
    error.value = '两次输入的密码不一致'
    return
  }

  submitting.value = true
  try {
    await register({
      email: email.value.trim(),
      username: username.value,
      password: password.value,
      name: name.value.trim() || undefined
    })
    await navigateTo('/studio', { replace: true })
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
        <p class="auth-brand-eyebrow">CREATE YOUR ACCOUNT</p>
        <h1>一个账号，<br />一个属于你的链接。</h1>
        <p>注册后即可拥有独立的主页地址，用模块化区块聚合履历、作品、链接与联系方式。</p>
        <ul class="auth-points">
          <li>邮箱注册，无需手机号</li>
          <li>独立主页地址 /u/yourname</li>
          <li>随时修改密码与主页内容</li>
        </ul>
      </div>

      <p class="auth-brand-foot">一个链接，展示全部的你。</p>
    </aside>

    <main class="auth-main">
      <div class="auth-card">
        <a class="auth-back" href="/">← 返回首页</a>

        <div class="auth-head">
          <span class="auth-kicker">Get started</span>
          <h2>创建账号</h2>
          <p>填写邮箱并设置密码，即可开始搭建你的个人主页。</p>
        </div>

        <form class="auth-form" @submit.prevent="submit">
          <p v-if="error" class="auth-error">{{ error }}</p>

          <div class="field">
            <label for="register-email">邮箱</label>
            <input
              id="register-email"
              v-model="email"
              class="input"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
            />
          </div>

          <div class="field">
            <label for="register-username">
              用户名
              <span class="field-hint">用于主页地址</span>
            </label>
            <input
              id="register-username"
              :value="username"
              class="input"
              type="text"
              autocomplete="username"
              placeholder="yourname"
              @input="onUsernameInput"
            />
            <div class="auth-url-preview">
              <span>personhub.site/u/</span>
              <strong>{{ username || 'yourname' }}</strong>
            </div>
          </div>

          <div class="field">
            <label for="register-name">
              显示名称
              <span class="field-hint">可选</span>
            </label>
            <input
              id="register-name"
              v-model="name"
              class="input"
              type="text"
              maxlength="40"
              placeholder="你的名字"
            />
          </div>

          <div class="field">
            <label for="register-password">
              密码
              <span class="field-hint">至少 8 位</span>
            </label>
            <input
              id="register-password"
              v-model="password"
              class="input"
              type="password"
              autocomplete="new-password"
              placeholder="设置登录密码"
            />
          </div>

          <div class="field">
            <label for="register-confirm">确认密码</label>
            <input
              id="register-confirm"
              v-model="confirm"
              class="input"
              type="password"
              autocomplete="new-password"
              placeholder="再次输入密码"
            />
          </div>

          <button class="btn btn-accent auth-submit" type="submit" :disabled="submitting">
            {{ submitting ? '创建中…' : '创建账号' }}
          </button>
        </form>

        <p class="auth-switch">已经有账号？<a href="/login">直接登录</a></p>
      </div>
    </main>
  </div>
</template>
