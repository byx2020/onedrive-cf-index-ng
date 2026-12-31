# 本地化与上游同步说明

本文档说明本仓库的中文维护方式、词条开发约定，以及与上游 `lyc8503/onedrive-cf-index-ng` 同步时的边界。部署与配置步骤请看 [wiki/Getting-Started.md](./wiki/Getting-Started.md) 和 [wiki/Configurations.md](./wiki/Configurations.md)。

## 1. 目录与职责

| 路径 | 作用 |
| --- | --- |
| `src/i18n/zh-CN.ts` | 简体中文词条唯一真源（纯对象，无 React/浏览器依赖） |
| `src/i18n/index.ts` | 导出 `t(key, params)` 与 `MessageKey` 类型 |
| `scripts/check-i18n.mjs` | 校验 `t('key')` 与词条表一致：无未定义键、无未使用键、无动态键 |
| `README.md` | 中文主 README（GitHub 仓库首页展示） |
| `README.en.md` | 上游英文 README 的原样副本，只随上游更新 |
| `docs/zh-CN/` | 中文文档（Wiki 译文、本说明） |
| `config/site.config.js` | 站点配置；中文默认展示值与需要按部署替换的站点信息 |
| `config/api.config.js` | API/OAuth 配置；值保持不变，注释为中文 |

## 2. 词条开发约定

- **新增或修改文案**：只改 `src/i18n/zh-CN.ts`，组件里用 `t('namespace.key')` 引用；不要在 JSX / toast / API 里直接写英文或中文界面文案。
- **整句 + 占位符**：需要插入变量时使用 `{name}` 占位符，例如 `t('fileList.itemCount', { count })`；不要把一句话拆成多段再拼接。
- **键名类型安全**：`MessageKey = keyof typeof zhCN`，拼错键名会在 `tsc` 阶段报错。
- **逻辑标识符不能翻译**：
  - `SwitchLayout.tsx` 的 `layouts.name`（`'Grid' | 'List'`）同时用于布局选择与 `localStorage` 持久化，只允许渲染时通过 `getLayoutLabel()` 映射词条。
  - `SearchModal.tsx` 使用 `t('common.loading')` 同时作为加载占位与动画判断，两处必须保持一致（或改用显式 `loading` 布尔值）。
  - `checkAuthRoute` 返回的 `''` 是“未受保护”哨兵，只翻译非空 `message`；状态码与 `{ error: string }` 结构保持不变。
  - `api/opds.ts` 中的 XML 标签、`rel`、MIME 类型与错误状态码不得翻译。
- **保持原语言的边界**：用户 OneDrive 内容（文件名、目录内 README、字幕、文档正文）、第三方组件界面（PDF.js 工具栏、Office 远端预览、播放器/阅读器原生控件）、Microsoft Graph 原始错误详情与开发者日志不进入词条表。

修改后运行：

```bash
pnpm i18n:check
pnpm lint
pnpm exec tsc --noEmit
```

## 3. 站点展示值（部署时按需修改）

`config/site.config.js` 中的展示值属于部署配置，不放进 `t()` 词典：

- 已改为中文展示值的项：`title`（`边缘星的 OneDrive`）、`footer`、`opds.title`、`opds.description`。
- 已填入本站信息的项：`userPrincipalName`（`byx2020@outlook.es`）、`email`、`links`（GitHub `byx2020`）、`protectedRoutes`（空数组）、`baseDirectory`（`/`）；`icon` 仍为上游默认图标。
- 仍可通过环境变量覆盖：`USER_PRINCIPLE_NAME`、`OAUTH_CLIENT_ID`、`OAUTH_CLIENT_SECRET`。
- 如果不需要 OPDS，保持 `opds.enabled: false`；开启前请阅读注释中的密码保护绕过警告。
- 页面元数据：`src/pages/_document.tsx` 已设置 `<Html lang="zh-CN">`，meta description 来自 `t('meta.description')`。

## 4. 分支模型与提交分层

- `main`：只镜像上游 `lyc8503/onedrive-cf-index-ng` 的 `main`（只 fast-forward，不落本地提交），用于对照与向上游提 PR。
- `zh-CN`：中文部署分支，Cloudflare Pages 的 Production branch 指向它。提交按职责拆分，便于单独回退或重放：
  1. `docs(zh-CN): ...`：中文 README、`docs/zh-CN/**`（新增文件为主）。
  2. `feat(i18n): add zh-CN message catalog and t() helper`：`src/i18n/**`、`scripts/check-i18n.mjs`、`package.json` 的 `i18n:check`。
  3. `feat(i18n): localize UI, API messages and metadata`：约 30 个调用点文件与 `_document.tsx`（**主要冲突区**）。
  4. `chore(site): localize default site branding`：`config/site.config.js` 的展示值（部署值冲突不可避免）。
  5. `docs(config): translate comments in config files`：`config/site.config.js` 与 `config/api.config.js` 的注释中文化（可选独立提交）。

### 同步上游

```bash
git fetch upstream
git checkout main
git merge --ff-only upstream/main
git push origin main

git checkout zh-CN
git branch backup/zh-CN-$(date +%Y%m%d)
git rebase upstream/main
pnpm install
pnpm i18n:check
pnpm lint
pnpm exec tsc --noEmit
npx @cloudflare/next-on-pages
git push --force-with-lease origin zh-CN
```

多人协作或存在线上热修时，改用 `git merge upstream/main`，不要对共享分支强推。

## 5. 冲突边界

| 区域 | 文件 | 规则 |
| --- | --- | --- |
| 上游只读区 | `pnpm-lock.yaml`、`next-env.d.ts`、`LICENSE`、`public/**`、`.node-version`、`.npmrc`、`.gitignore`、`.dockerignore`、`tsconfig.json`、`eslint.config.mjs`、`renovate.json`、`next.config.js`、`tailwind.config.js`、`postcss.config.js`、`Dockerfile` | 一律取上游；如确需改动，单独开部署提交 |
| 中文新增资产 | `src/i18n/**`、`scripts/check-i18n.mjs`、`docs/zh-CN/**` | 本地优先；若上游新增 i18n 机制，应迁移到上游方案并移植词条 |
| README | `README.md`、`README.en.md` | `README.en.md` 原样跟随上游英文 README；`README.md` 为中文主页面，上游 README 更新后把新内容同步进 `README.en.md`，再翻译到 `README.md` |
| 调用点 | `src/components/**`、`src/pages/**`（约 30 个文件） | 以上游逻辑为底，重新挂 `t()`；新增文案按新语义补词条，绝不为了保留旧译文回退上游功能 |
| 部署值 | `config/site.config.js` 的 `title`、`footer`、`icon`、`protectedRoutes`、`email`、`links`、`opds.*` 等；环境变量 | 先取上游代码结构，再填回本地部署值；密钥/令牌不提交 |
| 配置注释 | `config/site.config.js`、`config/api.config.js` | 冲突时取上游新注释并重译对应段落；代码与值永远以上游为准 |
| 用户内容 / 第三方界面 | OneDrive 文件、第三方 iframe、远端错误 | 不进入本仓库同步范围 |

## 6. 已验证的源文遗留点

- `config/api.config.js` 头部关于 `directLinkRegex` 的说明是上游遗留，当前代码已无此配置项；「世纪互联」端点与 E5 直链的实际差异请以 Microsoft Graph 文档为准。
- `cacheControlHeader` 上方注释原文写作 `s-maxage=0`，实际配置值是 `s-maxage=60`，译文中已用括号注明。
- `USER_PRINCIPLE_NAME` 是既有环境变量名（`PRINCIPLE` 而非 `PRINCIPAL`），不要改名。
- `docs/zh-CN/wiki/` 由上游 Wiki 译文整理而来，已修正 `config/site.json` 等过时路径；如发现与当前代码不一致，以代码与 `config/` 为准。
