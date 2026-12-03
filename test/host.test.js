/**
 * Host 半自测：用假 ctx 注册路由，再用假 req/res 打一遍。
 * 运行： node test/host.test.js
 */
import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
process.env.DSH_FISHHOME_NO_SPAWN = '1'
import { apply, syncUserData } from '../index.js'

const saveDir = await mkdtemp(path.join(os.tmpdir(), 'fishhome-test-'))
const dataDir = await mkdtemp(path.join(os.tmpdir(), 'fishhome-data-'))
const shotDir = await mkdtemp(path.join(os.tmpdir(), 'fishhome-shots-'))

const routes = []
const fakeInner = {
  webServer: {
    register(route) {
      routes.push(route)
      return () => {}
    },
  },
  effect(fn) {
    return fn()
  },
}
const listeners = new Map()
const ctx = {
  // 同一个事件可以有多个监听者（Cordis 就是这样），所以按数组存
  on(event, handler) {
    if (!listeners.has(event)) listeners.set(event, [])
    listeners.get(event).push(handler)
    return () => {
      const list = listeners.get(event) || []
      const at = list.indexOf(handler)
      if (at >= 0) list.splice(at, 1)
    }
  },
  inject(deps, callback) {
    assert.deepEqual(deps, ['webServer'])
    callback(fakeInner)
  },
  effect(fn) {
    return fn()
  },
}

apply(ctx, { saveDir, dataDir, shotDir, characterName: '测试鱼', tickSeconds: 7 })
assert.equal(routes.length, 1)
const route = routes[0]
assert.equal(route.kind, 'prefix')
assert.equal(route.path, '/fishhome')

function makeRes() {
  const res = {
    statusCode: 0,
    headers: {},
    body: '',
    headersSent: false,
    setHeader(name, value) {
      this.headers[name] = value
    },
    end(body) {
      this.body = body === undefined ? '' : String(body)
      this.headersSent = true
    },
  }
  return res
}

function makeReq(url, method = 'GET', body = '') {
  const chunks = body === '' ? [] : [Buffer.from(body)]
  return {
    url,
    method,
    async *[Symbol.asyncIterator]() {
      for (const chunk of chunks) yield chunk
    },
  }
}

async function call(url, method = 'GET', body = '') {
  const res = makeRes()
  await route.handler(makeReq(url, method, body), res)
  return res
}

// 打开配置文件：只认 data/ pack/ save/ 三类前缀，其它一律拒绝
{
  const openScene = await call('/fishhome/api/open', 'POST', JSON.stringify({ kind: 'file', path: 'data/maps/living/scene.json' }))
  assert.equal(openScene.statusCode, 200, '可以打开场景文件')
  assert.equal(JSON.parse(openScene.body).dryRun, true, '测试模式不真的打开')

  const openPack = await call('/fishhome/api/open', 'POST', JSON.stringify({ kind: 'folder', path: 'pack' }))
  assert.equal(openPack.statusCode, 200, '可以打开目录')

  const revealSave = await call('/fishhome/api/open', 'POST', JSON.stringify({ kind: 'reveal', path: 'save' }))
  assert.equal(revealSave.statusCode, 200, '存档目录可以定位')

  for (const bad of ['../index.js', '/etc/passwd', 'data/../../index.js', 'nope/x.json', '']) {
    const res = await call('/fishhome/api/open', 'POST', JSON.stringify({ kind: 'file', path: bad }))
    assert.ok(res.statusCode === 400 || res.statusCode === 404, `非法路径被拒绝：${bad}`)
  }
  const badKind = await call('/fishhome/api/open', 'POST', JSON.stringify({ kind: 'delete-all', path: 'data' }))
  assert.equal(badKind.statusCode, 400, '不认识的打开方式被拒绝')
  const wrongMethod = await call('/fishhome/api/open', 'GET')
  assert.equal(wrongMethod.statusCode, 405, '只允许 POST')
}

// 会话活动：Host 订阅事件 → 聚合 → /api/activity
{
  const empty = await call('/fishhome/api/activity')
  assert.equal(empty.statusCode, 200)
  const emptyJson = JSON.parse(empty.body)
  assert.equal(emptyJson.ok, true)
  assert.equal(emptyJson.running, 0, '一开始没有会话在跑')
  assert.equal(typeof emptyJson.counters, 'object')

  assert.ok(listeners.size > 0, '至少订阅了一些会话事件')
  const fire = (event, ...args) => {
    const handlers = listeners.get(event) || []
    assert.ok(handlers.length > 0, `应该有 ${event} 的订阅`)
    let result
    for (const handler of handlers) result = handler(...args)
    return result
  }
  fire('api-session/added', { sessionId: 'sess-1' })
  fire('api-session/status', 'sess-1', true)
  fire('tools/result', { name: 'read' })
  fire('tools/result', { name: 'write' })
  fire('agent/inbox/inserted', {})
  fire('api-session/error', 'sess-1', 'boom')

  const busy = JSON.parse((await call('/fishhome/api/activity')).body)
  assert.equal(busy.running, 1, '一个会话在跑')
  assert.equal(busy.counters.tools, 2, '两次工具调用')
  assert.equal(busy.counters.messages, 1, '一条消息')
  assert.equal(busy.counters.errors, 1, '一次出错')
  assert.ok(Array.isArray(busy.recent) && busy.recent.length >= 4, '有最近活动')

  fire('api-session/status', 'sess-1', false)
  const idle = JSON.parse((await call('/fishhome/api/activity')).body)
  assert.equal(idle.running, 0, '结束后没有运行中的会话')
}

// L3 便条：预览模式只计数不排队；注入模式在 pre-step 水位追加一条用户消息
{
  const note = await call('/fishhome/api/note', 'POST', JSON.stringify({ text: '记得喝水' }))
  assert.equal(note.statusCode, 200, '可以递便条')
  const noteJson = JSON.parse(note.body)
  assert.equal(noteJson.mode, 'preview', '默认是预览模式（不会写进会话）')
  assert.equal(noteJson.preview, 1, '预览计数 +1')

  const tooLong = await call('/fishhome/api/note', 'POST', JSON.stringify({ text: 'x'.repeat(201) }))
  assert.equal(tooLong.statusCode, 400, '过长的便条被拒')
  const empty = await call('/fishhome/api/note', 'POST', JSON.stringify({ text: '   ' }))
  assert.equal(empty.statusCode, 400, '空便条被拒')

  const snapshot = JSON.parse((await call('/fishhome/api/activity')).body)
  assert.equal(snapshot.notes.mode, 'preview', '活动快照带上便条模式')
  assert.equal(snapshot.notes.preview, 1)
}

// 设置里指定目标会话：手动指定优先于「最近活跃」
{
  const injectTarget = async (sessionId) => {
    const res = await call('/fishhome/api/note-target', 'POST', JSON.stringify({ sessionId }))
    return { status: res.statusCode, json: JSON.parse(res.body) }
  }
  // 先让两个会话出现
  const mainFire = (event, ...args) => {
    for (const handler of listeners.get(event) || []) handler(...args)
  }
  mainFire('api-session/added', { sessionId: 'pinned-session', title: '测试会话' })
  mainFire('api-session/status', 'pinned-session', false)
  mainFire('api-session/added', { sessionId: 'auto-session' })
  mainFire('api-session/status', 'auto-session', true)

  const listed = JSON.parse((await call('/fishhome/api/activity')).body).notes
  assert.ok(Array.isArray(listed.sessions) && listed.sessions.length >= 2, '快照里有会话列表可选')
  assert.equal(listed.target, 'auto-ses', '默认挑最近活跃的')

  const pinned = await injectTarget('pinned-session')
  assert.equal(pinned.status, 200, '可以手动指定')
  assert.equal(pinned.json.target, '测试会话', '目标显示会话标题')
  assert.equal(pinned.json.pinned, 'pinned-session')
  assert.equal(pinned.json.targetFull, 'pinned-session', '快照里也有完整 id')

  const missing = await injectTarget('nope-session')
  assert.equal(missing.status, 404, '不存在的会话被拒')

  const auto = await injectTarget('')
  assert.equal(auto.json.pinned, '', '清空回到自动')
  assert.equal(auto.json.target, 'auto-ses', '自动模式又回到最活跃的')
}

// 注入模式：另起一个插件实例
{
  const injectListeners = new Map()
  const injectCtx = {
    on(event, handler) {
      if (!injectListeners.has(event)) injectListeners.set(event, [])
      injectListeners.get(event).push(handler)
      return () => {
        const list = injectListeners.get(event) || []
        const at = list.indexOf(handler)
        if (at >= 0) list.splice(at, 1)
      }
    },
    inject(deps, callback) {
      callback({ webServer: { register(route2) { routes.push(route2); return () => {} } }, effect(fn) { return fn() } })
    },
    effect(fn) { return fn() },
  }
  apply(injectCtx, { saveDir, noteMode: 'inject' })
  const injectRoute = routes[routes.length - 1]
  const callInject = async (url, method = 'GET', body = '') => {
    const res = makeRes()
    await injectRoute.handler(makeReq(url, method, body), res)
    return res
  }
  const fire = async (event, ...args) => {
    const handlers = injectListeners.get(event) || []
    assert.ok(handlers.length > 0, `应该有 ${event} 的订阅`)
    let result = undefined
    for (const handler of handlers) result = await handler(...args)
    return result
  }
  // 先让 sess-1 成为「当前会话」（它开始运行），便条才会认它为目标
  await fire('api-session/status', 'sess-1', true)
  // 再喂一条真实的用户消息当模板
  fire('agent/inbox/inserted', {
    agent: { id: 'sess-1' },
    message: { id: 'm1', time: Date.now(), role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: 'hi' }] },
  })
  const queued = JSON.parse((await callInject('/fishhome/api/note', 'POST', JSON.stringify({ text: '休息一下' }))).body)
  assert.equal(queued.mode, 'inject', '注入模式')
  assert.equal(queued.pending, 1, '进入待递队列')

  // 别的会话进入步骤：不能注入、也不能把便条吃掉
  const other = await fire('agent/pre-step', { agent: { id: 'sess-2' }, messages: [], turn: 1, step: 1 }, async () => ({ kind: 'enter', messages: [] }))
  assert.equal(other.messages.length, 0, '非目标会话不注入')
  const stillQueued = JSON.parse((await callInject('/fishhome/api/activity')).body)
  assert.equal(stillQueued.notes.pending, 1, '便条留在队列里等目标会话')
  assert.equal(stillQueued.notes.targetFull, 'sess-1', '快照里能看到目标会话（完整 id）')

  const decision = { kind: 'enter', messages: [] }
  const injected = await fire('agent/pre-step', { agent: { id: 'sess-1' }, messages: [], turn: 1, step: 1 }, async () => decision)
  assert.equal(injected.messages.length, 1, '在 pre-step 追加了一条消息')
  assert.equal(injected.messages[0].role, 'user', '是用户消息')
  assert.ok(injected.messages[0].content[0].text.includes('休息一下'), '内容就是便条')
  assert.ok(injected.messages[0].id.includes('fishhome-note'), 'id 有标记')

  // 队列空了就不再加
  const again = await fire('agent/pre-step', { agent: { id: 'sess-1' }, messages: [], turn: 1, step: 2 }, async () => ({ kind: 'enter', messages: [] }))
  assert.equal(again.messages.length, 0, '没有待递便条时不追加')
}

// 会话标题：用第一条用户消息当标题（左侧列表的观感），之后不被覆盖
{
  const fireLocal = (event, ...args) => { for (const handler of listeners.get(event) || []) handler(...args) }
  fireLocal('api-session/added', { sessionId: 'session-title123456' })
  let listed = JSON.parse((await call('/fishhome/api/activity')).body).notes
  let row = listed.sessions.find((item) => item.id === 'session-title123456')
  assert.equal(row.titled, false, '还没有标题')
  assert.equal(row.label, 'title123', '先用短 id 占位')

  // 第一条用户消息 → 成为标题
  fireLocal('session/event', { id: 'session-title123456' }, {
    type: 'user/message',
    data: { role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: '帮我实现大肥鱼家园插件\n顺便写个 README' }] },
  })
  listed = JSON.parse((await call('/fishhome/api/activity')).body).notes
  row = listed.sessions.find((item) => item.id === 'session-title123456')
  assert.equal(row.titled, true, '有标题了')
  assert.equal(row.label, '帮我实现大肥鱼家园插件 顺便写个 README', '标题取第一条消息并压平换行')

  // 后面的消息不能改标题
  fireLocal('session/event', { id: 'session-title123456' }, {
    type: 'user/message',
    data: { role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: '继续' }] },
  })
  listed = JSON.parse((await call('/fishhome/api/activity')).body).notes
  row = listed.sessions.find((item) => item.id === 'session-title123456')
  assert.equal(row.label, '帮我实现大肥鱼家园插件 顺便写个 README', '标题只写一次')
}

// 会话标签：去掉 session- 前缀，否则下拉框里全是 "session-" 分不清
{
  const fireLocal = (event, ...args) => { for (const handler of listeners.get(event) || []) handler(...args) }
  fireLocal('api-session/added', { sessionId: 'session-abcdef123456' })
  const listed = JSON.parse((await call('/fishhome/api/activity')).body).notes
  const row = listed.sessions.find((item) => item.id === 'session-abcdef123456')
  assert.ok(row, '会话出现在列表里')
  assert.equal(row.label, 'abcdef12', '标签去掉了 session- 前缀')
  assert.ok(!row.label.includes('session-'), '标签里没有前缀')
}

// 从 Session 历史补标题：事件没赶上（比如插件启动前就发过消息）也能拿到
{
  const fireLocal = (event, ...args) => { for (const handler of listeners.get(event) || []) handler(...args) }
  const fakeSession = {
    id: 'session-history999',
    deriveMessages: () => ([
      { role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: '把家园插件整理一下\n顺便提个 PR' }] },
      { role: 'assistant', content: [{ type: 'text', text: '好的' }] },
    ]),
  }
  fireLocal('session/created', fakeSession)
  const listed = JSON.parse((await call('/fishhome/api/activity')).body).notes
  const row = listed.sessions.find((item) => item.id === 'session-history999')
  assert.ok(row, '会话在列表里')
  assert.equal(row.label, '把家园插件整理一下 顺便提个 PR', '从历史消息里补出了标题')
  assert.equal(row.titled, true)
}

// 标题优先级：会话事件里的 title > 像人写的用户消息 > 跳过压缩注入的假消息
{
  const fireLocal = (event, ...args) => { for (const handler of listeners.get(event) || []) handler(...args) }

  // 1) 压缩注入的假消息不该当标题
  fireLocal('session/created', {
    id: 'session-compacted777',
    snapshotEvents: () => [],
    deriveMessages: () => ([
      { role: 'user', content: [{ type: 'text', text: 'This is an automatically generated checkpoint condensing an earlier span of the conversation.' }] },
      { role: 'user', content: [{ type: 'text', text: '帮我做家园插件' }] },
    ]),
  })
  let listed = JSON.parse((await call('/fishhome/api/activity')).body).notes
  let row = listed.sessions.find((item) => item.id === 'session-compacted777')
  assert.equal(row.label, '帮我做家园插件', '跳过压缩注入的假消息，用真正的人话')

  // 2) 会话自己记的标题优先（durable title 事件）
  fireLocal('session/created', {
    id: 'session-durable888',
    snapshotEvents: () => ([
      { type: 'user/message', data: { role: 'user', content: [{ type: 'text', text: '随便第一句' }] } },
      { type: 'session/title', data: { title: '大肥鱼家园插件' } },
    ]),
    deriveMessages: () => ([{ role: 'user', content: [{ type: 'text', text: '随便第一句' }] }]),
  })
  listed = JSON.parse((await call('/fishhome/api/activity')).body).notes
  row = listed.sessions.find((item) => item.id === 'session-durable888')
  assert.equal(row.label, '大肥鱼家园插件', 'durable 标题优先')

  // 3) 实时来的 title 事件也要生效
  fireLocal('api-session/added', { sessionId: 'session-live999' })
  fireLocal('session/event', { id: 'session-live999' }, { type: 'session/title', data: { title: '实时标题' } })
  listed = JSON.parse((await call('/fishhome/api/activity')).body).notes
  row = listed.sessions.find((item) => item.id === 'session-live999')
  assert.equal(row.label, '实时标题', '实时 title 事件生效')
}

// 便条的回复要回传到屋里：delivered 登记 → 助手消息 → notes.lastReply
{
  const fireLocal = (event, ...args) => { for (const handler of listeners.get(event) || []) handler(...args) }
  fireLocal('api-session/added', { sessionId: 'session-reply111' })
  // 客户端已经发进会话了，只登记等回话
  const sent = JSON.parse((await call('/fishhome/api/note', 'POST', JSON.stringify({ text: '摸摸头', delivered: true, sessionId: 'session-reply111' }))).body)
  assert.equal(sent.delivered, true, '登记为已投递')
  // 助手回了一句
  fireLocal('session/event', { id: 'session-reply111' }, {
    type: 'assistant/message',
    data: { role: 'assistant', content: [{ type: 'text', text: '（眯起眼睛）诶嘿嘿…那我也回摸一下。' }] },
  })
  const snapshot2 = JSON.parse((await call('/fishhome/api/activity')).body).notes
  assert.ok(snapshot2.lastReply, '快照里带着回话')
  assert.ok(snapshot2.lastReply.text.includes('回摸一下'), '回话内容对')
  // 不是等回话的会话发的助手消息，不该覆盖
  fireLocal('session/event', { id: 'session-other' }, {
    type: 'assistant/message',
    data: { role: 'assistant', content: [{ type: 'text', text: '别的话' }] },
  })
  const snapshot3 = JSON.parse((await call('/fishhome/api/activity')).body).notes
  assert.equal(snapshot3.lastReply.text.includes('回摸一下'), true, '别的会话不覆盖')
}

// 便条投递诊断：Host 记下这次是不是客户端投递、有没有 sessions 服务
{
  await call('/fishhome/api/note', 'POST', JSON.stringify({ text: '诊断', clientSessions: false, sessionId: 'session-diag' }))
  const diag = JSON.parse((await call('/fishhome/api/activity')).body).notes
  assert.ok(diag.lastSend, '有 lastSend')
  assert.equal(diag.lastSend.clientSessions, false, '如实记录没有 sessions 服务')
  assert.equal(diag.lastSend.sessionId, 'session-diag', '记录目标会话')
  assert.equal(diag.lastSend.delivered, false, '记录这次是走队列')
}

const meta = await call('/fishhome/api/meta')
assert.equal(meta.statusCode, 200)
const metaJson = JSON.parse(meta.body)
assert.equal(metaJson.ok, true)
assert.equal(typeof metaJson.pack.id, 'string')
assert.ok(metaJson.pack.id.length > 0)
assert.equal(metaJson.characterName, '测试鱼')
assert.equal(metaJson.tickSeconds, 7)
assert.equal(metaJson.saveDir, saveDir)

const pet = await call('/fishhome/pack/pet.json')
assert.equal(pet.statusCode, 200)
assert.equal(JSON.parse(pet.body).id, metaJson.pack.id)

const png = await call('/fishhome/pack/fish-sheet.png')
assert.equal(png.statusCode, 200)
assert.equal(png.headers['content-type'], 'image/png')

const traversal = await call('/fishhome/pack/..%2Findex.js')
assert.equal(traversal.statusCode, 404)

const missing = await call('/fishhome/pack/nope.png')
assert.equal(missing.statusCode, 404)

// 场景定义：允许子目录，仍然挡穿越与非白名单扩展名
const sceneFile = await call('/fishhome/data/maps/bedroom/scene.json')
assert.equal(sceneFile.statusCode, 200)
assert.equal(JSON.parse(sceneFile.body).id, 'bedroom')
assert.equal(sceneFile.headers['cache-control'], 'no-store')

const bgFile = await call('/fishhome/data/maps/bedroom/background.json')
assert.equal(bgFile.statusCode, 200)
assert.equal(JSON.parse(bgFile.body).layers.length, 3)

// 家具定义：一件一个文件
const sceneJson = JSON.parse(sceneFile.body)
assert.ok(Array.isArray(sceneJson.furniture) && sceneJson.furniture.length > 0)
for (const id of sceneJson.furniture) {
  const def = await call(`/fishhome/data/maps/bedroom/furniture/${id}.json`)
  assert.equal(def.statusCode, 200, `missing furniture file: ${id}`)
  const parsed = JSON.parse(def.body)
  assert.ok(Array.isArray(parsed.parts) && parsed.parts.length > 0, `furniture ${id} has no parts`)
  for (const part of parsed.parts) assert.equal(typeof part.z, 'number', `furniture ${id} part without z`)
}

const bedDef = await call('/fishhome/data/maps/bedroom/furniture/bed.json')
const bedParts = JSON.parse(bedDef.body).parts
assert.ok(bedParts.length >= 2, '床应该有「铺好 / 睡着」两种状态')
assert.ok(bedParts.every((part) => typeof part.sprite.src === 'string'))

// 一件家具可以有多个互动动画（沙发：坐着 / 躺着）
const sofaDef = JSON.parse((await call('/fishhome/data/maps/living/furniture/sofa.json')).body)
assert.ok(Array.isArray(sofaDef.animations) && sofaDef.animations.length >= 2, 'sofa 应该能坐也能躺')
const sofaIds = sofaDef.animations.map((a) => a.id)
assert.ok(sofaIds.includes('sit') && sofaIds.includes('lie'), `sofa 动画应有 sit / lie，实际 ${JSON.stringify(sofaIds)}`)
assert.ok(sofaDef.animations.every((a) => Array.isArray(a.pivot)), '每个动画都要带 pivot（没写用 0 也行，但要显式）')

// 门（click.type === "scene"）必须指向一个存在的场景
const indexRes = await call('/fishhome/data/maps/index.json')
const knownMaps = JSON.parse(indexRes.body).maps
const livingSceneData = JSON.parse((await call('/fishhome/data/maps/living/scene.json')).body)
const livingDefs = await Promise.all(livingSceneData.furniture.map(async (id) => JSON.parse((await call(`/fishhome/data/maps/living/furniture/${id}.json`)).body)))
const doors = livingDefs.filter((def) => def.click && def.click.type === 'scene')
for (const door of doors) {
  assert.ok(knownMaps.includes(door.click.id), `门 ${door.id} 指向的场景 ${door.click.id} 不在 index.json 里`)
}

// 窗户由多个部件拼成：天空（按时段）+ 框 + 杆 + 窗帘（按开关）
const winDef = JSON.parse((await call('/fishhome/data/maps/living/furniture/living_window.json')).body)
const winParts = winDef.parts || []
assert.equal(winParts.filter((x) => /^frame-/.test(x.id)).length, 3, '窗户分左中右三段')
assert.equal(winParts.find((x) => x.id === 'frame-mid').sprite.src, 'win-door.png', '中间那段是 W-01 推拉门')
  // 窗帘杆拆成「球头 + 中段循环 + 球头(镜像)」，横跨整条窗
  const rodLeft = winParts.find((x) => x.id === 'rod-left')
  const rodMid = winParts.find((x) => x.id === 'rod-mid')
  const rodRight = winParts.find((x) => x.id === 'rod-right')
  assert.ok(rodLeft && rodMid && rodRight, '窗帘杆由三段组成')
  assert.equal(rodMid.sprite.src, 'win-rod-mid.png', '中段用剪掉球头的杆身')
  assert.ok(rodMid.sprite.repeat && rodMid.sprite.repeat.count >= 3, '中段靠 repeat 拼接')
  assert.equal(rodRight.sprite.flipX, true, '右端球头镜像')
  {
    const rodX0 = rodLeft.sprite.rect[0]
    const rodX1 = rodRight.sprite.rect[0] + rodRight.sprite.rect[2]
    const frames = winParts.filter((x) => /^frame-/.test(x.id))
    const winX0 = Math.min(...frames.map((x) => x.sprite.rect[0]))
    const winX1 = Math.max(...frames.map((x) => x.sprite.rect[0] + x.sprite.rect[2]))
    assert.ok(rodX0 <= winX0 && rodX1 >= winX1, '杆子比窗户宽（两头球头露出来）')
  }
const skies = winParts.filter((x) => x.id.startsWith('sky-'))
assert.ok(skies.length >= 2, '天空至少两个时段变体')
for (const sky of skies) assert.ok(sky.visibleWhen && Array.isArray(sky.visibleWhen.period), '天空要按时段切换')
const curtains = winParts.filter((x) => x.id.startsWith('curtain'))
assert.ok(curtains.some((x) => x.visibleWhen && x.visibleWhen.state && x.visibleWhen.state.curtainBlueClosed === false), '蓝帘拉开状态')
assert.ok(curtains.some((x) => x.visibleWhen && x.visibleWhen.state && x.visibleWhen.state.curtainBlueClosed === true), '蓝帘拉上状态')
assert.ok(curtains.some((x) => x.visibleWhen && x.visibleWhen.state && x.visibleWhen.state.curtainWhiteClosed === false), '白纱拉开状态')
assert.ok(curtains.some((x) => x.visibleWhen && x.visibleWhen.state && x.visibleWhen.state.curtainWhiteClosed === true), '白纱拉上状态')
// 不管哪种状态，蓝帘都必须在白纱上面
const blueZ = curtains.filter((x) => /blue/.test(x.id)).map((x) => Number(x.z) || 0)
const whiteZ = curtains.filter((x) => /white/.test(x.id)).map((x) => Number(x.z) || 0)
assert.ok(Math.min(...blueZ) > Math.max(...whiteZ), '蓝帘始终压在白纱上面（蓝在最上层）')
const frameZ = Number(winParts.find((x) => x.id === 'frame-mid').z)
assert.ok(blueZ.every((z) => z > frameZ), '窗帘在窗框之上')
assert.ok(winDef.surface && winDef.surface.attach === 'wallRight', '整扇窗贴在右墙（surface）')
// 贴面由 surface 统一声明，部件本身不再各写 attach，保证「先排位置再整体切变」
assert.ok(winParts.every((x) => !x.sprite || x.sprite.attach === undefined), '部件不单独写 attach')

// 墙纸按面设置：每面墙自己带 tile.art，两面可以不一样
const livingBg = JSON.parse((await call('/fishhome/data/maps/living/background.json')).body)
const wallLayers = (livingBg.layers || []).filter((x) => x.kind === 'wall')
assert.equal(wallLayers.length, 2, '客厅有两面墙')
for (const wall of wallLayers) {
  assert.ok(wall.tile && typeof wall.tile.art === 'string', `${wall.id} 要有自己的墙纸`)
  assert.notEqual(wall.tile.art, 'wall-whale.png', `${wall.id} 换成了新墙纸`)
}
assert.notEqual(wallLayers[0].tile.art, wallLayers[1].tile.art, '两面墙用的是不同墙纸')

// 家具动画/点击里引用的事件必须真的存在（曾经写了 sofa_doze 这种幽灵事件）
for (const map of ['bedroom', 'living', 'garden']) {
  const sceneData = JSON.parse((await call(`/fishhome/data/maps/${map}/scene.json`)).body)
  const ids = new Set()
  for (const evId of sceneData.events || []) {
    const ev = JSON.parse((await call(`/fishhome/data/maps/${map}/events/${evId}.json`)).body)
    ids.add(ev.id)
  }
  for (const defId of sceneData.furniture || []) {
    const def = JSON.parse((await call(`/fishhome/data/maps/${map}/furniture/${defId}.json`)).body)
    if (def.click && def.click.type === 'event') {
      assert.ok(ids.has(def.click.id), `${map}/${defId} 点击引用的事件 ${def.click.id} 不存在`)
    }
    for (const anim of def.animations || []) {
      if (typeof anim.event !== 'string') continue
      assert.ok(ids.has(anim.event), `${map}/${defId} 动画 ${anim.id} 引用的事件 ${anim.event} 不存在`)
    }
  }
}

// 场景清单：至少要能看到 bedroom
const mapsRes = await call('/fishhome/api/maps')
assert.equal(mapsRes.statusCode, 200, 'api/maps should respond')
const mapList = JSON.parse(mapsRes.body).maps
assert.ok(Array.isArray(mapList) && mapList.includes('bedroom'), `maps should include bedroom, got ${JSON.stringify(mapList)}`)

// 第二个场景（客厅）：scene.json 能读到，家具都带 click（否者点不动）
const livingScene = await call('/fishhome/data/maps/living/scene.json')
assert.equal(livingScene.statusCode, 200, 'living scene should be served')
const living = JSON.parse(livingScene.body)
assert.ok(living.room.camera && living.room.camera.mode === 'follow', 'living should scroll its camera')
// 家具要么自己能点，要么是装饰件（地毯之类的铺装不该抢点击）
const DECORATIVE = new Set(['floor_rug'])
for (const id of living.furniture) {
  const def = JSON.parse((await call(`/fishhome/data/maps/living/furniture/${id}.json`)).body)
  if (DECORATIVE.has(id)) {
    assert.ok(!def.click, `${id} 是装饰件，不该绑点击（否则会抢走玩偶的点击）`)
    continue
  }
  assert.ok(def.click && (def.click.id || def.click.key), `living furniture ${id} 需要 click 才能点`)
}

// 角色动作目录（一层子目录）：index.json 和单个动作都能读到
const actionIndex = await call('/fishhome/pack/actions/index.json')
assert.equal(actionIndex.statusCode, 200, 'actions/index.json should be served')
const actionNames = JSON.parse(actionIndex.body).actions
assert.ok(actionNames.includes('idle'), `actions should include idle, got ${JSON.stringify(actionNames)}`)
const oneAction = await call(`/fishhome/pack/actions/${actionNames[0]}.json`)
assert.equal(oneAction.statusCode, 200, '单个动作文件要能取到')
assert.ok(Array.isArray(JSON.parse(oneAction.body).frames), '动作文件要有 frames')
const traversalPack = await call('/fishhome/pack/actions/..%2Fpet.json')
assert.equal(traversalPack.statusCode, 404, 'actions 目录不允许 .. 穿越')

// 角色包里的图片清单（编辑器换图用）
const packFiles = await call('/fishhome/api/pack-files')
assert.equal(packFiles.statusCode, 200)
const packList = JSON.parse(packFiles.body).files
assert.ok(packList.includes(bedParts[0].sprite.src), 'pack file list should contain the bed sprite')
// 家具引用的每一张图都必须真的在包里
for (const id of sceneJson.furniture) {
  const def = JSON.parse((await call(`/fishhome/data/maps/bedroom/furniture/${id}.json`)).body)
  for (const part of def.parts || []) {
    if (part.sprite && typeof part.sprite.src === 'string') {
      assert.ok(packList.includes(part.sprite.src), `${id} 引用了包里没有的图：${part.sprite.src}`)
    }
  }
}
assert.ok(packList.every((name) => /\.(png|webp|jpe?g|gif)$/i.test(name)), 'only images should be listed')

// 事件表：一件一个文件
for (const id of ['idle_bedroom', 'sleep_bedroom', 'nap_bedroom']) {
  const ev = await call(`/fishhome/data/maps/bedroom/events/${id}.json`)
  assert.equal(ev.statusCode, 200)
  assert.equal(JSON.parse(ev.body).id, id)
}

const dataTraversal = await call('/fishhome/data/%2e%2e/index.js')
assert.equal(dataTraversal.statusCode, 404)
const dataScript = await call('/fishhome/data/maps/bedroom/scene.js')
assert.equal(dataScript.statusCode, 404)
const dataMissing = await call('/fishhome/data/maps/nope/scene.json')
assert.equal(dataMissing.statusCode, 404)

// 编辑器写回：POST .json 落盘，非 .json 与非法 JSON 拒绝
const writePath = '/fishhome/data/maps/bedroom/furniture/_write_test.json'
const wrote = await call(writePath, 'POST', JSON.stringify({ id: '_write_test', parts: [{ id: 'p', z: 7 }] }))
assert.equal(wrote.statusCode, 200)
const readBack = await call(writePath)
assert.equal(JSON.parse(readBack.body).parts[0].z, 7)
const badJson = await call(writePath, 'POST', '{oops')
assert.equal(badJson.statusCode, 400)
const writePng = await call('/fishhome/data/maps/bedroom/furniture/_x.png', 'POST', '{}')
assert.equal(writePng.statusCode, 400)

// 删除：DELETE .json 真的删掉，再读 404；删不存在的也是 404
const deleted = await call(writePath, 'DELETE')
assert.equal(deleted.statusCode, 200)
const afterDelete = await call(writePath)
assert.equal(afterDelete.statusCode, 404)
const deleteMissing = await call('/fishhome/data/maps/bedroom/furniture/_nope.json', 'DELETE')
assert.equal(deleteMissing.statusCode, 404)
const deletePng = await call('/fishhome/data/maps/bedroom/furniture/_x.png', 'DELETE')
assert.equal(deletePng.statusCode, 400)

const empty = await call('/fishhome/api/state')
assert.equal(empty.statusCode, 200)
assert.equal(JSON.parse(empty.body).state, null)

const goodState = {
  kind: 'fishhome-state',
  version: 1,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  characterName: '测试鱼',
  world: { props: {} },
  character: { energy: 50 },
  log: [],
}
const saved = await call('/fishhome/api/state', 'POST', JSON.stringify(goodState))
assert.equal(saved.statusCode, 200)
assert.equal(JSON.parse(saved.body).ok, true)

const onDisk = JSON.parse(await readFile(path.join(saveDir, 'state.json'), 'utf8'))
assert.equal(onDisk.kind, 'fishhome-state')

const loaded = await call('/fishhome/api/state')
assert.equal(JSON.parse(loaded.body).state.character.energy, 50)

const bad = await call('/fishhome/api/state', 'POST', JSON.stringify({ hello: 1 }))
assert.equal(bad.statusCode, 400)

const notJson = await call('/fishhome/api/state', 'POST', '{oops')
assert.equal(notJson.statusCode, 400)

const wrongMethod = await call('/fishhome/api/meta', 'PUT')
assert.equal(wrongMethod.statusCode, 404)

const outside = await call('/elsewhere')
assert.equal(outside.statusCode, 404)

/* ---- 截图：合法 PNG 会落到配置的目录；坏数据 400 ---- */
{
  const shot = await call('/fishhome/api/shot', 'POST', JSON.stringify({
    map: 'bedroom',
    dataUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  }))
  assert.equal(shot.statusCode, 200, '截图接口应该成功')
  const saved = JSON.parse(shot.body)
  assert.ok(saved.file && saved.file.startsWith('bedroom-'), `文件名应该带房间和时间戳，实际 ${saved.file}`)
  const onDisk = await readFile(path.join(shotDir, saved.file))
  assert.ok(onDisk.length > 0, '截图文件应该真的写到了磁盘')

  const bad = await call('/fishhome/api/shot', 'POST', JSON.stringify({ map: 'bedroom', dataUrl: 'not-a-png' }))
  assert.equal(bad.statusCode, 400, '非 PNG 的 dataUrl 应该被拒')


  // 真实天气接口：带 lat/lon 才请求；返回曲线；第二次走缓存不再打网络
  {
    const realFetch = globalThis.fetch
    let calls = 0
    globalThis.fetch = async (target) => {
      calls += 1
      assert.ok(String(target).includes('api.open-meteo.com'), `应该请求 Open-Meteo，实际 ${target}`)
      const body = {
        timezone: 'Asia/Shanghai',
        current: { temperature_2m: 12.4, weather_code: 51 },
        daily: { temperature_2m_max: [15.2], temperature_2m_min: [9.1] },
        hourly: {
          time: ['2026-11-24T13:00', '2026-11-24T14:00'],
          temperature_2m: [12.4, 13.1],
          weather_code: [51, 61],
          precipitation: [0.2, 0.6],
          snowfall: [0, 0],
          cloud_cover: [90, 95],
        },
      }
      return { ok: true, status: 200, async json() { return body } }
    }
    try {
      const res = await call('/fishhome/api/weather?lat=30.5728&lon=104.0668&place=成都')
      assert.equal(res.statusCode, 200, `天气接口应该 200，实际 ${res.statusCode}: ${res.body}`)
      const data = JSON.parse(res.body)
      assert.equal(data.ok, true)
      assert.equal(data.current.temp, 12.4, '当前温度透传')
      assert.equal(data.hourly.length, 2, '小时曲线透传')
      assert.equal(data.hourly[1].code, 61)
      assert.equal(data.place, '成都')
      assert.equal(calls, 1)
      const again = await call('/fishhome/api/weather?lat=30.5728&lon=104.0668')
      assert.equal(again.statusCode, 200)
      assert.equal(calls, 1, '6 小时内再请求应该走缓存')
      const bad = await call('/fishhome/api/weather?lat=abc&lon=1')
      assert.equal(bad.statusCode, 400, '缺经纬度/非法要 400')
    } finally {
      globalThis.fetch = realFetch
    }
  }
  // 真实截图是几 MB 的 base64，不能因为 512KB 的默认请求体上限被拒（曾经 413）
  const bigPayload = 'A'.repeat(1_600_000)
  const big = await call('/fishhome/api/shot', 'POST', JSON.stringify({
    map: 'bedroom',
    dataUrl: `data:image/png;base64,${bigPayload}`,
  }))
  assert.equal(big.statusCode, 200, `大截图（约 ${Math.round(bigPayload.length / 1024)}KB base64）应该能保存，实际 ${big.statusCode}`)
  const bigSaved = JSON.parse(big.body)
  assert.ok(bigSaved.bytes > 1_000_000, `服务端应收到完整字节，实际 ${bigSaved.bytes}`)
}

/* ---- 自动同步：包内更新跟上，用户改过的文件保持不动 ---- */
{
  const pkg = await mkdtemp(path.join(os.tmpdir(), 'fishhome-pkg-'))
  const user = await mkdtemp(path.join(os.tmpdir(), 'fishhome-user-'))
  try {
    await mkdir(path.join(pkg, 'maps'), { recursive: true })
    await writeFile(path.join(pkg, 'maps', 'a.json'), '{"v":1}')
    await writeFile(path.join(pkg, 'maps', 'b.json'), '{"v":1}')

    // 第一次：全部复制过去
    const first = await syncUserData(pkg, user)
    assert.deepEqual(first.copied.sort(), ['maps/a.json', 'maps/b.json'])

    // 用户改了 a.json；包里同时升级 a/b 并新增 c
    await writeFile(path.join(user, 'maps', 'a.json'), '{"v":"user"}')
    await writeFile(path.join(pkg, 'maps', 'a.json'), '{"v":2}')
    await writeFile(path.join(pkg, 'maps', 'b.json'), '{"v":2}')
    await writeFile(path.join(pkg, 'maps', 'c.json'), '{"v":1}')

    const second = await syncUserData(pkg, user)
    assert.ok(second.updated.includes('maps/b.json'), '没被用户改过的文件会跟着包更新')
    assert.ok(second.copied.includes('maps/c.json'), '包内新增的文件会复制过来')
    assert.ok(second.kept.includes('maps/a.json'), '用户改过的文件不覆盖')

    assert.equal(JSON.parse(await readFile(path.join(user, 'maps', 'a.json'), 'utf8')).v, 'user', 'a.json 保持用户版本')
    assert.equal(JSON.parse(await readFile(path.join(user, 'maps', 'b.json'), 'utf8')).v, 2, 'b.json 更新到包内版本')
    assert.equal(JSON.parse(await readFile(path.join(user, 'maps', 'c.json'), 'utf8')).v, 1, 'c.json 已复制')

    // 再跑一次：没有新改动就不该重复复制
    const third = await syncUserData(pkg, user)
    assert.equal(third.copied.length + third.updated.length, 0, '没有变化时不做任何复制')
  } finally {
    await rm(pkg, { recursive: true, force: true })
    await rm(user, { recursive: true, force: true })
  }
}

/* ---- 用户数据目录：首次启动复制种子，写入落在用户目录（升级不覆盖） ---- */
{
  const seeded = await readFile(path.join(dataDir, 'maps', 'index.json'), 'utf8')
  assert.ok(seeded.includes('maps'), '首次启动会把包内 data/ 复制到用户目录')

  const pkgData = path.join(path.dirname(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))), 'data')
  const pkgScene = await readFile(path.join(pkgData, 'maps', 'bedroom', 'scene.json'), 'utf8')
  const userScene = await readFile(path.join(dataDir, 'maps', 'bedroom', 'scene.json'), 'utf8')
  assert.equal(userScene, pkgScene, '复制的种子内容和包内一致')

  const doc = JSON.parse(userScene)
  doc.version = 99
  const write = await call('/fishhome/data/maps/bedroom/scene.json', 'POST', JSON.stringify(doc))
  assert.equal(write.statusCode, 200, '可以写场景文件')

  const after = JSON.parse(await readFile(path.join(dataDir, 'maps', 'bedroom', 'scene.json'), 'utf8'))
  assert.equal(after.version, 99, '改动写进了用户数据目录')
  const stillPkg = JSON.parse(await readFile(path.join(pkgData, 'maps', 'bedroom', 'scene.json'), 'utf8'))
  assert.notEqual(stillPkg.version, 99, '插件包内的出厂模板没有被改')
}

await rm(saveDir, { recursive: true, force: true })
console.log('host tests passed:', { routes: routes.length, pack: metaJson.pack.id })
