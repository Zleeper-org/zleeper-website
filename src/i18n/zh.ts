import type { HomeCopy } from '../home/copy';
import type { SiteCopy } from './en';
import type { TranslationExtra } from './extras';

export const home: HomeCopy = {
  hero: {
    tag: '渠道管理 + 前台系统',
    s1: '订单来自',
    s2: '300 多个渠道？',
    s3: '一个日历',
    s4: '让它们全部同步。',
    sub: 'Zleeper 把您的住宿连接到 Booking.com、Agoda、Airbnb、Expedia、Traveloka 等数百个渠道。一个渠道来了预订，其他所有渠道几秒内自动更新。',
    trial: '免费开始',
    demo: '观看在线演示',
    noCard: '无需信用卡 · 10 分钟内完成设置',
    hubTitle: 'Zleeper 日历',
    live: '实时',
    newRes: '新预订',
    synced: '房态已发送到 {n} 个渠道',
    tapHint: '点击任意渠道，发送一笔测试预订',
    rooms: ['豪华房', '高级房', '家庭房', '别墅'],
    nights: '{n} 晚',
    night: '1 晚',
    oneLess: '−1 间',
    ok: '已同步',
    proof: ['2,500+ 家住宿', 'Capterra 和 G2 评分 4.9/5', '免费设置和数据迁移'],
  },
  ticker: '已连接',
  features: {
    k1: '前台杂事，',
    k2: '交给我们。',
    sub: '房价、预订、直销和报表都在一个地方。现在就在这里试试。',
    rate: {
      tag: '房价管理',
      title: '改一次价就够了',
      desc: '设置基础房价，Zleeper 会按每个渠道的加价规则，把正确的价格发出去。',
      base: '基础房价',
      direct: '您的官网',
      tonight: '每晚',
    },
    cal: {
      tag: '前台',
      title: '所有预订，一个日历',
      desc: '散客、OTA 客人和直订客人一目了然。点击空白的晚上可添加散客，点击客人即可办理入住。',
      walkIn: '散客',
      inHouse: '在住',
      arriving: '即将到店',
      days: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    },
    direct: {
      tag: '预订引擎',
      title: '佣金留给自己',
      desc: '客人在您的官网预订，钱直接付给您。不用给 OTA 15–20% 的佣金。',
      nights: '晚数',
      rate: '每晚价格',
      viaOta: '通过 OTA（18%）',
      viaDirect: '在您的官网',
      keep: '您多留下 {x}',
    },
    reports: {
      tag: '报表',
      title: '看清哪个渠道最赚钱',
      desc: '每个渠道的收入、间夜数和平均房价，实时更新。',
      tabs: ['收入', '间夜', '平均房价'],
    },
  },
  night: {
    k1: 'Zleeper 帮您',
    k2: '值夜班。',
    sub: '预订不会在下午 6 点停止。您睡觉时，Zleeper 照样接单、在其他渠道关房，早餐前就把客人名单准备好。',
    drag: '拖动，看看这一夜',
    events: [
      { t: '22:40', ch: 'Agoda', text: '新预订 · 豪华房，2 晚', kind: 'new' },
      { t: '23:58', ch: 'Booking.com', text: '取消 · 已在 9 个渠道重新开放房间', kind: 'cancel' },
      { t: '01:17', ch: 'Airbnb', text: '新预订 · 别墅，4 晚', kind: 'new' },
      { t: '02:46', ch: 'Expedia', text: '改期 · 改到周五', kind: 'change' },
      { t: '04:05', ch: 'Traveloka', text: '新预订 · 高级房，1 晚', kind: 'new' },
      { t: '06:30', ch: 'Zleeper', text: '早报已发送 · 3 位到店，2 位离店', kind: 'report' },
    ],
    asleep: '您：正在睡觉',
    awake: '您：早上好 ☀️',
    stats: ['0 笔重复预订', '9 个渠道已更新', '0 次登录后台'],
  },
  metro: {
    k1: '300 多个渠道，',
    k2: '一次连接。',
    sub: 'OTA、批发商、比价平台和 GDS，都在同一条线上。只需连接一次，Zleeper 让每个渠道都保持最新。',
    lines: {
      ota: 'OTA',
      vr: '度假租赁',
      whole: '批发商和床位库',
      meta: '比价平台',
      gds: 'GDS 和企业差旅',
    },
    all: '全部线路',
    searchTitle: '您的渠道已经连接了吗？',
    searchPh: '输入渠道名称，例如 Traveloka',
    found: '已连接',
    notFound: '还没在列表里？我们每个月都会新增连接。告诉我们您需要哪个渠道。',
    ask: '咨询某个渠道',
    browse: '查看全部渠道',
    hide: '收起列表',
    hub: 'Zleeper',
  },
  zleepi: {
    "hi": "嗨！我是 Zleepi 👋",
    "tag": "AI 助手",
    "k1": "认识 Zleepi，",
    "k2": "您的 AI 助手。",
    "sub": "Zleepi 就在 Zleeper CRS 里。用您自己的话和语言提问：它会教您怎么做、替您完成操作，还会帮您想办法提高入住率。在做任何改动之前，它都会先征求您的同意。",
    "modes": [
      {
        "title": "教我怎么做",
        "text": "清楚解答每个页面的问题，从价格计划到房型映射。"
      },
      {
        "title": "帮我完成",
        "text": "在聊天中设置特价、停售、锁房，并为您设置房型和价格。"
      },
      {
        "title": "给我建议",
        "text": "提前发现淡季夜晚，并建议如何填满。"
      }
    ],
    "langs": "支持 10 种语言聊天",
    "chat": {
      "status": "在线",
      "you1": "把豪华房平安夜的价格设为特价",
      "z1": "这是要改的内容，现在保存吗？",
      "cardTitle": "自定义价格",
      "cardPlan": "豪华房 · 仅住宿 · 12月24日",
      "cardNote": "每晚",
      "from": "$85",
      "to": "$110",
      "confirm": "保存",
      "saved": "已保存，已同步到已连接的渠道。",
      "you2": "明天谁入住？",
      "z2": "明天有 3 位客人入住：Sari（豪华房，2 晚）、Tom & Emma（别墅，4 晚）、Kenji（高级房，1 晚）。"
    },
    "auto": {
      "badge": "Zleepi Autopilot",
      "title": "让 Zleepi 帮您打理酒店，您专心照顾客人。",
      "text": "开启您想交给 Zleepi 的工作。它在您设定的范围内全天候工作，并让您看到它的每一步操作。",
      "live": "运行中",
      "soon": "即将推出",
      "sp": {
        "name": "智能定价",
        "text": "根据需求、预订节奏、入住率和市场行情调整房价，让每一晚都创造最高收入。"
      },
      "limits": {
        "bottom": "最低价",
        "base": "基础价",
        "max": "最高价"
      },
      "safe": [
        "绝不低于您的最低价，也不高于最高价",
        "每天检查三次，并在有新预订时检查",
        "不改动您手动设置的价格和停售",
        "随时暂停或关闭"
      ],
      "nextTitle": "Autopilot 即将推出",
      "next": [
        {
          "name": "客人沟通",
          "text": "回复客人消息并发送入住信息。"
        },
        {
          "name": "追加销售",
          "text": "推荐房型升级、提前入住和延迟退房。"
        },
        {
          "name": "取消挽回",
          "text": "以合适的价格快速重新售出被取消的房晚。"
        },
        {
          "name": "渠道优化",
          "text": "把房间放在扣除佣金后收益最高的渠道。"
        }
      ]
    },
    "cta": "免费试用 Zleepi"
  },
  audience: {
    k1: 'Zleeper',
    k2: '适合谁？',
    sub: '同一套系统，按照您的经营方式来设置。',
    items: [
      {
        title: '酒店',
        desc: '房型、价格方案和前台日历，适合 10 到 500 间房。',
        perks: ['团队和协议价', '客房清洁状态', '夜审报表'],
      },
      {
        title: '民宿和客栈',
        desc: '用手机就能管理所有渠道，不需要 IT 人员。',
        perks: ['10 分钟完成设置', '简单的每日视图', '客人信息可直接发 WhatsApp'],
      },
      {
        title: '别墅和度假租赁',
        desc: 'Airbnb、Vrbo 和 OTA 保持同步，一套还是五十套都可以。',
        perks: ['按套定价', '最少入住晚数规则', '业主报表'],
      },
      {
        title: '酒店集团',
        desc: '一个账号管理所有门店，报表覆盖整个集团。',
        perks: ['多门店视图', '用户权限', '集团汇总报表'],
      },
    ],
    cta: '免费开始',
  },
};

export const site: SiteCopy = {
  header: {
    blog: '博客与洞察',
    language: '语言',
    menu: '打开菜单',
    guides: '{n} 篇指南',
  },
  lang: {
    title: '选择语言',
    detected: '检测到：',
  },
  pricing: {
    perRoom: '间',
    perUnit: '套',
    unitOne: '{n} 间 / 套',
    unitMany: '{n} 间 / 套',
  },
  blog: {
    badge: '酒店分销洞察与指南',
    lead: '轻松掌握',
    pop: '渠道管理和 PMS',
    sub: '为澳大利亚、东南亚和全球的酒店经营者准备的深度指南、技术对比、运营方法和收益策略。',
    all: '查看全部指南（{n}）',
    read: '阅读指南',
    minRead: '{n} 分钟阅读',
    articles: [
      {
        label: '★ 最新指南',
        title: '去哪里上架？东南亚和澳大利亚 5 大 OTA 注册指南',
        desc: 'Booking.com、Agoda、Airbnb、Traveloka 和 Tiket.com 的注册链接、市场份额数据和自动化小技巧。',
        chip: '5 大 OTA 指南',
      },
      {
        label: '技术',
        title: '渠道管理器和 PMS 有什么区别？',
        desc: 'PMS 管内部运营，渠道管理器管对外销售。看看 Zleeper 如何把两者合二为一。',
        chip: 'PMS + 渠道管理',
      },
      {
        label: '策略',
        title: '酒店使用渠道管理器的好处',
        desc: '16 个核心好处：减少超订、每月省下 60+ 小时、管理 300+ 个 OTA、提升收入。',
        chip: '16 个核心好处',
      },
      {
        label: '原理',
        title: '酒店渠道管理器是怎么工作的？',
        desc: '一步步看懂：渠道管理器如何连接 PMS 和 OTA、统一库存、杜绝重复预订。',
        chip: '双向同步',
      },
      {
        label: '入门',
        title: '什么是酒店渠道管理器？',
        desc: '弄清 PMS、渠道管理器和预订引擎的区别、双向同步原理，以及选购清单。',
        chip: 'PMS vs CM vs 引擎',
      },
    ],
  },
  demo: {
    tag: '👋 30 分钟演示',
    types: ['精品酒店', '度假租赁', '民宿', '大型酒店'],
    openEmail: '打开邮件应用',
    another: '再提交一个请求',
    phName: '王小明',
    phEmail: '例如 wang@hotel.com',
    phLocation: '例如 中国上海',
    error: '暂时无法发送您的请求。请重试，或发送邮件至 sales@zleeperglobal.com。',
    errorTooMany: '请求过多，请几分钟后再试。',
  },
  footer: {
    connectivities: 'OTA 和渠道连接',
    modules: ['渠道管理', '前台系统（PMS）', '经营分析', '预订引擎'],
    blogHub: '博客与洞察（{n} 篇指南）',
    privacy: '隐私政策',
    terms: "服务条款",
    articles: [
      '★ 5 大 OTA 注册指南（东南亚和澳大利亚）',
      '渠道管理器 vs PMS',
      '渠道管理器的好处',
      '渠道管理器如何工作',
      '什么是渠道管理器？',
      '选择 Zleeper 的 10 个理由',
    ],
  },
  join: {
    back: '返回首页',
    h1a: '创建您的账户',
    h1b: '免费开始',
    intro: '渠道管理和前台系统，一站搞定。用邮箱注册，不到一分钟。',
    connecting: '正在连接渠道：{x}',
    perks: ['免费开始', '不到一分钟即可完成', '免费协助设置您的住宿'],
    koala: '您好！我来帮您开始，只需一分钟。',
    steps: ['资料', '验证', '密码'],
    emailTitle: '创建免费账户',
    emailSub: '简单介绍一下您自己。您的邮箱将作为 Zleeper 登录账号。',
    firstName: '名',
    lastName: '姓',
    optional: '选填',
    phFirst: '例如：小明',
    phLast: '例如：王',
    phone: '手机号码',
    phPhone: '138 0013 8000',
    searchCountry: '搜索国家或区号',
    noCountry: '未找到国家',
    countryLabel: '国家区号',
    emailLabel: '邮箱地址',
    phEmail: '例如 manager@yourhotel.com',
    sendCode: '发送验证码',
    sending: '正在发送...',
    codeTitle: '请查收邮件',
    codeSub: '我们已将 6 位验证码发送至 {e}。',
    codeLabel: '验证码',
    verify: '验证邮箱',
    verifying: '正在验证...',
    resend: '重新发送验证码',
    resendIn: '{s} 秒后可重新发送',
    changeEmail: '使用其他邮箱',
    codeSpam: '没收到？请查看垃圾邮件文件夹。',
    pwTitle: '设置密码',
    pwSub: '邮箱已验证：{e}',
    password: '密码',
    password2: '再次输入密码',
    phPassword: '设置密码',
    phPassword2: '请再次输入密码',
    passwordHint: '至少 8 个字符，需包含字母和数字。',
    show: '显示',
    hide: '隐藏',
    match: '一致',
    mismatch: '不一致',
    create: '创建我的免费账户',
    agree: "创建账户即表示您同意我们的{terms}，并确认已阅读我们的{privacy}。",
    creating: '正在创建账户...',
    footer: '免费开始 · 您的密码已加密',
    doneTag: '账户已创建 🎉',
    doneTitle: '一切就绪！',
    doneTitleName: '一切就绪，{n}！',
    doneBody: '请使用 {e} 和刚设置的密码登录 Zleeper CRS。我们也已将详情发送到您的邮箱。',
    login: '登录 Zleeper CRS',
    backHome: '返回首页',
    errors: {
      firstName: '请输入您的名字。',
      phone: '请输入有效的手机号码。',
      email: '请输入有效的邮箱地址。',
      codeInvalid: '验证码不正确，请检查后重试。',
      codeExpired: '验证码已过期，请重新获取。',
      wait: '请稍候再重新获取验证码。',
      tooMany: '尝试次数过多，请几分钟后再试。',
      unavailable: '出了点问题，请稍后重试。',
      send: '验证码发送失败，请检查邮箱地址后重试。',
      password: '请设置8 至 72 个字符、包含字母和数字的密码。',
      passwordMatch: '两次输入的密码不一致。',
      exists: '此邮箱已有账户，请在 crs.zleeperglobal.com 登录。',
      session: '会话已过期，请重新开始。',
      create: '暂时无法创建账户。请重试，或发送邮件至 sales@zleeperglobal.com。',
    },
  },
  // Only the per-month suffix is still used (Pricing section).
  signup: {
    mo: '/月',
  },
};

export const extra: TranslationExtra = {
  testimonials: {
    reviews: [
      { quote: '"Zleeper 改变了我们的生意。渠道管理非常稳定，直订收入明显增加。"', tag: '直订收入 +35% • 酒店经理' },
      { quote: '"作为民宿老板，我需要简单又好用的工具，Zleeper 两样都做到了。自动调价每周帮我省下好几个小时。"', tag: '每周节省 12 小时 • 民宿老板' },
      { quote: '"以前在 Airbnb 和 VRBO 同步 10 多套房简直是噩梦，Zleeper 一天就搞定了。现在所有信息都在一个地方。"', tag: '零超订 • 度假租赁房东' },
    ],
  },
};
