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
const MODULES = ['src/env.js', 'src/locale.js', 'src/styles.js']

/** 仍然拼接的片段：合并顺序即加载顺序。 */
const ORDER = [
  'src/model.js',
  'src/model-offline.js',        // 纯模型：时间 / 需求 / 调度 / 离线结算 / 动画映射
  'src/store-save.js',   // 存档读写 + 角色包载入
  'src/store.js',        // HomeStore 核心（状态 / 订阅 / 启动）
  'src/store-scene.js',  // 场景切换
  'src/store-edit.js',   // 布局编辑与写回
  'src/store-view.js',   // 动画视图 / 时钟 / 行为调度
  'src/scene-data.js',   // 场景 / 背景 / 家具数据加载
  'src/scene-geom.js',   // 等距几何
  'src/scene-art.js',    // 内置画法 preset
  'src/scene-light.js',  // 光影（窗光 / 屏幕光）
  'src/scene-parts.js',  // 家具绘制、锚点、排序
  'src/scene-render.js', // SceneSvg 合成入口
  'src/ui.js',           // 面板组件
  'src/index.js',        // 插件入口
]

const normalizeEol = (text) => text.replace(/\r\n?/g, '\n')
const read = (file) => normalizeEol(readFileSync(path.join(HERE, file), 'utf8')).replace(/\n$/, '')
const body = ORDER.map(read).join('\n')

/** 从一个 ESM 模块里取出所有导出名（用于在 factory 顶部解构） */
function exportNames(file) {
  const text = read(file)
  const names = new Set()
  for (const m of text.matchAll(/^ {4}export\s+(?:const|let|function)\s+(\w+)/gm)) names.add(m[1])
  for (const m of text.matchAll(/^export\s+(?:const|let|function)\s+(\w+)/gm)) names.add(m[1])
  return [...names]
}

const buildRevSource = `${MODULES.map(read).join('\n')}\n${body}`
const BUILD_REV = createHash('sha256').update(buildRevSource).digest('hex').slice(0, 8)

const envNames = exportNames('src/env.js')
const localeNames = exportNames('src/locale.js')
const styleNames = exportNames('src/styles.js')

const entry = `import * as __env from './src/env.js'
import * as __locale from './src/locale.js'
import * as __styles from './src/styles.js'

window.__ModuleLoader__.load({
  id: 'dsh-fishhome',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useEffect, useRef, useMemo } = React
    const { ${envNames.join(', ')} } = __env
    const { ${localeNames.join(', ')} } = __locale
    const { ${styleNames.join(', ')} } = __styles
    const BUILD_REV = __BUILD_REV__
${body}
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
console.log('built client.js from', ORDER.length, 'fragments +', MODULES.length, 'modules')
