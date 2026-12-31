本项目有两种配置文件：`config/api.config.js` 和 `config/site.config.js`。

- `config/api.config.js`：用于定义 API 端点和令牌。**OneDrive 国际版用户无需修改任何内容。**
- `config/site.config.js`：用于自定义网站，例如要分享的文件夹、网站标题、使用的 Google 字体、站点图标、联系方式等。

## 配置自定义 API 设置

只有确认确有需要时，才应修改这里的设置。

- 如果你不是 OneDrive 账户的管理员（OneDrive 商业版、教育版或 E5 订阅账户可能出现这种情况），可能需要自行定义 `clientId` 和 `obfuscatedClientSecret`。详情请参阅[使用自己的 client id 和 secret](https://ovi.swo.moe/docs/advanced#using-your-own-clientid-and-clientsecret)。
- 如果你使用的是 OneDrive 世纪互联，则应按如下方式修改 `authApi` 和 `driveApi`。
```
authApi: "https://login.partner.microsoftonline.cn/common/oauth2/v2.0/token",
driveApi: "https://microsoftgraph.chinacloudapi.cn/v1.0/me/drive",
```

## 自定义网站

我们提取了若干配置项供你自定义站点，这些配置位于 `config/site.config.js` 中。

### `userPrincipalName`

用于在 OAuth 过程中验证你的身份。它通常是你登录 OneDrive 时使用的 Microsoft 电子邮件地址。

### `icon`：图标与 favicon

![自定义站点的图标与 favicon](https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/c2683a85-b10b-4695-8038-655a62bbd7d6)

`icon`：导航栏中标题左侧的网站图标。**该文件应放在 GitHub 项目的 [`/public`](https://github.com/lyc8503/onedrive-cf-index-ng/tree/main/public) 目录下（不是你的 OneDrive 文件夹！）**，并在这里使用相对于 `/public` 的路径引用。

例如，如果你的 onedrive-cf-index-ng GitHub 项目的 `/public` 目录中包含：

```
.
├── favicon-16x16.png
├── favicon-32x32.png
├── favicon.ico
├── icons
│   └── 64.png
└── ...
```

假设你想用 `64.png` 作为网站图标，那么只需把 `site.config.js` 中的 `icon` 改为 `/icons/64.png` 即可。网站的 favicon 也应直接放在 `/public` 目录下，你可以使用 [favicon.io](http://favicon.io) 以自己的图片生成 favicon，并替换主项目中设置的 favicon。

### `title`：站点标题

网站的名称，与图标一同显示。

### `baseDirectory`

你要通过 onedrive-cf-index-ng 公开分享的文件夹。

### `maxItems`

`maxItems`：单个目录一次列出的最大条目数，支持分页。上游 OneDrive API 对此的限制为最多 200 条。

### `googleFont`：自定义字体族

我们直接使用 Google Font 来实现字体自定义。

- `googleFontSans`：onedrive-cf-index-ng 使用的无衬线字体。
- `googleFontMono`：onedrive-cf-index-ng 使用的等宽字体。
- `googleFontLinks`：引用 Google Font 字体资源的链接数组。

你可以在 [fonts.google.com](https://fonts.google.com/) 查看并生成所需的链接和字体名称。

### `footer`

网站的页脚组件。你可以在这里编写 HTML，但需要转义双引号——即把 `"` 改成 `\"`。这里可以填写任意内容；如果你喜欢徽章，可以用 [shields.io](http://shields.io) 生成一些 😃

### `protectedRoutes`

在这里指定受密码保护的文件夹。该数组中的路径指向所有已设置 `.password` 的目录。详情请参阅[受密码保护的文件夹](./Features.md)。

### `email`

`email` 是可选配置；如果你希望移除它，只需将其留空为 `""` 即可。

```diff
- "email": "mailto:spencer.wushangbo@gmail.com",
+ "email": "",
```

不过，我建议为你的网站保留某种联系方式。

### `links`

`links` 是一个由 `{ "name": "xxx", "link": "xxx" }` 组成的数组。在最新版本中，已支持 Font Awesome 中的所有品牌图标，渲染的图标会根据你提供的 `name` 决定。请查看下方的演示录屏。

Uploading links-copilot-demo-video.mp4…

受支持的品牌图标完整列表请访问：[Brand Icons | Font Awesome](https://fontawesome.com/icons?s=brands)。

### `datetimeFormat`

`datetimeFormat` 是 [`day.js`](https://day.js.org/) 风格的日期时间格式字符串，用于格式化应用中的日期时间。详细规范可在 [`day.js` 文档](https://day.js.org/docs/en/display/format)中查看。

默认值为 [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) 完整日期时间，不带时区，并将字符 `T` 替换为空格，形如 `2006-01-02 15:04:05`。如果你不想查阅 `day.js` 文档自行编写，这里还提供了一些常用的 `day.js` 格式字符串：

- `new Date().toLocaleString('en-US')`：`M/D/YYYY, h:mm:ss A`，形如 `1/2/2006, 3:04:05 PM`。
- `new Date().toLocaleString('en-GB')`：`DD/MM/YYYY, HH:mm:ss`，形如 `2/1/2006, 15:04:05`。
- `new Date().toLocaleString('zh-cn')`，并将上/下午替换为 A/PM：`YYYY/M/D A h:mm:ss`，形如 `2006/1/2 PM 3:04:05`。
