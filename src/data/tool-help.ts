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
    purpose: '适合检查测试环境 JWT 的 Header、Payload 和 exp 等声明。看到可读内容不代表签名有效，也不代表请求已经通过服务端身份验证。',
    steps: ['粘贴以点号分隔的三段 JWT，移除外层 Bearer 前缀。', '查看 Header 中的 alg 和 Payload 中的业务字段。', '核对 exp 时间和单位，再到服务端验证签名、发行者和受众。'],
    example: { input: 'Payload 中的字段: {"exp": 0}', output: 'exp 对应 UTC 1970-01-01 00:00:00，已过期', action: '查看包含 exp 声明的测试令牌' },
    limits: ['不支持 JWE 五段加密令牌，不验证签名，不接收签名密钥。', 'JWT 的时间声明使用秒；浏览器时钟不准确会影响页面上的过期判断。', '请使用脱敏测试令牌。正式环境的权限判断始终应在服务端完成。'],
    related: ['timestamp', 'base64', 'json-formatter'],
    reference: { title: 'JSON Web Token 标准（RFC 7519）', url: 'https://www.rfc-editor.org/rfc/rfc7519' },
  },
  diff: {
    purpose: '适合检查配置、接口响应或代码片段在修改前后的逐行变化。先统一文本格式可以减少仅由缩进或字段顺序造成的干扰。',
    steps: ['在左侧放旧文本，右侧放新文本，再点击开始比对。', '绿色加号代表新增行，红色减号代表删除行。行内改动会显示为一删一增。', '仅当行尾空格无意义时开启忽略空白；JSON 可先用格式化工具统一缩进。'],
    example: { input: '旧文本: A\nB\n新文本: A\nC', output: ' A\n-B\n+C', action: '关闭忽略空白后比对' },
    limits: ['使用逐行 LCS 算法，时间与空间随两侧行数乘积增长；页面会限制过大的比较。', '忽略空白只忽略行尾空白，保留行首缩进和行内空格。', '输出行号是对比结果的序号，不是文件的独立双侧行号。'],
    related: ['json-formatter', 'regex', 'hash'],
    reference: { title: 'Git diff 使用参考', url: 'https://git-scm.com/docs/git-diff' },
  },
  generator: {
    purpose: '适合生成随机密码候选值、测试数据标识符或批量 UUID v4。随机数来源是浏览器 Web Crypto API，结果在本地生成。',
    steps: ['选择密码长度与可用字符集，点击生成新密码。', '如需手工录入可排除易混淆字符；勾选字符集不表示每一类必定出现。', 'UUID 区域设置数量、大小写和连字符格式，再复制结果。'],
    example: { input: '生成 1 个标准 UUID v4', output: '形状示例: xxxxxxxx-xxxx-4xxx-[89ab]xxx-xxxxxxxxxxxx', action: '生成 UUID；每次结果不同，x 表示十六进制位' },
    limits: ['UUID 用于标识，不应直接用作访问令牌或密码。', '共享设备上的剪贴板、浏览器扩展和屏幕录制可能暴露生成内容。', '生成内容不会作为历史记录保存；关闭页面前请自行妥善保管需要的结果。'],
    related: ['hash', 'jwt', 'base64'],
    reference: { title: 'UUID v4 格式（RFC 9562）', url: 'https://www.rfc-editor.org/rfc/rfc9562#section-5.4' },
  },
  'html-entity': {
    purpose: '适合把 HTML 代码以文本展示在页面上，或还原接口中已经编码的实体字符。实体编码与 URL 编码、JSON 转义的规则不同。',
    steps: ['输入 HTML 文本，点击 HTML 转义，查看特殊符号的实体表示。', '对已经转义的字符串使用实体还原；不要重复转义同一份数据。', '复制结果到目标环境后确认上下文；本工具只输出文本，不执行输入的 HTML。'],
    example: { input: '<b>A & B</b>', output: '&lt;b&gt;A &amp; B&lt;/b&gt;', action: '点击“HTML 转义”' },
    limits: ['HTML 实体转义不是通用 XSS 清洗器，不能直接保护 JavaScript、CSS 或 URL 上下文。', '反转义结果仍可能包含不可信标签；展示原文可使用 textContent，不要直接放进 innerHTML。', '解码采用浏览器 HTML 实体规则，不是严格 XML 实体解析器。'],
    related: ['url-encoder', 'json-formatter', 'regex'],
    reference: { title: 'HTML 命名字符引用', url: 'https://html.spec.whatwg.org/multipage/named-characters.html' },
  },
  cron: {
    purpose: '适合检查 Linux Crontab 的五字段任务计划。选择预设后再调整数字范围，能减少把分钟和小时位置写反的错误。',
    steps: ['按“分 时 日 月 周”输入五个字段，或选择常用预设。', '查看校验结果和各字段含义。分钟和小时字段的步长分别在各自字段范围内计算。', '在实际调度器中核对服务器时区与运行日志；本页不会创建或执行定时任务。'],
    example: { input: '0 9 * * 1-5', output: '每周一至周五 09:00 执行（使用调度器时区）', action: '选择工作日预设' },
    limits: ['仅支持五字段数字写法及 *、逗号、范围、步长；不支持 Spring/Quartz 秒字段、名称、?、L、W、#。', '日与周同时受限时，传统 Linux cron 按任一匹配执行；调度器实现可能存在差别。', '语法有效不保证日期一定存在，例如 2 月 31 日。这里不预测下一次执行时间。'],
    related: ['timestamp', 'http-status', 'diff'],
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
