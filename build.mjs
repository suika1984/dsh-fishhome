/**
 * 构建：把 src/ 下的片段打成一个 client.js。
 *
 * 浏览器端的动态模块加载器（window.__ModuleLoader__）只接受一个文件。
 * 现在分两层：
 *   - 三个叶子模块是真正的 ESM（env / locale / styles），用 esbuild 解析；
 *   - 其余片段仍然按 ORDER 拼接进 factory 作用域，等后续分阶段转成 ESM。
 *
 * 改完 src/ 里的任何文件，跑一次：
 *
 *     node build.mjs
 *
 * 不要直接编辑 client.js —— 它是生成物。
 */
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const HERE = path.dirname(fileURLToPath(import.meta.url))

/** 已经是 ESM 的叶子模块（按 import 引入，不参与拼接） */
const MODULES = [
  'src/runtime.js',
  'src/env.js',
  'src/locale.js',
  'src/styles.js',
  'src/model.js',
  'src/model-offline.js',
  'src/scene-geom.js',
  'src/scene-data.js',
  'src/store-save.js',
  'src/store.js',
  'src/store-scene.js',
  'src/store-edit.js',
  'src/store-view.js',
'src/scene-art.js',
'src/scene-light.js',
'src/scene-parts.js',
'src/scene-render.js',
  'src/ui.js',
  'src/index.js',
]

/** 仍然拼接的片段：合并顺序即加载顺序。 */
const ORDER = []

const normalizeEol = (text) => text.replace(/\r\n?/g, '\n')
const read = (file) => normalizeEol(readFileSync(path.join(HERE, file), 'utf8')).replace(/\n$/, '')
const body = ORDER.map(read).join('\n')

/** 从一个 ESM 模块里取出所有导出名（用于在 factory 顶部解构） */
function exportNames(file) {
  const text = read(file)
  const names = new Set()
  for (const m of text.matchAll(/^ {4}export\s+(?:async\s+)?(?:const|let|function|class)\s+(\w+)/gm)) names.add(m[1])
  for (const m of text.matchAll(/^export\s+(?:async\s+)?(?:const|let|function|class)\s+(\w+)/gm)) names.add(m[1])
  return [...names]
}

const buildRevSource = `${MODULES.map(read).join('\n')}\n${body}`
const BUILD_REV = createHash('sha256').update(buildRevSource).digest('hex').slice(0, 8)

const moduleImports = MODULES.map((file, i) => `import * as __m${i} from './${file}'`).join('\n')
const moduleDestructure = MODULES.map((file, i) => {
  const names = exportNames(file)
  return names.length > 0 ? `    const { ${names.join(', ')} } = __m${i}` : ''
}).filter(Boolean).join('\n')

const entry = `${moduleImports}

window.__ModuleLoader__.load({
  id: 'dsh-fishhome',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useEffect, useRef, useMemo } = React
${moduleDestructure}
    runtime.React = React
    runtime.h = h
    runtime.useState = useState
    runtime.useEffect = useEffect
    runtime.useRef = useRef
    runtime.useMemo = useMemo
    const BUILD_REV = __BUILD_REV__
    runtime.BUILD_REV = BUILD_REV
${body}
    return plugin
  },
})
`

const entryFile = path.join(HERE, '.build-entry.js')
writeFileSync(entryFile, entry)
try {
  await build({
    entryPoints: [entryFile],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2020',
    outfile: path.join(HERE, 'client.js'),
    define: { __BUILD_REV__: JSON.stringify(BUILD_REV) },
    logLevel: 'silent',
  })
} finally {
  try { unlinkSync(entryFile) } catch { /* ignore */ }
}
{ const outFile = path.join(HERE, 'client.js'); writeFileSync(outFile, `// build-rev: ${BUILD_REV}\n` + readFileSync(outFile, 'utf8')) }
console.log('built client.js from', ORDER.length, 'fragments +', MODULES.length, 'modules')
