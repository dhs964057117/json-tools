export interface ToolMeta {
  id: string;
  name: string;
  slug: string;
  category: 'json' | 'encode' | 'crypto' | 'text' | 'dev';
  description: string;
  keywords: string[];
  icon: string;
  isHot?: boolean;
  isNew?: boolean;
  faqs?: { q: string; a: string }[];
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  author: string;
  keywords: string[];
  googleSiteVerification: string; // 填写 Google Search Console 验证代码
  adsense: {
    enabled: boolean;
    publisherId: string; // 填写形如 ca-pub-XXXXXXXXXXXXXXXX
    testMode: boolean;   // true 时展示占位广告框便于开发调试，上线请设为 false
    slots: {
      headerBanner: string; // AdSense 广告单元 ID (可选)
      contentBottom: string;
      sidebar: string;
    };
  };
}

export const siteConfig: SiteConfig = {
  name: 'DevTools 极客工具箱',
  title: 'DevTools 极客工具箱 - 在线JSON格式化, 正则测试, 加解密, 开发人员效率工具',
  description: '免费、高效、纯前端安全的在线开发者工具箱。提供 JSON 格式化、JSON 校验、Base64 编解码、MD5/SHA 哈希、URL 编解码、Unix 时间戳转换、正则表达式测试、JWT 调试、文本差异比对、UUID 生成等常用工具。100% 浏览器本地运行，保护您的数据隐私。',
  url: 'https://devtool.pages.dev', // 部署到 Cloudflare Pages 后的正式域名，可在部署后修改为自定义域名
  author: 'DevTools Team',
  keywords: [
    '开发者工具', 'JSON格式化', 'JSON校验', 'JSON压缩', 'Base64编码解码', 
    'MD5在线解密', 'SHA256计算', 'Unix时间戳转换', '正则表达式在线测试', 
    'JWT调试工具', '文本对比', 'UUID生成器', 'URL编码', 'SOJSON替代', '在线工具站'
  ],
  // 在此处填入 Google Search Console 验证码（如 content="XXXXXXXX" 中的值）
  googleSiteVerification: 'GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE',
  // Google AdSense 广告配置
  adsense: {
    enabled: true,
    // 替换为您的 Google AdSense 发布商 ID (ca-pub-XXXXXXXXXXXXXXXX)
    publisherId: 'ca-pub-XXXXXXXXXXXXXXXX',
    // 设为 true 会在广告位显示高保真占位符，方便在未获批前预览页面排版；获批后或不想显示占位符可改为 false
    testMode: false,
    slots: {
      headerBanner: '1234567890',
      contentBottom: '2345678901',
      sidebar: '3456789012',
    }
  }
};

export const categories = [
  { id: 'all', name: '全部工具', icon: 'grid' },
  { id: 'json', name: 'JSON 工具', icon: 'brackets' },
  { id: 'encode', name: '编码转换', icon: 'binary' },
  { id: 'crypto', name: '加密哈希', icon: 'shield-check' },
  { id: 'text', name: '文本处理', icon: 'file-text' },
  { id: 'dev', name: '研发运维', icon: 'cpu' },
] as const;

export const tools: ToolMeta[] = [
  {
    id: 'json-formatter',
    name: 'JSON 格式化 & 校验',
    slug: 'tools/json-formatter',
    category: 'json',
    description: '支持 JSON 语法高亮、缩进美化、智能修复、单行压缩、转义/反转义、树形视图展示及转 TS/Go 结构体。',
    keywords: ['JSON格式化', 'JSON美化', 'JSON校验', 'JSON压缩', 'JSON转义', 'JSON树形图', 'JSON转TypeScript', 'JSON转Go'],
    icon: '{ }',
    isHot: true,
    faqs: [
      {
        q: 'JSON 格式化工具会上传我的数据吗？',
        a: '绝对不会！本工具所有解析、校验和格式化操作均在您的浏览器本地 JavaScript 引擎中完成，没有任何网络请求传输您的数据，彻底杜绝数据泄露风险。'
      },
      {
        q: '为什么我的 JSON 会提示 SyntaxError 语法错误？',
        a: '常见原因包括：键名或字符串未使用双引号（使用了单引号）、末尾有多余的逗号（Trailing Comma）、包含了未转义的换行符或特殊控制字符等。工具会实时高亮提示错误所在的行号与原因。'
      },
      {
        q: '支持将 JSON 转换为 TypeScript 或 Go 语言结构体吗？',
        a: '支持。在下方工具栏中点击“转 TypeScript”或“转 Go”，系统将自动根据 JSON 数据类型生成对应的接口定义与 Struct 定义。'
      }
    ]
  },
  {
    id: 'base64',
    name: 'Base64 编解码 & 图片转换',
    slug: 'tools/base64',
    category: 'encode',
    description: '在线 UTF-8 文本 Base64 编码解码、URL 安全 Base64、图片转 Base64 DataURI 与 Base64 还原图片。',
    keywords: ['Base64编码', 'Base64解码', '图片转Base64', 'DataURI生成', 'URL安全Base64'],
    icon: 'B64',
    isHot: true,
    faqs: [
      {
        q: 'Base64 编码会导致数据体积变大吗？',
        a: '是的。Base64 采用 64 个可打印字符表示二进制数据，编码后的体积通常比原始二进制数据增大约 33% 左右。'
      },
      {
        q: '支持中文乱码问题的处理吗？',
        a: '本工具内置 UTF-8 编码转换机制，完美支持中文、日文、Emoji 等多字节字符的 Base64 编解码，绝不出现乱码。'
      }
    ]
  },
  {
    id: 'hash',
    name: '散列哈希计算 (MD5/SHA)',
    slug: 'tools/hash',
    category: 'crypto',
    description: '在线计算文本的 MD5 (16位/32位)、SHA-1、SHA-256、SHA-512、HMAC 消息摘要，支持大小写转换与对比。',
    keywords: ['MD5在线计算', 'MD5加密', 'SHA256哈希', 'SHA1计算', 'SHA512', 'HMAC计算', '文件校验和'],
    icon: 'Hash',
    isHot: true,
    faqs: [
      {
        q: 'MD5 是可逆的加密算法吗？',
        a: '不是。MD5 是一种不可逆的单向散列算法（Hash），无法直接通过数学公式逆向推导出原始明文。市面上的所谓的“解密”实质上是通过海量预计算字典（彩虹表）进行查表匹配。'
      },
      {
        q: '哪种哈希算法目前最安全？',
        a: '目前推荐使用 SHA-256、SHA-512 或更现代的 Argon2、bcrypt。MD5 与 SHA-1 已证实存在碰撞风险，不建议用于高安全性密码存储场景。'
      }
    ]
  },
  {
    id: 'url-encoder',
    name: 'URL 编解码 & 参数解析',
    slug: 'tools/url-encoder',
    category: 'encode',
    description: '提供 URL 编码与解码（encodeURIComponent/encodeURI），并自动将 Query 参数提取为直观表格与 JSON。',
    keywords: ['URL编码', 'URL解码', 'encodeURIComponent', '网址转义', 'Query参数解析', 'URL解析器'],
    icon: '%20',
    isHot: false,
    faqs: [
      {
        q: 'encodeURI 和 encodeURIComponent 有什么区别？',
        a: 'encodeURI 用于对完整 URL 进行编码，不会对 URL 特殊符号（如 : / ? # & =）进行转义；而 encodeURIComponent 则会对所有非标准字符（包括斜杠、问号等）全部转义，专门用于 URL 查询参数的编码。'
      }
    ]
  },
  {
    id: 'timestamp',
    name: 'Unix 时间戳转换',
    slug: 'tools/timestamp',
    category: 'dev',
    description: '秒/毫秒时间戳与北京时间/UTC时间双向互转，支持当前时间实时秒表、常用时间快捷偏移计算。',
    keywords: ['时间戳转换', 'Unix时间戳', '毫秒时间戳', '北京时间转时间戳', '日期转时间戳', '在线时钟'],
    icon: 'Time',
    isHot: true,
    faqs: [
      {
        q: '什么是 Unix 时间戳（Unix Epoch）？',
        a: 'Unix 时间戳是指从协调世界时（UTC）1970年1月1日00:00:00开始所经过的总秒数（或毫秒数），不考虑闰秒，是计算机系统中跨时区统一步骤的标准时间表示法。'
      },
      {
        q: '10位时间戳和13位时间戳有什么区别？',
        a: '10位时间戳精确到“秒”（如 PHP、Linux系统常用）；13位时间戳精确到“毫秒”（如 JavaScript、Java系统常用）。两者相差 1000 倍。'
      }
    ]
  },
  {
    id: 'regex',
    name: '正则表达式在线测试',
    slug: 'tools/regex',
    category: 'text',
    description: '支持实时高亮匹配结果、捕获分组提取、文本批量替换，内置常用正则表达式大全（手机号、邮箱、IP等）。',
    keywords: ['正则表达式测试', 'Regex在线测试', '正则表达式大全', '正则提取', '正则匹配高亮', '正则替换'],
    icon: '/.*/',
    isHot: true,
    faqs: [
      {
        q: '支持哪些常用的正则表达式修饰符（Flags）？',
        a: '支持 g（全局匹配 Global）、i（忽略大小写 Ignore Case）、m（多行模式 Multiline）、s（单行/点号匹配换行 DotAll）、u（Unicode支持）。'
      },
      {
        q: '如何匹配中文字符？',
        a: '在 JavaScript 中推荐使用 Unicode 属性转义 `\\p{Unified_Ideograph}`（需开启 u 标志），或经典的字符范围 `[\\u4e00-\\u9fa5]`。'
      }
    ]
  },
  {
    id: 'jwt',
    name: 'JWT 令牌解码 & 调试',
    slug: 'tools/jwt',
    category: 'crypto',
    description: '快速解码 JSON Web Token (JWT) 的 Header、Payload 和 Signature，直观显示过期时间与倒计时状态。',
    keywords: ['JWT解码', 'JWT调试', 'Token解析', 'JSON Web Token', 'JWT过期时间检测'],
    icon: 'JWT',
    isHot: false,
    faqs: [
      {
        q: '解码 JWT 令牌安全吗？会泄露密钥吗？',
        a: 'JWT 的 Header 和 Payload 仅仅是 Base64URL 编码，并未加密，任何持有 Token 的人都能解码查看内容；密钥（Secret）仅保存在服务端用于签名校验。所有解析均在本地完成，不会向服务器发送 Token。'
      }
    ]
  },
  {
    id: 'diff',
    name: '文本差异比对 (Diff)',
    slug: 'tools/diff',
    category: 'text',
    description: '专业文本比对工具，智能识别并高亮显示两段文本或代码的新增、删除与修改行，支持行号和忽略空白。',
    keywords: ['文本对比', '代码比对', '文本差异', 'Text Diff', '在线比对工具'],
    icon: 'Diff',
    isHot: false,
    faqs: [
      {
        q: '文本差异比对算法是如何工作的？',
        a: '本工具基于最长公共子序列（LCS - Longest Common Subsequence）和 Myers Diff 算法，精确计算两段文本之间的最小编辑距离并标红/标绿显示改动点。'
      }
    ]
  },
  {
    id: 'generator',
    name: '随机密码 & UUID 生成器',
    slug: 'tools/generator',
    category: 'dev',
    description: '基于浏览器强随机熵源（crypto.getRandomValues）生成高强度随机密码、UUID v4，支持批量生成与规则定制。',
    keywords: ['密码生成器', 'UUID生成器', '随机字符串', '强密码生成', '在线GUID生成'],
    icon: 'Key',
    isHot: false,
    faqs: [
      {
        q: '本工具生成的密码安全吗？',
        a: '非常安全！本工具采用现代浏览器原生 `window.crypto.getRandomValues()` 加密级伪随机数生成器（CSPRNG），并非简单的 Math.random()，符合工业级高安全性要求。'
      }
    ]
  },
  {
    id: 'html-entity',
    name: 'HTML/XML 实体编码转换',
    slug: 'tools/html-entity',
    category: 'encode',
    description: '在线将 HTML 特殊符号转义为实体字符（防止 XSS 注入），或将实体代码反转义还原为原始 HTML 文本。',
    keywords: ['HTML实体编码', 'HTML转义', 'HTML反转义', 'XSS过滤转义', '特殊字符编码'],
    icon: '&lt;&gt;',
    isHot: false,
    faqs: [
      {
        q: '为什么要进行 HTML 实体转义？',
        a: '在将不受信任的用户输入渲染到网页时，如果不转义 `<`、`>`、`&`、`"` 等关键字符，攻击者可能注入恶意的 `<script>` 脚本，造成跨站脚本攻击（XSS）。'
      }
    ]
  },
  {
    id: 'cron',
    name: 'CRON 表达式生成与反解',
    slug: 'tools/cron',
    category: 'dev',
    description: '可视化配置定时任务 CRON 表达式（Linux / Spring 格式），实时翻译为通俗中文并预测未来执行时间。',
    keywords: ['CRON表达式', '定时任务', 'CRON生成器', 'CRON解析', 'Crontab生成'],
    icon: 'Cron',
    isHot: false,
    faqs: [
      {
        q: 'Linux Crontab 与 Java Quartz/Spring 的 CRON 有什么区别？',
        a: '标准 Linux Crontab 为 5 位（分、时、日、月、周）；而 Spring/Quartz 等通常为 6 位或 7 位（支持精确到“秒”以及可选的“年”字段）。'
      }
    ]
  },
  {
    id: 'http-status',
    name: 'HTTP 状态码速查表',
    slug: 'tools/http-status',
    category: 'dev',
    description: '涵盖 1xx 到 5xx 全系列 HTTP 状态码的中文释义、技术细节、典型产生原因与处理规范，开发排错必备。',
    keywords: ['HTTP状态码', '404状态码', '500错误', '301重定向', '200 OK', 'HTTP Header速查'],
    icon: 'HTTP',
    isHot: false,
    faqs: [
      {
        q: '301 永久重定向与 302 临时重定向对 SEO 有什么影响？',
        a: '301 代表资源已永久移动，搜索引擎会将旧 URL 的权重和排名完全转移给新 URL；而 302 仅代表临时移动，搜索引擎会保留旧 URL 的收录，频繁使用 302 可能导致抓取权重分散。'
      }
    ]
  }
];
