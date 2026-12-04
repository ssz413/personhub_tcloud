<script setup lang="ts">
import type { Profile } from '~/types/profile'
import { mockProfiles, recommendedUsernames } from '~/data/mockProfiles'

const { fetchRecommendedProfiles } = useProfiles()
const { user, ensureSession } = useAuth()

const fallbackProfiles = recommendedUsernames
  .map((name) => mockProfiles[name])
  .filter((profile): profile is Profile => Boolean(profile))

const { data: recommended, refresh } = await useAsyncData<Profile[]>(
  'recommended-profiles',
  () => fetchRecommendedProfiles(),
  { default: () => fallbackProfiles }
)

const profiles = computed<Profile[]>(() =>
  recommended.value?.length ? recommended.value : fallbackProfiles
)

onMounted(() => {
  refresh()
  ensureSession()
})

const audiences = ['创作者 / KOL', '个体商店', '企业团队', '职场人', '学生', '自由职业者', '摄影师', '独立开发者']
const philosophy = [
  {
    num: '01',
    title: '策展，而非发布',
    desc: '核心动作是「选择展示什么、如何排列」，而不是被算法推着持续生产内容。每个区块，都是一件展品。'
  },
  {
    num: '02',
    title: '单页叙事，而非多页跳转',
    desc: '访客只需要滚动一次，就能完成「认识一个人」的叙事体验。桌面锚点导航，移动端悬浮目录。'
  },
  {
    num: '03',
    title: '零社交压力',
    desc: '不显示粉丝数、访客数、在线状态，也没有即时通讯。只保留邮件、预约这类低压力联系方式。'
  },
  {
    num: '04',
    title: '用户即业主',
    desc: '布局、色彩、字体、模块顺序，100% 由你定义。平台只提供画布和工具，不干预内容呈现。'
  }
]
const features = [
  {
    span: 'wide',
    tag: 'STUDIO',
    title: '所见即所得的工作台',
    desc: '左侧编辑、右侧实时预览。一键切换桌面、平板、手机视图，改动自动保存，不怕丢失。',
    visual: 'studio'
  },
  {
    span: 'wide',
    tag: 'BLOCKS',
    title: '7 个可自由组合的区块',
    desc: '首屏、关于我、职业履历、作品项目、链接聚合、兴趣标签、联系我。像搭积木一样组合。',
    visual: 'blocks'
  },
  {
    span: 'wide',
    tag: 'THEMES',
    title: '5 套精选主题',
    desc: '从暖白编辑到深夜霓虹。主色、辅色、文字色、背景色，以及字体与密度都可调整。',
    visual: 'themes'
  },
  {
    span: 'wide',
    tag: 'LAYOUT',
    title: '拖拽即可排序',
    desc: '哪个区块先出现、哪个暂时隐藏，由你决定。访客看到的是你精心编排后的叙事顺序。',
    visual: 'drag'
  },
  {
    span: 'wide',
    tag: 'AI',
    title: 'AI 助手，帮你提炼标签',
    desc: '根据你的内容生成兴趣标签建议，帮你更快找到表达自己的关键词，也可以随时手动修改。',
    visual: 'ai'
  },
  {
    span: 'wide',
    tag: 'PUBLISH',
    title: '一个链接，随处分享',
    desc: '自动生成 SEO 标题与描述，支持 PWA 添加到主屏幕。发布后即可把链接放进任何平台。',
    visual: 'publish'
  }
]
</script>

<template>
  <div class="landing">
    <header class="site-header">
      <div class="container header-inner">
        <a class="logo" href="/">
          <span class="logo-mark">
            <i />
            <i />
            <i />
          </span>
          <span class="logo-text">Person<em>Hub</em></span>
        </a>
        <nav class="header-nav">
          <a href="#philosophy">产品理念</a>
          <a href="#features">功能</a>
          <a href="#explore">推荐主页</a>
        </nav>
        <div class="header-actions">
          <template v-if="user">
            <a class="header-login" href="/account">{{ user.email }}</a>
            <a class="btn btn-primary btn-sm" href="/studio">进入 Studio</a>
          </template>
          <template v-else>
            <a class="header-login" href="/login">登录</a>
            <a class="btn btn-primary btn-sm" href="/register">免费注册</a>
          </template>
        </div>
      </div>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="hero-glow" />
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">以个体为中心的内容聚合平台</p>
          <h1>
            一个链接，<br />
            <span class="highlight">展示全部的你。</span>
          </h1>
          <p class="hero-desc">
            像搭积木一样搭建个人主页，把职业履历、作品项目、社交媒体、兴趣标签和联系方式聚合到一个由你定义的入口。
          </p>
          <div class="hero-actions">
            <a class="btn btn-accent" :href="user ? '/studio' : '/register'">
              {{ user ? '继续搭建我的主页' : '免费注册，搭建我的主页' }}
            </a>
            <a class="btn btn-ghost" href="#explore">看看别人怎么展示</a>
          </div>
          <div class="hero-stats">
            <div><strong>7</strong><span>可组合展示区块</span></div>
            <div><strong>5</strong><span>精选主题模板</span></div>
            <div><strong>1</strong><span>页面讲完你的故事</span></div>
          </div>
        </div>

        <div class="hero-visual" aria-hidden="true">
          <div class="profile-card card-back" />
          <div class="profile-card card-main">
            <div class="card-cover">
              <span class="card-badge">推荐主页</span>
            </div>
            <div class="card-body">
              <div class="card-avatar">林知</div>
              <p class="card-name">林知夏</p>
              <p class="card-role">独立品牌设计师 · 上海</p>
              <p class="card-tagline">用设计把复杂的事讲简单，把普通的日子讲动人。</p>
              <div class="card-tags">
                <span>品牌叙事</span>
                <span>字体设计</span>
                <span>城市漫游</span>
              </div>
              <div class="card-foot">
                <span class="dot" />
                <span>personhub.site/linzhi</span>
              </div>
            </div>
          </div>
          <div class="float-chip chip-a">履历</div>
          <div class="float-chip chip-b">作品</div>
          <div class="float-chip chip-c">兴趣</div>
        </div>
      </div>

      <div class="audience-strip">
        <div class="audience-track">
          <template v-for="round in 2" :key="round">
            <span v-for="item in audiences" :key="`${round}-${item}`" class="audience-item">
              {{ item }}
              <i>·</i>
            </span>
          </template>
        </div>
      </div>
    </section>

    <!-- 设计哲学 -->
    <section id="philosophy" class="section philosophy">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">设计哲学</p>
            <h2>不是又一个<br />社交网络。</h2>
          </div>
          <p>
            我们想做的，是一个「呈现我」的地方，而不是「连接人」的地方。没有 Feed 流，没有社交比较，只有你和你选择展示的东西。
          </p>
        </div>
        <div class="philosophy-grid">
          <article v-for="item in philosophy" :key="item.num" class="philosophy-card">
            <span class="philosophy-num">{{ item.num }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <span class="philosophy-line" />
          </article>
        </div>
      </div>
    </section>

    <!-- 功能 -->
    <section id="features" class="section features">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">核心功能</p>
            <h2>画布与工具，<br />其余交给你。</h2>
          </div>
          <p>从第一块积木到最后一次发布，Studio 帮你把「我是谁」变成可以被浏览、被记住的一页。</p>
        </div>

        <div class="feature-grid">
          <article v-for="feature in features" :key="feature.title" class="feature-card" :class="feature.span">
            <span class="feature-tag">{{ feature.tag }}</span>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.desc }}</p>

            <div v-if="feature.visual === 'studio'" class="visual visual-studio">
              <div class="mini-editor">
                <div class="mini-row"><span class="grip">⋮⋮</span>首屏 Hero<span class="mini-eye">显示</span></div>
                <div class="mini-row is-active"><span class="grip">⋮⋮</span>关于我<span class="mini-eye">编辑中</span></div>
                <div class="mini-row"><span class="grip">⋮⋮</span>作品项目<span class="mini-eye">显示</span></div>
                <div class="mini-row"><span class="grip">⋮⋮</span>兴趣标签<span class="mini-eye">隐藏</span></div>
              </div>
              <div class="mini-preview">
                <span class="mini-avatar" />
                <span class="mini-line w60" />
                <span class="mini-line w40" />
                <span class="mini-block" />
              </div>
            </div>

            <div v-else-if="feature.visual === 'blocks'" class="visual visual-blocks">
              <span v-for="block in ['Hero', '关于我', '履历', '作品', '链接', '兴趣', '联系']" :key="block">
                {{ block }}
              </span>
            </div>

            <div v-else-if="feature.visual === 'themes'" class="visual visual-themes">
              <span class="theme-swatch" style="background: #f7f3ea; color: #1b1712">暖白编辑</span>
              <span class="theme-swatch" style="background: #101216; color: #d9ff57">深夜霓虹</span>
              <span class="theme-swatch" style="background: #f1f7fb; color: #1f5fbf">海盐蓝</span>
              <span class="theme-swatch" style="background: #f4f2e9; color: #2f6b46">森林绿</span>
              <span class="theme-swatch" style="background: #fdf4f2; color: #a83b52">玫瑰裸粉</span>
            </div>

            <div v-else-if="feature.visual === 'drag'" class="visual visual-drag">
              <div class="drag-row"><span class="grip">⠿</span>职业履历</div>
              <div class="drag-row is-lifted"><span class="grip">⠿</span>作品 / 项目</div>
              <div class="drag-row"><span class="grip">⠿</span>链接聚合</div>
            </div>

            <div v-else-if="feature.visual === 'ai'" class="visual visual-ai">
              <span class="ai-tag" style="--t: #e4572e">品牌叙事</span>
              <span class="ai-tag" style="--t: #2f6f5e">字体设计</span>
              <span class="ai-tag" style="--t: #4f7fbe">城市漫游</span>
              <span class="ai-tag ghost">+ 生成更多</span>
            </div>

            <div v-else-if="feature.visual === 'publish'" class="visual visual-publish">
              <div class="url-bar"><span class="dot" />personhub.site/linzhi<span class="copy">复制</span></div>
              <p class="seo-line"><strong>标题</strong> 林知夏 · 独立品牌设计师</p>
              <p class="seo-line"><strong>描述</strong> 用设计把复杂的事讲简单。</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 推荐主页 -->
    <section id="explore" class="section explore">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">推荐主页</p>
            <h2>看看他们<br />怎么展示自己。</h2>
          </div>
          <p>四个真实的示例主页，覆盖设计师、开发者、摄影师与产品经理。点击任意一张，预览完整的单页叙事。</p>
        </div>

        <div class="profile-grid">
          <a
            v-for="profile in profiles"
            :key="profile.username"
            class="profile-tile"
            :href="`/u/${profile.username}`"
          >
            <div class="tile-cover" :style="{ backgroundImage: profile.coverGradient }">
              <span class="tile-initial">{{ initials(profile.name) }}</span>
              <span class="tile-theme" :style="{ background: profile.theme.primary }" />
            </div>
            <div class="tile-body">
              <div class="tile-head">
                <span class="tile-avatar" :style="{ background: profile.avatarGradient }">
                  {{ initials(profile.name) }}
                </span>
                <div>
                  <strong>{{ profile.name }}</strong>
                  <small>{{ profile.subtitle }}</small>
                </div>
              </div>
              <p class="tile-tagline">{{ profile.tagline }}</p>
              <div class="tile-tags">
                <span v-for="tag in profile.interests.slice(0, 3)" :key="tag.id">{{ tag.name }}</span>
              </div>
              <div class="tile-foot">
                <span class="tile-url">/u/{{ profile.username }}</span>
                <span class="tile-more">查看主页 →</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section cta-section">
      <div class="container">
        <div class="cta-band">
          <div class="cta-blocks" aria-hidden="true">
            <i /><i /><i />
          </div>
          <p class="cta-eyebrow">YOUR OWN PAGES</p>
          <h2>像搭积木一样，<br />搭出你的个人主页。</h2>
          <p class="cta-desc">不需要写代码，不需要设计基础。选一个主题，填上你的故事，然后发布。</p>
          <a class="btn btn-accent" :href="user ? '/studio' : '/register'">
            {{ user ? '进入 Studio' : '免费注册，开始搭建' }}
          </a>
          <p class="cta-note">邮箱注册 · 一个账号管理你的主页与密码 · 内容由 PersonHub 云端托管</p>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <a class="logo" href="/">
            <span class="logo-mark"><i /><i /><i /></span>
            <span class="logo-text">Person<em>Hub</em></span>
          </a>
          <p>一个链接，展示全部的你。<br />以个体为中心的内容聚合与形象呈现平台。</p>
        </div>
        <div class="footer-col">
          <strong>产品</strong>
          <a href="/studio">Studio 工作台</a>
          <a href="#features">功能一览</a>
          <a href="#explore">示例主页</a>
        </div>
        <div class="footer-col">
          <strong>理念</strong>
          <a href="#philosophy">策展而非发布</a>
          <a href="#philosophy">单页叙事</a>
          <a href="#philosophy">零社交压力</a>
        </div>
        <div class="footer-col">
          <strong>联系</strong>
          <a href="mailto:hello@personhub.example">反馈与建议</a>
          <a href="#explore">看看示例</a>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© {{ new Date().getFullYear() }} PersonHub · 保留所有权利</span>
        <span>Built for makers, not for algorithms.</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.landing {
  min-height: 100vh;
  background: var(--paper);
  overflow-x: hidden;
}

/* ---------- header ---------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(246, 242, 233, 0.82);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--line);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 28px;
  height: 68px;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.logo-mark {
  position: relative;
  display: block;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--ink);
  padding: 6px;
}

.logo-mark i {
  position: absolute;
  display: block;
  border-radius: 2px;
}

.logo-mark i:nth-child(1) {
  top: 7px;
  left: 7px;
  width: 10px;
  height: 6px;
  background: var(--paper);
}

.logo-mark i:nth-child(2) {
  top: 16px;
  left: 7px;
  width: 5px;
  height: 6px;
  background: #8b8274;
}

.logo-mark i:nth-child(3) {
  top: 16px;
  left: 15px;
  width: 8px;
  height: 6px;
  background: var(--accent);
}

.logo-text {
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.logo-text em {
  font-style: normal;
  color: var(--accent);
}

.header-nav {
  display: flex;
  gap: 4px;
  margin-left: 12px;
}

.header-nav a {
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 13px;
  color: var(--ink-soft);
  transition: color 0.16s ease, background 0.16s ease;
}

.header-nav a:hover {
  color: var(--ink);
  background: rgba(27, 23, 18, 0.05);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-left: auto;
}

.header-login {
  font-size: 13px;
  color: var(--ink-soft);
}

.header-login:hover {
  color: var(--ink);
}

/* ---------- hero ---------- */
.hero {
  position: relative;
  padding: clamp(48px, 8vw, 88px) 0 0;
  overflow: hidden;
}

.hero-glow {
  position: absolute;
  top: 8%;
  right: -8%;
  width: 620px;
  height: 620px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(228, 87, 46, 0.18), rgba(228, 87, 46, 0) 66%);
  pointer-events: none;
  filter: blur(10px);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero h1 {
  margin: 18px 0 0;
  font-family: var(--serif);
  font-size: clamp(46px, 6.4vw, 86px);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.035em;
}

.hero h1 .highlight {
  position: relative;
  background: linear-gradient(180deg, transparent 66%, rgba(228, 87, 46, 0.22) 66%);
}

.hero-desc {
  max-width: 520px;
  margin: 26px 0 0;
  font-size: clamp(15px, 1.5vw, 17px);
  line-height: 1.9;
  color: var(--ink-soft);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.hero-stats {
  display: flex;
  gap: clamp(20px, 4vw, 48px);
  margin-top: 48px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}

.hero-stats div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.hero-stats strong {
  font-family: var(--serif);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.1;
}

.hero-stats span {
  font-size: 11.5px;
  letter-spacing: 0.02em;
  color: var(--ink-faint);
}

/* hero card visual */
.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
  padding: 30px 0;
}

.profile-card {
  width: min(360px, 100%);
  border-radius: 24px;
  background: var(--card);
  border: 1px solid var(--line);
  box-shadow: 0 40px 90px -50px rgba(27, 23, 18, 0.55);
  overflow: hidden;
}

.card-main {
  position: relative;
  z-index: 2;
  transform: rotate(1.6deg);
}

.card-back {
  position: absolute;
  top: 8%;
  left: 50%;
  z-index: 1;
  height: 82%;
  transform: translateX(-42%) rotate(-5deg);
  background: #ece4d4;
  border-color: transparent;
}

.card-cover {
  position: relative;
  height: 132px;
  background: linear-gradient(140deg, #f0c9a6 0%, #df9a6d 42%, #9c4c38 100%);
}

.card-cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.22) 0.5px, transparent 0.6px);
  background-size: 5px 5px;
  opacity: 0.6;
}

.card-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 1;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  font-size: 10px;
  font-weight: 600;
  color: #3c2a20;
  letter-spacing: 0.04em;
}

.card-body {
  position: relative;
  padding: 0 22px 20px;
}

.card-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 62px;
  height: 62px;
  margin-top: -31px;
  border-radius: 50%;
  border: 3px solid var(--card);
  background: linear-gradient(135deg, #e7c7d8, #b77697 55%, #6b3550);
  color: #fff;
  font-family: var(--serif);
  font-size: 17px;
  font-weight: 600;
  box-shadow: var(--shadow-sm);
}

.card-name {
  margin: 12px 0 2px;
  font-family: var(--serif);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.2;
}

.card-role {
  margin: 0;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--ink-faint);
  text-transform: uppercase;
}

.card-tagline {
  margin: 14px 0 0;
  font-size: 13px;
  line-height: 1.75;
  color: var(--ink-soft);
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}

.card-tags span {
  padding: 3px 9px;
  border-radius: 999px;
  background: #f3ede1;
  font-size: 10.5px;
  color: #5c5447;
}

.card-foot {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 18px;
  padding-top: 13px;
  border-top: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-faint);
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--green);
}

.float-chip {
  position: absolute;
  z-index: 3;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(255, 253, 248, 0.92);
  border: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--ink-soft);
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(8px);
  animation: floatY 6s ease-in-out infinite;
}

.chip-a {
  top: 14%;
  left: 0;
}

.chip-b {
  top: 48%;
  right: -4%;
  animation-delay: 1.2s;
}

.chip-c {
  bottom: 16%;
  left: 4%;
  animation-delay: 2.2s;
}

@keyframes floatY {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}

/* audience strip */
.audience-strip {
  margin-top: clamp(48px, 7vw, 80px);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  overflow: hidden;
  background: rgba(255, 253, 248, 0.5);
}

.audience-track {
  display: flex;
  width: max-content;
  padding: 13px 0;
  animation: ticker 36s linear infinite;
}

.audience-strip:hover .audience-track {
  animation-play-state: paused;
}

.audience-item {
  display: inline-flex;
  align-items: center;
  gap: 26px;
  padding: 0 26px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-faint);
  white-space: nowrap;
}

.audience-item i {
  font-style: normal;
  color: var(--accent);
}

@keyframes ticker {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

/* ---------- sections ---------- */
.section {
  padding: clamp(64px, 10vw, 120px) 0;
  scroll-margin-top: 78px;
}

.philosophy {
  background: var(--paper);
}

.philosophy-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.philosophy-card {
  position: relative;
  padding: clamp(24px, 3.4vw, 38px);
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--card);
  overflow: hidden;
  transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
}

.philosophy-card:hover {
  transform: translateY(-4px);
  border-color: rgba(228, 87, 46, 0.4);
  box-shadow: var(--shadow);
}

.philosophy-num {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  color: var(--accent);
}

.philosophy-card h3 {
  margin: 18px 0 10px;
  font-family: var(--serif);
  font-size: clamp(21px, 2.4vw, 27px);
  font-weight: 600;
  line-height: 1.3;
}

.philosophy-card p {
  margin: 0;
  max-width: 460px;
  font-size: 14px;
  line-height: 1.85;
  color: var(--ink-soft);
}

.philosophy-line {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0;
  height: 3px;
  background: var(--accent);
  transition: width 0.4s ease;
}

.philosophy-card:hover .philosophy-line {
  width: 100%;
}

/* ---------- features ---------- */
.features {
  background: var(--paper-2);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.feature-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.feature-card {
  display: flex;
  flex-direction: column;
  padding: clamp(22px, 3vw, 32px);
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--card);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.feature-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow);
}

.feature-tag {
  align-self: flex-start;
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.16em;
}

.feature-card h3 {
  margin: 16px 0 8px;
  font-family: var(--serif);
  font-size: clamp(20px, 2.2vw, 25px);
  font-weight: 600;
  line-height: 1.3;
}

.feature-card > p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--ink-soft);
}

.visual {
  margin-top: 24px;
  padding: 16px;
  border-radius: 14px;
  background: var(--paper);
  border: 1px solid var(--line);
}

.visual-studio {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 10px;
}

.mini-editor {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.mini-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 7px;
  background: #fff;
  border: 1px solid var(--line);
  font-size: 10.5px;
  color: var(--ink-soft);
}

.mini-row.is-active {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(228, 87, 46, 0.12);
}

.grip {
  color: var(--ink-faint);
  font-size: 10px;
  letter-spacing: -1px;
}

.mini-eye {
  margin-left: auto;
  font-size: 9px;
  color: var(--ink-faint);
}

.mini-row.is-active .mini-eye {
  color: var(--accent);
}

.mini-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 8px;
  border-radius: 9px;
  background: linear-gradient(160deg, #f0c9a6, #c9795a);
}

.mini-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
}

.mini-line {
  height: 4px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.8);
}

.mini-line.w60 {
  width: 60%;
}

.mini-line.w40 {
  width: 40%;
  opacity: 0.7;
}

.mini-block {
  width: 100%;
  height: 34px;
  margin-top: 6px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.5);
}

.visual-blocks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.visual-blocks span {
  padding: 5px 11px;
  border-radius: 999px;
  background: #fff;
  border: 1px solid var(--line);
  font-size: 11px;
  color: var(--ink-soft);
}

.visual-themes {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.theme-swatch {
  padding: 9px 13px;
  border-radius: 9px;
  font-size: 10.5px;
  font-weight: 600;
  border: 1px solid var(--line);
}

.visual-drag {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.drag-row {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 11px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid var(--line);
  font-size: 11px;
  color: var(--ink-soft);
}

.drag-row.is-lifted {
  border-color: var(--accent);
  background: #fff7f3;
  box-shadow: 0 8px 18px -10px rgba(228, 87, 46, 0.7);
  transform: translateX(8px) rotate(-1deg);
}

.visual-ai {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.ai-tag {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--t) 40%, transparent);
  background: color-mix(in srgb, var(--t) 12%, transparent);
  color: var(--t);
  font-size: 11px;
  font-weight: 600;
}

.ai-tag.ghost {
  --t: var(--ink-faint);
  border-style: dashed;
}

.visual-publish {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.url-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 11px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 10.5px;
  color: var(--ink-soft);
}

.url-bar .copy {
  margin-left: auto;
  padding: 3px 8px;
  border-radius: 5px;
  background: var(--ink);
  color: var(--paper);
  font-size: 9px;
}

.seo-line {
  margin: 0;
  font-size: 10.5px;
  color: var(--ink-faint);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.seo-line strong {
  display: inline-block;
  min-width: 30px;
  color: var(--ink-soft);
}

/* ---------- explore ---------- */
.explore {
  background: var(--paper);
}

.profile-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.profile-tile {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--card);
  overflow: hidden;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease;
}

.profile-tile:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow);
}

.tile-cover {
  position: relative;
  height: 120px;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tile-cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.3));
}

.tile-initial {
  position: relative;
  z-index: 1;
  font-family: var(--serif);
  font-size: 34px;
  color: rgba(255, 255, 255, 0.9);
  letter-spacing: 0.04em;
}

.tile-theme {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 1;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.75);
}

.tile-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 0 18px 18px;
}

.tile-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: -20px;
}

.tile-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 2px solid var(--card);
  color: #fff;
  font-family: var(--serif);
  font-size: 13px;
  font-weight: 600;
  flex: none;
}

.tile-head strong {
  display: block;
  font-size: 15px;
  line-height: 1.3;
}

.tile-head small {
  display: block;
  font-size: 10.5px;
  color: var(--ink-faint);
}

.tile-tagline {
  margin: 14px 0 0;
  font-size: 12px;
  line-height: 1.75;
  color: var(--ink-soft);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tile-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 12px;
}

.tile-tags span {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--paper-2);
  font-size: 10px;
  color: var(--ink-faint);
}

.tile-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--line);
  font-size: 10.5px;
}

.tile-url {
  font-family: var(--mono);
  color: var(--ink-faint);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tile-more {
  flex: none;
  font-weight: 600;
  color: var(--accent);
}

/* ---------- CTA ---------- */
.cta-section {
  padding-top: 0;
  padding-bottom: clamp(64px, 9vw, 110px);
}

.cta-band {
  position: relative;
  overflow: hidden;
  padding: clamp(44px, 8vw, 88px) clamp(24px, 6vw, 80px);
  border-radius: 32px;
  background: var(--ink);
  color: var(--paper);
  text-align: center;
}

.cta-blocks {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.cta-blocks i {
  position: absolute;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.cta-blocks i:nth-child(1) {
  width: 200px;
  height: 130px;
  top: -40px;
  left: -40px;
  transform: rotate(-12deg);
}

.cta-blocks i:nth-child(2) {
  width: 150px;
  height: 150px;
  bottom: -60px;
  right: 8%;
  transform: rotate(14deg);
  background: rgba(228, 87, 46, 0.14);
}

.cta-blocks i:nth-child(3) {
  width: 90px;
  height: 90px;
  top: 18%;
  right: 12%;
  transform: rotate(22deg);
}

.cta-eyebrow {
  margin: 0 0 18px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.24em;
  color: rgba(246, 242, 233, 0.55);
}

.cta-band h2 {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(32px, 5.2vw, 62px);
  font-weight: 600;
  line-height: 1.14;
  letter-spacing: -0.02em;
}

.cta-desc {
  max-width: 520px;
  margin: 20px auto 30px;
  font-size: 14.5px;
  line-height: 1.85;
  color: rgba(246, 242, 233, 0.72);
}

.cta-note {
  margin: 18px 0 0;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: rgba(246, 242, 233, 0.42);
}

/* ---------- footer ---------- */
.site-footer {
  padding: 56px 0 28px;
  border-top: 1px solid var(--line);
  background: var(--paper-2);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 32px;
}

.footer-brand p {
  max-width: 300px;
  margin: 16px 0 0;
  font-size: 12.5px;
  line-height: 1.9;
  color: var(--ink-faint);
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.footer-col strong {
  margin-bottom: 3px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-faint);
}

.footer-col a {
  font-size: 13px;
  color: var(--ink-soft);
}

.footer-col a:hover {
  color: var(--accent);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 44px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
}

/* ---------- responsive ---------- */
@media (max-width: 1080px) {
  .profile-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .float-chip {
    display: none;
  }
}

@media (max-width: 900px) {
  .header-nav {
    display: none;
  }
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .hero-visual {
    order: 2;
    padding-top: 10px;
  }
  .hero-copy {
    order: 1;
  }
  .hero-glow {
    opacity: 0.6;
  }
  .hero-stats {
    margin-top: 32px;
  }
  .philosophy-grid,
  .feature-grid {
    grid-template-columns: 1fr;
  }
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .header-inner {
    height: 62px;
    gap: 10px;
  }
  .header-login {
    display: none;
  }
  .hero {
    padding-top: 36px;
  }
  .hero h1 {
    font-size: clamp(40px, 11vw, 56px);
  }
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .hero-actions .btn {
    width: 100%;
  }
  .hero-stats {
    gap: 18px;
    justify-content: space-between;
  }
  .hero-stats strong {
    font-size: 23px;
  }
  .hero-stats span {
    font-size: 10px;
  }
  .profile-card {
    transform: none;
  }
  .card-back {
    display: none;
  }
  .profile-grid {
    grid-template-columns: 1fr;
  }
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 26px;
  }
  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
  .visual-studio {
    grid-template-columns: 1fr;
  }
}
</style>
