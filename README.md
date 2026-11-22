# DevTools 极客工具箱

在线访问：**https://json.suanss.com/**

面向研发与接口联调的纯本地浏览器开发工具箱（Astro 静态站，托管于 Cloudflare Pages）。所有工具输入均在当前浏览器本地计算，不上传服务器，无需注册。

## 在线工具与排错指南

- **首页目录**：https://json.suanss.com/
- **核心工具**：
  - [JSON 格式化 & 校验（支持折叠树视图、转 TypeScript / Go）](https://json.suanss.com/tools/json-formatter/)
  - [Base64 编解码 & 图片转 Data URI](https://json.suanss.com/tools/base64/)
  - [Unix 时间戳与时区换算](https://json.suanss.com/tools/timestamp/)
  - [JWT 令牌解码与过期时间排查](https://json.suanss.com/tools/jwt/)
  - [正则表达式在线测试](https://json.suanss.com/tools/regex/)
  - [MD5 / SHA 散列哈希计算](https://json.suanss.com/tools/hash/)
  - [文本差异比对 (Diff)](https://json.suanss.com/tools/diff/)
  - [随机密码 & UUID v4 生成器](https://json.suanss.com/tools/generator/)
  - [HTML 实体编码转换](https://json.suanss.com/tools/html-entity/)
  - [CRON 五字段校验](https://json.suanss.com/tools/cron/)
  - [HTTP 状态码速查](https://json.suanss.com/tools/http-status/)
  - [URL 编解码 & Query 参数解析](https://json.suanss.com/tools/url-encoder/)
- **技术排错指南**：https://json.suanss.com/guides/（涵盖 JSON 语法报错、19 位雪花 ID 大整数精度丢失、Base64URL 编码、Unix 时区与 JWT `exp` 排查）

### SuanSuan Tools 相关站点
- 根域主页：https://suanss.com/
- CutImage 在线图片工具：https://imagetools.suanss.com/
- SnapSaver 安卓浏览器官网：https://snapsaver.suanss.com/

## 开发与验证

```sh
npm install
npm run dev
npm run check
```

`npm run check` 依次运行 5 项工具回归测试、Astro 静态构建和 SEO/样式表产物检查（含规范网址、唯一标题与描述、编译后的 `_astro/*.css` 样式表、JSON-LD、站内链接、站点地图及 404 检查）。

构建输出为 `dist/`，包含 **23 个可索引页面**及 1 个 `noindex` 的 404 页面。

## Cloudflare Pages 部署配置（Git 关联）

- **Framework preset**：`Astro`
- **Production branch**：`main`
- **Build command**：`npm run build`
- **Build output directory**：`dist`
- **Custom domain**：`json.suanss.com`

本地手动发布（需有效 Cloudflare 登录）：

```sh
npm run check
npm run deploy
```

## 内容与 SEO 维护

- 工具元数据、联系邮箱与广告开关：`src/config/site.ts`（当前 `showAds: false`，保留 `ca-pub-1351402912518551` 账号验证与 `public/ads.txt`）。
- 工具操作步骤、示例与边界：`src/data/tool-help.ts`。
- 使用指南：`src/pages/guides/*.md`。
- 站点地图：`src/pages/sitemap.xml.ts` 直接生成规范 URL 清单；历史入口 `/sitemap-0.xml` 与 `/sitemap-index.xml` 通过 `public/_redirects` 301 重定向到 `/sitemap.xml`。
- 站内链接、canonical 与 sitemap 统一保留结尾斜杠；404 不声明 canonical 且设为 `noindex`。
