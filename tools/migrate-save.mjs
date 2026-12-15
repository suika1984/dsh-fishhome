#!/usr/bin/env node
/**
 * 存档格式检查 / 升级工具（dsh-fishhome）
 *
 * 用法：
 *   node tools/migrate-save.mjs [存档路径] [--check] [--dry-run]
 *
 *   --check    只检查是否为旧格式，不写文件（退出码 2 = 需要升级，0 = 已是最新）
 *   --dry-run  打印将要做的修改，但不写盘
 *   默认路径：先看 $FISHHOME_SAVE，再试 <home>/.dsh/fishhome/saves/state.json
 *
 * 旧格式判定（满足任一即视为旧存档）：
 *   · version < 2
 *   · character.behaviorId 不是组合键 "room:id"（如 sleep / sleep_bedroom）
 *   · character.cooldowns 里有带 _bedroom/_living/_garden 后缀的键
 *   · character.lastEventId 不是纯 id（带后缀/房间前缀）
 *
 * 升级内容：把 behaviorId 规范成 "room:id"，冷却键去掉旧后缀，version 写成 2。
 * 写盘前会自动备份为 state.json.bak-<时间戳>。
 */
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const CURRENT_VERSION = 2
const args = process.argv.slice(2)
const flags = new Set(args.filter((a) => a.startsWith('--')))
const positional = args.filter((a) => !a.startsWith('--'))

function defaultSavePath() {
  if (process.env.FISHHOME_SAVE) return process.env.FISHHOME_SAVE
  const candidates = [
    path.join(os.homedir(), '.dsh', 'fishhome', 'saves', 'state.json'),
    path.join(process.env.DSH_DATA_DIR || '', 'saves', 'state.json'),
  ].filter(Boolean)
  return candidates.find((p) => existsSync(p)) || candidates[0]
}

const savePath = positional[0] || defaultSavePath()
if (!savePath || !existsSync(savePath)) {
  console.error(`找不到存档文件：${savePath || '(未指定)'}`)
  console.error('用法：node tools/migrate-save.mjs [state.json 路径] [--check] [--dry-run]')
  process.exit(1)
}

let raw
try {
  raw = JSON.parse(readFileSync(savePath, 'utf8'))
} catch (error) {
  console.error(`存档不是合法 JSON：${error.message}`)
  process.exit(1)
}
if (!raw || typeof raw !== 'object' || !raw.character || !raw.world) {
  console.error('不是鱼缸存档（缺少 character / world 字段）')
  process.exit(1)
}

const map = typeof raw.world.map === 'string' ? raw.world.map : ''
const ROOM_SUFFIX = /_(bedroom|living|garden)$/
const baseOf = (id) => {
  const v = String(id || '')
  const noPrefix = v.includes(':') ? v.split(':').pop() : v
  return noPrefix.replace(ROOM_SUFFIX, '')
}
const isComposite = (id) => /^[a-z]+:[a-z0-9_]+$/.test(String(id || ''))

const reasons = []
if (!(Number(raw.version) >= CURRENT_VERSION)) reasons.push(`version=${raw.version ?? '缺失'}（应为 ${CURRENT_VERSION}）`)
const c = raw.character
if (c.behaviorId && !isComposite(c.behaviorId)) reasons.push(`behaviorId="${c.behaviorId}" 不是组合键（应为 ${map}:${baseOf(c.behaviorId)}）`)
if (c.lastEventId && (ROOM_SUFFIX.test(String(c.lastEventId)) || String(c.lastEventId).includes(':'))) {
  reasons.push(`lastEventId="${c.lastEventId}" 不是纯 id`)
}
const oldCooldownKeys = Object.keys(c.cooldowns || {}).filter((k) => ROOM_SUFFIX.test(k))
if (oldCooldownKeys.length > 0) reasons.push(`cooldowns 里有 ${oldCooldownKeys.length} 个旧 id 键：${oldCooldownKeys.slice(0, 3).join(', ')}…`)

const needs = reasons.length > 0
console.log(`存档：${savePath}`)
console.log(`版本：${raw.version ?? '缺失'} · 所在房间：${map} · 行为：${c.behaviorId ?? '缺失'}`)
if (!needs) {
  console.log('✓ 已是最新格式，无需升级')
  process.exit(flags.has('--check') ? 0 : 0)
}
console.log('发现旧格式：')
for (const r of reasons) console.log(`  · ${r}`)

// ---- 升级 ----
const migrated = JSON.parse(JSON.stringify(raw))
migrated.version = CURRENT_VERSION
if (migrated.character.behaviorId) {
  migrated.character.behaviorId = isComposite(migrated.character.behaviorId)
    ? migrated.character.behaviorId
    : `${map}:${baseOf(migrated.character.behaviorId)}`
}
if (migrated.character.lastEventId) {
  migrated.character.lastEventId = baseOf(migrated.character.lastEventId)
}
// 冷却键：去掉旧房间后缀；同名的保留较大的那个时间
const cool = migrated.character.cooldowns || {}
const nextCool = {}
for (const [k, v] of Object.entries(cool)) {
  const nk = ROOM_SUFFIX.test(k) ? k.replace(ROOM_SUFFIX, '') : k
  if (!(nk in nextCool) || Number(v) > Number(nextCool[nk])) nextCool[nk] = v
}
migrated.character.cooldowns = nextCool

if (flags.has('--dry-run')) {
  console.log('（--dry-run）将要修改：')
  console.log(`  behaviorId → ${migrated.character.behaviorId}`)
  console.log(`  cooldowns 键 ${Object.keys(cool).length} → ${Object.keys(nextCool).length}`)
  process.exit(0)
}
if (flags.has('--check')) {
  console.log('（--check）需要升级；去掉 --check 可执行写入')
  process.exit(2)
}

// 写盘前备份
const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14)
const backup = `${savePath}.bak-${stamp}`
copyFileSync(savePath, backup)
writeFileSync(savePath, `${JSON.stringify(migrated, null, 2)}\n`, 'utf8')
console.log(`已升级并写入（备份：${backup}）`)
console.log(`  behaviorId → ${migrated.character.behaviorId}`)
console.log(`  cooldowns 键 ${Object.keys(cool).length} → ${Object.keys(nextCool).length}`)
