<script setup lang="ts">
const { t } = useI18n()
useHead(() => ({ title: t('meta.login') }))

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
    error.value = t('auth.login.missing')
    return
  }

  submitting.value = true
  try {
    await login(email.value.trim(), password.value)
    await navigateTo(redirectTarget.value, { replace: true })
  } catch (err) {
    error.value = authErrorMessage(err, t('auth.genericError'))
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
        <p class="auth-brand-eyebrow">{{ t('auth.login.brandEyebrow') }}</p>
        <h1>{{ t('auth.login.brandTitleLine1') }}<br />{{ t('auth.login.brandTitleLine2') }}</h1>
        <p>{{ t('auth.login.brandDesc') }}</p>
        <ul class="auth-points">
          <li>{{ t('auth.login.point1') }}</li>
          <li>{{ t('auth.login.point2') }}</li>
          <li>{{ t('auth.login.point3') }}</li>
        </ul>
      </div>

      <p class="auth-brand-foot">{{ t('auth.login.brandFoot') }}</p>
    </aside>

    <main class="auth-main">
      <div class="auth-card">
        <div class="auth-topbar">
          <a class="auth-back" href="/">{{ t('common.backHome') }}</a>
          <SiteLocaleSwitcher />
        </div>

        <div class="auth-head">
          <span class="auth-kicker">{{ t('auth.login.kicker') }}</span>
          <h2>{{ t('auth.login.heading') }}</h2>
          <p>{{ t('auth.login.desc') }}</p>
        </div>

        <form class="auth-form" @submit.prevent="submit">
          <p v-if="error" class="auth-error">{{ error }}</p>

          <div class="field">
            <label for="login-email">{{ t('auth.login.email') }}</label>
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
            <label for="login-password">{{ t('auth.login.password') }}</label>
            <input
              id="login-password"
              v-model="password"
              class="input"
              type="password"
              autocomplete="current-password"
              :placeholder="t('auth.login.passwordPlaceholder')"
            />
          </div>

          <button class="btn btn-accent auth-submit" type="submit" :disabled="submitting">
            {{ submitting ? t('auth.login.submitting') : t('auth.login.submit') }}
          </button>
        </form>

        <p class="auth-switch">
          {{ t('auth.login.switchText') }}<a href="/register">{{ t('auth.login.switchLink') }}</a>
        </p>
        <p class="auth-note">{{ t('auth.login.note') }}</p>
      </div>
    </main>
  </div>
</template>
