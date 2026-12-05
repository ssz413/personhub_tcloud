<script setup lang="ts">
const { t } = useI18n()
useHead(() => ({ title: t('meta.register') }))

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
    error.value = t('auth.register.invalidEmail')
    return
  }
  if (!/^[a-z0-9-]{1,24}$/.test(username.value)) {
    error.value = t('auth.register.invalidUsername')
    return
  }
  if (password.value.length < 8) {
    error.value = t('auth.register.shortPassword')
    return
  }
  if (password.value !== confirm.value) {
    error.value = t('auth.register.mismatch')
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
        <p class="auth-brand-eyebrow">{{ t('auth.register.brandEyebrow') }}</p>
        <h1>{{ t('auth.register.brandTitleLine1') }}<br />{{ t('auth.register.brandTitleLine2') }}</h1>
        <p>{{ t('auth.register.brandDesc') }}</p>
        <ul class="auth-points">
          <li>{{ t('auth.register.point1') }}</li>
          <li>{{ t('auth.register.point2') }}</li>
          <li>{{ t('auth.register.point3') }}</li>
        </ul>
      </div>

      <p class="auth-brand-foot">{{ t('auth.register.brandFoot') }}</p>
    </aside>

    <main class="auth-main">
      <div class="auth-card">
        <div class="auth-topbar">
          <a class="auth-back" href="/">{{ t('common.backHome') }}</a>
          <SiteLocaleSwitcher />
        </div>

        <div class="auth-head">
          <span class="auth-kicker">{{ t('auth.register.kicker') }}</span>
          <h2>{{ t('auth.register.heading') }}</h2>
          <p>{{ t('auth.register.desc') }}</p>
        </div>

        <form class="auth-form" @submit.prevent="submit">
          <p v-if="error" class="auth-error">{{ error }}</p>

          <div class="field">
            <label for="register-email">{{ t('auth.register.email') }}</label>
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
              {{ t('auth.register.username') }}
              <span class="field-hint">{{ t('auth.register.usernameHint') }}</span>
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
              {{ t('auth.register.name') }}
              <span class="field-hint">{{ t('common.optional') }}</span>
            </label>
            <input
              id="register-name"
              v-model="name"
              class="input"
              type="text"
              maxlength="40"
              :placeholder="t('auth.register.namePlaceholder')"
            />
          </div>

          <div class="field">
            <label for="register-password">
              {{ t('auth.register.password') }}
              <span class="field-hint">{{ t('auth.register.passwordHint') }}</span>
            </label>
            <input
              id="register-password"
              v-model="password"
              class="input"
              type="password"
              autocomplete="new-password"
              :placeholder="t('auth.register.passwordPlaceholder')"
            />
          </div>

          <div class="field">
            <label for="register-confirm">{{ t('auth.register.confirm') }}</label>
            <input
              id="register-confirm"
              v-model="confirm"
              class="input"
              type="password"
              autocomplete="new-password"
              :placeholder="t('auth.register.confirmPlaceholder')"
            />
          </div>

          <button class="btn btn-accent auth-submit" type="submit" :disabled="submitting">
            {{ submitting ? t('auth.register.submitting') : t('auth.register.submit') }}
          </button>
        </form>

        <p class="auth-switch">
          {{ t('auth.register.switchText') }}<a href="/login">{{ t('auth.register.switchLink') }}</a>
        </p>
      </div>
    </main>
  </div>
</template>
