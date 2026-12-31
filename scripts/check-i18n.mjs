#!/usr/bin/env node
/**
 * 检查 src/ 下的 t('key') 调用与 src/i18n/zh-CN.ts 词条表是否一致：
 * - 使用了不存在的键 -> 报错
 * - 定义了但未使用的键 -> 报错
 * - t() 的第一个参数不是字符串字面量（无法静态检查）-> 报错
 *
 * 用法：pnpm i18n:check（或 node scripts/check-i18n.mjs）
 */
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const log = message => process.stdout.write(`${message}\n`)
const error = message => process.stderr.write(`${message}\n`)

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'src')
const catalogFile = path.join(srcDir, 'i18n', 'zh-CN.ts')

function walk(dir) {
  const entries = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      entries.push(...walk(full))
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      entries.push(full)
    }
  }
  return entries
}

function readCatalogKeys() {
  const source = ts.createSourceFile(
    catalogFile,
    fs.readFileSync(catalogFile, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  )
  const keys = new Set()

  const visit = node => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'zhCN' && node.initializer) {
      // 兼容 `export const zhCN = { ... } as const` 的 AsExpression / SatisfiesExpression 包装
      let initializer = node.initializer
      while (
        ts.isAsExpression(initializer) ||
        ts.isSatisfiesExpression(initializer) ||
        ts.isParenthesizedExpression(initializer)
      ) {
        initializer = initializer.expression
      }
      if (ts.isObjectLiteralExpression(initializer)) {
        for (const prop of initializer.properties) {
          if (ts.isPropertyAssignment(prop) && ts.isStringLiteral(prop.name)) {
            keys.add(prop.name.text)
          }
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return keys
}

function collectUsedKeys() {
  const used = new Map()
  const dynamic = []

  for (const file of walk(srcDir)) {
    if (file === catalogFile) continue
    const source = ts.createSourceFile(
      file,
      fs.readFileSync(file, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
      file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    )
    const rel = path.relative(root, file).replace(/\\/g, '/')

    const visit = node => {
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 't') {
        const [firstArg] = node.arguments
        const line = source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1
        if (firstArg && (ts.isStringLiteral(firstArg) || ts.isNoSubstitutionTemplateLiteral(firstArg))) {
          const key = firstArg.text
          if (!used.has(key)) used.set(key, [])
          used.get(key).push(`${rel}:${line}`)
        } else {
          dynamic.push(`${rel}:${line}`)
        }
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
  }
  return { used, dynamic }
}

const defined = readCatalogKeys()
const { used, dynamic } = collectUsedKeys()
const missing = [...used.keys()].filter(key => !defined.has(key)).sort()
const unused = [...defined].filter(key => !used.has(key)).sort()

log(`[i18n] 词条总数：${defined.size}，已使用：${used.size}`)

let failed = false
if (missing.length > 0) {
  failed = true
  error(`\n[i18n] 使用了未定义的词条（${missing.length}）：`)
  for (const key of missing) error(`  - ${key}  (${used.get(key).join(', ')})`)
}
if (unused.length > 0) {
  failed = true
  error(`\n[i18n] 已定义但未使用的词条（${unused.length}）：`)
  for (const key of unused) error(`  - ${key}`)
}
if (dynamic.length > 0) {
  failed = true
  error('\n[i18n] t() 的键必须是字符串字面量，以下调用无法静态检查：')
  for (const loc of dynamic) error(`  - ${loc}`)
}
if (failed) process.exit(1)

log('[i18n] OK：所有调用键均已定义并被使用。')
