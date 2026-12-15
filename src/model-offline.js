import * as __env from './env.js'
import * as __model from './model.js'
const { OFFLINE_MIN_GAP_MS, OFFLINE_CAP_MS, OFFLINE_STEP_MS, MAX_LOG } = __env
const { clampNumber, clamp01, pad2, SEASONS, seasonOf, periodOf, WEATHER_TABLE, WEATHER_IDS, weatherOf, currentWeather, weatherCodeToId, blendIndoorTemp, SWING_PHASE_OFFSET, SWING_SEAT_DELAY_MS, swingState, runtimeState, OFFLINE_LOG_MIN_GAP_MS, OFFLINE_LOG_ALWAYS, OFFLINE_FAST_MS, compositePhaseTables, frameIndexAt, swingPhaseOf, SYNODIC_DAYS, NEW_MOON_AT, moonPhase, moonPhaseKey, moonLitPath, daylight, sleepiness, WEEKDAYS_ZH, WEEKDAYS_EN, timeSnapshot, indoorTemperature, DEFAULT_EVENTS, BEHAVIORS, BEHAVIOR_BY_ID, mealSlotOf, WEIGHT_VOCAB, outdoorTempOf, outdoorComfortOf, hungerUrgeOf, FACTOR_VOCAB, SPOTS, DEFAULT_PROPS, ALARM_HOUR, alarmTargetHour, behaviorKind, behaviorKey, behaviorByKey, defaultBehavior, eventIdMatches, isSleepingBehavior, normalizeEvent, normalizeSay, pickSay, normalizeRequest, requestAccepted, refusalText, replaceEvents, EVENT_CARRY, applyEvents, legacyWeight, weightFromData, normalizeReplies, matchReply, activityRef, normalizeActivity, setActivity, sleepGate, activityWeightMul, behaviorWeight, pickBehavior, pickDuration, LOG_DEDUPE_MS, LOG_WINDOWS, LOG_DEDUPE_DEFAULT, pushLog, enterBehavior, createHome, finiteOr, clampCharacter, fillText, HOME_MIGRATIONS, migrateHome, normalizeHome, stepHome, ANIM_TAGS, findAnimation, buildAnimationView } = __model

    /* ======================================================================
     * 离线结算（从 model.js 拆出）：超过阈值时只结算结果状态
     * 依赖 model.js 里的 clampCharacter / pushLog / BEHAVIOR_BY_ID（同一拼接作用域）
     * ==================================================================== */

    export function settleOfflineFast(home, now, capped) {
      const c = home.character
      const startAt = now - capped
      const seconds = capped / 1000
      // 饱腹：按饭点分段衰减，饭点到了就吃一次（否则「先扣 8 小时再补 26」会偏低）
      c.satiety = clampNumber(Number(c.satiety), 0, 100, 60)
      // 精力：夜里（22-6 点）睡觉回复，白天缓慢消耗
      let nightMs = 0
      let dayMs = 0
      const step = 15 * 60 * 1000
      for (let t = startAt; t < now; t += step) {
        const h = new Date(t).getHours()
        const span = Math.min(step, now - t)
        if (h >= 22 || h < 6) nightMs += span
        else dayMs += span
      }
      const nightHours = nightMs / 3600000
      const dayHours = dayMs / 3600000
      c.energy = clampNumber(Number(c.energy) + nightHours * 11 - dayHours * 2.2, 0, 100, 70)
      c.mood = clampNumber(Number(c.mood) + (60 - Number(c.mood || 60)) * 0.15, 0, 100, 60)
      // ---- 先算「什么时候醒」：睡醒之前不能吃饭（除非被饿醒） ----
      // 独立再算一次「区间里跨了多少小时夜间」（不依赖上面的累加，避免变量被改坏）
      let nightHoursCount = 0
      for (let t = startAt; t < now; t += 30 * 60 * 1000) {
        const hh = new Date(t).getHours()
        if (hh >= 22 || hh < 6) nightHoursCount += 0.5
      }
      const sleptHours = nightHoursCount
      // 起床时刻：离线区间里如果跨了夜里，取「过了夜之后的第一个早上」
      let wakeAt = startAt
      if (nightMs > 60 * 60 * 1000) {
        let t = startAt
        wakeAt = now
        while (t < now) {
          if (new Date(t).getHours() >= 6) { wakeAt = t; break }
          t += 15 * 60 * 1000
        }
      }
      wakeAt = Math.min(wakeAt, now)
      // 饭点：跨过一个就补一次（最多 3 次，和在线一致）
      const slots = [7, 11, 17]
      const day = new Date(startAt)
      day.setHours(0, 0, 0, 0)
      const mealTimes = []
      for (let d = 0; d < 3; d += 1) {
        for (const hour of slots) {
          // 每顿加 0~55 分钟随机，避免历史里永远整点吃饭
          const mealJitter = Math.floor(Math.random() * 55) * 60000
          const at = day.getTime() + d * 86400000 + hour * 3600000 + mealJitter
          if (at > startAt && at <= now) mealTimes.push(at)
        }
      }
      mealTimes.sort((a, b2) => a - b2)
      const logs = []
      let cursor = startAt
      let meals = 0
      for (const at of mealTimes) {
        c.satiety = clampNumber(Number(c.satiety) - 0.0016 * ((at - cursor) / 1000), 0, 100, 60)
        cursor = at
        if (meals >= 3) continue
        // 还在睡：只有快饿晕了才会醒过来吃
        if (at < wakeAt) {
          if (Number(c.satiety) >= 8) continue
          wakeAt = at                                    // 饿醒：把起床时间提前
        }
        if (Number(c.satiety) >= 70) continue
        c.satiety = Math.min(100, Math.max(Number(c.satiety), 70) + 6)   // 一顿正餐至少 70
        c.mood = Math.min(100, Number(c.mood) + 2)
        logs.push({ at, end: at + 15 * 60 * 1000, code: 'meal' })
        meals += 1
      }
      // 最后一段衰减到「现在」
      c.satiety = clampNumber(Number(c.satiety) - 0.0016 * ((now - cursor) / 1000), 0, 100, 60)

      // ---- 按时间顺序补日志：睡下 → 睡醒 → 白天的活动 ----
      // 睡下/睡醒：单独直写，绕过节流与去重（这两条必须出现）
      let sleepAt = 0
      if (sleptHours > 1) {
        // 找区间里第一个「夜里」的时刻作为入睡点（22 点后或 6 点前）
        for (let t = startAt; t < now; t += 15 * 60 * 1000) {
          const hh = new Date(t).getHours()
          if (hh >= 22 || hh < 6) { sleepAt = t; break }
        }
        // 睡到「6:30 之后」为止
        if (sleepAt > 0) {
          let t2 = sleepAt
          while (t2 < now) {
            const d2 = new Date(t2)
            const h2 = d2.getHours()
            // 早上 6:30 之后才算睡醒（22 点也是 h2>6，不能直接拿 h2>6 判断）
            if (h2 >= 6 && h2 < 12 && (h2 > 6 || d2.getMinutes() >= 30)) break
            t2 += 15 * 60 * 1000
          }
          wakeAt = Math.min(now, t2)
        }
      }
      // ---- 区间排程：睡眠与吃饭占用时间，活动只能塞进空档（排他）----
      // 日志只写开始时间；段与段之间不重叠，所以历史读起来是顺序的。
      const busy = []
      if (sleepAt > 0 && wakeAt > sleepAt) busy.push([sleepAt, wakeAt])
      for (const entry of logs) {
        if (entry.code === 'meal') busy.push([entry.at, entry.at + 15 * 60 * 1000])
      }
      const freeSlots = (from, to, minLen) => {
        const gaps = []
        const sorted = busy.filter(([s0, e0]) => e0 > from && s0 < to).sort((a0, b0) => a0[0] - b0[0])
        let cursor2 = from
        for (const [s0, e0] of sorted) {
          if (s0 > cursor2) gaps.push([cursor2, Math.min(s0, to)])
          cursor2 = Math.max(cursor2, e0)
          if (cursor2 >= to) break
        }
        if (cursor2 < to) gaps.push([cursor2, to])
        return gaps.filter(([s0, e0]) => e0 - s0 >= minLen)
      }
      const daily = ['read', 'play', 'window', 'stretch', 'tea', 'sit', 'stargaze']
      const pool = BEHAVIORS.filter((item) => daily.includes(item.id))
      const awakeFrom = Math.max(wakeAt, startAt)
      for (let i = 0; i < 3 && pool.length > 0; i += 1) {
        const act = pool[Math.floor(Math.random() * pool.length)]
        const gaps = freeSlots(awakeFrom, now, 20 * 60 * 1000)
        if (gaps.length === 0) break
        const [gs, ge] = gaps[Math.floor(Math.random() * gaps.length)]
        const dur = (20 + Math.random() * 25) * 60 * 1000
        const start = gs + Math.random() * Math.max(0, ge - gs - dur)
        busy.push([start, start + dur])
        logs.push({ at: start, end: start + dur, code: act.log || act.id })
      }
      logs.sort((a, b2) => a.at - b2.at)
      for (const entry of logs) {
        pushLog(home, entry.at, entry.code, null)
        if (entry.end) {
          const row = home.log.find((item) => item.code === entry.code && item.at === entry.at)
          if (row) row.end = entry.end
        }
      }
      if (sleepAt > 0) {
        // 起床时间兜底：至少睡 6 小时，且不超过现在
        if (!Number.isFinite(wakeAt) || wakeAt <= sleepAt) {
          wakeAt = Math.min(now, sleepAt + 6 * 3600 * 1000)
        }
        // 直接写入（不受节流/去重/守卫影响）：离线历史里「睡下 / 睡醒」必须成对出现
        home.log.unshift({ at: Math.max(sleepAt, wakeAt), end: now, code: 'wake', arg: null })
        home.log.unshift({ at: sleepAt, end: Math.max(sleepAt, wakeAt), code: 'sleep', arg: null })
        home.log.sort((a, b2) => b2.at - a.at)
        if (home.log.length > MAX_LOG) home.log.length = MAX_LOG
      }
      // 当前行为：夜里睡觉，其它发呆
      const hourNow = new Date(now).getHours()
      const sleepDef = behaviorByKey('sleep', home.world && home.world.map) || BEHAVIORS.find((b) => b.base === 'sleep')
      const idleDef = defaultBehavior(home.world && home.world.map)
      const target = (hourNow >= 22 || hourNow < 6) && sleepDef ? sleepDef : idleDef
      if (target) {
        c.behaviorId = behaviorKey(target)
        c.since = now
        c.until = now + (Number(behaviorKind(target) === 'sleep' ? 6 * 3600000 : 20 * 60000))
      }
      clampCharacter(c, home)
      return meals
    }

    export function settleOffline(home, now) {
      const gap = now - home.updatedAt
      if (!Number.isFinite(gap) || gap < OFFLINE_MIN_GAP_MS) return false
      const capped = Math.min(gap, OFFLINE_CAP_MS)
      // 超过 1 小时：只结算结果状态，不逐段生成行为/日志
      if (capped > OFFLINE_FAST_MS) {
        runtimeState.offlineSettling = true
        settleOfflineFast(home, now, capped)
        runtimeState.offlineSettling = false
        home.updatedAt = now
        pushLog(home, now, 'offline', { minutes: Math.round(capped / 60000), capped: gap > capped })
        if (gap >= 2 * 3600 * 1000) {
          const hour = new Date(now).getHours()
          const code = hour >= 5 && hour < 11 ? 'backMorning' : (hour >= 21 || hour < 5 ? 'backNight' : 'back')
          home.character.say = { code, text: null, until: now + 4500 }
          home.character.emote = { tag: 'stretch', until: now + 2600 }
        }
        return true
      }
      let cursor = now - capped
      let steps = 0
      runtimeState.offlineSettling = true
      // 离线期间的饭点：按时吃饭把饱腹补回来（历史时间点上补，不是“上线才掉血/回血”）
      const eatenSlots = new Set()
      while (cursor < now && steps < 220) {
        const next = Math.min(now, cursor + OFFLINE_STEP_MS)
        stepHome(home, next, (next - cursor) / 1000)
        const when = new Date(next)
        const slot = mealSlotOf(when.getHours())
        if (slot && home.character) {
          const key = `${when.getFullYear()}-${when.getMonth()}-${when.getDate()}-${slot}`
          if (!eatenSlots.has(key) && home.character.satiety < 70) {
            eatenSlots.add(key)
            home.character.satiety = Math.min(100, home.character.satiety + 26)
            home.character.mood = Math.min(100, (home.character.mood || 70) + 2)
            pushLog(home, next, 'meal', null)
          }
        }
        cursor = next
        steps += 1
      }
      runtimeState.offlineSettling = false
      home.updatedAt = now
      pushLog(home, now, 'offline', { minutes: Math.round(capped / 60000), capped: gap > capped })
      // 隔了两小时以上才打招呼，不然太吵
      if (gap >= 2 * 3600 * 1000) {
        const hour = new Date(now).getHours()
        const code = hour >= 5 && hour < 11 ? 'backMorning' : (hour >= 21 || hour < 5 ? 'backNight' : 'back')
        home.character.say = { code, text: null, until: now + 4500 }
        home.character.emote = { tag: 'stretch', until: now + 2600 }
      }
      return true
    }

