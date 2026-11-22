# DevTools 极客工具箱

生产地址：https://json.suanss.com/ 。Astro 静态站，部署于现有 Cloudflare Pages 项目 `json-tools`。

提供 12 款浏览器本地开发工具，以及围绕 JSON 校验、Base64 参数和时间戳时区的使用指南。页面说明当前实现范围，不承诺 Google 收录、排名或 AdSense 审核结果。

## 开发与验证

```sh
npm install
npm run dev
npm run check
```

`check` 依次运行工具回归测试、静态构建和 SEO 产物检查。SEO 检查覆盖规范网址、唯一标题与描述、结构化数据、站内链接、站点地图、404 和经典脚本变量冲突。浏览器验证另见 `docs/seo-adsense-audit.md`。

```sh
npm run build
npm run preview
```

构建输出为 `dist/`，含 21 个可索引页面及一个禁止索引的 404 页面。工具计算在浏览器中完成；网站请求和第三方服务的数据处理参见 `/privacy/`。

## 内容维护

- 工具名称、真实功能描述、联系邮箱与广告设置：`src/config/site.ts`。
- 工具的独立步骤、可复现示例、边界与技术依据：`src/data/tool-help.ts`。
- 使用指南：`src/pages/guides/*.md`。修改正文后才更新对应日期。
- `src/pages/sitemap.xml.ts` 直接生成 URL 清单。新增可索引页面时同步维护其中的 `entries`，SEO 校验会核对地图与实际页面是否一致。
- `sitemap.xml` 是主入口，历史已提交的 `sitemap-0.xml` 与 `sitemap-index.xml` 保留单次 301 到主入口。没有可靠的逐页修改记录时省略 `lastmod`，不要使用每次构建的时间代替页面修改时间。
- 站内链接、canonical 和 sitemap 统一使用结尾斜杠。404 不声明 canonical，设为 `noindex`。

## AdSense

发布商账号沿用 `ca-pub-1351402912518551`，通过 `google-adsense-account` 元标签及 `ads.txt` 提供账号识别。当前 `showAds: false`，不会加载广告脚本或渲染空广告位。

审核通过后，先在 AdSense 创建真实广告单元并填写 `slots`，再设置 `showAds: true`。不要使用示例单元 ID。启用展示前，按实际第三方行为更新隐私说明，并在 AdSense 的“隐私权和消息”中配置适用的 Google 认证 CMP / 隐私消息；这一步需要结合实际投放地区确认。

**后台登记的站点是 `suanss.com`。** 主域名由另一个 Cloudflare 项目 `snapsaverbrowser` 服务。子域名的 `ads.txt` 不会替主域名创建同路径文件，本次已在其源码 `E:/A_Web/snapsaver` 新增 `ads.txt` 并更新打包清单，已发布且主域名返回 HTTP 200。发布商行与本项目 `public/ads.txt` 一致。后续主站发布请保留该文件及清单项。

主域名已有其他内容，AdSense 反馈不能只按本子站理解。重新申请前应检查主站以及参与投放的页面质量与导航，而非只补文章数量。

## 发布

```sh
npm run check
npm run deploy
```

现有部署命令指定 Pages 项目 `json-tools` 和生产分支 `main`。需要有效的 Cloudflare 登录。发布后核对首页、`/guides/`、`/robots.txt`、`/sitemap.xml`、`/sitemap-0.xml`、`/ads.txt` 和一个不存在的 URL。

Google Search Console 网域资源已经验证，不需要凭空填写 HTML 验证码。原先提交的 `https://json.suanss.com/sitemap.xml` 可继续使用。更新上线后可对首页和主要工具页请求索引；请求并不保证收录，按 URL 检查报告判断下一步。
