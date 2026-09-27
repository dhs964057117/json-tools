# 🚀 DevTools 极客在线工具箱

> 参考 **sojson.com** 深度重构的现代化、高颜值、极速开发人员在线工具箱。
> **100% 浏览器本地运算**，数据零上传，零泄漏风险；深度整合 **Google AdSense** 变现支持、**全站 SEO 优化**（Schema.org JSON-LD 结构化数据、自动 Sitemap、OpenGraph），专为 **Cloudflare Pages** 零成本全球边缘托管设计。

---

## ✨ 核心特性

- 🛡️ **100% 客户端本地计算**：JSON 格式化、文本加解密、Base64 编解码等均在本地浏览器沙箱运行，断网仍可使用，彻底杜绝数据泄露。
- ⚡ **毫秒级极速响应**：基于 Astro 现代化引擎与纯静态生成（SSG），配合 Cloudflare 全球 300+ CDN 边缘节点，首屏加载亚秒级。
- 🔍 **Google Search 深度 SEO 优化**：
  - 自动生成符合 Google 规范的 `sitemap-index.xml` 与 `robots.txt`。
  - 深度集成 **Schema.org JSON-LD** 结构化数据：包含 `WebSite`（带 SearchAction）、`WebApplication`、`BreadcrumbList` 面包屑与 `FAQPage`（帮助在 Google 搜索结果中呈现富文本 FAQ 折叠问答框）。
  - 精准优化的 Title / Description / OpenGraph / Twitter Cards 社交分享元标签。
  - 每个工具页面均附带详细技术说明、使用指南与排错说明，摆脱传统单页工具“低内容质量”惩罚。
- 💰 **Google AdSense 变现就绪**：
  - 预置 `public/ads.txt` 规范文件。
  - 预设标准化合规页面：**隐私政策 (`/privacy`)**、**服务条款 (`/terms`)**、**关于我们 (`/about`)**、**联系反馈 (`/contact`)**，严格满足 Google 审核必备条件。
  - 内置 `<AdBanner />` 响应式广告位组件与测试占位预览模式。
  - 集中配置文件 `src/config/site.ts`，填入 `ca-pub-XXXX` 即可全站自动点亮广告。
- ☁️ **Cloudflare Pages 零成本无缝部署**：
  - 输出纯静态 `dist/` 资源目录。
  - 内置 `wrangler.toml`、`public/_headers`（安全响应头与缓存优化）、`public/_redirects`（重定向规则）。
  - 支持 GitHub/GitLab 提交后自动触发构建，或通过命令行一键部署。

---

## 🛠️ 已包含的核心工具清单

| 分类 | 工具名称 | 对应路由 | 功能亮点 |
| :--- | :--- | :--- | :--- |
| **JSON** | [JSON 格式化 & 校验](/tools/json-formatter) | `/tools/json-formatter` | 2/4 空格美化、单行压缩、转义/反转义、Key排序、转 TypeScript 接口、转 Go 结构体 |
| **编码** | [Base64 编解码 & 图片转换](/tools/base64) | `/tools/base64` | UTF-8 中文不乱码、URL-Safe 模式、本地图片转 DataURI 与实时预览 |
| **加密** | [散列哈希计算 (MD5/SHA)](/tools/hash) | `/tools/hash` | MD5 (16/32位大小写)、SHA-1、SHA-256、SHA-512、哈希一致性比对器 |
| **编码** | [URL 编解码 & 参数解析](/tools/url-encoder) | `/tools/url-encoder` | encodeURIComponent/encodeURI、Query 参数表格化提取与转 JSON |
| **运维** | [Unix 时间戳转换](/tools/timestamp) | `/tools/timestamp` | 秒/毫秒双向转换、实时跳动秒表、常用相对时间计算 |
| **文本** | [正则表达式在线测试](/tools/regex) | `/tools/regex` | 实时高亮匹配与捕获组、支持常用正则大全速选、正则批量替换 |
| **加密** | [JWT 令牌解码 & 调试](/tools/jwt) | `/tools/jwt` | Header / Payload / Signature 拆解、过期时间与倒计时检测 |
| **文本** | [文本差异比对 (Diff)](/tools/diff) | `/tools/diff` | 基于 Myers LCS 算法、逐行增删标红标绿、忽略空白对比 |
| **运维** | [随机密码 & UUID 生成器](/tools/generator) | `/tools/generator` | CSPRNG 加密真随机数、批量 UUID v4 生成 |
| **编码** | [HTML 实体转义](/tools/html-entity) | `/tools/html-entity` | HTML 标签转义防御 XSS、实体字符反转义 |
| **运维** | [CRON 表达式生成与反解](/tools/cron) | `/tools/cron` | 5位/6位定时任务配置、通俗中文语义反解、预设常用规则 |
| **运维** | [HTTP 状态码速查表](/tools/http-status) | `/tools/http-status` | 1xx ~ 5xx 状态码规范全收录、RFC 标准与故障排查建议 |

---

## 🏃 快速开始与本地开发

### 1. 启动本地开发服务
```bash
npm run dev
```
打开浏览器访问 [http://localhost:4321](http://localhost:4321) 即可体验。

### 2. 执行静态构建
```bash
npm run build
```
执行后会在 `dist/` 目录下生成全部预渲染的高性能 HTML/CSS/JS 文件及 `sitemap-index.xml`。

---

## ☁️ 部署到 Cloudflare Pages 指南

### 方案 A：通过 GitHub / GitLab 持续集成（推荐）
1. 将当前项目推送到您的 GitHub 或 GitLab 仓库：
   ```bash
   git init
   git add .
   git commit -m "feat: initial devtools release"
   git remote add origin https://github.com/<您的用户名>/json-tools.git
   git push -u origin main
   ```
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
3. 进入 **Workers & Pages** -> 点击 **Create application** -> 选择 **Pages** -> 点击 **Connect to Git**。
4. 选择刚才推送的仓库，设置构建配置：
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. 点击 **Save and Deploy**，Cloudflare Pages 将在几十秒内自动完成构建并在全球边缘上线！

### 方案 B：使用 Wrangler 命令行一键部署
如果您希望不通过 Git 直接从本地发布：
```bash
# 登录 Cloudflare 账号
npx wrangler login

# 一键构建并发布
npm run deploy
```

---

## 💰 Google AdSense 接入配置步骤

1. **修改网站全局配置**：
   打开 [`src/config/site.ts`](file:///src/config/site.ts)，找到 `adsense` 项：
   ```ts
   adsense: {
     enabled: true,
     // 替换为您在 Google AdSense 后台的发布商 ID
     publisherId: 'ca-pub-1234567890123456', 
     testMode: false,
     // ...
   }
   ```
2. **配置 `ads.txt`**：
   打开 [`public/ads.txt`](file:///public/ads.txt)，将占位符替换为您的发布商代码：
   ```txt
   google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
   ```
3. **提交 AdSense 审核技巧**：
   - 本项目已预置了合规的 `/privacy`、`/terms`、`/about`、`/contact` 页面，绝大多数工具站因“缺乏内容或无导航”被拒，而本项目每个页面均有丰富的 SEO 介绍与 FAQ，极大提升审核通过率。
   - 建议在网站部署并绑定自定义域名（如 `tools.yourdomain.com`）后提交审核。

---

## 🔍 Google Search Console 提交与收录优化

1. 访问 [Google Search Console](https://search.google.com/search-console/)。
2. 添加资源（URL 前缀或网域）：输入您部署后的域名（例如 `https://devtool.pages.dev`）。
3. **完成所有权所有权验证**：
   - 方式 1（HTML 标记）：复制 Google 提供的 `<meta name="google-site-verification" content="XXXX" />` 中的代码，填入 [`src/config/site.ts`](file:///src/config/site.ts) 的 `googleSiteVerification` 字段后重新构建发布。
   - 方式 2（Cloudflare DNS 验证）：如果是自定义域名，可直接在 Cloudflare 后台一键添加 TXT 记录。
4. **提交站点地图**：
   - 在 Search Console 左侧菜单点击 **站点地图 (Sitemaps)**。
   - 输入 `sitemap-index.xml` 并点击提交。
5. **请求编入索引**：
   - 在搜索框中输入首页 `https://你的域名/` 及核心工具页（如 `/tools/json-formatter`），点击 **“请求编入索引”**，通常 1-3 天内即可被 Google 正式收录。
