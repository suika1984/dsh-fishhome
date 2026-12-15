import * as __env from './env.js'
const { LS_KEY, ROUTE } = __env
import * as __locale from './locale.js'
const { localeRef, makeTranslate } = __locale
import * as __model from './model.js'
const { SPOTS, applyEvents, behaviorByKey, currentWeather, defaultBehavior, fillText, pushLog } = __model
import * as __scene_geom from './scene-geom.js'
const { project } = __scene_geom
import * as __scene_data from './scene-data.js'
const { applyBackground, applyFurniture, applyScene, furnitureRef, resolveDataPath, sceneRef } = __scene_data
import * as __store_save from './store-save.js'
const { EVENT_IDS, cloneJson, fetchJson } = __store_save
import * as __store from './store.js'
const { HomeStore } = __store


    /* ======================================================================
     * 场景切换：地图列表 / 载入 / 她人在哪个房间
     * ==================================================================== */

    export const SCENE_METHODS = {
      /**
       * 读场景定义（scene.json + background.json）。
       * 读不到就退回内置默认房间，不让整块面板挂掉。
       */
      /** 点门出门：切到另一个场景（她自己留不留下由 bringPetHere 决定） */
      async gotoScene(mapId) {
        if (typeof mapId !== 'string' || mapId === '') return false
        const now = Date.now()
        if (this.home) {
          // 点门 = 你要去别的屋：她抬头看一眼，记一条日志
          pushLog(this.home, now, 'roomOut', { map: mapId })
          if (this.home.character) {
            this.home.character.emote = { tag: 'walk', until: now + 1400 }
            const translate = makeTranslate(localeRef.value)
            this.home.character.say = { text: fillText(translate('door.leave'), this.home), until: now + 2600 }
          }
          this.publish()
        }
        await this.setMap(mapId)
        return true
      },
      /** 当前场景 id（localStorage 记住，下次打开还是它） */
      currentMap() {
        try {
          const saved = window.localStorage.getItem(`${LS_KEY}:map`)
          if (typeof saved === 'string' && saved !== '') return saved
        } catch {
          /* 隐私模式忽略 */
        }
        return ''
      },
      /** 切场景：重新拉 scene/background/furniture/events */
      /**
     * 拉一次真实天气（Host 负责请求 + 6h 缓存），把结果写进 props。
     * 没开开关 / 没坐标 / 请求失败 → 什么都不改，花园继续用按日期摇号的天气。
     */
    async refreshWeather() {
      const home = this.home
      if (!home || !home.world || !home.world.props) return false
      const props = home.world.props
      if (props.weatherEnabled !== true) return false
      const lat = Number(props.weatherLat)
      const lon = Number(props.weatherLon)
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return false
      const place = encodeURIComponent(String(props.weatherPlace || ''))
      try {
        const response = await fetch(ROUTE + '/api/weather?lat=' + lat + '&lon=' + lon + '&place=' + place, {
          headers: { accept: 'application/json' },
        })
        if (!response.ok) return false
        const data = await response.json()
        if (!data || data.ok !== true) return false
        // 优先用逐小时数据按「系统时间」推算，缓存过期也不影响显示的温度
        const hourly = Array.isArray(data.hourly) ? data.hourly : []
        let temp = Number(data.current && data.current.temp)
        let code = Number(data.current && data.current.code)
        if (hourly.length > 0) {
          let hh = new Date().getHours()
          let mm = new Date().getMinutes()
          try {
            if (data.timezone) {
              const parts = new Date().toLocaleString('en-US', { timeZone: data.timezone, hour12: false, hour: '2-digit', minute: '2-digit' })
              const [h2, m2] = parts.split(':').map(Number)
              if (Number.isFinite(h2) && Number.isFinite(m2)) { hh = h2 % 24; mm = m2 }
            }
          } catch { /* 时区解析失败就用本机时间 */ }
          const hourOf = (entry) => Number(String(entry.hour || '').slice(0, 2))
          const nowIndex = hourly.findIndex((entry) => hourOf(entry) === hh)
          if (nowIndex >= 0) {
            const a = hourly[nowIndex]
            const b = hourly[nowIndex + 1] || a
            const k = Math.max(0, Math.min(1, mm / 60))
            const ta = Number(a.temp)
            const tb = Number(b.temp)
            const ha = Number(a.code)
            if (Number.isFinite(ta)) temp = Number.isFinite(tb) ? ta + (tb - ta) * k : ta
            if (Number.isFinite(ha)) code = ha
            const cloudA = Number(a.cloud)
            if (Number.isFinite(cloudA)) props.liveCloud = cloudA
            const snowA = Number(a.snow)
            if (Number.isFinite(snowA)) props.liveSnow = snowA
          }
        }
        if (!Number.isFinite(temp) || !Number.isFinite(code)) return false
        props.liveWeatherTemp = temp
        props.liveWeatherCode = code
        props.liveWeatherAt = Date.now()
        home.world.weather = currentWeather(home)
        if (typeof this.publish === 'function') this.publish()
        if (typeof this.scheduleSave === 'function') this.scheduleSave(800)
        return true
      } catch {
        return false
      }
    },

    /** 固定花园天气（调试/预览用），空字符串 = 恢复自动 */
    setWeatherOverride(value) {
      const next = value ? String(value) : ''
      if (next) this.home.world.weatherOverride = next
      else delete this.home.world.weatherOverride
      this.home.world.weather = next || undefined
      if (typeof this.publish === 'function') this.publish()
    },

    async setMap(mapId) {
        if (typeof mapId !== 'string' || mapId === '') return false
        try {
          window.localStorage.setItem(`${LS_KEY}:map`, mapId)
        } catch {
          /* 忽略 */
        }
        // 注意：这里只换「你在看哪」，不改变 home.world.map——她留在原地
        this.history = []
        const loaded = await this.loadScene({ map: mapId })
        // 被后一次切换顶掉（晚到的响应）就别改面板上的场景下拉了
        if (loaded !== true) return false
        // meta 也更新一份，面板上的场景下拉才会跟着变
        this.meta = { ...(this.meta || {}), map: mapId, mapPath: `maps/${mapId}/scene.json` }
        this.publish()
        return true
      },
      /** data/maps 下有哪些场景（Host 提供；老版本 Host 没有这个接口就只会返回当前场景） */
      async loadMaps() {
        try {
          const data = await fetchJson(`${ROUTE}/api/maps`)
          if (Array.isArray(data && data.maps) && data.maps.length > 0) return data.maps
        } catch {
          /* 老 Host 没有这个接口 */
        }
        // 退回数据文件：data/maps/index.json（不用重启 Host 也能切场景）
        try {
          const fallback = await fetchJson(`${ROUTE}/data/maps/index.json`)
          if (Array.isArray(fallback && fallback.maps) && fallback.maps.length > 0) return fallback.maps
        } catch {
          /* 也没有就只显示当前场景 */
        }
        return []
      },
      /** 重新读一遍当前场景（改完 data/ 下的 JSON 后不用重启插件） */
      async reloadScene() {
        const mapId = (this.sceneDoc && this.sceneDoc.id) || (this.home && this.home.world && this.home.world.map) || (this.meta && this.meta.map)
        if (!mapId || typeof this.loadScene !== 'function') return false
        try {
          await this.loadScene(mapId)
          if (typeof this.publish === 'function') this.publish()
          return true
        } catch {
          return false
        }
      },

      async loadScene(meta) {
        // 竞态保护：连续切房间时只认最后一次加载。
        // 而且「先全部读完、最后一次性落地」，避免半新半旧——否则会出现「卧室的场景 + 客厅的落地窗」。
        const token = (this.sceneToken || 0) + 1
        this.sceneToken = token
        const alive = () => this.sceneToken === token
        const mapPath = typeof meta.mapPath === 'string' && meta.mapPath !== ''
          ? meta.mapPath
          : `maps/${typeof meta.map === 'string' && meta.map !== '' ? meta.map : 'bedroom'}/scene.json`
        this.mapPath = mapPath
        try {
          const scene = await fetchJson(`${ROUTE}/data/${mapPath}`)
          if (!alive()) return false
          const bgFile = scene && typeof scene.background === 'string' && scene.background !== ''
            ? scene.background
            : 'background.json'
          const bgPath = resolveDataPath(mapPath, bgFile)
          const bg = await fetchJson(`${ROUTE}/data/${bgPath}`)
          if (!alive()) return false
          // 家具：一件一个文件，坏了一件就跳过，不影响其它
          const list = scene && Array.isArray(scene.furniture) ? scene.furniture : []
          const defs = await Promise.all(list.map(async (id) => {
            if (typeof id !== 'string' || id === '') return null
            try {
              return await fetchJson(`${ROUTE}/data/${resolveDataPath(mapPath, `furniture/${id}.json`)}`)
            } catch {
              return null
            }
          }))
          if (!alive()) return false
          // 事件：同样一件一个文件；全读不到就用内置事件表
          const eventList = scene && Array.isArray(scene.events) && scene.events.length > 0
            ? scene.events
            : EVENT_IDS
          const eventDefs = await Promise.all(eventList.map(async (id) => {
            if (typeof id !== 'string' || id === '') return null
            try {
              return await fetchJson(`${ROUTE}/data/${resolveDataPath(mapPath, `events/${id}.json`)}`)
            } catch {
              return null
            }
          }))
          if (!alive()) return false
          // ---- 到这里才开始落地：场景 / 背景 / 家具 / 事件一起换 ----
          const loaded = defs.filter(Boolean)
          const loadedEvents = eventDefs.filter(Boolean)
          // 给每件家具记上归属场景：渲染时只画本场景的，防止任何路径把旧房间的家具混进来
          const sceneId = scene && typeof scene.id === 'string' ? scene.id : ''
          if (sceneId) for (const def of loaded) def.__scene = sceneId
          applyScene(scene)
          applyBackground(bg)
          applyFurniture(loaded)
          // 行为池用「所有房间」的事件：她按生活规律行动，不跟着你看哪个房间走
          let allEvents = loadedEvents
          try {
            const res = await fetchJson(`${ROUTE}/api/events`)
            if (res && res.ok === true && Array.isArray(res.events) && res.events.length > 0) {
              allEvents = res.events.map((item) => ({
                ...item,
                room: typeof item.room === 'string' && item.room !== '' ? item.room : item.map,
              }))
            }
          } catch { /* Host 老版本没有这个接口：退回本场景事件 */ }
          if (!alive()) return false
          applyEvents(allEvents)
          this.eventsGlobal = cloneJson(allEvents)
          // 如果加载的正好是她所在的场景，记住名字（切到别的房间时用来提示）
          if (this.home && this.home.world && scene && scene.id === this.home.world.map) {
            this.home.world.mapName = (scene.name && (scene.name.zh || scene.name.en)) || scene.id
          }
          this.furnitureSource = cloneJson(loaded)
          // 记住 scene.json 原文：增删家具要同步它的 furniture 清单
          this.sceneDoc = cloneJson(scene) || null
          this.sceneSource = cloneJson(scene) || null
          this.sceneDirty = false
          this.removedFurniture = []
          this.eventsSource = cloneJson(loadedEvents)
          this.sceneWarning = null
          return true
        } catch (error) {
          if (!alive()) return false
          applyScene(null)
          applyBackground(null)
          this.sceneWarning = error instanceof Error ? error.message : String(error)
          return false
        }
      },
      furnitureUrl(id) {
        return `${ROUTE}/data/${resolveDataPath(this.mapPath || 'maps/bedroom/scene.json', `furniture/${id}.json`)}`
      },
      /** 某个互动物在画面上的 x（用来决定往哪边偏头）。interact 的 target 和数据的 click 不是一套名字，这里做映射 */
      targetScreenX(target) {
        const aliases = {
          desk: ['work', 'desk'],
          work: ['work', 'desk'],
          bookshelf: ['read', 'shelf'],
          read: ['read', 'shelf'],
          window: ['window', 'curtainOpen'],
          curtain: ['curtainOpen', 'window'],
          bed: ['bed'],
          deskLamp: ['deskLamp', 'lamp'],
          bedLamp: ['bedLamp'],
          whale: ['play', 'whale'],
          play: ['play', 'whale'],
        }[target] || [target]
        for (const def of furnitureRef.value) {
          const click = def.click || {}
          const keys = [def.id, click.id, click.key].filter(Boolean)
          if (!keys.some((key) => aliases.includes(key))) continue
          const part = (def.parts || []).find((item) => item.sprite && Array.isArray(item.sprite.rect))
          if (part) return Number(part.sprite.rect[0]) + Number(part.sprite.rect[2]) / 2
        }
        return null
      },
      /** 角色当前站在画面的 x */
      characterScreenX() {
        const behavior = behaviorByKey(this.home.character.behaviorId, this.home.world && this.home.world.map) || defaultBehavior(this.home.world && this.home.world.map)
        const spot = SPOTS[behavior.spot] || SPOTS.center
        return project(spot.fx, spot.fy)[0]
      },
      /** 往 target 偏一下头（dir = 1 右 / -1 左） */
      leanToward(target) {
        const targetX = typeof target === 'number' ? target : this.targetScreenX(target)
        const selfX = this.characterScreenX()
        if (!Number.isFinite(targetX)) return
        const dir = targetX < selfX ? -1 : 1
        this.home.character.lean = { dir, until: Date.now() + 1200 }
        this.home.character.face = dir
      },
      /** 她当前所在的场景 id（存档里那个） */
      petScene() {
        return this.home && this.home.world ? this.home.world.map || '' : ''
      },
      /** 你正在看的场景 id */
      viewScene() {
        const sceneId = sceneRef.value && typeof sceneRef.value.id === 'string' ? sceneRef.value.id : ''
        return sceneId || (this.meta && this.meta.map) || ''
      },
      /**
       * 让大肥鱼到「你现在看的这个房间」来。
       * 手动切场景不会调用它（你只是去别的房间看了一眼）；互动或点名才会。
       */
      bringPetHere() {
        const view = this.viewScene()
        if (!view || !this.home || !this.home.world) return false
        if (this.home.world.map === view) return false
        this.home.world.map = view
        const name = sceneRef.value && sceneRef.value.name
        this.home.world.mapName = (name && (name.zh || name.en)) || view
        // 2 分钟内只记一次「她过来了」，避免连点几下刷屏
        const last = this.home.log && this.home.log[0]
        if (!last || last.code !== 'move' || Date.now() - last.at > 2 * 60 * 1000) {
          pushLog(this.home, Date.now(), 'move', null)
        }
        return true
      },
    }

    Object.assign(HomeStore.prototype, SCENE_METHODS)
