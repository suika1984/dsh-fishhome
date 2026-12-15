import { runtime } from './runtime.js'
import * as __env from './env.js'
const { NOTE_MARK, OFFLINE_MIN_GAP_MS, ROUTE, SAVE_DEBOUNCE_MS, SESSION_FLAP_MS, SLEEP_ROOM, USER_PRIORITY_MS, WORK_NUDGE_MS } = __env
import * as __locale from './locale.js'
const { localeRef, makeTranslate } = __locale
import * as __model from './model.js'
const { BEHAVIORS, BEHAVIOR_BY_ID, DEFAULT_PROPS, behaviorByKey, behaviorKey, behaviorKind, buildAnimationView, clampNumber, compositePhaseTables, defaultBehavior, enterBehavior, eventIdMatches, matchReply, normalizeActivity, normalizeHome, pickSay, pushLog, refusalText, requestAccepted, setActivity, stepHome, swingState, timeSnapshot } = __model
import * as __model_offline from './model-offline.js'
const { settleOffline } = __model_offline
import * as __scene_data from './scene-data.js'
const { furnitureRef, sceneRef } = __scene_data
import * as __store_save from './store-save.js'
const { fetchJson, readSave, writeSave } = __store_save
import * as __store from './store.js'
const { HomeStore } = __store


    /* ======================================================================
     * 动画视图、时钟推进、行为调度与互动
     * ==================================================================== */

    /**
     * 活动快照的指纹：只有它变了才需要重渲染 / 重算权重。
     * （之前漏了函数体，applyActivity 每 5 秒抛 ReferenceError，导致会话权重从来没生效过）
     */
    export function activitySignature(snapshot) {
      if (!snapshot) return ''
      const counters = snapshot.counters || {}
      const recent = Array.isArray(snapshot.recent) ? snapshot.recent[snapshot.recent.length - 1] : null
      const notes = snapshot.notes || {}
      return [
        snapshot.running,
        counters.messages,
        counters.tools,
        counters.errors,
        counters.workflows,
        counters.subagents,
        recent ? `${recent.at}:${recent.kind}` : '',
        notes.mode,
        notes.pending,
        notes.injected,
        notes.preview,
        notes.pinned,
        notes.targetFull,
        notes.lastReply ? notes.lastReply.at : '',
        Array.isArray(notes.sessions) ? notes.sessions.length : 0,
      ].join('|')
    }

    export const VIEW_METHODS = {
      buildViews() {
        const assets = (this.meta && this.meta.pack && this.meta.pack.assets) || {}
        const cell = this.meta && this.meta.pack ? this.meta.pack.canvas : null
        const animations = this.animations || []
        const views = {}
        // 先把每个动画声明的所有 tag 都构一遍（work45 / doze45 / lounge45 这类新动作就是这么进视图表的），
        // 否则 views[tag] 查不到就永远退回 idle
        for (const anim of animations) {
          const tags = Array.isArray(anim.tags) && anim.tags.length > 0 ? anim.tags : [anim.id]
          for (const tag of tags) {
            if (typeof tag !== 'string' || views[tag]) continue
            const view = buildAnimationView(animations, assets, tag, cell)
            if (view) views[tag] = view
          }
        }
        for (const tag of ['idle', 'walk', 'read', 'work', 'play', 'stretch', 'sleep']) {
          if (views[tag]) continue
          const view = buildAnimationView(animations, assets, tag, cell)
          if (view) views[tag] = view
        }
        // 秋千相位表：动作里每帧写 phase 就能直接控制「前一秒/中/后」
        const swingAnim = animations.find((anim) => anim && (
          anim.id === 'swing' || anim.id === 'action:swing' ||
          (Array.isArray(anim.tags) && anim.tags.includes('swing'))
        ))
        if (swingAnim && Array.isArray(swingAnim.frames)) {
          const table = swingAnim.frames.map((frame) => (frame && frame.phase) || 'center')
          if (table.some((p) => p !== 'center')) swingState.phaseTable = table
          swingState.frameDurations = swingAnim.frames.map((frame) => (Number(frame && frame.durationMs) > 0 ? Number(frame.durationMs) : 1000))
        }
        // 通用「聚合图」相位表：任何写了 frames[].phase 的动作都登记一份，按动画 id 和 tag 索引
        for (const anim of animations) {
          const frames = anim && anim.frames
          if (!Array.isArray(frames) || frames.length === 0) continue
          const table = frames.map((frame) => (frame && frame.phase) || 'center')
          if (!table.some((p) => p !== 'center')) continue
          const entry = {
            table,
            durations: frames.map((frame) => (Number(frame && frame.durationMs) > 0 ? Number(frame.durationMs) : 1000)),
          }
          if (anim.id) compositePhaseTables[anim.id] = entry
          for (const tag of (anim.tags || [])) compositePhaseTables[tag] = entry
          compositePhaseTables[`anim:${anim.id}`] = entry
        }
        if (!views.idle) {
          const fallback = buildAnimationView(animations, assets, 'idle', cell)
          if (fallback) views.idle = fallback
        }
        return views
      },
      tick() {
        if (this.phase !== 'ready' || !this.home) return
        const now = Date.now()
        const gap = now - this.home.updatedAt
        if (gap > OFFLINE_MIN_GAP_MS) {
          settleOffline(this.home, now)
        } else {
          stepHome(this.home, now)
          // 睡眠时也保持“当前行为”的可读性：行为本身在 stepHome 里切换
        }
        this.syncSleepRoom(now)
        this.syncMealRoom(now)
        this.releaseStaleWork(now)
        this.syncMapName()
        this.syncLights()
        this.syncBehaviorRoom()
        this.syncMapName()
        this.syncSleepResume(now)
        // 顺带问一下 DSH 会话在干什么（异步，不阻塞时钟）
        void this.refreshActivity()
        this.publish()
        this.scheduleSave()
      },
      /**
       * 睡觉回卧室：床只在卧室，所以在别的房间睡着时把她送回卧室（她不在客厅/花园里"站着睡"）；
       * 醒来后再回到你正在看的房间，免得早上看不见人。
       */
      /**
       * 饿了就往客厅走（吃饭在客厅的 dining 位置）。
       * 只在「没在睡觉/打盹」且饱腹低时切换，避免来回跳。
       */
      /**
       * 会话早就结束了但她还坐在书桌前（敲键盘）→ 自己收工。
       * sessionEnd 的处理会被「抖动/便条」跳过，这个看门狗兜底。
       */
      /**
       * 饿醒后吃完要回去睡：等着她进入 meal，饱腹回到 60+ 且仍是夜里就接着睡。
       */
      syncSleepResume(now) {
        if (!this.resumeSleepPending) return
        const home = this.home
        if (!home || !home.character) return
        const c = home.character
        if (now > (Number(this.resumeSleepDeadline) || 0)) {
          this.resumeSleepPending = false
          this.sawMealAfterWake = false
          return
        }
        if (behaviorKind(c.behaviorId) === 'meal' || behaviorKind(c.behaviorId) === 'snack') {
          this.sawMealAfterWake = true
          return
        }
        if (!this.sawMealAfterWake) return
        if (Number(c.satiety) < 60) return
        const hour = new Date(now).getHours()
        if (hour >= 22 || hour < 6) this.forceBehavior('sleep')
        this.resumeSleepPending = false
        this.sawMealAfterWake = false
      },

      /**
       * 「被打扰」的统一反应（数据和代码分离）：
       *   disturb: { chance, hurry, say: [文案 key...], log, arg }
       *   - hurry：把剩余时长压到这么多秒（吃饭时「马上吃完来陪你」）
       *   - say：随机说一句（气泡）
       *   - log：顺便记一条日志（比如做梦）
       */
      applyDisturb(behavior) {
        const d = behavior && behavior.disturb
        if (!d || typeof d !== 'object') return
        const home = this.home
        if (!home || !home.character) return
        const now = Date.now()
        const c = home.character
        const chance = Number.isFinite(Number(d.chance)) ? Number(d.chance) : 1
        if (Math.random() > chance) return
        const hurry = Number(d.hurry)
        if (Number.isFinite(hurry) && hurry > 0 && Number.isFinite(c.until)) {
          c.until = Math.min(c.until, now + hurry * 1000)
        }
        if (Array.isArray(d.say) && d.say.length > 0) {
          try {
            const t = makeTranslate(localeRef.value)
            const key = d.say[Math.floor(Math.random() * d.say.length)]
            const text = runtime.t(key)
            if (text && text !== key) c.say = { text, until: now + 4200 }
          } catch { /* 文案取不到就跳过 */ }
        }
        if (typeof d.log === 'string' && d.log !== '') pushLog(home, now, d.log, d.arg || null)
      },

      releaseStaleWork(now) {
        const home = this.home
        if (!home || !home.character) return
        const character = home.character
        if (behaviorKind(character.behaviorId) !== 'work') return
        const running = Number((this.activity && this.activity.running) || 0)
        if (running > 0) return
        const since = Number(character.since) || 0
        if (now - since < 90 * 1000) return
        // 连续工作超过 90 分钟 → 强制休息 5 分钟，期间不再被推回 work
        const streakStart = Number(this.workStreakStart) || since
        if (now - streakStart > 90 * 60 * 1000) {
          this.workBreakUntil = now + 5 * 60 * 1000
          this.workStreakStart = 0
        }
        this.forceBehavior(this.behaviorForRoom('stretch'))
      },

      syncMealRoom(now) {
        const home = this.home
        if (!home || !home.character || !home.world) return
        // 睡着的时候不要因为"饿了"就换房间——那会让她在客厅"睡着"，卧室里却看不到人
        const bid = String(home.character.behaviorId || '')
        if (eventIdMatches('sleep', bid) || eventIdMatches('nap', bid)) return
        const satiety = Number(home.character.satiety)
        if (!Number.isFinite(satiety)) return
        // 只在「快饿晕了还在睡」时兜底打断；日常是「先把手里的事做完再去吃」
        if (satiety < 8) {
          const behavior = home.character.behaviorId
          if (behavior === 'sleep' || behavior === 'nap') {
            home.character.behaviorId = behaviorKey(defaultBehavior(home.world && home.world.map))
            home.character.since = now
            home.character.until = now + 5 * 60 * 1000
            home.character.lastEventId = null
            // 记住「这顿是饿醒后补的」，吃完要回去接着睡
            this.resumeSleepPending = true
            this.resumeSleepDeadline = now + 3 * 3600 * 1000
            if (this.pushLog || true) {
              // 用现成的日志通道（没有就跳过）
              if (typeof pushLog === 'function') pushLog(home, now, 'hungryWake', null)
            }
          }
        }
        const behavior = home.character.behaviorId
        if (behavior === 'sleep' || behavior === 'nap') return
        const current = typeof home.world.map === 'string' && home.world.map !== '' ? home.world.map : 'living'
        const viewing = this.currentMap ? this.currentMap() : current
        // 饭点 + 有点饿（<85）也去客厅：吃饭事件只存在于客厅
        const hourNow = new Date(now).getHours() + new Date(now).getMinutes() / 60
        const nearMeal = (hourNow >= 7 && hourNow < 9.5) || (hourNow >= 11 && hourNow < 14) || (hourNow >= 17 && hourNow < 20)
        if ((satiety < 35 || (nearMeal && satiety < 85)) && current !== 'living') {
          home.world.map = 'living'
          this.publish && this.publish()
        }
      },

      syncSleepRoom(now) {
        const home = this.home
        if (!home || !home.character || !home.world) return
        // 事件 id 拆分后是 sleep_bedroom / nap_bedroom
        const sid = String(home.character.behaviorId || '')
        const sleeping = eventIdMatches('sleep', sid) || eventIdMatches('nap', sid)
        const current = typeof home.world.map === 'string' && home.world.map !== '' ? home.world.map : SLEEP_ROOM
        if (sleeping) {
          // 自愈：行为所属房间必须和她所在房间一致（sleep_living 在卧室 → sleep_bedroom）
          const bidNow = String(home.character.behaviorId || '')
          const wantHere = BEHAVIORS.find((b) => b.kind === behaviorKind(bidNow) && (b.room || b.map) === current)
          if (wantHere && behaviorKey(wantHere) !== bidNow) home.character.behaviorId = behaviorKey(wantHere)
          if (current !== SLEEP_ROOM) {
            home.world.map = SLEEP_ROOM
            // 行为也换成「目标房间的同一事件」（sleep_living → sleep_bedroom），
            // 否则会出现「人在卧室、行为却属于客厅」→ 锚点对不上、看不到人
            const swapped = BEHAVIORS.find((b) => b.kind === behaviorKind(home.character.behaviorId) && (b.room || b.map) === SLEEP_ROOM)
            if (swapped) home.character.behaviorId = behaviorKey(swapped)
            pushLog(home, now, 'goBedroom', null)
            this.lastSleeping = true
          }
          return
        }
        // 刚醒：回到你正在看的房间（她"下楼找你"）
        if (this.lastSleeping) {
          this.lastSleeping = false
          const viewed = this.currentMap()
          if (viewed && viewed !== home.world.map) {
            home.world.map = viewed
            pushLog(home, now, 'backHere', null)
          }
        }
      },
      /**
       * 取一次 DSH 会话活动，并按「开始/结束/出错」做一次性反应。
       * Host 没有 webserver 或没有会话服务时，这里只会拿到空快照，静默降级。
       */
      async refreshActivity() {
        if (this.activityBusy) return this.activity
        this.activityBusy = true
        try {
          const payload = await fetchJson(`${ROUTE}/api/activity`)
          const next = normalizeActivity(payload)
          if (next) this.applyActivity(next)
        } catch {
          /* 拿不到就保持上一次 */
        } finally {
          this.activityBusy = false
        }
        return this.activity
      },
      /** 会话里对便条的回复 → 让她在屋里说出来（气泡 + 日志） */
      surfaceReply(reply) {
        if (!reply || typeof reply.text !== 'string' || reply.text === '') return
        if (this.lastReplyAt === reply.at) return
        this.lastReplyAt = reply.at
        const now = Date.now()
        if (this.home && this.home.character) {
          this.home.character.say = { text: reply.text, until: now + 9000 }
          // 会话回复只在气泡里念，不进「屋子里的动静」（太啰嗦）
          this.publish()
        }
      },
      /** 活动变化 → 她的反应（只在「状态跳变」时触发，避免每 5 秒刷屏） */
      applyActivity(next) {
        if (next.notes && next.notes.lastReply) this.surfaceReply(next.notes.lastReply)
        // 快照没变（每 5 秒轮询一次）就不要重复 setActivity/publish，否则整块面板白重渲染
        const signature = activitySignature(next)
        const unchanged = signature === this.activitySignature
        this.activitySignature = signature
        const previous = this.activity
        if (unchanged && previous) return
        this.activity = next
        setActivity(next)
        if (!this.home || !this.home.character) return
        const now = Date.now()
        const character = this.home.character
        const wasRunning = previous ? previous.running : 0
        const nowRunning = next.running
        // 你开始干活 → 她也坐到书桌前（只在她闲着/发呆/躺着的时候打断）
        // 会话是「一轮一停」的，一轮结束马上又开下一轮会让 running 反复抖；
        // 起停的日志与收工反应都用 SESSION_FLAP_MS 兜一层，抖动只算一次。
        // 睡觉/打盹不在这里：睡着了不会被叫起来干活
        const passive = ['idle', 'read', 'stretch', 'window']
        const sleepId = String(character.behaviorId || '')
        const isSleeping = eventIdMatches('sleep', sleepId) || eventIdMatches('nap', sleepId)
        // 睡着时被会话吵到：只是偶尔嘟囔一句梦话
        if (isSleeping && nowRunning > 0 && wasRunning === 0) {
          if (Math.random() < 0.45) {
            try {
              const t = makeTranslate(localeRef.value)
              const text = runtime.t('say.sleepTalk')
              if (text && text !== 'say.sleepTalk') character.say = { text, until: now + 4200 }
            } catch { /* 取不到文案就只记日志 */ }
            pushLog(this.home, now, 'dream', { variant: 'talk' })
          }
          return
        }
        const noteQuiet = now < (Number(this.noteQuietUntil) || 0)
        // 便条触发的会话：开场就标记，收工时也不记账、不给心情加成
        if (nowRunning > 0 && wasRunning === 0 && noteQuiet) this.noteSuppressedSession = true
        if (nowRunning > 0 && now >= (Number(this.workBreakUntil) || 0) && wasRunning === 0 && !noteQuiet) {
          const flapping = now - (Number(this.lastSessionStartAt) || 0) < SESSION_FLAP_MS
          if (!flapping) {
            this.lastSessionStartAt = now
            pushLog(this.home, now, 'sessionStart', null)
          } else {
            // 抖动：上一轮刚记的「收工」其实是同一次连续工作，撤掉它
            const stale = this.home.log.findIndex((entry) => entry.code === 'sessionEnd')
            if (stale >= 0 && now - this.home.log[stale].at < SESSION_FLAP_MS) this.home.log.splice(stale, 1)
          }
          if (passive.includes(behaviorKind(character.behaviorId))) {
            this.lastWorkNudgeAt = now
            if (!this.workStreakStart) this.workStreakStart = now
            this.forceBehavior(this.behaviorForRoom('work'))
          }
        }
        // 会话「一直在跑」时也盯着：连续第二次工作时，中间的空档可能短到被 5 秒轮询漏掉，
        // 只看 0→1 的跳变会漏。所以只要会话在跑、她又闲下来了，就再推一次（有间隔和用户优先保护）。
        if (nowRunning > 0 && !noteQuiet && passive.includes(behaviorKind(character.behaviorId))) {
          const sinceNudge = now - (Number(this.lastWorkNudgeAt) || 0)
          const sinceUserAction = now - (Number(this.lastUserActionAt) || 0)
          if (sinceNudge > WORK_NUDGE_MS && sinceUserAction > USER_PRIORITY_MS) {
            this.lastWorkNudgeAt = now
            this.forceBehavior(this.behaviorForRoom('work'))
          }
        }
        // 会话跑完 → 她收工：心情好一点，从「工作」里松下来
        // （一轮一停的抖动不重复触发：会话可能几秒后又开下一轮）
        if (nowRunning === 0 && wasRunning > 0 && isSleeping) {
          // 睡着时工作结束：不记日志、不加心情、不叫醒
          this.noteSuppressedSession = false
          return
        }
        if (nowRunning === 0 && wasRunning > 0) {
          const fromNote = this.noteSuppressedSession === true
          this.noteSuppressedSession = false
          const flapping = now - (Number(this.lastSessionEndAt) || 0) < SESSION_FLAP_MS
          if (!flapping && !fromNote) {
            this.lastSessionEndAt = now
            pushLog(this.home, now, 'sessionEnd', null)
            character.mood = clampNumber(character.mood + 4, 0, 100, character.mood)
            if (eventIdMatches('work', character.behaviorId || '')) this.forceBehavior(this.behaviorForRoom('stretch'))
          }
        }
        // 出错了 → 她有点担心
        const previousErrors = previous ? previous.counters.errors : 0
        if (next.counters.errors > previousErrors) {
          pushLog(this.home, now, 'sessionError', null)
          character.mood = clampNumber(character.mood - 5, 0, 100, character.mood)
        }
      },
      /**
       * 小屋便条：跟她说一句话（L3）。
       * 先在屋子里说出来（气泡 + 日志），再交给 Host 决定要不要送进当前会话。
       */
      async sendNote(text) {
        const clean = typeof text === 'string' ? text.trim() : ''
        if (clean === '') return { ok: false, error: '空便条' }
        if (!this.home) return { ok: false, error: '还没准备好' }
        const now = Date.now()
        // 1) 先进屋回一句（跟会话是否可达无关）
        this.replyLocally(clean, now)
        // 2) 有客户端 sessions 服务时，像聊天框一样把话发进目标会话：
        //    它会出现在对话里，并让那个会话真的跑一轮（LLM 会回）
        const targetId =
          (this.activity && this.activity.notes && this.activity.notes.targetId) ||
          (this.home && typeof this.home.noteTarget === 'string' ? this.home.noteTarget : '')
        if (this.clientSessions && targetId) {
          // 带个标记：模型看到就知道这是「家园小便条」，回一句就够，别展开、别调工具
          const delivered = await this.promptSession(targetId, `${NOTE_MARK}${clean}`)
          if (delivered) {
            // 告诉 Host「这个会话在等回话」，好把她的回复捞回来显示在屋里
            // 便条引发的会话跑动不算「她在干活」：安静期内不推 work、不记会话开始
        this.noteQuietUntil = Date.now() + 150 * 1000
        void fetchJson(`${ROUTE}/api/note`, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ text: clean, delivered: true, sessionId: targetId, clientSessions: true }),
            }).catch(() => {})
            pushLog(this.home, now, 'noteDelivered', null)
            this.publish()
            return { ok: true, delivered: true, target: targetId }
          }
        }
        // 3) 否则退回 Host 的便条队列（preview / inject）
        try {
          const payload = await fetchJson(`${ROUTE}/api/note`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ text: clean, clientSessions: !!this.clientSessions, sessionId: targetId }),
          })
          this.publish()
          void this.refreshActivity()
          return { ok: true, mode: payload && payload.mode ? payload.mode : 'preview', pending: payload && payload.pending ? payload.pending : 0 }
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error)
          return { ok: false, error: message }
        }
      },
      /** 在小屋里回一句（气泡 + 日志 + 可能的动作），不依赖会话 */
      replyLocally(text, now) {
        const character = this.home && this.home.character
        if (!character) return
        const reply = matchReply(this.replies, text, localeRef.value)
        pushLog(this.home, now, 'noteQueued', null)
        if (reply.text) pushLog(this.home, now, 'noteReply', { text: reply.text })
        // 顺序：先切行为再写气泡，否则切换被拒时的提示会盖掉她的回复
        const passive = ['idle', 'read', 'stretch', 'window']
        if (reply.behavior && passive.includes(behaviorKind(character.behaviorId))) {
          this.forceBehavior(reply.behavior)
        }
        character.say = { text: reply.text || text, until: now + 6000 }
      },
      /** 用客户端 sessions 服务把一句话发进会话（等同在聊天框里发消息） */
      async promptSession(sessionId, text) {
        try {
          let delivered = false
          await this.clientSessions.using(sessionId, { source: 'gateway' }, async (reference) => {
            const session = reference && reference.binding && reference.binding.session
            if (!session || typeof session.prompt !== 'function') return
            const result = await session.prompt([{ type: 'text', text }], 'queue')
            delivered = !!(result && result.ok)
          })
          return delivered
        } catch {
          return false
        }
      },
      /** 设置里的下拉框：指定便条送进哪个会话（空 = 自动） */
      async setNoteTarget(sessionId) {
        const wanted = typeof sessionId === 'string' ? sessionId : ''
        try {
          const payload = await fetchJson(`${ROUTE}/api/note-target`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId: wanted }),
          })
          // 立刻用返回的便条状态刷新（不等 5 秒轮询，否则下拉框看起来像"没选上"）
          const nextNotes = normalizeActivity({ notes: payload }) 
          if (nextNotes && nextNotes.notes) {
            this.activity = { ...(this.activity || normalizeActivity({})), notes: nextNotes.notes }
            this.publish()
          }
          // 记住这个人选的会话（跟着存档走）
          if (this.home) {
            this.home.noteTarget = wanted
            this.publish()
            this.scheduleSave(400)
          }
          return { ok: true }
        } catch (error) {
          // 会话已经不在了：清掉存档里的记录，避免每次启动都白试一次
          if (this.home && this.home.noteTarget === wanted) {
            this.home.noteTarget = ''
            this.publish()
            this.scheduleSave(400)
          }
          return { ok: false, error: error instanceof Error ? error.message : String(error) }
        }
      },
      /** 启动时把存档里记住的目标会话重新登记给 Host */
      async restoreNoteTarget() {
        const saved = this.home && typeof this.home.noteTarget === 'string' ? this.home.noteTarget : ''
        if (saved === '') return
        await this.setNoteTarget(saved)
      },
      /** 给面板用的活动快照（没有就是 null） */
      activityView() {
        return this.activity || null
      },
      scheduleSave(delayMs) {
        if (!this.home) return
        if (this.saveTimer !== null) return
        this.saveState = 'dirty'
        this.saveTimer = setTimeout(() => {
          this.saveTimer = null
          void this.flushSave()
        }, delayMs === undefined ? SAVE_DEBOUNCE_MS : delayMs)
      },
      async flushSave() {
        if (!this.home) return
        if (this.saving) {
          this.pendingSave = true
          return
        }
        this.saving = true
        this.saveState = 'saving'
        this.publish()
        const ok = await writeSave(this.home)
        this.saving = false
        this.saveState = ok ? 'saved' : 'offline'
        if (ok) this.lastSavedAt = Date.now()
        if (this.pendingSave) {
          this.pendingSave = false
          this.scheduleSave(1200)
        }
        this.publish()
      },
      async reload() {
        if (this.phase === 'error') {
          void this.boot()
          return
        }
        try {
          const saved = await readSave()
          if (!saved) return
          const now = Date.now()
          this.home = normalizeHome(saved, now, this.meta ? this.meta.characterName : undefined)
          settleOffline(this.home, now)
          this.publish()
        } catch {
          /* 读不到就保持现状 */
        }
      },
      toggleProp(key) {
        if (!this.home || !(key in DEFAULT_PROPS)) return
        const props = this.home.world.props
        props[key] = !props[key]
        // 场景外观开关（积雪、遮阳伞）只改画面，不记日志：否则会刷出「大肥鱼。」这种无主语的条目
        const SILENT = new Set(['gardenSnow', 'teaUmbrella'])
        if (!SILENT.has(key)) {
          const code = `${key}${props[key] ? 'On' : 'Off'}`
          pushLog(this.home, Date.now(), code, null)
        }
        if (key === 'curtainOpen') {
          this.home.log[0].code = props[key] ? 'curtainOpen' : 'curtainClose'
        }
        this.publish()
        this.scheduleSave(1500)
      },
      /** 她所在的房间名：地图 id → 本地化名字（换房间时同步，避免显示上一个房间） */
      /**
       * 睡觉关灯：进入 sleep/nap 时把各屋的灯关掉，醒来恢复原状。
       */
      /**
       * 行为所属房间必须和她所在房间一致。
       * 她可能因为吃饭/睡觉等逻辑被搬到别的房间，但行为还留在旧房间 —
       * 那样锚点（比如 idle_bedroom 的“窗边”）会在新房间里错误解析，看起来像站在奇怪的地方。
       */
      syncBehaviorRoom() {
        const home = this.home
        if (!home || !home.character || !home.world) return
        const bid = String(home.character.behaviorId || '')
        const map = typeof home.world.map === 'string' ? home.world.map : ''
        if (!bid || !map) return
        const cur = behaviorByKey(bid, map)
        const base = cur ? (cur.base || cur.id) : String(bid).replace(/^.*:/, '').replace(/_(bedroom|living|garden)$/, '')
        if (!base) return
        const want = BEHAVIORS.find((b) => (b.base || b.id) === base && (b.room || b.map) === map)
        if (want && behaviorKey(want) !== bid) home.character.behaviorId = behaviorKey(want)
      },

      /**
       * 取「她当前房间」里的同名事件（work → work_living），没有就退回原名。
       * 会话开始/结束强制切行为时必须用它，否则会在客厅"凭空敲键盘"。
       */
      behaviorForRoom(base) {
        const home = this.home
        const map = home && home.world && typeof home.world.map === 'string' ? home.world.map : ''
        if (map) {
          const found = BEHAVIORS.find((b) => b.kind === base && (b.room || b.map) === map)
          if (found) return behaviorKey(found)
        }
        return base
      },

      syncLights() {
        const home = this.home
        if (!home || !home.world || !home.character) return
        const props = home.world.props
        if (!props) return
        const id = String(home.character.behaviorId || '')
        const sleeping = eventIdMatches('sleep', id) || eventIdMatches('nap', id)
        const KEYS = ['deskLamp', 'bedLamp', 'livingLamp']
        // 电视：她不在客厅（尤其睡着时）就该关掉；看着电视（watch_tv*）时保持开着
        const watching = eventIdMatches('watch_tv', id)
        const inLiving = home.world.map === 'living'
        if (props.tvOn === true && !watching && (!inLiving || sleeping)) props.tvOn = false
        if (sleeping) {
          if (!this.lightSnapshot) {
            const snap = {}
            for (const key of KEYS) snap[key] = props[key] === true
            this.lightSnapshot = snap
          }
          for (const key of KEYS) props[key] = false
        } else if (this.lightSnapshot) {
          // 白天醒来不用开灯（自然光足够）；只有夜里醒来才恢复原来的灯
          const hour = new Date().getHours()
          const dark = hour >= 18 || hour < 7
          if (dark) {
            for (const key of KEYS) props[key] = this.lightSnapshot[key] === true
          }
          this.lightSnapshot = null
        }
      },
      syncMapName() {
        const home = this.home
        if (!home || !home.world) return
        const map = home.world.map
        if (!map) return
        let name = ''
        try {
          const t = makeTranslate(localeRef.value)
          const text = runtime.t(`map.${map}`)
          name = text && text !== `map.${map}` ? text : ''
        } catch { /* 忽略 */ }
        const next = name || map
        if (home.world.mapName !== next) home.world.mapName = next
      },

      /** 她所在的房间名：地图 id → 本地化名字（换房间时同步，避免显示上一个房间） */
      syncMapName() {
        const home = this.home
        if (!home || !home.world) return
        const map = home.world.map
        if (!map) return
        let name = ''
        try {
          const t = makeTranslate(localeRef.value)
          const text = runtime.t(`map.${map}`)
          name = text && text !== `map.${map}` ? text : ''
        } catch { /* 忽略 */ }
        const next = name || map
        if (home.world.mapName !== next) home.world.mapName = next
      },

      /**
       * 同一个事件 id 在多个房间各有一份定义（比如 play）。
       * 用户在当前房间点东西时，应当用「这个房间」的那一份，否则她会被带到别的房间去演。
       */
      preferLocalEvent(id) {
        // 事件已按房间拆成独立 id（play_bedroom / play_living …），
        // 这里不能再拿「场景原始 JSON」覆盖全局定义——那份没有合并模板，
        // 会导致 anim / duration / weight 全丢（表现就是：人到了但不动）。
        return false
      },

      pullToViewedRoom() {
        const view = typeof this.viewScene === 'function' ? this.viewScene() : ''
        if (!view || !this.home || !this.home.world) return false
        if (this.home.world.map === view) return false
        this.home.world.map = view
        const name = sceneRef.value && sceneRef.value.name
        this.home.world.mapName = (name && (name.zh || name.en)) || view
        return true
      },

      interact(target, furnitureId) {
        this.pullToViewedRoom()
        if (!this.home) return
        // 你在这个房间点了东西 → 她过来（手动切场景不会触发）
        const moved = this.bringPetHere()
        const now = Date.now()
        // 记一笔：你刚手动指挥过她，短时间内别被会话活动拽走（用户优先）
        this.lastUserActionAt = now
        if (target && target !== 'reset') this.leanToward(target)
        // 家具声明了多个互动动画时：每点一次按顺序切到下一个
        const def = typeof furnitureId === 'string'
          ? furnitureRef.value.find((item) => item && item.id === furnitureId)
          : null
        const cycle = def && Array.isArray(def.animations)
          ? def.animations.filter((item) => item && typeof item.event === 'string')
          : []
        if (cycle.length > 0) {
          const key = def.id
          const index = Number(this.cycleIndex && this.cycleIndex[key]) || 0
          const next = cycle[index % cycle.length]
          this.cycleIndex = this.cycleIndex || {}
          this.cycleIndex[key] = (index + 1) % cycle.length
          this.preferLocalEvent(next.event)
      return this.forceBehavior(next.event, { pull: true })
        }
        const props = this.home.world.props
        if (target === 'desk' || target === 'work') return this.forceBehavior('work', { pull: true })
        if (target === 'bed') {
          const sleepy = this.home.character.energy < 42
          return this.forceBehavior(sleepy ? 'sleep' : 'nap', { pull: true })
        }
        if (target === 'window') { this.preferLocalEvent('window'); return this.forceBehavior('window', { pull: true }) }
        if (target === 'bookshelf' || target === 'read') { this.preferLocalEvent('read'); return this.forceBehavior('read', { pull: true }) }
        if (target === 'whale' || target === 'play') { this.preferLocalEvent('play'); return this.forceBehavior('play', { pull: true }) }
        if (target === 'deskLamp') return this.toggleProp('deskLamp')
        if (target === 'bedLamp') return this.toggleProp('bedLamp')
        if (target === 'curtain') return this.toggleProp('curtainOpen')
        if (target === 'pat') {
          this.home.character.mood = Math.min(100, this.home.character.mood + 6)
          this.home.character.patCount += 1
          this.home.character.emote = { tag: 'stretch', until: now + 4200 }
          const quietPat = now - (Number(this.home.character.lastSaidAt) || 0)
          if (quietPat > 90 * 1000 || Math.random() < 0.45) {
            const n = 1 + Math.floor(Math.random() * 3)
            this.home.character.say = { code: `pat${n}`, text: null, until: now + 2600 }
            this.home.character.lastSaidAt = now
          }
          pushLog(this.home, now, 'pat', null)
          this.publish()
          this.scheduleSave(1500)
          return
        }
        // 任意事件 id 都能直接点（客厅的 watch_tv / cook / eat 走这里）
        if (typeof target === 'string' && behaviorByKey(target, this.home.world && this.home.world.map)) {
          this.preferLocalEvent(target)
          return this.forceBehavior(target, { pull: true })
        }
        // 任意开关（沙发旁的落地灯之类）：键名在 DEFAULT_PROPS 里就直接切换
        if (typeof target === 'string' && Object.prototype.hasOwnProperty.call(DEFAULT_PROPS, target)) {
          return this.toggleProp(target)
        }
        if (target === 'reset') {
          this.forceBehavior('idle', { pull: true })
        }
      },
      /** 用户请求：可能被拒绝。拒绝了就冒个气泡（动作沿用当前，除非事件里指定了 refuse.anim） */
      forceBehavior(id, opts) {
        if (!this.home) return false
        const mapNow = this.home.world && this.home.world.map
        const resolved = behaviorByKey(id, mapNow)
        if (resolved) id = behaviorKey(resolved)
        if (!BEHAVIOR_BY_ID[id]) return false
        if (opts && opts.pull === true) this.pullToViewedRoom()
        // 正在做「不可打断」的事（比如吃正餐）：谁叫都不换
        const current = behaviorByKey(this.home.character && this.home.character.behaviorId, mapNow)
        if (current && current.uninterruptible === true && current.id !== id) {
          this.applyDisturb(current)
          return false
        }
        const behavior = BEHAVIOR_BY_ID[id]
        // 事件自带 room：强制切到它时必须先把人送到那个房间，否则会在错误房间"凭空工作"
        if (behavior && typeof behavior.room === 'string' && behavior.room !== ''
          && this.home.world && this.home.world.map !== behavior.room) {
          this.home.world.map = behavior.room
        }
        const now = Date.now()
        const clock = timeSnapshot(new Date(now), localeRef.value)
        const character = this.home.character
        if (!requestAccepted(behavior, character, clock, this.home.world.props)) {
          const request = behavior.request || {}
          const refuse = request.refuse || {}
          const text = refusalText(behavior, localeRef.value)
          if (text) character.say = { text, until: now + 3200 }
          if (refuse.anim && (BEHAVIOR_BY_ID[refuse.anim] || behaviorByKey(refuse.anim, mapNow))) {
            character.emote = { tag: refuse.anim, until: now + 3000 }
          }
          if (Number.isFinite(refuse.mood) && refuse.mood !== 0) {
            character.mood = Math.max(0, Math.min(100, Number(character.mood || 0) + refuse.mood))
          }
          this.publish()
          this.scheduleSave(1200)
          return false
        }
        enterBehavior(this.home, behavior, now)
        // 台词：上一次说话隔了 90 秒以上就一定会说，否则按配置的概率（避免连点刷屏）
        const quietFor = now - (Number(character.lastSaidAt) || 0)
        const shouldSay = behavior.say && (quietFor > 90 * 1000 || Math.random() < behavior.say.chance)
        if (shouldSay) {
          const text = pickSay(behavior, localeRef.value)
          if (text) {
            character.say = { text, until: now + 3200 }
            character.lastSaidAt = now
          }
        }
        this.publish()
        this.scheduleSave(1500)
        return true
      },
    }

    Object.assign(HomeStore.prototype, VIEW_METHODS)
