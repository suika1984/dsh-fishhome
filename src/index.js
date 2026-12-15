import { runtime } from './runtime.js'
import * as __env from './env.js'
const { NS, PANEL_ID } = __env
import * as __locale from './locale.js'
const { EN, ZH, localeRef, makeTranslate, readLocaleId } = __locale
import * as __model from './model.js'
const { BEHAVIORS, BEHAVIOR_BY_ID, WEIGHT_VOCAB, activityWeightMul, applyEvents, behaviorWeight, blendIndoorTemp, buildAnimationView, createHome, currentWeather, enterBehavior, fillText, matchReply, moonLitPath, moonPhase, moonPhaseKey, normalizeActivity, normalizeEvent, normalizeHome, normalizeReplies, outdoorComfortOf, outdoorTempOf, pickBehavior, pickSay, pushLog, refusalText, requestAccepted, setActivity, stepHome, swingPhaseOf, timeSnapshot, weatherCodeToId, weatherOf } = __model
import * as __model_offline from './model-offline.js'
const { settleOffline } = __model_offline
import * as __scene_geom from './scene-geom.js'
const { project } = __scene_geom
import * as __scene_data from './scene-data.js'
const { DEFAULT_FURNITURE, applyBackground, applyFurniture, applyScene, bgRef, furnitureRef, geom, resolveDataPath, sceneRef } = __scene_data
import * as __store_save from './store-save.js'
const { loadCharacterActions, loadReplies } = __store_save
import * as __store from './store.js'
const { HomeStore } = __store
import * as __scene_light from './scene-light.js'
const { localizeText } = __scene_light
import * as __scene_parts from './scene-parts.js'
const { SelectedBox, constellationsForSeason, furnitureItems, gardenBody, normalizeAnchor, normalizeControls, partOffsetTransform, partVisible, resolveAnchor, roomLightOn, spriteTransform } = __scene_parts
import * as __scene_render from './scene-render.js'
const { SceneSvg } = __scene_render
import * as __ui from './ui.js'
const { ActivityCard, EditorBar, EventForm, FishHomePanel, FishHomePanelView, SettingsBar, SidebarIcon, formatSpan, logText, wrapBubbleText } = __ui

    /* ======================================================================
     * 10. 插件入口
     * ==================================================================== */

    export const store = new HomeStore()

    export function readLocale(ctx) {
      try {
        const snapshot = ctx.locale.getLocale()
        return readLocaleId(snapshot)
      } catch {
        return 'zh'
      }
    }

    export const plugin = {
      inject: ['slots'],
      apply(ctx) {
        localeRef.value = readLocale(ctx)
        const translate = makeTranslate(localeRef.value)
        const localeSubscribe = (listener) => {
          try {
            return ctx.locale.subscribe(() => {
              localeRef.value = readLocale(ctx)
              listener()
            })
          } catch {
            return () => {}
          }
        }
        const t = (key, params) => makeTranslate(localeRef.value)(key, params)
    runtime.t = t
        // remote 接通诊断：记下每条路的结果，__fhDebug().remoteProbe 能看到
        const remoteProbe = { direct: 'not-tried', sessionService: 'not-fired', inject: 'not-fired' }
        try {
          window.__fhRemoteProbe = remoteProbe
        } catch {
          /* 非浏览器环境 */
        }
        // 可选：客户端 sessions 服务。有它就能像聊天框一样把便条发进会话（会出现在对话里、LLM 也会回）。
        // apply 时服务可能还没挂载，所以统一用 ctx.inject 等它挂载后再取。
        const injectService = (name, use) => {
          try {
            if (typeof ctx.inject === 'function') ctx.inject([name], (inner) => use(inner))
            else use(ctx)
          } catch {
            /* 没有这个服务就跳过 */
          }
        }
        injectService('sessions', (inner) => {
          try {
            store.clientSessions = inner.sessions || (typeof inner.get === 'function' ? inner.get('sessions') : null) || store.clientSessions
          } catch {
            /* 服务不可用就当没有 */
          }
        })
        // DSH 自己的「用系统程序打开 / 在文件夹中显示」：走 remote 调 Host 的 sessionController，
        // 由它用原生方式打开（本环境里自己 spawn explorer.exe 起不来）。
        // remote 能不能用取决于 package.json 里 dsh.client.inject 有没有
        // @deepseek-ai/dsh-api-session-controller。
        const wireRemote = (remote) => {
          const api = remote && remote.session
          if (!api || typeof api.openWorkspacePath !== 'function') return
          store.openRemote = async (absolutePath, reveal) => {
            try {
              const result = await api.openWorkspacePath(reveal
                ? { path: absolutePath, action: 'reveal' }
                : { path: absolutePath })
              if (result && result.ok) return 'ok'
              return (result && (result.error || result.message)) || 'failed'
            } catch (error) {
              return error instanceof Error ? error.message : String(error)
            }
          }
        }
        // ① 清单注入之后可以直接取（取不到会抛，忽略）
        try {
          const direct = ctx.remote
          remoteProbe.direct = direct ? 'ok' : 'undefined'
          wireRemote(direct)
        } catch (error) {
          remoteProbe.direct = error instanceof Error ? error.message : String(error)
        }
        // ② 客户端里 remote.session 也可能就是名为 session 的服务，先试这个
        injectService('session', (inner) => {
          remoteProbe.sessionService = 'fired'
          try {
            const api = inner.session
            remoteProbe.sessionService = api && typeof api.openWorkspacePath === 'function'
              ? 'fired-with-openWorkspacePath'
              : 'fired-without-openWorkspacePath'
            if (api && typeof api.openWorkspacePath === 'function') wireRemote({ session: api })
          } catch (error) {
            remoteProbe.sessionService = error instanceof Error ? error.message : String(error)
          }
        })
        // ③ 等 remote 服务挂载
        injectService('remote', (inner) => {
          remoteProbe.inject = 'fired'
          try {
            const value = inner.remote || inner
            remoteProbe.inject = value && value.session ? 'fired-with-session' : 'fired-without-session'
            wireRemote(value)
          } catch (error) {
            remoteProbe.inject = error instanceof Error ? error.message : String(error)
          }
        })
        try {
          ctx.effect(() => ctx.locale.register(NS, 'zh', ZH), 'dsh-fishhome: zh dictionary')
          ctx.effect(() => ctx.locale.register(NS, 'en', EN), 'dsh-fishhome: en dictionary')
        } catch {
          /* locale 服务不可用时用内联字典 */
        }

        ctx.effect(() => {
          store.start()
          return () => store.stop()
        }, 'dsh-fishhome: life loop')

        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
          const onHide = () => {
            if (document.visibilityState === 'hidden') void store.flushSave()
          }
          window.addEventListener('pagehide', onHide)
          ctx.effect(() => () => window.removeEventListener('pagehide', onHide), 'dsh-fishhome: pagehide')
        }

        // 诊断用：控制台里跑 __fhDebug() 能看到「当前场景 / 家具列表 / 她所在房间」
        // 排查「切房间后旧房间的家具还在」这类问题时，先看这三个数字对不对得上。
        if (typeof window !== 'undefined') {
          try {
            window.__fhDebug = () => ({
              scene: sceneRef.value && sceneRef.value.id ? sceneRef.value.id : null,
              furniture: (furnitureRef.value || []).map((def) => (def && def.id) || '?'),
              herMap: store.home && store.home.world ? store.home.world.map : null,
              viewedMap: store.meta ? store.meta.map : null,
              mapPath: store.mapPath || null,
              token: store.sceneToken || 0,
              build: typeof BUILD_REV === 'string' ? BUILD_REV : null,
              // 原生打开通道有没有接上（false = 只能复制路径）
              remoteWired: typeof store.openRemote === 'function',
              // 排查「玩偶看不见 / 贴图不对」时看这几项
              behavior: store.home && store.home.character ? store.home.character.behaviorId : null,
              energy: store.home && store.home.character ? Math.round(store.home.character.energy) : null,
              herScene: store.home && store.home.world ? store.home.world.map : null,
              // 玩偶诊断：家具表里有没有、visibleWhen 算出来是显示还是隐藏
              whaleToy: (() => {
                try {
                  const def = (furnitureRef.value || []).find((item) => item && item.id === 'whale_toy')
                  if (!def || !Array.isArray(def.parts) || !def.parts[0]) return 'not-in-scene'
                  const part = def.parts[0]
                  return {
                    visible: partVisible(part, store.home),
                    rect: part.sprite && part.sprite.rect,
                    z: part.z,
                    src: part.sprite && part.sprite.src,
                    behavior: store.home && store.home.character ? store.home.character.behaviorId : null,
                  }
                } catch (error) {
                  return String(error && error.message ? error.message : error)
                }
              })(),
              remoteProbe: (() => { try { return window.__fhRemoteProbe || null } catch { return null } })(),
              // 画面上真实出现的精灵：href + 它挂在哪个 fh-prop-* 下面
              drawn: (() => {
                try {
                  if (typeof document === 'undefined') return null
                  return [...document.querySelectorAll('svg.fh-scene image')].map((img) => {
                    const host = img.closest('[class*="fh-prop"]')
                    return {
                      href: String(img.getAttribute('href') || '').split('/').pop(),
                      prop: host ? host.getAttribute('class') : null,
                    }
                  })
                } catch {
                  return null
                }
              })(),
            })
          } catch {
            /* 只读调试钩子，失败无所谓 */
          }
        }

        ctx.slots.inject('main', () => ctx.slots.inject('sidebar.panellist', () => {
          const stopMain = ctx.slots.register({
            name: 'main',
            key: PANEL_ID,
            inject: () => ({ store, translate: t, localeSubscribe }),
          }, FishHomePanel)
          let stopIcon
          try {
            stopIcon = ctx.slots.register({
              name: 'sidebar.panellist',
              id: PANEL_ID,
              order: 40,
              label: () => makeTranslate(localeRef.value)('panel.title'),
              locale: NS,
            }, SidebarIcon)
          } catch (error) {
            stopMain()
            throw error
          }
          return () => {
            stopIcon()
            stopMain()
          }
        }))
      },
      __internals: {
        createHome,
        normalizeHome,
        logText,
        normalizeActivity,
        normalizeReplies,
        matchReply,
        loadReplies,
        setActivity,
        activityWeightMul,
        furnitureItems,
        normalizeControls,
        localizeText,
        fillText,
        stepHome,
        settleOffline,
        BEHAVIORS,
        BEHAVIOR_BY_ID,
        applyEvents,
        normalizeEvent,
        behaviorWeight,
        pushLog,
        pickBehavior,
        enterBehavior,
        timeSnapshot,
        buildAnimationView,
        formatSpan: (minutes) => formatSpan(makeTranslate('zh'), minutes),
        makeTranslate,
        HomeStore,
        loadCharacterActions,
        FishHomePanelView,
        EventForm,
        SettingsBar,
        ActivityCard,
        wrapBubbleText,
        EditorBar,
        WEIGHT_VOCAB,
        requestAccepted,
        pickSay,
        refusalText,
        applyScene,
        applyBackground,
        applyFurniture,
        furnitureRef,
        DEFAULT_FURNITURE,
        partVisible,
        partOffsetTransform,
        spriteTransform,
        SelectedBox,
        SceneSvg,
        resolveAnchor,
        normalizeAnchor,
        roomLightOn,
        resolveDataPath,
        project,
        geom,
        gardenBody,
        moonPhase,
        weatherOf,
        outdoorTempOf,
        outdoorComfortOf,
        weatherCodeToId,
        currentWeather,
        swingPhaseOf,
        blendIndoorTemp,
        moonPhaseKey,
        constellationsForSeason,
        moonLitPath,
        bgRef,
        sceneRef,
      },
    }
