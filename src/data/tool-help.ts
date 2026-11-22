export interface ToolHelp {
  purpose: string;
  steps: string[];
  example: { input: string; output: string; action: string };
  limits: string[];
  related: string[];
  guide?: { slug: string; title: string };
  reference: { title: string; url: string };
}

export const toolHelp: Record<string, ToolHelp> = {
  'json-formatter': {
    purpose: '适合检查接口响应、整理配置文件，以及为现有 JSON 数据生成类型草稿。格式化只改变排版；校验失败时请先修正输入，不要将 JavaScript 对象字面量当成 JSON。',
    steps: ['把完整 JSON 放入左侧输入框，点击“格式化 (2空格)”或“4空格”。', '根据状态栏排查双引号、尾随逗号和未转义字符，再查看右侧输出。', '按需压缩、排序或生成类型草稿；复制和下载前核对字段及数字精度。'],
    example: { input: '{"name":"DevTools","enabled":true}', output: '{\n  "name": "DevTools",\n  "enabled": true\n}', action: '点击“格式化 (2空格)”' },
    limits: ['严格遵循 JSON.parse 规则，不会自动替换单引号或删除字符串中的逗号。', 'JavaScript 数值超过安全整数范围可能失去精度；订单号、账号等长数字应在源数据中表示为字符串。重复键可能被后值覆盖。', 'TypeScript / Go 输出从样本推断，不等同于完整 Schema；混合类型数组、可选字段和复杂键名需要人工复核。'],
    related: ['diff', 'jwt', 'url-encoder'],
    guide: { slug: 'json-validation', title: '接口 JSON 报错：从语法检查到长整数保护' },
    reference: { title: 'JSON 数据交换格式（RFC 8259）', url: 'https://www.rfc-editor.org/rfc/rfc8259' },
  },
  base64: {
    purpose: '适合调试 UTF-8 文本编码、查看接口中的 Base64 字段，以及把本地小图片转为 Data URI。Base64 是编码，拿到结果的人可以还原内容。',
    steps: ['文本模式下输入原文，点击“编码”；要还原时把 Base64 放回输入框并点击“解码”。', '用于 URL 或 JWT 的数据可勾选 URL-Safe；不要把普通 Base64 中的 + 直接拼进查询字符串。', '图片模式选择本地图片，复制生成的完整 Data URI；图片读取发生在浏览器中。'],
    example: { input: '你好', output: '5L2g5aW9', action: '在文本模式点击“编码”' },
    limits: ['文本解码按 UTF-8 解释字节，GBK 文本、二进制文件或被截断的数据可能无法转换。', '图片编码通常增加约三分之一体积，另加 Data URI 前缀；较大的图片一般更适合独立文件。', '本页提供图片转 Data URI 和本地预览，不提供任意 Base64 二进制文件的恢复服务。'],
    related: ['url-encoder', 'jwt', 'html-entity'],
    guide: { slug: 'base64-url-safe', title: 'Base64 放进 URL 后为什么出现空格或解码失败？' },
    reference: { title: 'Base64 与 Base64URL 编码（RFC 4648）', url: 'https://www.rfc-editor.org/rfc/rfc4648' },
  },
  hash: {
    purpose: '适合计算一段已知文本的摘要或对照接口签名调试中的摘要值。本页计算的是文本字节的哈希，不包含密钥签名或文件上传校验。',
    steps: ['将原文粘贴到输入框，保留需要参与计算的空格与换行。', '从结果中选择所需算法；16 位 MD5 是 32 位 MD5 的中间 16 个字符。', '粘贴已知摘要到比对器中核对；大小写仅改变十六进制表示，不改变摘要字节。'],
    example: { input: 'abc', output: 'SHA-256: ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', action: '输入文本后查看 SHA-256（不含换行）' },
    limits: ['末尾换行、CRLF/LF 和不同 Unicode 规范化形式都可能改变摘要。', '普通哈希不等同于 HMAC；本页没有 HMAC 或“MD5 解密”功能。', 'MD5 / SHA-1 不适合需要抗碰撞能力的用途。普通 SHA 摘要也不适合直接保存密码。'],
    related: ['base64', 'generator', 'diff'],
    reference: { title: 'Web Crypto digest 方法', url: 'https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest' },
  },
  'url-encoder': {
    purpose: '适合构造包含中文、空格或特殊符号的查询参数，并检查接口收到的参数值。编码完整 URL 和编码单个参数值需要使用不同模式。',
    steps: ['单个参数值选择 encodeURIComponent；已有完整网址可选 encodeURI。', '点击编码或解码，避免对已编码内容重复编码。', '粘贴完整 URL 或 key=value 形式的查询字符串，点击解析参数查看表格。'],
    example: { input: 'a+b c', output: 'a%2Bb%20c', action: '选择 encodeURIComponent 并编码' },
    limits: ['URLSearchParams 按表单查询规则把 + 解释为空格；字面加号必须使用 %2B。', '重复参数会逐行列出；导出的 JSON 对同名参数只保留最后一个值。', '百分号编码不是加密，URL 中的内容可能进入浏览器历史和服务器日志。'],
    related: ['base64', 'json-formatter', 'html-entity'],
    guide: { slug: 'base64-url-safe', title: '区分 Base64URL、百分号编码和查询参数中的加号' },
    reference: { title: 'URLSearchParams 标准', url: 'https://url.spec.whatwg.org/#interface-urlsearchparams' },
  },
  timestamp: {
    purpose: '适合对照前端毫秒时间戳、后端秒时间戳和日志中的 UTC 日期。同一时刻的 Unix 时间戳不随时区改变，改变的是日期的显示方式。',
    steps: ['输入时间戳并明确选择秒或毫秒；自动模式只适合常见长度的数据。', '同时查看北京时间、UTC 和 ISO 8601，避免把 UTC 的显示值当成本地时间。', '日期转时间戳时选择日期所属时区；带 Z 或 +08:00 的 ISO 输入以自身时区为准。'],
    example: { input: '0（秒）', output: 'UTC: 1970-01-01T00:00:00.000Z\n北京时间: 1970-01-01 08:00:00', action: '选择“秒 (Seconds)”并转换' },
    limits: ['10 位秒和 13 位毫秒是当代常见长度，不是所有历史或未来时间戳的固定规则。', '无时区日期必须说明时区；本页提供北京时间、UTC 或浏览器本地时区。', 'JavaScript Date 使用毫秒精度；不处理闰秒、微秒或纳秒精度。'],
    related: ['jwt', 'cron', 'json-formatter'],
    guide: { slug: 'unix-timezone', title: '秒、毫秒与时区：避免日志时间差八小时' },
    reference: { title: 'JavaScript Date 的时间表示', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date' },
  },
  regex: {
    purpose: '适合快速检查文本提取规则、验证匹配范围和预览替换结果。表达式使用 JavaScript RegExp 语法，迁移到 Java、PHP 或数据库前需要确认对应引擎的差异。',
    steps: ['输入表达式本体，不要额外包裹 /…/；在测试框中放入有代表性的样本。', '需要匹配全部结果时启用 g，跨行锚点用 m，点号匹配换行用 s。', '在替换框输入文本或 $1 等捕获组引用，检查替换预览。'],
    example: { input: '表达式: \\d+\n文本: A12 B34\n标志: g', output: '2 处匹配：12、34', action: '输入表达式与测试文本' },
    limits: ['预设是测试起点，不能代替业务校验；例如邮箱正则不能确认地址是否真实可用。', '不要对长文本使用可能产生灾难性回溯的嵌套量词；测试在主线程执行，复杂规则可能让页面失去响应。', 'u 标志支持 Unicode 属性转义；不同浏览器对新语法的支持可能不同。'],
    related: ['diff', 'html-entity', 'json-formatter'],
    reference: { title: 'JavaScript 正则表达式参考', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions' },
  },
  jwt: {
    purpose: '适合检查测试环境 JWT 的 Header、Payload 和 exp/iat/nbf 等时间声明，快速定位过期时间单位写错（秒与毫秒混用）、字段缺失或签发方不匹配等问题。看到可读内容不代表签名有效，也不代表请求已经通过服务端身份验证。',
    steps: ['粘贴以点号分隔的三段 JWT，确保移除外层 Authorization 头的 Bearer 前缀与多余空白。', '查看 Header 中的 alg/typ 字段，以及 Payload 中的 sub、iss、aud 与自定义业务声明。', '核对 exp 过期时间（RFC 7519 规定为 10 位秒级时间戳），再到服务端完成签名、发行者与受众校验。'],
    example: { input: 'Payload 中的字段: {"sub": "u_1024", "exp": 0}', output: 'exp 对应 UTC 1970-01-01 00:00:00，已过期；可配合时间戳工具核对具体日期', action: '查看包含 exp 声明的测试令牌' },
    limits: ['不支持 JWE 五段加密令牌，不验证签名，也不接收或存储任何签名密钥。', 'JWT 的时间声明使用秒而非毫秒；浏览器本地时钟偏差会影响页面上显示的“是否已过期”提示。', '请使用脱敏测试令牌；正式环境的权限与签名校验始终应在服务端完成。'],
    related: ['timestamp', 'base64', 'json-formatter'],
    guide: { slug: 'jwt-debug-common-errors', title: 'JWT 解析与过期时间排查：exp 秒/毫秒混用与 Base64URL 常见坑' },
    reference: { title: 'JSON Web Token 标准（RFC 7519）', url: 'https://www.rfc-editor.org/rfc/rfc7519' },
  },
  diff: {
    purpose: '适合在发布前或接口联调时，逐行比对配置文件（Nginx、YAML、.env）、接口 JSON 响应或代码片段修改前后的变化。先统一缩进与键顺序可以大幅减少格式噪音，把注意力集中在真正变更的业务字段上。',
    steps: ['在左侧放入变更前的旧文本，右侧放入变更后的新文本，点击开始比对。', '绿色加号（+）标记新增行，红色减号（-）标记删除行；同一行的局部修改会展示为删旧增新两行。', '如两侧只是行尾多出空格，可勾选忽略行尾空白；比对 JSON 时建议先用 JSON 格式化工具执行“Key 排序”再回来比对。'],
    example: { input: '旧文本:\ntimeout=30\nretry=2\n新文本:\ntimeout=60\nretry=2\ncache=true', output: '-timeout=30\n+timeout=60\n retry=2\n+cache=true', action: '关闭忽略空白后逐行比对配置项' },
    limits: ['使用逐行最长公共子序列（LCS）算法，时间与内存开销随两侧行数乘积增长；页面会拦截过大的输入以防浏览器卡死。', '忽略空白仅忽略行尾空白，不会吞掉 Python/YAML 中有语义的行首缩进或行内空格。', '输出左侧编号为合并后的结果行号，并非双文件各自的原始行号；超大文件或目录级对比建议使用本地 git diff。'],
    related: ['json-formatter', 'regex', 'hash'],
    guide: { slug: 'json-validation', title: '接口 JSON 报错：结合格式化与文本对比核对修复结果' },
    reference: { title: 'Git diff 使用参考', url: 'https://git-scm.com/docs/git-diff' },
  },
  generator: {
    purpose: '适合在初始化服务账号、配置数据库口令、生成 Webhook 密钥或构造测试数据主键时，本地批量生成高熵随机密码与标准 UUID v4。所有随机数均直接调用浏览器密码学安全接口（Web Crypto API），不经过网络传输。',
    steps: ['在密码区域设置长度（生产环境建议 16 位以上）与字符集，点击生成新密码；人工抄录场景可勾选排除 0/O、1/l/I 等易混淆字符。', '在 UUID 区域选择批量数量、大小写及是否保留连字符，点击生成后按需一键复制。', '生成完毕立即存入密码管理器或环境变量，不要明文提交到 Git 仓库或聊天记录。'],
    example: { input: '生成 1 个标准小写带连字符 UUID v4', output: '格式示例: xxxxxxxx-xxxx-4xxx-[89ab]xxx-xxxxxxxxxxxx（版本号位固定为 4，变体位为 8/9/a/b）', action: '点击生成 UUID；每次调用都会产生全新随机值' },
    limits: ['UUID v4 适用于分布式唯一标识和幂等键，不应直接当作高安全口令或会话密钥使用。', '勾选字符类别控制的是允许抽样的字符池范围，不保证极短长度下每一类字符必然出现。', '页面不保存任何历史生成记录，刷新或关闭标签页后结果即清除；共享电脑上请留意剪贴板历史。'],
    related: ['hash', 'jwt', 'base64'],
    reference: { title: 'UUID v4 格式（RFC 9562）', url: 'https://www.rfc-editor.org/rfc/rfc9562#section-5.4' },
  },
  'html-entity': {
    purpose: '适合在技术博客、邮件模板或管理后台中把 HTML 代码片段安全展示为纯文本，或者还原接口、RSS 和富文本编辑器返回的已转义实体字符串（如 &lt;、&amp;、&quot;）。编码前请先区分 HTML 实体转义、URL 百分号编码与 JSON 字符串转义，三者规则互不通用。',
    steps: ['粘贴原始 HTML 代码，点击“HTML 转义”，将 &、<、>、双引号和单引号转换为对应字符实体。', '对接口返回中已编码的实体文本点击“实体还原”，查看原始字符；避免对同一段内容反复双重转义（例如出现 &amp;lt;）。', '复制结果到目标模板时核对插入位置（标签正文、HTML 属性或脚本块），本工具只输出纯文本，不会执行输入的 HTML 或脚本。'],
    example: { input: '<a href="https://example.com?a=1&b=2">测试</a>', output: '&lt;a href=&quot;https://example.com?a=1&amp;b=2&quot;&gt;测试&lt;/a&gt;', action: '点击“HTML 转义”保留原始标签展示' },
    limits: ['HTML 实体转义仅针对 HTML 文本和常规属性上下文，不是通用的 XSS 清洗器，不能直接套用到内联 JavaScript、CSS 或 href="javascript:..." 协议检查中。', '反转义后的文本可能还原出不受信任的 <script> 标签；在前端展示原文时请使用 textContent，不要直接写入 innerHTML。', '解码遵循浏览器 HTML 实体规则，而非严格 XML DTD 实体解析器。'],
    related: ['url-encoder', 'json-formatter', 'regex'],
    reference: { title: 'HTML 命名字符引用', url: 'https://html.spec.whatwg.org/multipage/named-characters.html' },
  },
  cron: {
    purpose: '适合在配置 Linux Crontab、GitHub Actions 定时工作流或 Cloudflare Cron Triggers 前，快速校验五字段表达式的数值范围与含义，避免把“分钟”和“小时”写反（例如误把每天 9 点写成 9 0 * * *）或写成非法的 60 分钟。',
    steps: ['按“分（0-59） 时（0-23） 日（1-31） 月（1-12） 周（0-7）”五个字段顺序输入表达式，或先点击预设模板再微调。', '检查下方逐字段解析结果，确认步长（如 */15）和范围（如 1-5 表示周一至周五）符合预期。', '上线前务必核对宿主机或云平台的调度时区（例如 GitHub Actions 和 Cloudflare Cron 默认使用 UTC，与北京时间相差 8 小时）。'],
    example: { input: '30 1 * * 1-5', output: '每周一至周五 01:30 执行（若调度器为 UTC，则对应北京时间 09:30）', action: '输入五字段表达式并检查字段含义与时区换算' },
    limits: ['仅支持标准 Linux Crontab 五字段数字写法及 *、逗号、范围（-）和步长（/）；不支持 Spring/Quartz 的 6/7 字段秒位及 ?、L、W、# 扩展符号。', '当“日”与“周”两个字段同时非 * 时，传统 Vixie Cron 按“满足任一条件即触发（OR）”而非同时满足（AND）执行，不同调度器行为可能存在差异。', '语法合法不代表日历上一定存在该日期（如 0 0 31 2 *）；本页只做校验与含义说明，不模拟未来运行时间表。'],
    related: ['timestamp', 'http-status', 'diff'],
    guide: { slug: 'unix-timezone', title: '秒、毫秒与时区：避免定时任务和日志时间差八小时' },
    reference: { title: 'Linux crontab(5) 手册', url: 'https://man7.org/linux/man-pages/man5/crontab.5.html' },
  },
  'http-status': {
    purpose: '适合接口联调时快速判断请求失败发生在客户端、认证授权、应用服务还是网关。状态码只是线索，需要结合响应头、请求 ID 和服务端日志确认。',
    steps: ['输入数字或名称过滤常用状态码，例如 401、429 或 Gateway。', '先确认状态码由源站还是 CDN / 反向代理返回，再检查响应体。', '使用请求 ID 对照服务端日志；重试前确认接口幂等性与 Retry-After。'],
    example: { input: '响应: HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Bearer', output: '优先检查令牌是否存在、是否过期、是否发给正确受众；403 则进一步检查权限。', action: '按状态码查找排错方向' },
    limits: ['本页是常用码速查，并非 IANA 完整注册表。', '304 是缓存验证响应，通常不带新的资源内容；不要当成普通重定向。', '301/308 和 302/307 表达不同迁移意图，不能据此承诺搜索排名或收录。'],
    related: ['jwt', 'timestamp', 'json-formatter'],
    reference: { title: 'HTTP 状态码官方注册表', url: 'https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml' },
  },
};
