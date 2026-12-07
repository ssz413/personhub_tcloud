import type { Profile } from '~/types/profile'
import { TEMPLATES } from '~/utils/theme'
import { createCard, createInterest, createLink, GRADIENTS } from '~/utils/content'

const editorial = TEMPLATES.find((t) => t.key === 'editorial')!.theme
const midnight = TEMPLATES.find((t) => t.key === 'midnight')!.theme
const ocean = TEMPLATES.find((t) => t.key === 'ocean')!.theme
const blush = TEMPLATES.find((t) => t.key === 'blush')!.theme

const ALL_BLOCKS = ['hero', 'about', 'experience', 'works', 'links', 'interests', 'contact'] as const

export const mockProfiles: Record<string, Profile> = {
  linzhi: {
    username: 'linzhi',
    name: '林知夏',
    tagline: '用设计把复杂的事讲简单，把普通的日子讲动人。',
    subtitle: '独立品牌设计师 · 上海',
    avatar: '',
    avatarGradient: GRADIENTS[3],
    cover: '',
    coverStyle: 'gradient',
    coverGradient: 'linear-gradient(140deg, #f0c9a6 0%, #df9a6d 42%, #9c4c38 100%)',
    overlay: 0.18,
    about:
      '我是知夏，一个在品牌与日常之间来回走动的设计师。过去八年，我帮 30 多个小品牌找到自己的语气、颜色和节奏。\n\n我相信好的设计不是加更多，而是**替人做减法**：让一句主张更清楚，让一次购买更轻松，让一个陌生的名字被记住。\n\n工作之外，我在收集城市里的小招牌、旧包装和手写菜单。它们提醒我——设计最终要回到人的生活里。',
    experiences: [
      createCard({
        title: '糖果盒子工作室',
        subtitle: '主理人 / 品牌设计',
        period: '2021 — 至今',
        description: '带领 4 人团队，为餐饮、咖啡与生活方式品牌提供从命名到落地的完整视觉方案。',
        detail:
          '负责策略梳理、视觉方向与最终交付。三年内完成 32 个品牌项目，其中 6 个成为区域小有名气的独立品牌。建立了工作室的「品牌语气工作坊」方法论，把抽象的气质讨论变成可执行的视觉决策。',
        tag: '工作室',
        gradient: GRADIENTS[0]
      }),
      createCard({
        title: '山与海文化',
        subtitle: '视觉设计总监',
        period: '2018 — 2021',
        description: '负责城市文化项目的视觉统筹，参与展览、出版物与公共空间的整体设计。',
        detail:
          '主导 12 场城市文化展览的视觉系统，包括主视觉、导视与线上传播。与策展人、建筑师和印刷厂紧密协作，把展览语言延展到每一个触点。',
        tag: '文化项目',
        gradient: GRADIENTS[2]
      }),
      createCard({
        title: '自由设计师',
        subtitle: '独立接案',
        period: '2016 — 2018',
        description: '从一张海报开始，为独立书店、咖啡馆和小剧场做设计。',
        detail:
          '这段经历塑造了我对「小预算、高完成度」的理解：用有限的材料做出有记忆点的表达，也学会了如何与不同背景的客户沟通。',
        tag: '起步',
        gradient: GRADIENTS[4]
      })
    ],
    works: [
      createCard({
        title: '「一日三食」品牌视觉重塑',
        subtitle: '社区餐饮品牌',
        period: '2024',
        description: '把一家社区小馆的日常感，翻译成一套有温度的视觉系统。',
        detail:
          '从招牌、菜单到外卖包装重新设计，用三种手写字体对应早、午、晚三个时段。上线后三个月，外卖复购率提升 27%，门店打卡笔记增长明显。',
        tag: '品牌设计',
        gradient: GRADIENTS[0],
        link: 'https://example.com/yirisanshi'
      }),
      createCard({
        title: '「慢慢」挂耳咖啡包装',
        subtitle: '精品咖啡品牌',
        period: '2023',
        description: '用一张可展开的城市地图，把产地故事折进小小的咖啡盒。',
        detail:
          '包装展开后是一张手绘城市散步地图，背面印着烘焙师的便签。项目获得 2023 年区域包装设计提名，并帮助品牌进入 40 家独立书店渠道。',
        tag: '包装设计',
        gradient: GRADIENTS[4]
      }),
      createCard({
        title: '「看见」公益影像展',
        subtitle: '城市公共展览',
        period: '2022',
        description: '为一场关于城市劳动者的影像展，设计安静而有力量的视觉语言。',
        detail:
          '主视觉只用了一种颜色和一种字体，把空间让给照片本身。展览持续 21 天，接待观众约 1.8 万人次。',
        tag: '展览视觉',
        gradient: GRADIENTS[1]
      })
    ],
    links: [
      createLink({ platform: 'xiaohongshu', label: '小红书 · 设计手记', url: 'https://example.com/xiaohongshu' }),
      createLink({ platform: 'instagram', label: 'Instagram', url: 'https://example.com/instagram' }),
      createLink({ platform: 'x', label: 'X / Twitter', url: 'https://example.com/x' }),
      createLink({ platform: 'bilibili', label: 'B 站 · 设计拆解', url: 'https://example.com/bilibili' }),
      createLink({ platform: 'website', label: '工作室网站', url: 'https://example.com/studio' }),
      createLink({ platform: 'email', label: '合作邮件', url: 'mailto:hello@linzhi.studio' })
    ],
    interests: [
      createInterest({ name: '品牌叙事', weight: 5, color: '#e4572e' }),
      createInterest({ name: '字体设计', weight: 5, color: '#2f6f5e' }),
      createInterest({ name: '咖啡', weight: 4, color: '#a5703e' }),
      createInterest({ name: '城市漫游', weight: 4, color: '#4f7fbe' }),
      createInterest({ name: '摄影', weight: 3, color: '#b77697' }),
      createInterest({ name: '手作', weight: 3, color: '#a58a52' })
    ],
    contact: {
      email: 'hello@linzhi.studio',
      phone: '138 0000 1234',
      address: '上海市徐汇区 · 预约到访',
      wechat: 'linzhi_design',
      showEmail: true,
      showPhone: false,
      showAddress: true,
      showWechat: true
    },
    theme: { ...editorial },
    seo: {
      title: '林知夏 · 独立品牌设计师',
      description: '用设计把复杂的事讲简单。品牌策略、视觉识别、包装与展览设计。'
    },
    blockOrder: [...ALL_BLOCKS],
    hiddenBlocks: [],
    removeBranding: false,
    updatedAt: '2026-11-28T10:20:00.000Z'
  },

  chenyu: {
    username: 'chenyu',
    name: '陈屿',
    tagline: '写代码，也写生活。做一个安静、有用、可以慢慢长大的产品。',
    subtitle: '独立开发者 · 杭州',
    avatar: '',
    avatarGradient: GRADIENTS[2],
    cover: '',
    coverStyle: 'gradient',
    coverGradient: 'linear-gradient(145deg, #1c2a3a 0%, #10202c 55%, #0a1218 100%)',
    overlay: 0.25,
    about:
      '我是陈屿，一个做了六年产品、又回到一个人写代码的开发者。\n\n我喜欢小而完整的东西：一个能读完的 RSS 列表，一个只做一件事的计时器，一封写得诚恳的周报。**工具应该安静，使用者才被看见。**\n\n现在我在做「纸间」，一个为长文阅读而生的阅读器。也在写一份关于独立开发的周报，记录那些不上台面的犹豫与决定。',
    experiences: [
      createCard({
        title: '独立开发',
        subtitle: '一人公司',
        period: '2022 — 至今',
        description: '做阅读与专注类小产品，靠订阅与买断维持可持续的独立开发。',
        detail:
          '负责产品、设计、开发与运营。已发布 3 款产品，累计付费用户约 4200 人。坚持不融资、不做增长黑客，用内容与口碑慢慢积累。',
        tag: '独立产品',
        gradient: GRADIENTS[2]
      }),
      createCard({
        title: '某互联网公司',
        subtitle: '前端工程师 / 技术负责人',
        period: '2018 — 2022',
        description: '负责内容中台的前端架构与性能优化，带过 6 人小组。',
        detail:
          '主导编辑器内核重构，把首屏加载时间从 2.8s 降到 1.1s。建立了组件库与设计 Tokens 体系，服务 20 多条业务线。',
        tag: '工程',
        gradient: GRADIENTS[5]
      }),
      createCard({
        title: '校园工作室',
        subtitle: '联合创始人',
        period: '2016 — 2018',
        description: '和三个同学一起做校园二手书平台，第一次体会产品与运营的拉扯。',
        detail:
          '负责产品设计与前端实现，项目覆盖 8 所高校。虽然最终没有商业化成功，但让我决定长期做与内容、工具相关的事。',
        tag: '起步',
        gradient: GRADIENTS[1]
      })
    ],
    works: [
      createCard({
        title: '「纸间」长文阅读器',
        subtitle: '为阅读而生的工具',
        period: '2024',
        description: '没有推荐流、没有红点，只把你主动收藏的文章排成一条安静的时间线。',
        detail:
          '支持网页剪藏、稍后读与本地优先存储。上线一年获得 1.2 万月活用户，付费转化率 6.4%。',
        tag: '产品',
        gradient: GRADIENTS[5],
        link: 'https://example.com/zhijian'
      }),
      createCard({
        title: '「潮汐」专注计时器',
        subtitle: '极简番茄钟',
        period: '2023',
        description: '一个只有开始与结束的计时器，用环境声代替提醒音。',
        detail:
          '拒绝 gamification 与排行榜，专注记录本身。App Store 教育类小工具榜最高第 18 名。',
        tag: '小工具',
        gradient: GRADIENTS[1]
      }),
      createCard({
        title: '「小岛」独立开发周报',
        subtitle: '持续写作的第 96 期',
        period: '2022 — 至今',
        description: '每周记录一个独立开发者的产品数据、失败与想法。',
        detail:
          '从零开始积累约 9000 名订阅读者，是几款产品最重要的用户来源。写作也帮助我厘清了很多产品决策。',
        tag: '写作',
        gradient: GRADIENTS[4]
      })
    ],
    links: [
      createLink({ platform: 'github', label: 'GitHub', url: 'https://example.com/github' }),
      createLink({ platform: 'x', label: 'X / Twitter', url: 'https://example.com/x' }),
      createLink({ platform: 'website', label: '产品主页', url: 'https://example.com/products' }),
      createLink({ platform: 'bilibili', label: 'B 站 · 开发日志', url: 'https://example.com/bilibili' }),
      createLink({ platform: 'email', label: '聊聊产品', url: 'mailto:hi@chenyu.dev' })
    ],
    interests: [
      createInterest({ name: '独立开发', weight: 5, color: '#d9ff57' }),
      createInterest({ name: '开源', weight: 5, color: '#5eead4' }),
      createInterest({ name: '产品设计', weight: 4, color: '#7aa2f7' }),
      createInterest({ name: '阅读', weight: 4, color: '#c0a36e' }),
      createInterest({ name: '长跑', weight: 3, color: '#e07a5f' }),
      createInterest({ name: '电子音乐', weight: 3, color: '#9d7bd8' })
    ],
    contact: {
      email: 'hi@chenyu.dev',
      phone: '',
      address: '杭州市西湖区',
      wechat: 'chenyu_build',
      showEmail: true,
      showPhone: false,
      showAddress: false,
      showWechat: false
    },
    theme: { ...midnight },
    seo: {
      title: '陈屿 · 独立开发者',
      description: '写代码，也写生活。阅读器「纸间」与专注工具「潮汐」的作者。'
    },
    blockOrder: [...ALL_BLOCKS],
    hiddenBlocks: [],
    removeBranding: false,
    updatedAt: '2026-11-30T08:05:00.000Z'
  },

  momo: {
    username: 'momo',
    name: '莫莫',
    tagline: '在城市缝隙里，收集光和生活留下的小证据。',
    subtitle: '摄影师 · 成都',
    avatar: '',
    avatarGradient: GRADIENTS[3],
    cover: '',
    coverStyle: 'gradient',
    coverGradient: 'linear-gradient(150deg, #e9c9c0 0%, #b97b74 48%, #5d3a3d 100%)',
    overlay: 0.12,
    about:
      '莫莫，独立摄影师，拍人和人待过的地方。\n\n我喜欢在清晨六点和深夜十一点出门，因为那时候的城市不表演。最近在做「日常博物馆」计划，收集普通人家里的旧物与它们的故事。\n\n如果你也想留下一点什么，欢迎写信给我。',
    experiences: [
      createCard({
        title: '自由摄影师',
        subtitle: '纪实 / 人像 / 空间',
        period: '2019 — 至今',
        description: '为独立杂志、咖啡品牌与普通家庭拍摄有生活质感的影像。',
        detail:
          '完成约 120 组拍摄委托，作品发表于多本独立杂志。擅长在自然光下捕捉松弛的状态，交付周期稳定。',
        tag: '摄影',
        gradient: GRADIENTS[3]
      }),
      createCard({
        title: '《缓慢》独立杂志',
        subtitle: '图片编辑',
        period: '2017 — 2019',
        description: '负责每期专题的图片策划、编辑与色彩把控。',
        detail:
          '参与 10 期杂志制作，建立杂志的图片风格档案。也第一次系统地学习了如何用一组照片讲一个完整的故事。',
        tag: '编辑',
        gradient: GRADIENTS[4]
      }),
      createCard({
        title: '暗房工作室',
        subtitle: '联合主理人',
        period: '2016 — 2018',
        description: '一间小小的黑白暗房，教人冲洗第一张自己的照片。',
        detail:
          '开设 40 余场胶片冲洗工作坊，认识了很多后来长期合作的朋友。暗房让我理解等待与不确定性的价值。',
        tag: '胶片',
        gradient: GRADIENTS[5]
      })
    ],
    works: [
      createCard({
        title: '《夜班》城市纪实',
        subtitle: '长期摄影项目',
        period: '2021 — 至今',
        description: '跟拍深夜工作的人：便利店店员、代驾、急诊护士与面包房师傅。',
        detail:
          '已积累 3000 余张照片与 18 段口述记录，计划在 2027 年出版摄影书。部分作品入选城市影像双年展。',
        tag: '纪实摄影',
        gradient: GRADIENTS[5]
      }),
      createCard({
        title: '《海边的房间》',
        subtitle: '空间与人的肖像',
        period: '2024',
        description: '在一栋即将拆除的海边旅馆住了一个月，记录房间与住客留下的痕迹。',
        detail:
          '项目包含 42 张照片与一本手工装订的小册子，首印 200 册在两周内售罄。',
        tag: '独立出版',
        gradient: GRADIENTS[2]
      }),
      createCard({
        title: '「日常博物馆」摄影展',
        subtitle: '社区共创展览',
        period: '2023',
        description: '向社区居民征集 100 件旧物，为每件物品拍摄一张肖像。',
        detail:
          '展览在一间旧粮店改造的空间举办，展期 30 天。最受欢迎的是「一把用了 28 年的木梳」和它主人的手写信。',
        tag: '展览',
        gradient: GRADIENTS[0]
      })
    ],
    links: [
      createLink({ platform: 'instagram', label: 'Instagram · 日常', url: 'https://example.com/instagram' }),
      createLink({ platform: 'xiaohongshu', label: '小红书 · 拍摄手记', url: 'https://example.com/xiaohongshu' }),
      createLink({ platform: 'douyin', label: '抖音 · 暗房日记', url: 'https://example.com/douyin' }),
      createLink({ platform: 'website', label: '作品集', url: 'https://example.com/portfolio' }),
      createLink({ platform: 'email', label: '拍摄咨询', url: 'mailto:momo@example.com' })
    ],
    interests: [
      createInterest({ name: '纪实摄影', weight: 5, color: '#a83b52' }),
      createInterest({ name: '胶片', weight: 5, color: '#6b3550' }),
      createInterest({ name: '城市漫游', weight: 5, color: '#4f7fbe' }),
      createInterest({ name: '独立出版', weight: 3, color: '#a58a52' }),
      createInterest({ name: '猫', weight: 4, color: '#c0702c' }),
      createInterest({ name: '电影', weight: 4, color: '#5c5447' })
    ],
    contact: {
      email: 'momo@example.com',
      phone: '139 0000 5678',
      address: '成都市青羊区',
      wechat: 'momo_film',
      showEmail: true,
      showPhone: true,
      showAddress: false,
      showWechat: true
    },
    theme: { ...blush },
    seo: {
      title: '莫莫 · 摄影师',
      description: '在城市缝隙里，收集光和生活留下的小证据。纪实摄影、人像与独立出版。'
    },
    blockOrder: ['hero', 'works', 'about', 'experience', 'interests', 'links', 'contact'],
    hiddenBlocks: [],
    removeBranding: false,
    updatedAt: '2026-11-26T16:40:00.000Z'
  },

  zhouqi: {
    username: 'zhouqi',
    name: '周琦',
    tagline: '把模糊的野心，拆成可以落地的下一步。',
    subtitle: 'AI 产品经理 · 北京',
    avatar: '',
    avatarGradient: GRADIENTS[2],
    cover: '',
    coverStyle: 'gradient',
    coverGradient: 'linear-gradient(145deg, #b8d4ea 0%, #5b8fbd 48%, #1f3f5e 100%)',
    overlay: 0.12,
    about:
      '周琦，AI 产品经理，关注「人如何与模型协作」这件事。\n\n过去五年，我从 SaaS 到 AI 原生应用，做过增长、体验和商业化。我擅长把一句「我们想用 AI 做点什么」变成可验证的产品假设。\n\n最近在写一份关于 AI 工作流的观察笔记，也乐于和早期团队聊聊产品方向。',
    experiences: [
      createCard({
        title: '某 AI 公司',
        subtitle: '产品负责人',
        period: '2023 — 至今',
        description: '负责面向知识工作者的 AI 助手产品，从 0 到 1 搭建核心体验。',
        detail:
          '带领 8 人产品与设计团队，完成从内测到商业化的全过程。核心场景周活跃留存从 18% 提升到 34%。',
        tag: 'AI 产品',
        gradient: GRADIENTS[2]
      }),
      createCard({
        title: '某 SaaS 公司',
        subtitle: '高级产品经理',
        period: '2020 — 2023',
        description: '负责协同办公产品的增长与商业化，主导 PLG 转型。',
        detail:
          '设计自助试用与分层定价体系，年度自助收入增长 3.2 倍。建立了产品数据看板与实验流程。',
        tag: '增长',
        gradient: GRADIENTS[1]
      }),
      createCard({
        title: '战略咨询公司',
        subtitle: '咨询顾问',
        period: '2018 — 2020',
        description: '为消费与科技企业做数字化战略与用户研究。',
        detail:
          '参与 15 个咨询项目，覆盖零售、教育和企业服务。训练了结构化拆解问题与快速进入陌生行业的能力。',
        tag: '咨询',
        gradient: GRADIENTS[5]
      })
    ],
    works: [
      createCard({
        title: 'AI 简历工作台',
        subtitle: '面向求职者的 AI 工具',
        period: '2025',
        description: '把一段经历变成一份有说服力的简历，而不是简单地润色文字。',
        detail:
          '负责产品定义、交互与评测体系。上线 3 个月获得 8 万注册用户，付费率 4.1%。',
        tag: 'AI 应用',
        gradient: GRADIENTS[2],
        link: 'https://example.com/resume'
      }),
      createCard({
        title: '企业知识库 Copilot',
        subtitle: '内部知识检索助手',
        period: '2024',
        description: '让新员工用自然语言找到「公司到底是怎么运转的」。',
        detail:
          '设计检索增强与引用溯源体验，将新员工上手时间从 3 周缩短到 1 周，内部满意度 4.6/5。',
        tag: '企业服务',
        gradient: GRADIENTS[1]
      }),
      createCard({
        title: '「下一步」产品笔记',
        subtitle: '持续更新的 Newsletter',
        period: '2023 — 至今',
        description: '每周拆解一个 AI 产品案例，写给想做产品的人。',
        detail:
          '已更新 70 余期，订阅者约 1.1 万人。多篇文章被行业媒体转载。',
        tag: '写作',
        gradient: GRADIENTS[0]
      })
    ],
    links: [
      createLink({ platform: 'linkedin', label: 'LinkedIn', url: 'https://example.com/linkedin' }),
      createLink({ platform: 'x', label: 'X / Twitter', url: 'https://example.com/x' }),
      createLink({ platform: 'github', label: 'GitHub · 产品实验', url: 'https://example.com/github' }),
      createLink({ platform: 'website', label: '产品笔记', url: 'https://example.com/notes' }),
      createLink({ platform: 'email', label: '约个咖啡', url: 'mailto:zhouqi@example.com' })
    ],
    interests: [
      createInterest({ name: 'AI 产品', weight: 5, color: '#1f5fbf' }),
      createInterest({ name: '增长', weight: 4, color: '#0e9f9a' }),
      createInterest({ name: '写作', weight: 4, color: '#c0702c' }),
      createInterest({ name: '网球', weight: 3, color: '#7aa2f7' }),
      createInterest({ name: '城市规划', weight: 2, color: '#5c5447' }),
      createInterest({ name: '咖啡', weight: 3, color: '#a5703e' })
    ],
    contact: {
      email: 'zhouqi@example.com',
      phone: '',
      address: '北京市海淀区',
      wechat: 'zhouqi_pm',
      showEmail: true,
      showPhone: false,
      showAddress: false,
      showWechat: true
    },
    theme: { ...ocean },
    seo: {
      title: '周琦 · AI 产品经理',
      description: '把模糊的野心，拆成可以落地的下一步。AI 产品、增长与商业化。'
    },
    blockOrder: [...ALL_BLOCKS],
    hiddenBlocks: [],
    removeBranding: false,
    updatedAt: '2026-11-29T12:30:00.000Z'
  },

  luyao: {
    username: 'luyao',
    name: '陆遥',
    tagline: '让页面动起来，也让人停下来。',
    subtitle: '动效设计师 · 上海',
    avatar: '',
    avatarGradient: GRADIENTS[1],
    cover: '',
    coverStyle: 'gradient',
    coverGradient: 'linear-gradient(145deg, #1c2a3a 0%, #10202c 55%, #0a1218 100%)',
    overlay: 0.2,
    about:
      '我是陆遥，一名动效与交互设计师。过去六年，我帮品牌把「想说的话」变成可以被感受到的节奏。\n\n我相信动效不是装饰，而是**信息的第二层语言**：什么时候出现、以什么速度移动、在哪里停下，都会改变一个人对页面的理解。好的动效应该让人几乎察觉不到，却让整个体验更顺。\n\n现在我独立接项目，也在做一组关于「滚动叙事」的实验。',
    experiences: [
      createCard({
        title: '独立动效设计',
        subtitle: 'Motion / Interaction',
        period: '2022 — 至今',
        description: '为品牌官网、产品发布与数字展览提供动效方向、原型与最终实现。',
        detail:
          '服务过 20 多个品牌与产品团队，从概念分镜到前端落地全程参与。擅长用克制的位移、透明度与节奏建立高级感，同时守住性能预算。',
        tag: '动效设计',
        gradient: GRADIENTS[1]
      }),
      createCard({
        title: '某创意技术团队',
        subtitle: '动效负责人',
        period: '2019 — 2022',
        description: '负责数字体验项目的动效系统与交互原型，协作前端完成上线。',
        detail:
          '主导 8 个品牌数字体验项目，建立团队内部的动效规范与性能基线。其中一个项目获得区域数字设计奖项。',
        tag: '交互',
        gradient: GRADIENTS[5]
      })
    ],
    works: [
      createCard({
        title: '「潮汐」品牌官网',
        subtitle: '滚动叙事与首屏动效',
        period: '2024',
        description: '用一条缓慢移动的海平线，把一次品牌升级讲成一段可以滚动的时间。',
        detail:
          '从分镜、原型到前端实现全程参与。首屏采用视差与逐字显现，内容区使用分段渐显，在保持 LCP 的同时让页面有呼吸感。',
        tag: '品牌官网',
        gradient: GRADIENTS[1],
        link: 'https://example.com/tide'
      }),
      createCard({
        title: '「回声」数字展览',
        subtitle: '互动装置与网页体验',
        period: '2023',
        description: '观众的声音被转译成缓慢扩散的波纹，在屏幕与空间之间来回。',
        detail:
          '负责交互逻辑与视觉动效，使用 WebGL 与轻量音频分析。展览期间累计超过 2.6 万人次体验。',
        tag: '数字展览',
        gradient: GRADIENTS[2]
      }),
      createCard({
        title: '动效规范手册',
        subtitle: 'Design System Motion',
        period: '2022',
        description: '把「什么时候该动」写成一套团队可以复用的判断标准。',
        detail:
          '整理了 12 种基础动效、时长曲线与降级策略，被三个产品团队采用。手册强调：动效首先服务于理解，其次才是表达。',
        tag: '设计系统',
        gradient: GRADIENTS[4]
      })
    ],
    links: [
      createLink({ platform: 'website', label: '动效作品集', url: 'https://example.com/motion' }),
      createLink({ platform: 'instagram', label: 'Instagram · 动效日记', url: 'https://example.com/instagram' }),
      createLink({ platform: 'x', label: 'X / Twitter', url: 'https://example.com/x' }),
      createLink({ platform: 'email', label: '项目合作', url: 'mailto:hi@luyao.design' })
    ],
    interests: [
      createInterest({ name: '动效设计', weight: 5, color: '#5eead4' }),
      createInterest({ name: '滚动叙事', weight: 5, color: '#d9ff57' }),
      createInterest({ name: '交互原型', weight: 4, color: '#7aa2f7' }),
      createInterest({ name: '字体排印', weight: 3, color: '#c0a36e' }),
      createInterest({ name: '电子音乐', weight: 3, color: '#9d7bd8' })
    ],
    contact: {
      email: 'hi@luyao.design',
      phone: '',
      address: '上海市静安区',
      wechat: 'luyao_motion',
      showEmail: true,
      showPhone: false,
      showAddress: false,
      showWechat: true
    },
    theme: { ...midnight },
    seo: {
      title: '陆遥 · 动效设计师',
      description: '让页面动起来，也让人停下来。品牌官网、滚动叙事与交互动效设计。'
    },
    motion: {
      preset: 'flash',
      heroParallax: true,
      scrollReveal: true,
      hoverLift: true,
      textReveal: true,
      introCurtain: true,
      cursorFollow: true,
      scrollStory: true,
      flashCut: true,
      flipReveal: true,
      marquee: true
    },
    blockOrder: [...ALL_BLOCKS],
    hiddenBlocks: [],
    removeBranding: false,
    updatedAt: '2026-12-04T09:15:00.000Z'
  }
}

export const recommendedUsernames = ['linzhi', 'luyao', 'chenyu', 'momo', 'zhouqi']
