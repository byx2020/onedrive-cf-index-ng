/**
 * 本文件包含用于自定义网站的配置，例如要分享的文件夹、
 * 网站标题、使用的 Google Fonts、站点图标、联系方式等。
 */
module.exports = {
  // 首次初始化网站时，我们用它来确认你的身份。
  // 请确保它与登录 Microsoft 账户所用的电子邮件地址完全一致。
  // 如果你担心邮箱地址被公开暴露，
  // 也可以将其放入 Worker 的环境变量中。
  userPrincipalName: process.env.USER_PRINCIPLE_NAME || 'me@lyc8503.net',

  // [可选] 这是导航栏中标题左侧的网站图标。该文件应放在 GitHub 项目的 /public 目录下
  // （不是你的 OneDrive 文件夹！），并在这里使用相对于 /public 的路径引用。
  icon: '/icons/128.png',

  // 网站名称，与图标一同显示。
  title: "lyc8503's OneDrive",

  // 要通过 onedrive-cf-index-ng 公开分享的文件夹。如果想分享根文件夹，请使用 '/'。
  baseDirectory: process.env.BASE_DIRECTORY || '/',

  // [可选] 单个目录一次列出的最大条目数，支持分页。
  // 请注意，上游 OneDrive API 对此的限制为最多 200 条。
  maxItems: 100,

  // [可选] 我们直接使用 Google Fonts 来实现字体自定义。
  // 你可以在 https://fonts.google.com 查看并生成所需的链接和字体名称。
  // googleFontSans - onedrive-cf-index-ng 使用的无衬线字体。
  googleFontSans: 'Inter',
  // googleFontMono - onedrive-cf-index-ng 使用的等宽字体。
  googleFontMono: 'Fira Mono',
  // googleFontLinks - 引用 Google Fonts 字体资源的链接数组。
  googleFontLinks: ['https://fonts.googleapis.com/css2?family=Fira+Mono&family=Inter:wght@400;500;700&display=swap'],

  // [可选] 网站的页脚组件。你可以在这里编写 HTML，但需要转义双引号
  // —— 即把 " 写成 \"。你可以在这里填写任意内容；如果喜欢徽章，可以用 https://shields.io 生成。
  footer:
    'Powered by <a href="https://github.com/lyc8503/onedrive-cf-index-ng" target="_blank" rel="noopener noreferrer">onedrive-cf-index-ng</a>. Made with ❤ by lyc8503.',

  // [可选] 在这里指定受密码保护的文件夹。该数组中的路径指向所有
  // 已放置 .password 文件的目录。详情请查阅文档。
  protectedRoutes: ['/Private', '/Demo/😎Another Private Folder Password 123'],

  // [可选] 如果想从导航栏中移除这个邮箱地址，请将其设为 ""。
  email: 'mailto:me@lyc8503.net',

  // [可选] 该数组由名称和链接组成，用于设置你的社交账号及其他链接。
  // 在最新版本中，已支持 Font Awesome 中的所有品牌图标，渲染的图标会根据
  // 你提供的 name 决定。详情请查阅文档。
  links: [
    {
      name: 'GitHub',
      link: 'https://github.com/lyc8503',
    },
  ],

  // 用于格式化应用中日期时间的 day.js 风格格式字符串。详细规范请参考
  // https://day.js.org/docs/en/display/format。默认值为不带时区的 ISO 8601 完整日期时间，
  // 并将其中的 T 替换为空格。
  datetimeFormat: 'YYYY-MM-DD HH:mm:ss',

  // [可选] 面向电子书阅读器的 OPDS 目录支持。
  // 注意：这会绕过针对特定文件类型的密码保护
  opds: {
    enabled: false,
    title: "lyc8503's OneDrive",
    description: 'OPDS catalog powered by onedrive-cf-index-ng.',
    fileExtensions: ['.epub', '.pdf', '.mobi', '.azw3', '.azw', '.cbz', '.cbr'],
  },
}
