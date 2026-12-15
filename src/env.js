
    export const PANEL_ID = 'fishhome'
    export const NS = 'fishhome'
    export const ROUTE = '/fishhome'
    export const MODEL_VERSION = 2
    export const LS_KEY = 'dsh-fishhome:state'
    export const TICK_MS = 5000
    export const SAVE_DEBOUNCE_MS = 9000
    export const OFFLINE_MIN_GAP_MS = 15 * 60 * 1000
    export const OFFLINE_CAP_MS = 12 * 60 * 60 * 1000
    export const OFFLINE_STEP_MS = 5 * 60 * 1000
    export const MAX_LOG = 40
/** 精力低于这个值时，发呆/看书会换成「打盹」立绘（站着打盹、看书打盹） */
export const TIRED_ENERGY = 30
/** 有床的房间：睡觉一律回这里（床只在卧室） */
export const SLEEP_ROOM = 'bedroom'
/** 会话「一轮一停」的抖动窗口：这段时间内的起停只算一次，避免日志出现两条一样的 */
export const SESSION_FLAP_MS = 12 * 60 * 1000   // 12 分钟内的起停算同一轮，避免日志里反复「开始干活/收工」
/** 有会话在跑时，把她推回书桌的最小间隔（防止每 5 秒轮询反复推） */
export const WORK_NUDGE_MS = 3 * 60 * 1000
/** 你刚手动点过东西时，这段时间内不打断你（用户优先） */
export const USER_PRIORITY_MS = 10 * 60 * 1000
/** 便条发进会话时带的前缀：提示模型这是小屋来的小便条，简短回应即可 */
export const NOTE_MARK = '【家园】'

