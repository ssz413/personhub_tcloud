<script setup lang="ts">
import type { BlockKey, Profile } from '~/types/profile'
import { BLOCKS } from '~/utils/theme'
import { createBlankProfile } from '~/utils/content'
import { DEFAULT_MOTION } from '~/utils/motion'

const { t, locale } = useI18n()

useHead(() => ({ title: t('meta.studio') }))
definePageMeta({ middleware: 'auth' })

const { user: authUser, ensureSession, logout } = useAuth()
const { fetchProfile, publishProfile, loadDraft, saveDraft, clearDraft } = useProfiles()

const draft = ref<Profile | null>(null)
const ready = ref(false)
const publishing = ref(false)
const tab = ref<'content' | 'theme' | 'motion' | 'settings'>('content')
const selectedBlock = ref<BlockKey>('hero')
const device = ref<'desktop' | 'tablet' | 'mobile'>('desktop')
const saveState = ref<'idle' | 'saving' | 'saved'>('idle')
const savedAt = ref('')
const toast = ref('')
const iframeRef = ref<HTMLIFrameElement | null>(null)

let saveTimer: ReturnType<typeof setTimeout> | undefined
let previewTimer: ReturnType<typeof setTimeout> | undefined
let toastTimer: ReturnType<typeof setTimeout> | undefined

const tabs = computed<{ key: 'content' | 'theme' | 'motion' | 'settings'; label: string }[]>(() => [
  { key: 'content', label: t('studio.tabs.content') },
  { key: 'theme', label: t('studio.tabs.theme') },
  { key: 'motion', label: t('studio.tabs.motion') },
  { key: 'settings', label: t('studio.tabs.settings') }
])

const devices = computed<{ key: 'desktop' | 'tablet' | 'mobile'; label: string }[]>(() => [
  { key: 'desktop', label: t('studio.devices.desktop') },
  { key: 'tablet', label: t('studio.devices.tablet') },
  { key: 'mobile', label: t('studio.devices.mobile') }
])

const deviceWidth = computed(() =>
  device.value === 'desktop' ? '100%' : device.value === 'tablet' ? '820px' : '390px'
)

const saveText = computed(() => {
  if (saveState.value === 'saving') return t('studio.save.saving')
  if (saveState.value === 'saved') return t('studio.save.saved', { time: savedAt.value })
  return t('studio.save.idle')
})

const editorLabel = computed(() =>
  selectedBlock.value ? t(`blocks.${selectedBlock.value}.label`) : ''
)

function clock(): string {
  return new Date().toLocaleTimeString(locale.value === 'en' ? 'en-US' : 'zh-CN', {
    hour12: false
  })
}

function normalize(profile: Profile): Profile {
  const next = deepClone(profile)
  if (!next.blockOrder?.length) next.blockOrder = BLOCKS.map((block) => block.key)
  BLOCKS.forEach((block) => {
    if (!next.blockOrder.includes(block.key)) next.blockOrder.push(block.key)
  })
  if (!next.hiddenBlocks) next.hiddenBlocks = []
  if (!next.motion) next.motion = { ...DEFAULT_MOTION }
  return next
}

onMounted(async () => {
  const current = await ensureSession()
  if (!current) {
    await navigateTo('/login?redirect=/studio', { replace: true })
    return
  }

  const localDraft = loadDraft(current.username)
  const remote = localDraft ?? (await fetchProfile(current.username))
  const source =
    remote && remote.username === current.username
      ? remote
      : createBlankProfile(current.username, current.name)

  draft.value = normalize(source)
  savedAt.value = draft.value.updatedAt
    ? new Date(draft.value.updatedAt).toLocaleTimeString(locale.value === 'en' ? 'en-US' : 'zh-CN', {
        hour12: false
      })
    : ''
  ready.value = true
  window.addEventListener('message', onPreviewReady)
})

onBeforeUnmount(() => {
  clearTimeout(saveTimer)
  clearTimeout(previewTimer)
  clearTimeout(toastTimer)
  window.removeEventListener('message', onPreviewReady)
})

watch(
  draft,
  () => {
    if (!ready.value || !draft.value) return
    saveState.value = 'saving'
    clearTimeout(saveTimer)
    saveTimer = setTimeout(() => {
      if (!draft.value) return
      const snapshot = { ...deepClone(draft.value), updatedAt: new Date().toISOString() }
      saveDraft(snapshot)
      saveState.value = 'saved'
      savedAt.value = clock()
    }, 450)
    clearTimeout(previewTimer)
    previewTimer = setTimeout(sendProfile, 180)
  },
  { deep: true }
)

function sendProfile() {
  if (!import.meta.client || !draft.value) return
  const win = iframeRef.value?.contentWindow
  if (!win) return
  win.postMessage(
    { type: 'personhub:profile', profile: deepClone(draft.value) },
    window.location.origin
  )
}

function onPreviewReady(event: MessageEvent) {
  if (event.data?.type === 'personhub:ready') sendProfile()
}

function onIframeLoad() {
  sendProfile()
}

watch(locale, () => {
  if (!import.meta.client) return
  iframeRef.value?.contentWindow?.location.reload()
})

function showToast(message: string) {
  toast.value = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 2600)
}

function reorder(order: BlockKey[]) {
  if (!draft.value) return
  draft.value.blockOrder = order
}

function toggleBlock(key: BlockKey) {
  if (!draft.value) return
  const hidden = draft.value.hiddenBlocks
  const index = hidden.indexOf(key)
  if (index >= 0) hidden.splice(index, 1)
  else hidden.push(key)
  if (index < 0 && selectedBlock.value === key) {
    const visible = draft.value.blockOrder.find((block) => !hidden.includes(block))
    if (visible) selectedBlock.value = visible
  }
}

async function publish() {
  if (!draft.value || publishing.value) return
  publishing.value = true
  try {
    const saved = await publishProfile(deepClone(draft.value))
    saveDraft(saved)
    savedAt.value = clock()
    saveState.value = 'saved'
    const url = `${window.location.origin}/u/${saved.username}`
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => undefined)
    }
    showToast(t('studio.toast.published'))
  } catch {
    showToast(t('studio.toast.publishFailed'))
  } finally {
    publishing.value = false
  }
}

function exportJson() {
  if (!draft.value) return
  const blob = new Blob([JSON.stringify(draft.value, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `personhub-${draft.value.username || 'profile'}.json`
  anchor.click()
  URL.revokeObjectURL(url)
  showToast(t('studio.toast.exported'))
}

async function resetDemo() {
  if (!draft.value) return
  if (!window.confirm(t('studio.confirm.reset'))) return
  const username = draft.value.username
  const name = draft.value.name
  ready.value = false
  clearDraft(username)

  const fresh = normalize(createBlankProfile(username, name || username))
  try {
    const saved = await publishProfile(deepClone(fresh))
    draft.value = saved
    saveDraft(saved)
    showToast(t('studio.toast.resetSynced'))
  } catch {
    draft.value = fresh
    saveDraft(fresh)
    showToast(t('studio.toast.resetLocal'))
  }

  savedAt.value = ''
  saveState.value = 'idle'
  await nextTick()
  ready.value = true
  sendProfile()
}

async function onLogout() {
  if (!window.confirm(t('studio.confirm.logout'))) return
  await logout()
  await navigateTo('/login', { replace: true })
}
</script>

<template>
  <ClientOnly>
    <div v-if="draft" class="studio">
      <header class="studio-top">
        <div class="top-left">
          <a class="studio-logo" href="/">
            <span class="logo-mark"><i /><i /><i /></span>
            <span class="logo-name">Person<em>Hub</em></span>
          </a>
          <span class="studio-badge">STUDIO</span>
          <span class="doc-name">{{ draft.name || t('studio.namePlaceholder') }}</span>
        </div>

        <div class="top-right">
          <SiteLocaleSwitcher />
          <div class="account-chip">
            <a class="account-mail" href="/account" :title="authUser?.email">
              {{ authUser?.email || t('studio.accountSettings') }}
            </a>
            <button type="button" class="account-quit" @click="onLogout">{{ t('studio.logout') }}</button>
          </div>
          <span class="save-state" :class="saveState">
            <i class="save-dot" />
            {{ saveText }}
          </span>
          <a class="btn btn-ghost btn-sm view-link" :href="`/u/${draft.username}`" target="_blank">
            {{ t('studio.view') }}
          </a>
          <button
            type="button"
            class="btn btn-accent btn-sm"
            :disabled="publishing"
            @click="publish"
          >
            {{ publishing ? t('studio.publishing') : t('studio.publish') }}
          </button>
        </div>
      </header>

      <div class="studio-body">
        <aside class="sidebar">
          <div class="sidebar-tabs">
            <button
              v-for="item in tabs"
              :key="item.key"
              type="button"
              :class="{ 'is-active': tab === item.key }"
              @click="tab = item.key"
            >
              {{ item.label }}
            </button>
          </div>

          <div class="sidebar-scroll">
            <template v-if="tab === 'content'">
              <StudioBlockList
                :profile="draft"
                :selected="selectedBlock"
                @select="selectedBlock = $event"
                @toggle="toggleBlock"
                @reorder="reorder"
              />
              <div class="sidebar-divider">
                <span>{{ t('studio.divideLabel', { label: editorLabel }) }}</span>
              </div>
              <div class="editor-wrap">
                <StudioHeroEditor v-if="selectedBlock === 'hero'" :profile="draft" />
                <StudioAboutEditor v-else-if="selectedBlock === 'about'" :profile="draft" />
                <StudioShowcaseEditor
                  v-else-if="selectedBlock === 'experience'"
                  :profile="draft"
                  kind="experience"
                />
                <StudioShowcaseEditor
                  v-else-if="selectedBlock === 'works'"
                  :profile="draft"
                  kind="works"
                />
                <StudioLinksEditor v-else-if="selectedBlock === 'links'" :profile="draft" />
                <StudioInterestsEditor v-else-if="selectedBlock === 'interests'" :profile="draft" />
                <StudioContactEditor v-else-if="selectedBlock === 'contact'" :profile="draft" />
              </div>
            </template>

            <StudioThemeEditor v-else-if="tab === 'theme'" :profile="draft" />

            <StudioMotionEditor v-else-if="tab === 'motion'" :profile="draft" />

            <StudioSettingsEditor
              v-else
              :profile="draft"
              :saved-at="savedAt"
              @export="exportJson"
              @reset="resetDemo"
              @notify="showToast"
            />
          </div>

          <div class="sidebar-foot">
            <span>{{ t('studio.draftFoot') }}</span>
          </div>
        </aside>

        <section class="preview-area">
          <div class="preview-toolbar">
            <div class="url-bar">
              <span class="lock" />
              <span class="url-text">personhub.site/u/{{ draft.username || t('studio.preview.placeholder') }}</span>
            </div>
            <div class="seg device-seg">
              <button
                v-for="item in devices"
                :key="item.key"
                type="button"
                :class="{ 'is-active': device === item.key }"
                @click="device = item.key"
              >
                {{ item.label }}
              </button>
            </div>
            <a class="open-link" :href="`/u/${draft.username}`" target="_blank">{{ t('studio.preview.open') }}</a>
          </div>

          <div class="preview-stage">
            <div class="device-frame" :class="`is-${device}`" :style="{ width: deviceWidth }">
              <iframe
                ref="iframeRef"
                :title="t('studio.preview.title')"
                src="/u/preview?preview=1"
                @load="onIframeLoad"
              />
            </div>
          </div>
        </section>
      </div>

      <Transition name="toast">
        <div v-if="toast" class="toast is-show">{{ toast }}</div>
      </Transition>
    </div>

    <template #fallback>
      <div class="studio-loading">
        <span class="loading-mark" />
        {{ t('studio.loading') }}
      </div>
    </template>
  </ClientOnly>
</template>

<style scoped>
.studio {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  background: var(--paper-2);
  overflow: hidden;
}

/* ---------- top bar ---------- */
.studio-top {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 58px;
  padding: 0 16px;
  background: var(--paper);
  border-bottom: 1px solid var(--line);
}

.top-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.studio-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.logo-mark {
  position: relative;
  display: block;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: var(--ink);
}

.logo-mark i {
  position: absolute;
  display: block;
  border-radius: 2px;
}

.logo-mark i:nth-child(1) {
  top: 6px;
  left: 6px;
  width: 9px;
  height: 5px;
  background: var(--paper);
}

.logo-mark i:nth-child(2) {
  top: 14px;
  left: 6px;
  width: 4px;
  height: 5px;
  background: #8b8274;
}

.logo-mark i:nth-child(3) {
  top: 14px;
  left: 13px;
  width: 7px;
  height: 5px;
  background: var(--accent);
}

.logo-name {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.logo-name em {
  font-style: normal;
  color: var(--accent);
}

.studio-badge {
  padding: 2px 7px;
  border-radius: 5px;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.14em;
}

.doc-name {
  margin-left: 6px;
  padding-left: 14px;
  border-left: 1px solid var(--line);
  font-size: 12.5px;
  color: var(--ink-soft);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.top-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.account-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 4px 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: #fff;
}

.account-mail {
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11.5px;
  color: var(--ink-soft);
}

.account-mail:hover {
  color: var(--accent);
}

.account-quit {
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 11px;
  color: var(--ink-faint);
}

.account-quit:hover {
  background: var(--paper-2);
  color: var(--ink);
}

.save-state {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-faint);
  white-space: nowrap;
}

.save-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ink-faint);
}

.save-state.saving .save-dot {
  background: #d9a13b;
  animation: pulse 1s ease-in-out infinite;
}

.save-state.saved .save-dot {
  background: var(--green);
}

@keyframes pulse {
  50% {
    opacity: 0.35;
  }
}

/* ---------- body ---------- */
.studio-body {
  flex: 1;
  display: flex;
  min-height: 0;
}

.sidebar {
  flex: none;
  display: flex;
  flex-direction: column;
  width: 400px;
  background: #fbf8f1;
  border-right: 1px solid var(--line);
  min-height: 0;
}

.sidebar-tabs {
  flex: none;
  display: flex;
  gap: 3px;
  padding: 10px 12px 0;
  border-bottom: 1px solid var(--line);
}

.sidebar-tabs button {
  position: relative;
  padding: 9px 14px 11px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-faint);
  border-radius: 8px 8px 0 0;
}

.sidebar-tabs button.is-active {
  color: var(--ink);
  background: #fff;
  border: 1px solid var(--line);
  border-bottom-color: #fff;
  margin-bottom: -1px;
}

.sidebar-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 14px 14px 28px;
  scrollbar-width: thin;
}

.sidebar-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 18px 0 14px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ink-faint);
  text-transform: uppercase;
}

.sidebar-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--line);
}

.editor-wrap {
  padding-bottom: 10px;
}

.sidebar-foot {
  flex: none;
  padding: 10px 16px;
  border-top: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: 0.03em;
  color: var(--ink-faint);
  text-align: center;
}

/* ---------- preview ---------- */
.preview-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.preview-toolbar {
  flex: none;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 9px 16px;
  background: var(--paper);
  border-bottom: 1px solid var(--line);
}

.url-bar {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--paper-2);
  border: 1px solid var(--line);
}

.lock {
  width: 7px;
  height: 9px;
  border: 1.5px solid var(--green);
  border-radius: 2px;
  position: relative;
}

.lock::before {
  content: '';
  position: absolute;
  left: 1px;
  top: -4px;
  width: 5px;
  height: 5px;
  border: 1.5px solid var(--green);
  border-bottom: none;
  border-radius: 3px 3px 0 0;
}

.url-text {
  font-family: var(--mono);
  font-size: 10.5px;
  color: var(--ink-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.device-seg {
  flex: none;
}

.open-link {
  flex: none;
  font-size: 11px;
  color: var(--ink-soft);
  white-space: nowrap;
}

.open-link:hover {
  color: var(--accent);
}

.preview-stage {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: flex;
  justify-content: center;
  padding: 18px;
  background-color: #e9e2d5;
  background-image: radial-gradient(rgba(27, 23, 18, 0.13) 1px, transparent 1px);
  background-size: 17px 17px;
}

.device-frame {
  height: 100%;
  max-width: 100%;
  flex: none;
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 26px 70px -34px rgba(27, 23, 18, 0.6), 0 0 0 1px rgba(27, 23, 18, 0.08);
  transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.device-frame.is-mobile {
  border-radius: 26px;
  box-shadow: 0 30px 80px -30px rgba(27, 23, 18, 0.7), 0 0 0 6px #1c1916,
    0 0 0 7px rgba(255, 255, 255, 0.15);
}

.device-frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: none;
}

/* ---------- toast ---------- */
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.24s ease, transform 0.24s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 14px);
}

/* ---------- loading ---------- */
.studio-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 100vh;
  background: var(--paper);
  font-family: var(--mono);
  font-size: 12px;
  color: var(--ink-faint);
}

.loading-mark {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid var(--line-strong);
  border-top-color: var(--accent);
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ---------- responsive ---------- */
@media (max-width: 1080px) {
  .doc-name {
    display: none;
  }
  .sidebar {
    width: 360px;
  }
  .account-mail {
    max-width: 110px;
  }
}

@media (max-width: 860px) {
  .studio-body {
    flex-direction: column;
  }
  .sidebar {
    width: 100%;
    height: 56%;
    border-right: none;
    border-bottom: 1px solid var(--line);
  }
  .preview-area {
    height: 44%;
  }
  .save-state {
    display: none;
  }
}

@media (max-width: 560px) {
  .view-link {
    display: none;
  }
  .account-chip {
    display: none;
  }
  .studio-top {
    height: 54px;
    padding: 0 10px;
  }
  .sidebar {
    height: 60%;
  }
  .preview-area {
    height: 40%;
  }
  .open-link {
    display: none;
  }
}
</style>
