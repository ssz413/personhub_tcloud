<script setup lang="ts">
import type { Profile } from '~/types/profile'

const props = defineProps<{ profile: Profile; savedAt: string }>()
const emit = defineEmits<{ (e: 'reset'): void; (e: 'export'): void }>()

const profile = props.profile

function toggleBranding() {
  profile.removeBranding = !profile.removeBranding
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>基础设置</h3>
      <span class="counter">v1 · 云端存储</span>
    </div>
    <p class="editor-tip">子域名决定你主页的链接。SEO 信息会自动写入页面标题与 Meta 描述。</p>

    <div class="field">
      <label>主页地址 <span class="field-hint">与登录账号绑定</span></label>
      <div class="url-field readonly">
        <span>personhub.site/u/</span>
        <strong>{{ profile.username }}</strong>
      </div>
      <p class="field-hint">用户名在注册时确定，不能在此修改。</p>
    </div>

    <div class="field">
      <label>
        SEO 标题
        <span class="field-hint">{{ profile.seo.title.length }}/60</span>
      </label>
      <input v-model="profile.seo.title" class="input" maxlength="60" placeholder="姓名 · 身份" />
    </div>

    <div class="field">
      <label>
        SEO 描述
        <span class="field-hint">{{ profile.seo.description.length }}/160</span>
      </label>
      <textarea
        v-model="profile.seo.description"
        class="textarea"
        rows="3"
        maxlength="160"
        placeholder="用一两句话描述你的主页，方便搜索引擎与分享卡片展示。"
      />
    </div>

    <div class="field">
      <label>品牌标识</label>
      <div class="toggle-row">
        <span class="toggle-label">去除底部「由 PersonHub 创建」</span>
        <button
          type="button"
          class="toggle"
          :class="{ 'is-on': profile.removeBranding }"
          aria-label="切换品牌标识"
          @click="toggleBranding"
        />
      </div>
    </div>

    <div class="field">
      <label>数据管理</label>
      <div class="data-actions">
        <button type="button" class="btn btn-ghost btn-sm" @click="emit('export')">导出 JSON</button>
        <button type="button" class="btn btn-ghost btn-sm danger" @click="emit('reset')">
          重置示例数据
        </button>
      </div>
      <p class="field-hint saved-line">
        {{
          savedAt
            ? `草稿自动保存在本地 · 最近保存 ${savedAt}`
            : '草稿自动保存在本地，点击发布后写入云端'
        }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.url-field.readonly {
  background: var(--paper-2);
}

.url-field.readonly strong {
  flex: 1;
  min-width: 0;
  padding: 10px 12px 10px 2px;
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.data-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.danger {
  color: var(--accent);
  border-color: rgba(228, 87, 46, 0.35);
}

.danger:hover {
  border-color: var(--accent);
  background: rgba(228, 87, 46, 0.05);
}

.saved-line {
  margin-top: 10px;
  line-height: 1.7;
}
</style>
