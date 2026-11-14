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
  contactEmail: string;
  keywords: string[];
  googleSiteVerification: string; // 填写 Google Search Console 验证代码
  adsense: {
    enabled: boolean;
    showAds: boolean; // 审核通过且配置真实广告单元后再开启展示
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
  title: 'JSON 格式化与开发者工具 - Base64、时间戳、正则测试 | DevTools',
  description: '提供 JSON 格式化与校验、Base64 编解码、时间戳转换、正则测试、MD5/SHA 哈希等 12 款免费开发工具。附可复现示例、操作步骤和常见错误说明，工具输入在浏览器本地处理，无需注册。',
  url: 'https://json.suanss.com', // 正式生产自定义域名
  author: 'DevTools 极客工具箱',
  contactEmail: 'dhs964057117@gmail.com',
  keywords: [
    '开发者工具', 'JSON格式化', 'JSON校验', 'JSON压缩', 'Base64编码解码',
    'MD5计算', 'SHA256计算', 'Unix时间戳转换', '正则表达式在线测试',
    'JWT调试工具', '文本对比', 'UUID生成器', 'URL编码', '在线工具站'
  ],
  // 在此处填入 Google Search Console 验证码（如 content="XXXXXXXX" 中的值）
  googleSiteVerification: '',
  // Google AdSense 广告配置
  adsense: {
    enabled: true,
    showAds: false,
    // Google AdSense 发布商 ID
    publisherId: 'ca-pub-1351402912518551',
    // 设为 false，真实加载 Google AdSense 官方广告脚本
    testMode: false,
    slots: {
      headerBanner: '',
      contentBottom: '',
      sidebar: '',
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
    description: '提供严格 JSON 语法校验、2/4 空格格式化、单行压缩、转义与反转义、键名排序及 TypeScript/Go 类型草稿生成。',
    keywords: ['JSON格式化', 'JSON美化', 'JSON校验', 'JSON压缩', 'JSON转义', 'JSON转TypeScript', 'JSON转Go'],
    icon: '{ }',
    isHot: true,
    faqs: [
      {
        q: 'JSON 格式化工具会上传我的数据吗？',
        a: '工具不会主动将输入的 JSON 发送到服务器；解析与格式化在当前浏览器完成。网站访问和第三方服务的数据处理另见隐私政策。'
      },
      {
        q: '为什么我的 JSON 会提示 SyntaxError 语法错误？',
        a: '常见原因包括：键名或字符串未使用双引号（使用了单引号）、末尾有多余的逗号（Trailing Comma）、包含了未转义的换行符或特殊控制字符等。点击格式化后会显示浏览器解析器返回的错误信息；具体位置格式因浏览器而异。'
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
    description: 'UTF-8 文本与 Base64 双向转换、URL 安全 Base64 编码，以及本地图片转 Data URI 与预览。',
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
        a: '工具按 UTF-8 编解码，支持中文与 Emoji。若原始字节采用 GBK 等其他字符集，需先确认编码；图片或压缩文件不能直接作为文本解码。'
      }
    ]
  },
  {
    id: 'hash',
    name: '散列哈希计算 (MD5/SHA)',
    slug: 'tools/hash',
    category: 'crypto',
    description: '计算文本的 MD5（32 位及截取的 16 位）、SHA-1、SHA-256、SHA-512 摘要，支持大小写切换和摘要比对。',
    keywords: ['MD5在线计算', 'SHA256哈希', 'SHA1计算', 'SHA512', '文本摘要对比'],
    icon: 'Hash',
    isHot: true,
    faqs: [
      {
        q: 'MD5 是可逆的加密算法吗？',
        a: '不是。MD5 是一种不可逆的单向散列算法（Hash），无法直接通过数学公式逆向推导出原始明文。市面上的所谓的“解密”实质上是通过海量预计算字典（彩虹表）进行查表匹配。'
      },
      {
        q: '哪种哈希算法目前最安全？',
        a: '文件或消息的普通摘要可选 SHA-256 / SHA-512。密码存储应使用专用的 Argon2id、scrypt 或 bcrypt，并正确配置盐和成本参数；本页不提供密码存储方案。MD5 和 SHA-1 不适合需要抗碰撞能力的用途。'
      }
    ]
  },
  {
    id: 'url-encoder',
    name: 'URL 编解码 & 参数解析',
    slug: 'tools/url-encoder',
    category: 'encode',
    description: '使用 encodeURIComponent 或 encodeURI 编码、解码文本，并将 URL 查询参数解析为表格与 JSON。',
    keywords: ['URL编码', 'URL解码', 'encodeURIComponent', '网址转义', 'Query参数解析', 'URL解析器'],
    icon: '%20',
    isHot: false,
    faqs: [
      {
        q: 'encodeURI 和 encodeURIComponent 有什么区别？',
        a: 'encodeURI 用于对完整 URL 进行编码，不会对 URL 特殊符号（如 : / ? # & =）进行转义；而 encodeURIComponent 会转义 &、=、/、? 等分隔符，专门用于 URL 查询参数的编码。'
      }
    ]
  },
  {
    id: 'timestamp',
    name: 'Unix 时间戳转换',
    slug: 'tools/timestamp',
    category: 'dev',
    description: '秒或毫秒时间戳转北京时间、UTC 与 ISO 8601；按明确时区将日期转为时间戳，并查看当前时间。',
    keywords: ['时间戳转换', 'Unix时间戳', '毫秒时间戳', '北京时间转时间戳', '日期转时间戳', '在线时钟'],
    icon: 'Time',
    isHot: true,
    faqs: [
      {
        q: '什么是 Unix 时间戳（Unix Epoch）？',
        a: 'Unix 时间戳是指从协调世界时（UTC）1970年1月1日00:00:00开始所经过的总秒数（或毫秒数），不考虑闰秒，是计算机系统中跨时区交换数据的标准时间表示法。'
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
    description: '使用 JavaScript 正则表达式实时高亮匹配结果、统计匹配次数、预览文本替换，提供常用表达式示例。',
    keywords: ['正则表达式测试', 'Regex在线测试', '正则表达式大全', '正则匹配高亮', '正则替换'],
    icon: '/.*/',
    isHot: true,
    faqs: [
      {
        q: '支持哪些常用的正则表达式修饰符（Flags）？',
        a: '支持 g（全局匹配）、i（忽略大小写）、m（多行锚点）、s（点号匹配换行）和 u（Unicode）选项。使用的是当前浏览器的 JavaScript RegExp 引擎。'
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
    description: '快速解码 JSON Web Token (JWT) 的 Header、Payload 和 Signature，显示 exp 声明的过期时间与当前状态；本工具不验证签名。',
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
    description: '逐行比较两段文本或代码，标记新增和删除行，支持结果序号及忽略行尾空白。',
    keywords: ['文本对比', '代码比对', '文本差异', 'Text Diff', '在线比对工具'],
    icon: 'Diff',
    isHot: false,
    faqs: [
      {
        q: '文本差异比对算法是如何工作的？',
        a: '本工具按行使用最长公共子序列（LCS）寻找共同内容，并标记新增与删除行。忽略空白选项只忽略行尾空白；行内修改会表现为删除旧行并新增一行。大型文件建议使用本地版本控制工具。'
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
        a: '随机源来自浏览器 Web Crypto API。安全性还取决于长度、字符集和使用方式。请为不同账号使用独立密码，并在密码管理器中保存；字符类别勾选控制可选字符集合，不保证每一类都出现。'
      }
    ]
  },
  {
    id: 'html-entity',
    name: 'HTML 实体编码转换',
    slug: 'tools/html-entity',
    category: 'encode',
    description: '转义 HTML 文本中的 &、<、>、双引号和单引号，或解码 HTML 实体。输出上下文不同，安全处理方式也不同。',
    keywords: ['HTML实体编码', 'HTML转义', 'HTML反转义', 'HTML文本转义', '特殊字符编码'],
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
    name: 'CRON 五字段校验与说明',
    slug: 'tools/cron',
    category: 'dev',
    description: '校验 Linux Crontab 五字段数字表达式，显示各字段含义，并提供每分钟、工作日、每月等常用预设。',
    keywords: ['CRON表达式', '定时任务', 'CRON生成器', 'CRON解析', 'Crontab生成'],
    icon: 'Cron',
    isHot: false,
    faqs: [
      {
        q: 'Linux Crontab 与 Java Quartz/Spring 的 CRON 有什么区别？',
        a: '本页仅支持 Linux Crontab 的五字段数字写法（分、时、日、月、周），包括 *、逗号、范围和步长。Spring/Quartz 的秒字段及 ?、L、W、# 不在本页支持范围内，不能直接互换。'
      }
    ]
  },
  {
    id: 'http-status',
    name: 'HTTP 状态码速查表',
    slug: 'tools/http-status',
    category: 'dev',
    description: '查询常用 HTTP 状态码的中文含义，区分认证、权限、缓存与网关错误，附接口联调排查步骤。',
    keywords: ['HTTP状态码', '404状态码', '500错误', '301重定向', '200 OK', 'HTTP Header速查'],
    icon: 'HTTP',
    isHot: false,
    faqs: [
      {
        q: '301 永久重定向与 302 临时重定向对 SEO 有什么影响？',
        a: '301/308 表示永久迁移，是搜索引擎选择目标 URL 为规范网址的强信号；302/307 表示临时迁移。Google 会结合其他信号决定规范网址，重定向不能保证排名或收录。'
      }
    ]
  }
];
