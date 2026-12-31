/**
 * 本文件包含我们使用的 API 端点与令牌配置。
 *
 * - 如果你是 OneDrive 国际版用户，无需修改这里的任何内容。
 * - 如果你不是 OneDrive for Business 账户的管理员，可能需要自行定义 clientId/clientSecret，
 *   详情请查阅文档。
 * - 如果你使用的是 E5 订阅的 OneDrive for Business 账户，文件的直链与这里默认的并不相同。
 *   这种情况下，你需要修改 directLinkRegex。
 */
module.exports = {
  // clientId 和 clientSecret 用于通过 OAuth 对 Microsoft Graph API 进行用户认证。如果你能使用
  // 个人 Microsoft 账户（OneDrive 国际版）完成认证，则无需修改这里的任何内容。
  clientId: process.env.OAUTH_CLIENT_ID || 'f23f9918-14a5-46f1-9f74-13e57273b8f3',
  obfuscatedClientSecret: process.env.OAUTH_CLIENT_SECRET || 'U2FsdGVkX1/hHUr0qvtP2dAJuY9MqdXfryBEQW3FkN4AI6MGmoxTOxEANDejnriD/4nJXcg4Lv4sSXI0O5Lf4w==',

  // redirectUri 是用户完成 Microsoft Graph API 认证后被重定向到的 URL。
  // 同样，如果你使用的是个人 Microsoft 账户（OneDrive 国际版），则无需修改 redirectUri。
  redirectUri: 'http://localhost',

  // 以下是 OneDrive API 端点的 URL。使用 OneDrive 国际版或 E5 订阅的 OneDrive for Business 时，
  // 无需修改这里的任何内容；如果你使用的是 OneDrive 世纪互联，则可能需要修改这些地址。
  authApi: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
  driveApi: 'https://graph.microsoft.com/v1.0/me/drive',

  // 这里列出了我们所需的 scope（权限范围）；大多数情况下，你也无需修改此项。
  scope: 'user.read files.read.all offline_access',

  // Cache-Control 响应头，详情请查阅 Vercel 文档。默认设置表示：
  // - max-age=0：浏览器不使用缓存
  // - s-maxage=0：缓存会在边缘节点保持新鲜 60 秒，之后变为陈旧（译注：原文写作 0，下方实际配置值为 60）
  // - stale-while-revalidate：允许在边缘节点重新验证缓存的同时继续提供陈旧内容
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control
  cacheControlHeader: 'max-age=0, s-maxage=60, stale-while-revalidate',
}
