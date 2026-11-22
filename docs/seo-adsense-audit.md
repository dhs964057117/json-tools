# 2026-10-19 SEO / AdSense 检查与修复记录

## 后台与线上证据

- Search Console 资源：`sc-domain:suanss.com`。按 `https://json.suanss.com/sitemap.xml` 筛选后，报表最后更新为 **2026-10-11**：17 页未收录、0 页已收录；16 页“已发现 - 尚未编入索引”，1 页“已抓取 - 尚未编入索引”。后者为首页，上次抓取日期是 2026-09-27。
- 首页历史网址检查：Googlebot 智能手机版抓取成功，允许抓取、允许索引，用户声明的规范网址是 `https://json.suanss.com/`。因此已获得的证据不支持“robots 禁止全部抓取”这一判断。
- AdSense 登记站点为 **suanss.com**，实际拒审原因为 **低价值内容**，后台更新时间显示 2026-10-10；Ads.txt 状态为“未找到”。没有提交“已解决所有问题”的声明或再次申请 AdSense 审核。
- 公开 HTTP 检查：主域名 `https://suanss.com/ads.txt` 返回 404，主域名展示 SnapSaver；它由另一个 Cloudflare Pages 项目 **snapsaverbrowser** 服务。JSON 子站属于项目 **json-tools**。
- JSON 子站原先已返回 200，robots 允许访问，工具无斜杠网址会 308 到带斜杠网址，缺失页面返回真实 404。重复 sitemap 和元标签本身不能解释全部不收录。
- 原站的 `/og-image.png` 返回 404；联系地址为 `support@yourdomain.com`；真实广告单元仍使用示例编号。

## 本次落实

1. 明确 trailing slash 策略，统一内部导航、canonical、WebApplication URL 与 sitemap。
2. sitemap URL 清单只由 `@astrojs/sitemap` 生成。保留已提交的 `/sitemap.xml` 入口，改为引用自动清单的 sitemap index；不再将每次构建时间伪装为所有页面的修改时间。
3. 为 404 加上 noindex 并取消 canonical，补全有效社交分享图片，修复 `_astro` 缓存路径。
4. 重写工具标题和描述，移除树形视图、HMAC、Quartz、未来执行预测、完整状态码库等与实现不符的承诺。
5. 每个工具加入独立操作步骤、可复现输入输出、边界条件、官方参考和相关工具链接。增加 3 篇针对真实调试任务的指南，并接入首页、工具页和全站导航。
6. 采用用户授权公开的真实邮箱；邮件反馈明确为本地邮件客户端草稿。重写关于与隐私说明，区分工具输入、访问请求、托管服务和未来广告行为。
7. 保留 AdSense 账号元标签及正确的子域 ads.txt，关闭广告展示和示例广告位。获批后才配置真实单元、适用的隐私消息并开启展示。
8. 修复工具错误：JSON 严格校验避免改写字符串；北京时间与浏览器时区分开；日期输入明确时区并拒绝非法日期；实体解码保留标签文本；Query 参数通过 textContent 显示并保留特殊键；CRON 验证五个字段；增加 Unicode 正则选项；密码与 UUID 使用 Web Crypto；大型 LCS 对比限制行数乘积。
9. 修复原先首页分类脚本与全局搜索，以及 HTTP 状态码筛选与全局搜索的变量重名错误。正则示例中的量词花括号也改为正确展示。

## 已完成验证

- `npm run check` 通过：5 项工具回归测试、Astro 构建、SEO 产物检查。
- 产物包含 21 个可索引页面及 1 个 noindex 的 404。
- SEO 检查覆盖唯一标题/描述、正确 canonical、一个 H1、JSON-LD 可解析、内部目标可用、sitemap 与页面清单一致、没有占位账号/邮箱、审核准备阶段无广告脚本及单元、经典脚本无变量冲突。
- 浏览器：首页搜索与分类筛选；Unix 0 对应北京时间 1970-01-01 08:00:00；北京时间 2024-01-01 08:00:00 转为 1704067200 秒；实体还原保留 `<b>` 文本；URL 参数里的标签不生成节点；CRON 拒绝 60 分钟并正确解释工作日；Unicode 正则匹配中文。检查过的页面无浏览器脚本错误。
- 375 CSS 像素的手机端时间戳工具和指南页没有横向溢出，完成实际截图检查。

## 发布

- 已发布到现有 `json-tools` 项目的 `main` 分支。
- 部署结果：https://0ae7e9c0.json-tools-49k.pages.dev
- 生产域名：https://json.suanss.com/
- 生产域名已返回新版首页、使用指南导航、正确 canonical 和 AdSense 账号元标签，广告单元数量为 0。

## 主域名联动与后续审核

1. 已定位主站源码 `E:/A_Web/snapsaver`，HEAD 为 0cbee2c，与原生产部署一致。首页、robots、sitemap、CSS、JS 和 404 文件的线上/本地产物哈希一致。新增网站广告使用的 ads.txt，并加入主站打包清单（原先只有 app-ads.txt）。主站原有 32 页检查通过。
2. 主域名审核反馈为低价值内容，不能只检查 JSON 子站。需在主站项目核对内容实用性、真实功能、导航和参与投放页面；本次对主站源码的改动限定为 ads.txt 及打包清单。
3. 当前 21 页是导航与实用内容的结果，不是 Google 的最低页数要求。不存在补足固定文章数、等待固定天数就保证获批的依据。
4. 在改动实际上线、主站问题也处理后，再评估申请 AdSense 复审。索引请求和 sitemap 提交均不是收录保证。

## 官方参考

- https://support.google.com/adsense/answer/10015918
- https://support.google.com/adsense/answer/12176698
- https://support.google.com/adsense/answer/12171612
- https://support.google.com/adsense/answer/7584263
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/crawling-indexing/canonicalization

## 上线后的抓取验证

- `node scripts/verify-live.mjs` 通过：21 个规范页面直接返回 200；robots、两个 sitemap 索引、ads.txt 和分享图片可用；随机缺失页面返回真实 404 + noindex；Googlebot User-Agent 可读取内容。
- Google Search Console 对新版首页的实际抓取测试返回“网址可编入 Google 索引”。首页与 `/tools/json-formatter/` 均已成功请求索引并进入优先抓取队列。截图：`google-index-request.jpg`、`google-json-index-request.jpg`。这表示请求已提交，不表示已获得收录。

## 主域名修复发布结果

- 部署：https://0fea483f.snapsaverbrowser.pages.dev （生产分支 main）。
- Cloudflare 返回：新增上传 1 文件，复用 43 文件。主站源文件的实际差异为新增 ads.txt、打包 allowlist 增加 ads.txt。没有提交其他业务页面更改。
- 实测 `https://suanss.com/ads.txt` HTTP 200，内容包含正确发布商行，主站首页仍返回 200。
- AdSense 官方界面给出的 Ads.txt 行与已发布文件一致。刚发布后后台仍显示旧的“未找到”和“低价值内容”状态，需要 Google 重新抓取与评估。未勾选“我确认已解决相关问题”，未提交 AdSense 复审。
- Google 站点地图入口重新提交成功，已识别为“站点地图索引”。子清单页面统计尚在处理，不能把本地验证的 21 页称为 Google 已发现或已收录 21 页。

## 2026-10-26 再次检查

- 本轮“已抓取 - 尚未编入索引”验证从 10 月 7 日开始、10 月 20 日失败。失败的 4 个例子是 JSON 首页、JSON 格式化页、SnapSaver 首页及简中首页，最近抓取均为 10 月 19 日。该标签本身没有给出唯一未收录原因。
- JSON 首页历史检查确认允许抓取、抓取成功、允许索引、自引用 canonical；10 月 26 日 Google 实际网址测试仍返回“网址可编入 Google 索引”。未发现阻止该首页抓取的 robots/noindex 设置。
- 原 `sitemap.xml` 索引显示成功，但已读取子地图为 0、已发现页面为 0。已直接提交现成的 `https://json.suanss.com/sitemap-0.xml`，Google 当场读取成功并显示发现 **21 页**。
- `public/robots.txt` 新增指向 `sitemap-0.xml` 的 Sitemap 行，保留原索引入口；构建及 21 页 SEO 检查通过。发布版本：<https://2adfdd42.json-tools-49k.pages.dev>，复用 29 个文件，只上传变更后的 robots.txt。
- 该部署版本的 robots.txt 已确认包含新行；正式域名仍命中旧文件缓存（`Cache-Control: max-age=86400`）。用户已授权单文件刷新，但现有 Wrangler 登录调用 Cloudflare 缓存 API 返回 401 / 10000 Authentication error，重试一次仍失败。未扩大权限或创建新凭据。缓存自然更新前，直接提交的地图已被 Google 成功读取，不依赖该 robots 更新。
- 三站线上统一检查共 70 页（图片站 17、JSON 21、SnapSaver 32），全部直接 200、自引用 canonical、可索引；三站随机缺失路径均为真实 404 + noindex。详细证据在 `E:/A_Web/seo-audit-2026-10-26/`。
- SnapSaver 首页本次 Google 实际网址测试也通过；其“已抓取未收录”没有进一步披露唯一原因。图片站首页则另有历史外站 canonical 问题，已保留现有正确自引用配置并成功请求首页与规范压缩页索引。

## 2026-11-14 线上与维护复查

- 三站 70 个规范页面公开 HTTP 检查通过；最新 Search Console 未收录原因尚未取得，不能沿用 10 月快照冒充最新结果。
- 当天提交已将 `/sitemap.xml` 改为直接清单，旧两个入口保留 301。移除了把每次构建当天写为所有页面 lastmod 的回退，并修复既有 SEO 校验仍读取已删除文件的问题。
- 更新了线上检查、维护说明及与新编辑器 DOM 对应的测试夹具；5 项工具回归、构建、21 页 SEO 校验通过。
- 已发布到原生产项目：<https://4362dc20.json-tools-49k.pages.dev>，仅上传变更后的 sitemap 文件，复用 27 个文件。正式域名主地图、历史入口跳转及 21 页线上校验通过。
- 本次修改不能被称为“Google 已收录”。浏览器访问通道当前未连接，应用打开请求仍为 queued；需最新失败日期、示例网址与抓取记录才能进一步判断 Google 是否评估了修复后的版本。
- 完整记录与逐页证据位于 `E:/A_Web/seo-audit-2026-11-14/`。
