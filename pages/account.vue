<script setup lang="ts">
const { t, locale } = useI18n()
useHead(() => ({ title: t('meta.account') }))
definePageMeta({ middleware: 'auth' })

const { user, ensureSession, changePassword, logout } = useAuth()

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const passwordError = ref('')
const passwordNotice = ref('')
const saving = ref(false)

const homepage = computed(() => (user.value ? `/u/${user.value.username}` : '/'))

onMounted(() => {
  ensureSession()
})

async function submitPassword() {
  if (saving.value) return
  passwordError.value = ''
  passwordNotice.value = ''

  if (!currentPassword.value) {
    passwordError.value = t('auth.account.missingCurrent')
    return
  }
  if (newPassword.value.length < 8) {
    passwordError.value = t('auth.account.shortNew')
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = t('auth.account.mismatch')
    return
  }

  saving.value = true
  try {
    await changePassword(currentPassword.value, newPassword.value)
    currentPassword.value = ''
    newPassword.value = ''
    confirmPassword.value = ''
    passwordNotice.value = t('auth.account.success')
  } catch (err) {
    passwordError.value = authErrorMessage(err, t('auth.genericError'))
  } finally {
    saving.value = false
  }
}

async function onLogout() {
  await logout()
  await navigateTo('/', { replace: true })
}
</script>

<template>
  <div class="account-page">
    <header class="account-header">
      <div class="container account-header-inner">
        <a class="account-logo" href="/">
          <span class="account-logo-mark"><i /><i /><i /></span>
          <span class="account-logo-text">Person<em>Hub</em></span>
        </a>
        <nav class="account-nav">
          <a href="/">{{ t('auth.account.navHome') }}</a>
          <a href="/studio">{{ t('auth.account.navStudio') }}</a>
          <SiteLocaleSwitcher />
          <button type="button" class="account-logout" @click="onLogout">{{ t('auth.account.logout') }}</button>
        </nav>
      </div>
    </header>

    <main class="container account-main">
      <div class="account-head">
        <p class="eyebrow">{{ t('auth.account.eyebrow') }}</p>
        <h1>{{ t('auth.account.greeting', { name: user?.name || user?.username }) }}</h1>
        <p>{{ t('auth.account.desc') }}</p>
      </div>

      <div class="account-grid">
        <section class="panel account-card">
          <div class="account-card-head">
            <h2>{{ t('auth.account.info') }}</h2>
            <span class="account-badge">{{ t('auth.account.loggedIn') }}</span>
          </div>

          <dl class="account-rows">
            <div>
              <dt>{{ t('auth.account.email') }}</dt>
              <dd>{{ user?.email }}</dd>
            </div>
            <div>
              <dt>{{ t('auth.account.username') }}</dt>
              <dd class="mono">{{ user?.username }}</dd>
            </div>
            <div>
              <dt>{{ t('auth.account.homepage') }}</dt>
              <dd>
                <a class="account-link mono" :href="homepage">personhub.site/u/{{ user?.username }}</a>
              </dd>
            </div>
            <div>
              <dt>{{ t('auth.account.joined') }}</dt>
              <dd>
                {{
                  user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString(locale === 'en' ? 'en-US' : 'zh-CN')
                    : '—'
                }}
              </dd>
            </div>
          </dl>

          <div class="account-actions">
            <a class="btn btn-accent btn-sm" href="/studio">{{ t('auth.account.manage') }}</a>
            <a class="btn btn-ghost btn-sm" :href="homepage" target="_blank">{{ t('auth.account.view') }}</a>
          </div>
        </section>

        <section class="panel account-card">
          <div class="account-card-head">
            <h2>{{ t('auth.account.changePassword') }}</h2>
          </div>
          <p class="account-tip">{{ t('auth.account.passwordTip') }}</p>

          <form class="account-form" @submit.prevent="submitPassword">
            <p v-if="passwordError" class="auth-error">{{ passwordError }}</p>
            <p v-if="passwordNotice" class="account-success">{{ passwordNotice }}</p>

            <div class="field">
              <label for="current-password">{{ t('auth.account.currentPassword') }}</label>
              <input
                id="current-password"
                v-model="currentPassword"
                class="input"
                type="password"
                autocomplete="current-password"
                :placeholder="t('auth.account.currentPasswordPlaceholder')"
              />
            </div>

            <div class="field">
              <label for="new-password">
                {{ t('auth.account.newPassword') }}
                <span class="field-hint">{{ t('auth.account.newPasswordHint') }}</span>
              </label>
              <input
                id="new-password"
                v-model="newPassword"
                class="input"
                type="password"
                autocomplete="new-password"
                :placeholder="t('auth.account.newPasswordPlaceholder')"
              />
            </div>

            <div class="field">
              <label for="confirm-password">{{ t('auth.account.confirmPassword') }}</label>
              <input
                id="confirm-password"
                v-model="confirmPassword"
                class="input"
                type="password"
                autocomplete="new-password"
                :placeholder="t('auth.account.confirmPasswordPlaceholder')"
              />
            </div>

            <button class="btn btn-primary btn-sm" type="submit" :disabled="saving">
              {{ saving ? t('auth.account.updating') : t('auth.account.update') }}
            </button>
          </form>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.account-page {
  min-height: 100vh;
  background: var(--paper);
}

.account-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(246, 242, 233, 0.82);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--line);
}

.account-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 66px;
}

.account-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.account-logo-mark {
  position: relative;
  display: block;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--ink);
}

.account-logo-mark i {
  position: absolute;
  display: block;
  border-radius: 2px;
}

.account-logo-mark i:nth-child(1) {
  top: 7px;
  left: 7px;
  width: 10px;
  height: 6px;
  background: var(--paper);
}

.account-logo-mark i:nth-child(2) {
  top: 16px;
  left: 7px;
  width: 5px;
  height: 6px;
  background: #8b8274;
}

.account-logo-mark i:nth-child(3) {
  top: 16px;
  left: 15px;
  width: 8px;
  height: 6px;
  background: var(--accent);
}

.account-logo-text {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.account-logo-text em {
  font-style: normal;
  color: var(--accent);
}

.account-nav {
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 13px;
  color: var(--ink-soft);
}

.account-nav a:hover {
  color: var(--ink);
}

.account-logout {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  font-size: 12.5px;
  color: var(--ink-soft);
}

.account-logout:hover {
  border-color: var(--ink);
  color: var(--ink);
}

.account-main {
  padding: 56px 24px 90px;
}

.account-head {
  max-width: 640px;
}

.account-head h1 {
  margin: 12px 0 10px;
  font-family: var(--serif);
  font-size: clamp(32px, 4.4vw, 46px);
  font-weight: 600;
  line-height: 1.14;
  letter-spacing: -0.02em;
}

.account-head > p {
  margin: 0;
  font-size: 14px;
  line-height: 1.85;
  color: var(--ink-soft);
}

.account-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 18px;
  margin-top: 38px;
  align-items: start;
}

.account-card {
  padding: clamp(20px, 2.6vw, 30px);
}

.account-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.account-card-head h2 {
  margin: 0;
  font-family: var(--serif);
  font-size: 22px;
  font-weight: 600;
}

.account-badge {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--green-soft);
  color: var(--green);
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: 0.06em;
}

.account-rows {
  margin: 0;
}

.account-rows > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 11px 0;
  border-bottom: 1px solid var(--line);
}

.account-rows > div:last-child {
  border-bottom: none;
}

.account-rows dt {
  font-size: 12px;
  color: var(--ink-faint);
  white-space: nowrap;
}

.account-rows dd {
  margin: 0;
  font-size: 13.5px;
  text-align: right;
  overflow-wrap: anywhere;
}

.mono {
  font-family: var(--mono);
  font-size: 12.5px;
}

.account-link {
  color: var(--accent);
}

.account-link:hover {
  text-decoration: underline;
}

.account-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;
}

.account-tip {
  margin: -6px 0 18px;
  font-size: 12px;
  line-height: 1.75;
  color: var(--ink-faint);
}

.account-form .field {
  margin-bottom: 14px;
}

.account-form .input {
  padding: 11px 13px;
}

.account-success {
  margin: 0 0 14px;
  padding: 10px 13px;
  border-radius: 10px;
  border: 1px solid rgba(47, 111, 94, 0.25);
  background: rgba(47, 111, 94, 0.08);
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--green);
}

@media (max-width: 860px) {
  .account-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .account-main {
    padding: 36px 18px 64px;
  }
  .account-nav {
    gap: 12px;
  }
  .account-nav > a {
    display: none;
  }
}
</style>
