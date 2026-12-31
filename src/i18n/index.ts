import { zhCN } from './zh-CN'

export type MessageKey = keyof typeof zhCN
export type MessageParams = Record<string, string | number>

/**
 * 取出一条中文词条，并用 params 替换其中的 `{name}` 占位符。
 *
 * 纯函数、无运行时依赖，可在浏览器组件、_document 服务端渲染与 Edge API 路由中直接使用。
 */
export function t(key: MessageKey, params?: MessageParams): string {
  const template: string = zhCN[key]
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
  )
}
