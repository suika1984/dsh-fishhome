/**
 * 运行时注入：h（React.createElement）与 t（翻译函数）由插件入口在 factory 里绑定。
 * 拆成 ESM 的模块通过这个对象访问，避免依赖「同一拼接作用域」。
 */
export const runtime = { h: null, t: null, useState: null, useEffect: null, useRef: null, useMemo: null, useCallback: null }
