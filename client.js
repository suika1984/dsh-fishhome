(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // src/runtime.js
  var runtime_exports = {};
  __export(runtime_exports, {
    runtime: () => runtime
  });
  var runtime = { h: null, t: null, useState: null, useEffect: null, useRef: null, useMemo: null, useCallback: null };

  // src/env.js
  var env_exports = {};
  __export(env_exports, {
    LS_KEY: () => LS_KEY,
    MAX_LOG: () => MAX_LOG,
    MODEL_VERSION: () => MODEL_VERSION,
    NOTE_MARK: () => NOTE_MARK,
    NS: () => NS,
    OFFLINE_CAP_MS: () => OFFLINE_CAP_MS,
    OFFLINE_MIN_GAP_MS: () => OFFLINE_MIN_GAP_MS,
    OFFLINE_STEP_MS: () => OFFLINE_STEP_MS,
    PANEL_ID: () => PANEL_ID,
    ROUTE: () => ROUTE,
    SAVE_DEBOUNCE_MS: () => SAVE_DEBOUNCE_MS,
    SESSION_FLAP_MS: () => SESSION_FLAP_MS,
    SLEEP_ROOM: () => SLEEP_ROOM,
    TICK_MS: () => TICK_MS,
    TIRED_ENERGY: () => TIRED_ENERGY,
    USER_PRIORITY_MS: () => USER_PRIORITY_MS,
    WORK_NUDGE_MS: () => WORK_NUDGE_MS
  });
  var PANEL_ID = "fishhome";
  var NS = "fishhome";
  var ROUTE = "/fishhome";
  var MODEL_VERSION = 2;
  var LS_KEY = "dsh-fishhome:state";
  var TICK_MS = 5e3;
  var SAVE_DEBOUNCE_MS = 9e3;
  var OFFLINE_MIN_GAP_MS = 15 * 60 * 1e3;
  var OFFLINE_CAP_MS = 12 * 60 * 60 * 1e3;
  var OFFLINE_STEP_MS = 5 * 60 * 1e3;
  var MAX_LOG = 40;
  var TIRED_ENERGY = 30;
  var SLEEP_ROOM = "bedroom";
  var SESSION_FLAP_MS = 12 * 60 * 1e3;
  var WORK_NUDGE_MS = 3 * 60 * 1e3;
  var USER_PRIORITY_MS = 10 * 60 * 1e3;
  var NOTE_MARK = "\u3010\u5BB6\u56ED\u3011";

  // src/locale.js
  var locale_exports = {};
  __export(locale_exports, {
    EN: () => EN,
    ZH: () => ZH,
    isZhLocale: () => isZhLocale,
    localeRef: () => localeRef,
    makeTranslate: () => makeTranslate,
    readLocaleId: () => readLocaleId
  });
  var ZH = {
    "panel.title": "\u5BB6\u56ED",
    "panel.subtitle": "\u5927\u80A5\u9C7C\u7684\u5C0F\u5C4B \xB7 \u8DDF\u7740\u73B0\u5B9E\u65F6\u95F4\u8FC7\u65E5\u5B50",
    "room.title": "{name}\u7684\u5C0F\u5C4B",
    "room.hint": "\u70B9\u4E00\u70B9\u5C4B\u5B50\u91CC\u7684\u4E1C\u897F\uFF0C\u770B\u770B\u5B83\u6709\u4EC0\u4E48\u53CD\u5E94\u3002",
    "scene.aria": "\u4E00\u95F4\u7B49\u8DDD\u89C6\u89D2\u7684\u5C0F\u5C4B\uFF1A\u5DE6\u8FB9\u662F\u5E8A\u548C\u4E66\u684C\uFF0C\u53F3\u8FB9\u662F\u4E66\u67B6\u548C\u7A97\uFF0C\u5730\u4E0A\u94FA\u7740\u5730\u6BEF\u3002",
    "scene.desk": "\u4E66\u684C",
    "scene.desk_chair": "\u7535\u8111\u6905",
    "scene.telescope": "\u671B\u8FDC\u955C",
    "scene.garden_scene": "\u82B1\u56ED",
    "scene.garden_sky": "\u5929\u7A7A",
    "scene.garden_light": "\u591C\u5149",
    "scene.garden_weather": "\u5929\u6C14",
    "weather.clear": "\u6674",
    "weather.overcast": "\u9634\u5929",
    "weather.drizzle": "\u5C0F\u96E8",
    "weather.rain": "\u5927\u96E8",
    "weather.snow": "\u96EA",
    "weather.chip": "{name}",
    "moon.new": "\u65B0\u6708",
    "moon.waxingCrescent": "\u86FE\u7709\u6708",
    "moon.firstQuarter": "\u4E0A\u5F26\u6708",
    "moon.waxingGibbous": "\u76C8\u51F8\u6708",
    "moon.full": "\u6EE1\u6708",
    "moon.waningGibbous": "\u4E8F\u51F8\u6708",
    "moon.lastQuarter": "\u4E0B\u5F26\u6708",
    "moon.waningCrescent": "\u6B8B\u6708",
    "moon.chip": "\u6708\u76F8 {name}",
    "behavior.stargaze": "\u5728\u770B\u661F\u661F",
    "flavor.stargaze": "\u5979\u628A\u773C\u775B\u51D1\u5230\u671B\u8FDC\u955C\u524D\uFF0C\u6162\u6162\u8C03\u7740\u7126\u8DDD\u3002",
    "log.stargaze": "{name}\u8DB4\u5230\u671B\u8FDC\u955C\u524D\u770B\u4E86\u4E00\u4F1A\u513F\u661F\u661F\u3002",
    "scene.bookshelf": "\u4E66\u67B6",
    "scene.shelf": "\u4E66\u67B6",
    "scene.bed": "\u5E8A",
    "scene.nightstand": "\u5E8A\u5934\u67DC",
    "scene.night_lamp": "\u5E8A\u5934\u706F",
    "map.bedroom": "\u5367\u5BA4",
    "map.living": "\u5BA2\u5385",
    "map.garden": "\u82B1\u56ED",
    "scene.rice_bowl": "\u996D\u76C6",
    "scene.whale_toy": "\u5C0F\u9CB8\u9C7C\u73A9\u5076",
    "scene.door": "\u95E8",
    "scene.window": "\u7A97\u6237",
    "scene.rug": "\u5730\u6BEF",
    "scene.plant": "\u7EFF\u690D",
    "action.pat": "\u6478\u6478\u5934",
    "action.character": "\u966A\u5B83\u4E00\u4F1A\u513F",
    "head.refresh": "\u5237\u65B0",
    "head.shot": "\u622A\u56FE",
    "head.shotHint": "\u628A\u5F53\u524D\u623F\u95F4\u622A\u6210 PNG\uFF0C\u5B58\u5230 test/shots\uFF08\u672C\u5730\u8C03\u8BD5\u7528\uFF0C\u4E0D\u8FDB\u4ED3\u5E93\uFF09",
    "shot.saved": "\u5DF2\u4FDD\u5B58\u622A\u56FE\uFF1A{file}",
    "shot.failed": "\u622A\u56FE\u5931\u8D25\uFF1A{error}",
    "shot.noScene": "\u627E\u4E0D\u5230\u623F\u95F4\u753B\u9762\uFF0C\u7B49\u9762\u677F\u52A0\u8F7D\u5B8C\u518D\u8BD5",
    "shot.noHost": "\u5F53\u524D Host \u4E0D\u652F\u6301\u4FDD\u5B58\u622A\u56FE\uFF08\u9700\u8981\u91CD\u542F Harness\uFF09",
    "head.edit": "\u7F16\u8F91",
    "head.settings": "\u8BBE\u7F6E",
    "head.map": "\u623F\u95F4",
    "head.zoom": "\u89C6\u91CE",
    "head.elsewhere": "{name}\u5728 {room}\uFF08\u70B9\u8FD9\u91CC\u53EB\u8FC7\u6765\uFF09",
    "head.callHint": "\u8BA9\u5927\u80A5\u9C7C\u6765\u5230\u4F60\u6B63\u5728\u770B\u7684\u623F\u95F4",
    "zoom.near": "\u8FD1\u666F",
    "zoom.mid": "\u8FDC\u666F 75%",
    "zoom.far": "\u8FDC\u666F 50%",
    "zoom.fit": "\u6574\u95F4\u5C4B\u5B50",
    "settings.title": "\u79F0\u547C\u4E0E\u623F\u95F4",
    "settings.hint": "\u6539\u5B8C\u70B9\u4FDD\u5B58\uFF0C\u7ACB\u523B\u751F\u6548\u5E76\u5B58\u6863",
    "settings.characterName": "\u79F0\u547C",
    "settings.selfName": "\u81EA\u79F0",
    "settings.roomName": "\u623F\u95F4\u540D",
    "settings.userName": "\u5979\u600E\u4E48\u53EB\u4F60",
    "settings.weather": "\u771F\u5B9E\u5929\u6C14",
    "settings.weatherHint": "\u52FE\u9009\u540E\u6BCF\u5929\u5411 Open-Meteo \u67E5\u4E00\u6B21\uFF08\u53EA\u53D1\u7ECF\u7EAC\u5EA6\uFF09",
    "settings.weatherPlace": "\u57CE\u5E02\u540D",
    "settings.weatherLat": "\u7EAC\u5EA6",
    "settings.weatherLon": "\u7ECF\u5EA6",
    "settings.save": "\u4FDD\u5B58",
    "settings.close": "\u5173\u95ED",
    "settings.files": "\u6587\u4EF6\u4F4D\u7F6E\uFF08\u70B9\u4E00\u4E0B\u590D\u5236\u8DEF\u5F84\uFF09",
    "settings.configs": "\u914D\u7F6E\u6587\u4EF6\uFF08\u70B9\u300C\u6253\u5F00\u300D\u7528\u7CFB\u7EDF\u7A0B\u5E8F\u76F4\u63A5\u6253\u5F00\uFF09",
    "settings.open": "\u6253\u5F00",
    "settings.openFolder": "\u6253\u5F00\u76EE\u5F55",
    "settings.reveal": "\u5B9A\u4F4D",
    "settings.opened": "\u5DF2\u6253\u5F00\uFF1A{path}{via}",
    "settings.openFailedCopied": "\n\u8DEF\u5F84\u5DF2\u590D\u5236\uFF1A{path}",
    "settings.copy": "\u590D\u5236\u8DEF\u5F84",
    "settings.copyHint": "\u70B9\u51FB\u590D\u5236\u7EDD\u5BF9\u8DEF\u5F84",
    "settings.copied": "\u8DEF\u5F84\u5DF2\u590D\u5236\uFF0C\u7C98\u5230\u8D44\u6E90\u7BA1\u7406\u5668\u5730\u5740\u680F\uFF08Ctrl+L\uFF09\u5373\u53EF\uFF1A{path}",
    "settings.copyFailed": "\u590D\u5236\u5931\u8D25\uFF0C\u624B\u52A8\u590D\u5236\u8FD9\u4E2A\u8DEF\u5F84\uFF1A{path}",
    "settings.openFailed": "\u6253\u4E0D\u5F00\uFF1A{error}",
    "settings.file.scene": "\u573A\u666F",
    "settings.file.background": "\u80CC\u666F / \u5899\u7EB8",
    "settings.file.events": "\u4E8B\u4EF6\u76EE\u5F55",
    "settings.file.furniture": "\u5BB6\u5177\u76EE\u5F55",
    "settings.file.pet": "\u89D2\u8272\u5305",
    "settings.file.actions": "\u52A8\u4F5C\u76EE\u5F55",
    "settings.file.save": "\u5B58\u6863",
    "settings.noteTarget": "\u4FBF\u6761\u9001\u8FDB\u54EA\u4E2A\u4F1A\u8BDD",
    "settings.noteTargetAuto": "\u81EA\u52A8\uFF08\u6700\u8FD1\u6D3B\u8DC3\u7684\u4F1A\u8BDD\uFF09",
    "settings.noteTargetHint": "\u53EA\u6709 noteMode \u4E3A inject \u65F6\u624D\u4F1A\u771F\u7684\u9001\u8FDB\u4F1A\u8BDD",
    "settings.buildInfo": "Host {host} \xB7 \u754C\u9762 {client}\uFF08\u6539\u4E86 index.js \u8981\u91CD\u542F\uFF0C\u6539\u4E86 src \u8981\u5237\u65B0\uFF09",
    "edit.title": "\u5E03\u5C40\u7F16\u8F91",
    "edit.none": "\u70B9\u4E00\u4E0B\u5BB6\u5177\u9009\u4E2D\u5B83",
    "edit.save": "\u4FDD\u5B58",
    "edit.discard": "\u653E\u5F03\u6539\u52A8",
    "edit.exit": "\u9000\u51FA\u7F16\u8F91",
    "edit.openSource": "\u6253\u5F00 json",
    "edit.openSourceHint": "\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u7A0B\u5E8F\u6253\u5F00\u8FD9\u4E2A\u914D\u7F6E\u6587\u4EF6",
    "edit.flip": "\u5DE6\u53F3\u955C\u50CF",
    "edit.addFurniture": "\uFF0B \u5BB6\u5177",
    "edit.removeFurniture": "\u5220\u9664\u5BB6\u5177",
    "edit.duplicate": "\u590D\u5236",
    "edit.undo": "\u64A4\u9500",
    "edit.undoHint": "Ctrl/\u2318 + Z \u4E5F\u80FD\u64A4\u9500",
    "edit.pickObject": "\u9009\u62E9\u5BF9\u8C61\u2026",
    "edit.pickObjectHint": "\u9009\u4E00\u4EF6\u5BB6\u5177\u6765\u7F16\u8F91\u5B83\u7684\u4F4D\u7F6E\u3001\u5C42\u7EA7\u3001\u5207\u53D8\u548C\u56FE\u7247",
    "edit.skew": "\u7578\u53D8",
    "edit.skewHint": "\u5E73\u884C\u56DB\u8FB9\u5F62\u7578\u53D8\uFF08\u659C\u7387\uFF09\uFF1A0 = \u6B63\u5BF9\u955C\u5934\uFF1B\u7B49\u4E8E\u623F\u95F4\u7684 projection \u5C31\u8DDF\u5899\u5E73\u884C",
    "edit.skewLeft": "\u8D34\u5DE6\u5899",
    "edit.skewLeftHint": "\u5DE6\u5899\u5F80\u5DE6\u4E0B\u9000\uFF0C\u659C\u7387\u53D6 -projection",
    "edit.skewRight": "\u8D34\u53F3\u5899",
    "edit.skewRightHint": "\u53F3\u5899\u5F80\u53F3\u4E0B\u9000\uFF0C\u659C\u7387\u53D6 +projection",
    "say.back": "{user}\uFF0C\u4F60\u56DE\u6765\u5566\uFF5E",
    "say.backMorning": "\u65E9\u4E0A\u597D\uFF0C{user}\uFF5E",
    "say.backNight": "{user}\uFF0C\u8FD9\u4E48\u665A\u4E86\u8FD8\u4E0D\u7761\u5417\uFF1F",
    "say.pat1": "{user}\u6478\u5F97\u5F88\u8212\u670D\u2026",
    "say.pat2": "{user}\uFF0C\u518D\u6478\u6478\u561B\uFF5E",
    "say.pat3": "\u5514\u2026{user}\uFF0C\u8981\u6478\u6478\u5934",
    "say.refuse": "\u73B0\u5728\u8FD8\u4E0D\u884C\u54E6",
    "edit.dragHint": "\u62D6\u62FD\u53EF\u76F4\u63A5\u79FB\u52A8\u9009\u4E2D\u7684\u7269\u4EF6",
    "edit.image": "\u6362\u56FE",
    "edit.size": "\u5C3A\u5BF8",
    "edit.events": "\u4E8B\u4EF6\u8868",
    "edit.apply": "\u5E94\u7528",
    "edit.field.label": "\u6807\u7B7E",
    "edit.field.spot": "\u843D\u811A\u70B9",
    "edit.field.anim": "\u52A8\u753B",
    "edit.field.duration": "\u65F6\u957F",
    "edit.field.cooldown": "\u51B7\u5374",
    "edit.field.log": "\u65E5\u5FD7\u7801",
    "edit.field.ontick": "\u6BCF\u79D2\u5F71\u54CD",
    "edit.field.weight": "\u6743\u91CD",
    "edit.unit.second": "\u79D2",
    "edit.weightEnable": "\u6309\u6570\u636E\u7B97\uFF08\u4E0D\u52FE\u5C31\u7528\u9ED8\u8BA4\u516C\u5F0F\uFF09",
    "edit.addMod": "\u52A0\u4E00\u6761\u4FEE\u6B63",
    "edit.remove": "\u5220\u6389",
    "edit.eventsHint": "\u6539\u5B8C\u70B9\u300C\u5E94\u7528\u300D\u7ACB\u523B\u751F\u6548\uFF08\u8FD8\u6CA1\u5199\u76D8\uFF09\uFF0C\u70B9\u4E0A\u9762\u7684\u300C\u4FDD\u5B58\u300D\u624D\u5199\u56DE events/*.json\u3002\u843D\u811A\u70B9\u6765\u81EA scene.json\uFF1B\u52A8\u753B\u6807\u7B7E\u7531\u89D2\u8272\u5305\u51B3\u5B9A\uFF1B\u4E0D\u52FE\u6743\u91CD\u5C31\u7528\u5185\u7F6E\u516C\u5F0F\u3002",
    "edit.hint": "\u65B9\u5411\u952E\u79FB\u52A8\uFF08Shift \u52A0\u901F\uFF09\uFF0CPageUp/PageDown \u8C03 z\uFF0C[ / ] \u65CB\u8F6C\uFF08Shift 15\xB0\uFF09\uFF0CF \u5DE6\u53F3\u955C\u50CF\uFF0CEsc \u53D6\u6D88\u9009\u4E2D\uFF1B\u6539\u5B8C\u8BB0\u5F97\u4FDD\u5B58\u3002",
    "head.saved": "\u5DF2\u5B58\u6863",
    "head.saving": "\u5B58\u6863\u4E2D",
    "head.offline": "\u53EA\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u91CC",
    "head.pending": "\u7B49\u5F85\u5B58\u6863",
    "state.on": "\u5F00",
    "state.off": "\u5173",
    "prop.gardenSnow": "\u79EF\u96EA",
    "prop.teaUmbrella": "\u906E\u9633\u4F1E",
    "prop.deskLamp": "\u53F0\u706F",
    "prop.bedLamp": "\u5E8A\u5934\u706F",
    "prop.curtainOpen": "\u62C9\u5F00\u7A97\u5E18",
    "prop.curtainClose": "\u62C9\u4E0A\u7A97\u5E18",
    "prop.tv": "\u7535\u89C6",
    "prop.toggle.curtainOpen": "\u7A97\u5E18",
    "prop.toggle.curtainBlueClosed": "\u84DD\u5E18",
    "prop.toggle.curtainWhiteClosed": "\u767D\u7EB1",
    "prop.toggle.tvOn": "\u7535\u89C6",
    "prop.toggle.livingLamp": "\u5BA2\u5385\u706F",
    "prop.toggle.deskLamp": "\u53F0\u706F",
    "prop.toggle.bedLamp": "\u5E8A\u5934\u706F",
    "state.openIt": "\u62C9\u5F00",
    "state.closeIt": "\u62C9\u4E0A",
    "prop.livingLamp": "\u5BA2\u5385\u706F",
    "prop.tvOn": "\u7535\u89C6",
    "prop.curtainBlueClosed": "\u84DD\u5E18",
    "prop.curtainWhiteClosed": "\u767D\u7EB1",
    "log.toggle": "{name}\u628A{what}{state}\u4E86\u3002",
    "behavior.bench_rest": "\u5728\u957F\u6905\u4E0A\u6B47\u7740",
    "behavior.sit": "\u5750\u7740\u53D1\u5446",
    "behavior.sofa_play": "\u5728\u6C99\u53D1\u4E0A\u73A9",
    "behavior.watch_tv": "\u770B\u7535\u89C6",
    "behavior.eat": "\u5403\u996D",
    "behavior.cook": "\u505A\u996D",
    "behavior.doze": "\u8DB4\u5728\u684C\u4E0A\u6253\u76F9",
    "flavor.bench_rest": "\u82B1\u56ED\u91CC\u7684\u957F\u6905\uFF0C\u6652\u7740\u592A\u9633\u6B63\u597D\u53D1\u4F1A\u513F\u5446\u3002",
    "flavor.sit": "\u6C99\u53D1\u5F88\u8F6F\uFF0C\u5750\u7740\u5C31\u6709\u70B9\u56F0\u4E86\u3002",
    "flavor.sofa_play": "\u624B\u67C4\u63E1\u5728\u624B\u91CC\uFF0C\u8C01\u4E5F\u522B\u60F3\u8BA9\u5979\u505C\u4E0B\u6765\u3002",
    "flavor.watch_tv": "\u8282\u76EE\u6F14\u5230\u54EA\u513F\u5176\u5B9E\u4E0D\u91CD\u8981\uFF0C\u91CD\u8981\u7684\u662F\u6709\u4EBA\u966A\u7740\u770B\u3002",
    "flavor.eat": "\u5403\u996D\u7684\u65F6\u5019\u6700\u4E13\u5FC3\u4E86\u3002",
    "flavor.cook": "\u9505\u94F2\u7FFB\u52A8\u7684\u58F0\u97F3\uFF0C\u6BD4\u952E\u76D8\u597D\u542C\u3002",
    "flavor.doze": "\u5C31\u8DB4\u4E00\u4E0B\u4E0B\u2026\u2026\u8BF4\u597D\u7684\u5C31\u4E00\u4E0B\u4E0B\u3002",
    "prop.whale": "\u5C0F\u9CB8\u9C7C",
    "prop.book": "\u770B\u4E66",
    "prop.bed": "\u8EBA\u4E00\u4F1A\u513F",
    "prop.reset": "\u56DE\u5230\u5C4B\u4E2D\u95F4",
    "status.title": "\u6B64\u523B",
    "status.remain": "\u5927\u7EA6\u8FD8\u6709 {seconds} \u79D2",
    "needs.title": "{name}\u7684\u72B6\u6001",
    "needs.day": "\u7B2C {days} \u5929",
    "needs.energy": "\u7CBE\u529B",
    "needs.satiety": "\u9971\u8179",
    "needs.mood": "\u5FC3\u60C5",
    "needs.energyHint.low": "\u773C\u775B\u5FEB\u7741\u4E0D\u5F00\u4E86",
    "needs.energyHint.mid": "\u8FD8\u80FD\u518D\u6491\u4E00\u4F1A\u513F",
    "needs.energyHint.high": "\u7CBE\u795E\u5F88\u597D",
    "needs.satietyHint.low": "\u809A\u5B50\u5728\u53EB",
    "needs.satietyHint.mid": "\u6709\u70B9\u60F3\u5403\u4E1C\u897F",
    "needs.satietyHint.high": "\u521A\u5403\u9971",
    "needs.moodHint.low": "\u6709\u70B9\u852B\uFF0C\u60F3\u88AB\u966A\u4E00\u4F1A\u513F",
    "needs.moodHint.mid": "\u5E73\u5E73\u5E38\u5E38\u7684\u4E00\u5929",
    "needs.moodHint.high": "\u5FC3\u60C5\u4E0D\u9519",
    "log.title": "\u5C4B\u5B50\u91CC\u7684\u52A8\u9759",
    "log.count": "{count} \u6761",
    "log.empty": "\u8FD8\u6CA1\u6709\u4EC0\u4E48\u52A8\u9759\u3002",
    "log.boot": "\u5C4B\u5B50\u4EAE\u8D77\u4E86\u706F\uFF0C{name}\u62AC\u5934\u770B\u4E86\u770B\u4F60\u3002",
    "log.read": "{name}\u62B1\u7740\u4E00\u672C\u4E66\u5750\u5230\u4E86\u4E66\u67B6\u8FB9\u3002",
    "log.work": "{name}\u628A\u952E\u76D8\u642C\u5230\u4E86\u4E66\u684C\u4E0A\u3002",
    "log.window": "{name}\u8DB4\u5728\u7A97\u8FB9\u770B\u5916\u9762\u7684\u5149\u3002",
    "log.play": "{name}\u6EDA\u53BB\u548C\u5C0F\u9CB8\u9C7C\u73A9\u4E86\u4E00\u4F1A\u513F\u3002",
    "log.snack": "{name}\u7FFB\u51FA\u4E86\u4E00\u70B9\u96F6\u98DF\u3002",
    "log.nap": "{name}\u8EBA\u5728\u5E8A\u4E0A\u6253\u4E86\u4E2A\u5C0F\u76F9\u3002",
    "log.sleep": "{name}\u628A\u706F\u5173\u4E86\uFF0C\u7761\u4E0B\u4E86\u3002",
    "log.roomOut": "\u4F60\u63A8\u5F00\u95E8\uFF0C\u53BB\u4E86{room}\u3002",
    "log.goBedroom": "{name}\u56DE\u5367\u5BA4\u7761\u89C9\u4E86\u3002",
    "log.backHere": "{name}\u7761\u9192\u4E86\uFF0C\u56DE\u5230\u4F60\u8FD9\u8FB9\u3002",
    "door.leave": "\u8981\u8D70\u5566\uFF1F\u6211\u9001\u4F60\u5230\u95E8\u53E3\u3002",
    "log.dream": "\u5979\u505A\u4E86\u4E2A\u68A6\uFF0C\u5634\u89D2\u7FD8\u4E86\u4E00\u4E0B\u3002",
    "log.dream.sweet": "\u5979\u505A\u4E86\u4E2A\u751C\u751C\u7684\u68A6\uFF0C\u5634\u89D2\u7FD8\u4E86\u4E00\u4E0B\u3002",
    "log.dream.hungry": "\u5979\u68A6\u5230\u597D\u5403\u7684\u4E86\uFF0C\u597D\u50CF\u8FD8\u6D41\u4E86\u70B9\u53E3\u6C34\u3002",
    "log.dream.weather": "\u5979\u68A6\u5230\u5916\u9762\u4E0B\u7740\u96E8\uFF0C\u7761\u5F97\u683C\u5916\u6C89\u3002",
    "log.dream.sad": "\u5979\u68A6\u91CC\u7FFB\u4E86\u7FFB\u8EAB\uFF0C\u7709\u5934\u76B1\u4E86\u4E00\u4E0B\u3002",
    "log.dream.talk": "\u5979\u8FF7\u8FF7\u7CCA\u7CCA\u561F\u56D4\u4E86\u4E00\u53E5\u68A6\u8BDD\uFF0C\u53C8\u7761\u8FC7\u53BB\u4E86\u3002",
    "log.dream.work": "\u5979\u8FDE\u68A6\u91CC\u90FD\u5728\u6539\u4EE3\u7801\u3002",
    "say.sleepTalk": "\u5514\u2026\u518D\u7761\u4E94\u5206\u949F\u2026",
    "say.sleepDreamWork": "\uFF08\u68A6\u91CC\u5C0F\u58F0\uFF09\u8FD9\u4E2A\u51FD\u6570\u2026\u8FD8\u6CA1\u6539\u5B8C\u2026",
    "say.sleepDreamWork2": "\uFF08\u68A6\u91CC\uFF09\u7B49\u6211\u2026\u8DD1\u5B8C\u8FD9\u4E00\u8F6E\u2026",
    "say.mealHurry": "\u9A6C\u4E0A\u5403\u5B8C\u5C31\u6765\uFF01",
    "log.alarm": "\u95F9\u949F\u54CD\u4E86\uFF0C\u5979\u63C9\u7740\u773C\u775B\u722C\u8D77\u6765\u3002",
    "log.alarm.snooze": "\u5979\u7FFB\u4E86\u4E2A\u8EAB\u6309\u505C\u95F9\u949F\uFF0C\u63A5\u7740\u7761\u3002",
    "log.wake": "{name}\u7761\u9192\u5566\uFF0C\u4F38\u4E86\u4E2A\u61D2\u8170\u3002",
    "log.pat": "\u4F60\u6478\u4E86\u6478{name}\u7684\u5934\u3002",
    "log.deskLampOn": "\u53F0\u706F\u4EAE\u4E86\u3002",
    "log.deskLampOff": "\u53F0\u706F\u5173\u4E86\u3002",
    "log.bedLampOn": "\u5E8A\u5934\u706F\u4EAE\u4E86\u3002",
    "log.bedLampOff": "\u5E8A\u5934\u706F\u5173\u4E86\u3002",
    "log.curtainOpen": "{name}\u628A\u7A97\u5E18\u62C9\u5F00\u4E86\u3002",
    "log.curtainClose": "{name}\u628A\u7A97\u5E18\u62C9\u4E0A\u4E86\u3002",
    "activity.title": "\u4F1A\u8BDD",
    "activity.busy": "\u8FD0\u884C\u4E2D {count}",
    "activity.idle": "\u7A7A\u95F2",
    "activity.hintBusy": "{name}\u4E5F\u5750\u5230\u4E86\u4E66\u684C\u524D\uFF0C\u8DDF\u4F60\u4E00\u8D77\u5FD9\u3002",
    "activity.hintIdle": "\u73B0\u5728\u6CA1\u6709\u4F1A\u8BDD\u5728\u8DD1\u3002",
    "activity.tools": "\u5DE5\u5177",
    "activity.messages": "\u6D88\u606F",
    "activity.errors": "\u51FA\u9519",
    "activity.recent": "\u6700\u8FD1",
    "activity.kind.session-start": "\u4F1A\u8BDD\u5F00\u59CB",
    "activity.kind.session-end": "\u4F1A\u8BDD\u7ED3\u675F",
    "activity.kind.running": "\u5F00\u59CB\u8FD0\u884C",
    "activity.kind.idle": "\u7A7A\u95F2\u4E0B\u6765",
    "activity.kind.tool": "\u8C03\u7528\u5DE5\u5177",
    "activity.kind.message": "\u65B0\u6D88\u606F",
    "activity.kind.error": "\u51FA\u9519",
    "activity.kind.subagent": "\u5206\u6D3E\u5B50\u4EFB\u52A1",
    "activity.kind.workflow": "\u8DD1\u5DE5\u4F5C\u6D41",
    "log.sessionStart": "\u4F60\u5F00\u59CB\u5E72\u6D3B\u4E86\uFF0C{name}\u4E5F\u5750\u5230\u4E86\u4E66\u684C\u524D\u3002",
    "log.sessionEnd": "{user}\u7684\u5DE5\u4F5C\u5B8C\u6210\u5566\uFF0C{name}\u4F38\u4E86\u4E2A\u61D2\u8170\u3002",
    "log.sessionError": "\u597D\u50CF\u51FA\u4E86\u70B9\u95EE\u9898\uFF0C{name}\u6709\u70B9\u62C5\u5FC3\u3002",
    "activity.noteTitle": "\u8DDF\u5979\u8BF4\u4E00\u53E5",
    "activity.notePlaceholder": "\u60F3\u5BF9\u5979\u8BF4\u70B9\u4EC0\u4E48\u2026",
    "activity.noteSend": "\u9012\u7ED9\u5979",
    "activity.notePreview": "\u53EA\u5728\u5C4B\u5B50\u91CC\u8BF4",
    "activity.noteInject": "\u4F1A\u4F5C\u4E3A\u4E00\u6761\u6D88\u606F\u53D1\u8FDB\u4F1A\u8BDD",
    "activity.notePending": "{count} \u5F20\u5F85\u9012",
    "activity.noteTarget": "\u4F1A\u9001\u8FDB\u4F1A\u8BDD {target}",
    "activity.noteNoTarget": "\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684\u4F1A\u8BDD\uFF0C\u4FBF\u6761\u4F1A\u7B49\u5979\u5F00\u59CB",
    "log.noteQueued": "\u4F60\u628A\u8BDD\u9012\u7ED9\u4E86{name}\u3002",
    "log.noteReply": "{name}\u56DE\u4F60\uFF1A{text}",
    "log.noteDelivered": "{name}\u7684\u8BDD\u5DF2\u7ECF\u53D1\u8FDB\u4F1A\u8BDD\u4E86\u3002",
    "log.agentReply": "\u4F1A\u8BDD\u91CC\u56DE\u4E86\u4E00\u53E5\uFF0C{name}\u5FF5\u7ED9\u4F60\u542C\uFF1A{text}",
    "activity.noteSent": "\u5DF2\u53D1\u9001\u5230\u4F1A\u8BDD",
    "log.offline": "\u4F60\u79BB\u5F00\u4E86 {span}\uFF0C{name}\u81EA\u5DF1\u8FC7\u4E86\u8FD9\u6BB5\u65E5\u5B50\u3002",
    "log.move": "{name}\u51D1\u5230\u4F60\u9762\u524D\u6765\u4E86\u3002",
    "log.bench_rest": "{name}\u5728\u82B1\u56ED\u7684\u957F\u6905\u4E0A\u6B47\u4E86\u4E00\u4F1A\u513F\u3002",
    "log.sit": "{name}\u5728\u6C99\u53D1\u4E0A\u53D1\u4E86\u4F1A\u513F\u5446\u3002",
    "log.watch_tv": "{name}\u7A9D\u5728\u6C99\u53D1\u4E0A\u770B\u7535\u89C6\u3002",
    "log.cook": "{name}\u5728\u53A8\u623F\u5FD9\u6D3B\u4E86\u4E00\u9635\u3002",
    "log.eat": "{name}\u7AEF\u7740\u7897\u5403\u4E86\u8D77\u6765\u3002",
    "log.doze": "{name}\u8DB4\u5728\u684C\u4E0A\u6253\u4E86\u4E2A\u76F9\u3002",
    "log.sofa_play": "{name}\u5728\u6C99\u53D1\u4E0A\u73A9\u4E86\u4E00\u4F1A\u513F\u3002",
    "log.stretch": "{name}\u4F38\u4E86\u4E2A\u61D2\u8170\u3002",
    "log.idle": "{name}\u53D1\u7740\u5446\uFF0C\u770B\u7740\u7A97\u5916\u3002",
    "log.fallback": "{name}{label}\u3002",
    "log.unknown": "\u5C4B\u5B50\u91CC\u53D1\u751F\u4E86\u4EC0\u4E48\u3002",
    "span.minutes": "{minutes} \u5206\u949F",
    "span.hours": "{hours} \u5C0F\u65F6",
    "span.hoursMinutes": "{hours} \u5C0F\u65F6 {minutes} \u5206\u949F",
    "season.spring": "\u6625\u5929",
    "season.summer": "\u590F\u5929",
    "season.autumn": "\u79CB\u5929",
    "season.winter": "\u51AC\u5929",
    "period.deepNight": "\u6DF1\u591C",
    "period.dawn": "\u6E05\u6668",
    "period.morning": "\u4E0A\u5348",
    "period.noon": "\u4E2D\u5348",
    "period.afternoon": "\u4E0B\u5348",
    "period.evening": "\u508D\u665A",
    "period.night": "\u591C\u91CC",
    "behavior.idle": "\u5728\u623F\u95F4\u53D1\u5446",
    "behavior.idle_garden": "\u5728\u623F\u95F4\u53D1\u5446",
    "behavior.idle_living": "\u5728\u623F\u95F4\u53D1\u5446",
    "behavior.idle_bedroom": "\u5728\u623F\u95F4\u53D1\u5446",
    "behavior.meal": "\u5403\u996D",
    "log.hungryWake": "\u5979\u997F\u9192\u4E86\uFF0C\u53BB\u627E\u5403\u7684",
    "log.meal": "\u5979\u53BB\u5403\u996D\u4E86",
    "behavior.tea": "\u559D\u8336",
    "flavor.meal": "\u7AEF\u7740\u7897\u5403\u767D\u996D\u6700\u9999\u4E86\u3002",
    "flavor.tea": "\u8336\u5EA7\u91CC\u6652\u6652\u592A\u9633\u771F\u8212\u670D\uFF5E",
    "log.tea": "\u5979\u53BB\u8336\u5EA7\u559D\u8336\u4E86",
    "behavior.swing": "\u8361\u79CB\u5343",
    "flavor.swing": "\u8361\u8D77\u6765\u98CE\u597D\u8212\u670D\uFF5E",
    "log.swing": "\u5979\u8DD1\u53BB\u8361\u79CB\u5343\u4E86",
    "behavior.read": "\u5728\u770B\u4E66",
    "behavior.read_living": "\u5728\u770B\u4E66",
    "behavior.read_bedroom": "\u5728\u770B\u4E66",
    "behavior.work": "\u5728\u6572\u952E\u76D8",
    "behavior.work_living": "\u5728\u6572\u952E\u76D8",
    "behavior.work_bedroom": "\u5728\u6572\u952E\u76D8",
    "behavior.window": "\u5728\u770B\u7A97\u5916",
    "behavior.window_living": "\u5728\u770B\u7A97\u5916",
    "behavior.window_bedroom": "\u5728\u770B\u7A97\u5916",
    "behavior.play": "\u5728\u548C\u5C0F\u9CB8\u9C7C\u73A9",
    "behavior.play_garden": "\u5728\u548C\u5C0F\u9CB8\u9C7C\u73A9",
    "behavior.play_living": "\u5728\u548C\u5C0F\u9CB8\u9C7C\u73A9",
    "behavior.play_bedroom": "\u5728\u548C\u5C0F\u9CB8\u9C7C\u73A9",
    "behavior.stretch": "\u5728\u4F38\u61D2\u8170",
    "behavior.stretch_garden": "\u5728\u4F38\u61D2\u8170",
    "behavior.stretch_living": "\u5728\u4F38\u61D2\u8170",
    "behavior.stretch_bedroom": "\u5728\u4F38\u61D2\u8170",
    "behavior.snack": "\u5728\u7FFB\u96F6\u98DF",
    "behavior.nap": "\u5728\u6253\u76F9",
    "behavior.nap_living": "\u5728\u6253\u76F9",
    "behavior.nap_bedroom": "\u5728\u6253\u76F9",
    "behavior.sleep": "\u5728\u7761\u89C9",
    "behavior.sleep_living": "\u5728\u7761\u89C9",
    "behavior.sleep_bedroom": "\u5728\u7761\u89C9",
    "flavor.idle": "\u4EC0\u4E48\u4E5F\u4E0D\u505A\uFF0C\u542C\u7740\u7A97\u5916\u7684\u58F0\u97F3\u3002",
    "flavor.idle_bedroom": "\u4EC0\u4E48\u4E5F\u4E0D\u505A\uFF0C\u542C\u7740\u7A97\u5916\u7684\u58F0\u97F3\u3002",
    "flavor.idle_living": "\u4EC0\u4E48\u4E5F\u4E0D\u505A\uFF0C\u542C\u7740\u7A97\u5916\u7684\u58F0\u97F3\u3002",
    "flavor.idle_garden": "\u4EC0\u4E48\u4E5F\u4E0D\u505A\uFF0C\u542C\u7740\u7A97\u5916\u7684\u58F0\u97F3\u3002",
    "flavor.read": "\u4E66\u7FFB\u5230\u54EA\u4E00\u9875\u90FD\u4E0D\u91CD\u8981\uFF0C\u91CD\u8981\u7684\u662F\u6162\u6162\u770B\u3002",
    "flavor.work": "\u952E\u76D8\u58F0\u5F88\u8F7B\uFF0C\u5076\u5C14\u505C\u4E0B\u6765\u60F3\u4E00\u60F3\u3002",
    "flavor.window": "\u5916\u9762\u7684\u5149\u4E00\u70B9\u70B9\u53D8\u4E86\u989C\u8272\u3002",
    "flavor.play": "\u628A\u9CB8\u9C7C\u73A9\u5076\u629B\u8D77\u6765\uFF0C\u518D\u63A5\u4F4F\u3002",
    "flavor.stretch": "\u628A\u624B\u81C2\u4E3E\u8FC7\u5934\u9876\uFF0C\u5C3E\u5DF4\u8DDF\u7740\u6643\u4E86\u4E00\u4E0B\u3002",
    "flavor.snack": "\u636E\u8BF4\u96F6\u98DF\u662F\u53E6\u4E00\u4E2A\u80C3\u3002",
    "flavor.nap": "\u53EA\u662F\u95ED\u4E00\u4F1A\u513F\u773C\u775B\u3002",
    "flavor.sleep": "\u88AB\u5B50\u62C9\u5230\u4E0B\u5DF4\uFF0C\u547C\u5438\u5F88\u8F7B\u3002",
    "loading.title": "\u6B63\u5728\u70B9\u4EAE\u5C0F\u5C4B\u2026",
    "loading.hint": "\u8BFB\u53D6\u89D2\u8272\u5305\u548C\u4E0A\u4E00\u6B21\u7684\u5B58\u6863\u3002",
    "error.title": "\u5C0F\u5C4B\u6CA1\u80FD\u4EAE\u8D77\u6765",
    "error.retry": "\u518D\u8BD5\u4E00\u6B21",
    "saved.at": "\u4E0A\u6B21\u5B58\u6863 {time}",
    "saved.never": "\u8FD8\u6CA1\u5B58\u8FC7"
  };
  var EN = {
    "panel.title": "Fish Home",
    "panel.subtitle": "Big Fish's room \xB7 living on the real clock",
    "room.title": "{name}'s room",
    "room.hint": "Click anything in the room and see how it reacts.",
    "scene.aria": "An isometric room: a bed and desk on the left, a bookshelf and window on the right, a rug in the middle.",
    "scene.desk": "Desk",
    "scene.desk_chair": "Desk chair",
    "scene.telescope": "Telescope",
    "scene.garden_scene": "Garden",
    "scene.garden_sky": "Sky",
    "scene.garden_light": "Night light",
    "scene.garden_weather": "Weather",
    "weather.clear": "Clear",
    "weather.overcast": "Overcast",
    "weather.drizzle": "Drizzle",
    "weather.rain": "Heavy rain",
    "weather.snow": "Snow",
    "weather.chip": "{name}",
    "moon.new": "New moon",
    "moon.waxingCrescent": "Waxing crescent",
    "moon.firstQuarter": "First quarter",
    "moon.waxingGibbous": "Waxing gibbous",
    "moon.full": "Full moon",
    "moon.waningGibbous": "Waning gibbous",
    "moon.lastQuarter": "Last quarter",
    "moon.waningCrescent": "Waning crescent",
    "moon.chip": "{name}",
    "behavior.stargaze": "Stargazing",
    "behavior.meal": "Meal",
    "log.hungryWake": "She woke up hungry",
    "log.meal": "She went to eat",
    "behavior.tea": "Tea time",
    "flavor.meal": "Nothing beats a hot bowl of rice.",
    "flavor.tea": "Sunny spot by the table~",
    "log.tea": "She went for tea",
    "behavior.swing": "Swinging",
    "flavor.swing": "The breeze feels nice~",
    "log.swing": "She went to swing",
    "flavor.stargaze": "She leans into the eyepiece and slowly turns the focuser.",
    "log.stargaze": "{name} spent a while at the telescope looking at the stars.",
    "scene.bookshelf": "Bookshelf",
    "scene.shelf": "Shelf",
    "scene.bed": "Bed",
    "scene.nightstand": "Nightstand",
    "scene.night_lamp": "Bedside lamp",
    "map.bedroom": "Bedroom",
    "map.living": "Living room",
    "map.garden": "Garden",
    "scene.rice_bowl": "Rice bowl",
    "scene.whale_toy": "Whale plush",
    "scene.door": "Door",
    "scene.window": "Window",
    "scene.rug": "Rug",
    "scene.plant": "Plant",
    "action.pat": "Pat",
    "action.character": "Spend time",
    "head.refresh": "Refresh",
    "head.shot": "Screenshot",
    "head.shotHint": "Save the room as PNG into test/shots (local debugging, not committed)",
    "shot.saved": "Screenshot saved: {file}",
    "shot.failed": "Screenshot failed: {error}",
    "shot.noScene": "Room view not ready yet",
    "shot.noHost": "This Host cannot save screenshots (restart Harness)",
    "head.edit": "Edit",
    "head.settings": "Settings",
    "head.map": "Room",
    "head.zoom": "View",
    "head.elsewhere": "She is in {room} (click to call)",
    "head.callHint": "Bring her to the room you are viewing",
    "zoom.near": "Close",
    "zoom.mid": "Far 75%",
    "zoom.far": "Far 50%",
    "zoom.fit": "Whole room",
    "settings.title": "Names",
    "settings.hint": "Save applies immediately and persists",
    "settings.characterName": "Name",
    "settings.selfName": "Self-reference",
    "settings.roomName": "Room name",
    "settings.userName": "How she calls you",
    "settings.weather": "Live weather",
    "settings.weatherHint": "Queries Open-Meteo daily (sends only coordinates)",
    "settings.weatherPlace": "City",
    "settings.weatherLat": "Latitude",
    "settings.weatherLon": "Longitude",
    "settings.save": "Save",
    "settings.close": "Close",
    "settings.files": "File locations (click to copy)",
    "settings.configs": "Config files (open with your default app)",
    "settings.open": "Open",
    "settings.openFolder": "Open folder",
    "settings.reveal": "Reveal",
    "settings.opened": "Opened: {path}{via}",
    "settings.openFailedCopied": "\nPath copied: {path}",
    "settings.copy": "Copy path",
    "settings.copyHint": "Click to copy the absolute path",
    "settings.copied": "Path copied \u2014 paste it into the Explorer address bar (Ctrl+L): {path}",
    "settings.copyFailed": "Copy failed, copy this path manually: {path}",
    "settings.openFailed": "Cannot open: {error}",
    "settings.file.scene": "Scene",
    "settings.file.background": "Background",
    "settings.file.events": "Events folder",
    "settings.file.furniture": "Furniture folder",
    "settings.file.pet": "Character pack",
    "settings.file.actions": "Actions folder",
    "settings.file.save": "Save file",
    "settings.noteTarget": "Which session gets the note",
    "settings.noteTargetAuto": "Auto (most recent session)",
    "settings.noteTargetHint": "Only delivered when noteMode is inject",
    "settings.buildInfo": "Host {host} \xB7 UI {client} (restart after index.js, refresh after src)",
    "edit.title": "Layout editor",
    "edit.none": "Click a piece of furniture to select it",
    "edit.save": "Save",
    "edit.discard": "Discard",
    "edit.exit": "Exit",
    "edit.openSource": "Open JSON",
    "edit.openSourceHint": "Open this config file with your default app",
    "edit.flip": "Mirror",
    "edit.addFurniture": "+ Furniture",
    "edit.removeFurniture": "Delete furniture",
    "edit.duplicate": "Duplicate",
    "edit.undo": "Undo",
    "edit.undoHint": "Ctrl/\u2318 + Z works too",
    "edit.pickObject": "Pick an object\u2026",
    "edit.pickObjectHint": "Pick a piece of furniture to edit position, z, skew and image",
    "edit.skew": "Skew",
    "edit.skewHint": "Parallelogram skew (slope): 0 faces the camera; \xB1projection matches a wall",
    "edit.skewLeft": "Left wall",
    "edit.skewLeftHint": "Left wall recedes down-left: -projection",
    "edit.skewRight": "Right wall",
    "edit.skewRightHint": "Right wall recedes down-right: +projection",
    "say.back": "{user}, you are back~",
    "say.backMorning": "Morning! Sleep well?",
    "say.backNight": "Still up?",
    "say.pat1": "Hehe... that feels nice",
    "say.pat2": "More pets~",
    "say.pat3": "I want head pats",
    "say.refuse": "Not right now",
    "edit.dragHint": "Drag a piece to move it",
    "edit.image": "Image",
    "edit.size": "Size",
    "edit.events": "Events",
    "edit.apply": "Apply",
    "edit.field.label": "Label",
    "edit.field.spot": "Spot",
    "edit.field.anim": "Animation",
    "edit.field.duration": "Duration",
    "edit.field.cooldown": "Cooldown",
    "edit.field.log": "Log code",
    "edit.field.ontick": "Per second",
    "edit.field.weight": "Weight",
    "edit.unit.second": "s",
    "edit.weightEnable": "Use data weight (else built-in formula)",
    "edit.addMod": "Add modifier",
    "edit.remove": "Remove",
    "edit.eventsHint": "Apply takes effect immediately; Save writes events/*.json. Spots come from scene.json; animation tags come from the character pack; untick weight to use the built-in formula.",
    "edit.hint": "Arrow keys move (Shift = faster), PageUp/PageDown change z, [ / ] rotate (Shift = 15\xB0), F mirrors, Esc deselects. Remember to save.",
    "head.saved": "Saved",
    "head.saving": "Saving",
    "head.offline": "Browser only",
    "head.pending": "Pending save",
    "state.on": "on",
    "state.off": "off",
    "prop.gardenSnow": "Snow",
    "prop.teaUmbrella": "Parasol",
    "prop.deskLamp": "Desk lamp",
    "prop.bedLamp": "Bedside lamp",
    "prop.curtainOpen": "Open curtain",
    "prop.curtainClose": "Close curtain",
    "prop.tv": "TV",
    "prop.toggle.curtainOpen": "curtain",
    "prop.toggle.curtainBlueClosed": "blue curtain",
    "prop.toggle.curtainWhiteClosed": "sheer",
    "prop.toggle.tvOn": "TV",
    "prop.toggle.livingLamp": "living lamp",
    "prop.toggle.deskLamp": "desk lamp",
    "prop.toggle.bedLamp": "bedside lamp",
    "state.openIt": "open",
    "state.closeIt": "close",
    "prop.livingLamp": "Living lamp",
    "prop.tvOn": "TV",
    "prop.curtainBlueClosed": "Blue curtain",
    "prop.curtainWhiteClosed": "Sheer",
    "log.toggle": "{name} turned the {what} {state}.",
    "behavior.bench_rest": "Resting on the bench",
    "behavior.sit": "Sitting around",
    "behavior.sofa_play": "Playing on the sofa",
    "behavior.watch_tv": "Watching TV",
    "behavior.eat": "Eating",
    "behavior.cook": "Cooking",
    "behavior.doze": "Dozing at the desk",
    "flavor.bench_rest": "A bench in the garden \u2014 perfect for a sunbath and a daydream.",
    "flavor.sit": "The sofa is soft; sitting turns into dozing.",
    "flavor.sofa_play": "Controller in hand, nothing can stop her.",
    "flavor.watch_tv": "What's on matters less than watching together.",
    "flavor.eat": "She is fully focused when eating.",
    "flavor.cook": "The pan sounds better than the keyboard.",
    "flavor.doze": "Just a tiny nap... she promised.",
    "prop.whale": "Whale plush",
    "prop.book": "Read",
    "prop.bed": "Lie down",
    "prop.reset": "Back to middle",
    "status.title": "Right now",
    "status.remain": "about {seconds}s left",
    "needs.title": "How it feels",
    "needs.day": "Day {days}",
    "needs.energy": "Energy",
    "needs.satiety": "Fullness",
    "needs.mood": "Mood",
    "needs.energyHint.low": "Eyes almost closed",
    "needs.energyHint.mid": "Still going",
    "needs.energyHint.high": "Wide awake",
    "needs.satietyHint.low": "Stomach is growling",
    "needs.satietyHint.mid": "Could nibble something",
    "needs.satietyHint.high": "Just ate",
    "needs.moodHint.low": "A bit down, wants company",
    "needs.moodHint.mid": "An ordinary day",
    "needs.moodHint.high": "In a good mood",
    "log.title": "What happened here",
    "log.count": "{count} entries",
    "log.empty": "Nothing yet.",
    "log.boot": "The lights came on and it looked up at you.",
    "log.read": "It sat down by the shelf with a book.",
    "log.work": "It carried the keyboard over to the desk.",
    "log.window": "It leaned by the window, watching the light.",
    "log.play": "It rolled around with the whale plush.",
    "log.snack": "It dug out a snack.",
    "log.nap": "It lay down for a short nap.",
    "log.sleep": "It turned the light off and went to sleep.",
    "log.roomOut": "You opened the door and went to {room}.",
    "log.goBedroom": "{name} went to the bedroom to sleep.",
    "log.backHere": "{name} woke up and came back to you.",
    "door.leave": "Leaving already? I'll see you to the door.",
    "log.dream": "She dreamed a little, smiling in her sleep.",
    "log.dream.sweet": "A sweet dream, smiling in her sleep.",
    "log.dream.hungry": "She dreamed of food \u2014 and drooled a little.",
    "log.dream.weather": "She dreamed of rain outside and slept deeper.",
    "log.dream.sad": "She stirred in her sleep and frowned a little.",
    "log.dream.talk": "She mumbled something in her sleep and drifted off again.",
    "log.dream.work": "She was fixing code even in her dream.",
    "say.sleepTalk": "Mmh\u2026 five more minutes\u2026",
    "say.sleepDreamWork": "(dreaming) that function\u2026 not fixed yet\u2026",
    "say.sleepDreamWork2": "(dreaming) wait\u2026 one more run\u2026",
    "say.mealHurry": "Almost done, coming!",
    "log.alarm": "The alarm rang \u2014 she rubbed her eyes and got up.",
    "log.alarm.snooze": "She rolled over, hit the alarm, and slept on.",
    "log.wake": "It woke up and stretched.",
    "log.pat": "You patted its head.",
    "log.deskLampOn": "Desk lamp on.",
    "log.deskLampOff": "Desk lamp off.",
    "log.bedLampOn": "Bedside lamp on.",
    "log.bedLampOff": "Bedside lamp off.",
    "log.curtainOpen": "The curtain opened.",
    "log.curtainClose": "The curtain closed.",
    "activity.title": "Sessions",
    "activity.busy": "{count} running",
    "activity.idle": "idle",
    "activity.hintBusy": "{name} sat down at the desk to work alongside you.",
    "activity.hintIdle": "No session is running.",
    "activity.tools": "Tools",
    "activity.messages": "Messages",
    "activity.errors": "Errors",
    "activity.recent": "Recent",
    "activity.kind.session-start": "session started",
    "activity.kind.session-end": "session ended",
    "activity.kind.running": "started running",
    "activity.kind.idle": "went idle",
    "activity.kind.tool": "tool call",
    "activity.kind.message": "new message",
    "activity.kind.error": "error",
    "activity.kind.subagent": "subagent",
    "activity.kind.workflow": "workflow",
    "log.sessionStart": "You started working; {name} sat down at the desk too.",
    "log.sessionEnd": "{user}'s work is done \u2014 {name} stretched.",
    "log.sessionError": "Something went wrong; {name} looks worried.",
    "activity.noteTitle": "Say something to her",
    "activity.notePlaceholder": "A few words for her\u2026",
    "activity.noteSend": "Hand it over",
    "activity.notePreview": "Only in the room",
    "activity.noteInject": "Will be sent into the session",
    "activity.notePending": "{count} pending",
    "activity.noteTarget": "Delivered to session {target}",
    "activity.noteNoTarget": "No session is running; the note waits for her",
    "log.noteQueued": "You handed {name} a note.",
    "log.noteReply": "{name} replied: {text}",
    "log.noteDelivered": "Your note was sent into the session.",
    "log.agentReply": "A reply came back \u2014 {name} reads it aloud: {text}",
    "activity.noteSent": "Sent to session",
    "log.offline": "You were away for {span}; it kept living.",
    "log.move": "It came over to you.",
    "log.bench_rest": "It rested on the garden bench.",
    "log.sit": "It spaced out on the sofa.",
    "log.watch_tv": "It curled up watching TV.",
    "log.cook": "It busied around the kitchen.",
    "log.eat": "It had something to eat.",
    "log.doze": "It dozed off at the desk.",
    "log.sofa_play": "It played on the sofa.",
    "log.stretch": "It stretched.",
    "log.idle": "It stared out of the window.",
    "log.fallback": "It {label}.",
    "log.unknown": "Something happened.",
    "span.minutes": "{minutes} min",
    "span.hours": "{hours} h",
    "span.hoursMinutes": "{hours} h {minutes} min",
    "season.spring": "spring",
    "season.summer": "summer",
    "season.autumn": "autumn",
    "season.winter": "winter",
    "period.deepNight": "late night",
    "period.dawn": "dawn",
    "period.morning": "morning",
    "period.noon": "noon",
    "period.afternoon": "afternoon",
    "period.evening": "evening",
    "period.night": "night",
    "behavior.idle": "drifting in the room",
    "behavior.idle_garden": "drifting in the room",
    "behavior.idle_living": "drifting in the room",
    "behavior.idle_bedroom": "drifting in the room",
    "behavior.read": "reading",
    "behavior.read_living": "reading",
    "behavior.read_bedroom": "reading",
    "behavior.work": "typing away",
    "behavior.work_living": "typing away",
    "behavior.work_bedroom": "typing away",
    "behavior.window": "looking outside",
    "behavior.window_living": "looking outside",
    "behavior.window_bedroom": "looking outside",
    "behavior.play": "playing with the whale plush",
    "behavior.play_garden": "playing with the whale plush",
    "behavior.play_living": "playing with the whale plush",
    "behavior.play_bedroom": "playing with the whale plush",
    "behavior.stretch": "stretching",
    "behavior.stretch_garden": "stretching",
    "behavior.stretch_living": "stretching",
    "behavior.stretch_bedroom": "stretching",
    "behavior.snack": "hunting for snacks",
    "behavior.nap": "napping",
    "behavior.nap_living": "napping",
    "behavior.nap_bedroom": "napping",
    "behavior.sleep": "sleeping",
    "behavior.sleep_living": "sleeping",
    "behavior.sleep_bedroom": "sleeping",
    "flavor.idle": "Doing nothing, listening to the room.",
    "flavor.idle_bedroom": "Doing nothing, listening to the room.",
    "flavor.idle_living": "Doing nothing, listening to the room.",
    "flavor.idle_garden": "Doing nothing, listening to the room.",
    "flavor.read": "The page does not matter; reading slowly does.",
    "flavor.work": "Soft keystrokes, with pauses to think.",
    "flavor.window": "The light outside changes color slowly.",
    "flavor.play": "Tossing the plush up, catching it again.",
    "flavor.stretch": "Arms overhead, tail flicking.",
    "flavor.snack": "Snacks go to a second stomach, allegedly.",
    "flavor.nap": "Just closing the eyes for a bit.",
    "flavor.sleep": "Blanket up to the chin, breathing quietly.",
    "loading.title": "Lighting the room\u2026",
    "loading.hint": "Loading the character pack and your last save.",
    "error.title": "The room would not light up",
    "error.retry": "Try again",
    "saved.at": "Last saved {time}",
    "saved.never": "never saved"
  };
  var localeRef = { value: "zh" };
  function isZhLocale(locale) {
    return typeof locale === "string" ? /^zh/i.test(locale) : true;
  }
  function readLocaleId(snapshot) {
    if (!snapshot) return "zh";
    if (typeof snapshot === "string") return snapshot;
    const id = snapshot.id || snapshot.locale || snapshot.language || snapshot.current;
    return typeof id === "string" ? id : "zh";
  }
  function makeTranslate(locale) {
    const dict = isZhLocale(locale) ? ZH : EN;
    const fallback = ZH;
    return (key, params) => {
      let template = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback[key];
      if (typeof template !== "string") template = key;
      if (!params) return template;
      return template.replace(/\{(\w+)\}/g, (match, name) => Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match);
    };
  }

  // src/styles.js
  var styles_exports = {};
  __export(styles_exports, {
    CSS: () => CSS
  });
  var CSS = `
/* \u7A7A\u767D\u52A8\u4F5C\u65F6\u8FDE\u5F71\u5B50\u4E00\u8D77\u9690\u85CF\uFF08\u79CB\u5343\u7531\u5408\u6210\u56FE\u4EE3\u66FF\u89D2\u8272\uFF09 */
.fh-shadow-hidden { display: none; }
.fh-panel {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
.fh-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 22px 26px 34px;
  box-sizing: border-box;
}
.fh-inner {
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.fh-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}
.fh-title {
  margin: 0;
  font-size: 21px;
  line-height: 30px;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.fh-sub {
  margin: 4px 0 0;
  font-size: 12.5px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}
.fh-head-side {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;
}
.fh-head-chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.fh-chip {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 1;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
  white-space: nowrap;
}
.fh-ghost-button {
  height: 30px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease, transform 140ms ease;
}
.fh-ghost-button:hover {
  background: var(--dsw-alias-bg-layer-2);
}
.fh-ghost-button:active {
  transform: scale(0.96);
}
.fh-ghost-button:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
  outline-offset: 2px;
}
.fh-primary-button {
  height: 32px;
  padding: 0 16px;
  border-radius: 999px;
  border: none;
  background: var(--dsw-alias-brand-primary);
  color: #fff;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: transform 140ms ease, opacity 140ms ease;
}
.fh-primary-button:active {
  transform: scale(0.96);
}
.fh-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(300px, 0.95fr);
  gap: 18px;
  align-items: start;
}
@container (max-width: 900px) {
  .fh-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 900px) {
  .fh-grid {
    grid-template-columns: 1fr;
  }
}
.fh-room-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}
.fh-stage {
  contain: paint;
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  background: #191325;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.05),
    0 18px 42px rgba(0, 0, 0, 0.24),
    0 2px 6px rgba(0, 0, 0, 0.14);
  isolation: isolate;
}
.fh-scene {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  isolation: isolate;
}

/* ---- \u5168\u5C40\u6C1B\u56F4\u5149\u7EBF ----
 * \u989C\u8272\u6309\u65F6\u95F4\u6BB5\u5199\u5728 CSS \u91CC\uFF0C\u6D53\u5EA6\u7531\u65F6\u949F\u7B97\u51FA\u6765\u7684 --fh-ambient-alpha \u63A7\u5236\uFF1B
 * \u60F3\u6362\u8272\u8C03\u53EA\u6539\u8FD9\u51E0\u884C\uFF0C\u4E0D\u7528\u78B0\u6E32\u67D3\u4EE3\u7801\u3002
 * \u591C\u91CC\u7528\u6696\u68D5\u538B\u6697\uFF08\u4E0D\u662F\u53D1\u84DD\uFF09\uFF0C\u5899\u9762\u624D\u4F1A\u50CF\u88AB\u706F\u5149\u7167\u7740\u3002
 */
.fh-stage[data-period="morning"],
.fh-stage[data-period="noon"],
.fh-stage[data-period="afternoon"] { --fh-ambient-tint: #3a3050; }
.fh-stage[data-period="dawn"],
.fh-stage[data-period="evening"] { --fh-ambient-tint: #4d3040; }
.fh-stage[data-period="night"] { --fh-ambient-tint: #2c1f2b; }
.fh-stage[data-period="deepNight"] { --fh-ambient-tint: #1d1522; }
/* \u5F00\u7740\u623F\u95F4\u706F\u65F6\u6574\u4F53\u66F4\u6696\uFF08\u6D53\u5EA6\u5DF2\u7ECF\u5728 JS \u91CC\u8C03\u4F4E\u4E86\uFF09 */
.fh-stage[data-room-light="on"][data-period="night"],
.fh-stage[data-room-light="on"][data-period="deepNight"] {
  --fh-ambient-tint: #6a4a3e;
}

/* \u592A\u9633\u661F\u8292\uFF1A\u4F4E\u901F\u65CB\u8F6C\uFF08\u771F\u5B9E\u955C\u5934\u91CC\u7684\u5149\u8292\u4E5F\u5728\u52A8\uFF09 */
/* \u592A\u9633\u7729\u5149\u8D34\u56FE\uFF1A\u6781\u6162\u81EA\u8F6C\uFF08\u661F\u8292\u5728\u52A8\uFF0C\u4F46\u4E0D\u62A2\u6CE8\u610F\u529B\uFF09 */
.fh-garden-sun-flare {
  animation: fh-sun-spin 160s linear infinite;
  transform-box: view-box;
  will-change: transform;
}

.fh-garden-sun-rays {
  animation: fh-sun-spin 72s linear infinite;
  transform-box: view-box;
  transform-origin: center;
}
@keyframes fh-sun-spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

.fh-ambient {
  fill: var(--fh-ambient-tint, #2c1f2b);
  opacity: var(--fh-ambient-alpha, 0);
  mix-blend-mode: multiply;
  pointer-events: none;
  transition: opacity 2s linear;
}
/* \u6697\u89D2\uFF1A\u4E2D\u95F4\u900F\u3001\u56DB\u5468\u538B\u6697\uFF0C\u8DDF\u73AF\u5883\u5149\u540C\u6D53\uFF0C\u767D\u5929\u51E0\u4E4E\u770B\u4E0D\u89C1 */
.fh-stage::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  background: radial-gradient(
    ellipse at 50% 44%,
    rgba(20, 12, 22, 0) 52%,
    rgba(20, 12, 22, calc(var(--fh-ambient-alpha, 0) * 0.9)) 100%
  );
}
/* \u5149\u6E90\u5C42\uFF1A\u53E0\u52A0\u53D1\u5149\uFF0C\u591C\u91CC\u4E0D\u4F1A\u88AB\u73AF\u5883\u5149\u538B\u6697 */
.fh-lights {
  mix-blend-mode: screen;
  pointer-events: none;
}
.fh-character {
  /* \u951A\u70B9\u4E4B\u95F4\u662F\u300C\u6DE1\u51FA \u2192 \u6362\u4F4D\u7F6E \u2192 \u6DE1\u5165\u300D\uFF1A\u53EA\u8FC7\u6E21\u900F\u660E\u5EA6\uFF0C\u4F4D\u7F6E\u662F\u77AC\u5207 */
  transition: opacity 420ms ease-in;
  pointer-events: none;
}
.fh-character[data-fade="in"] {
  transition: opacity 520ms ease-out;
}
/* \u6DE1\u51FA\u65F6\u53EA\u300C\u7F29\u300D\uFF0C\u4E0D\u4E0B\u538B\u2014\u2014\u539F\u70B9\u5728\u811A\u5E95\uFF0C\u6240\u4EE5\u662F\u539F\u5730\u53D8\u77EE\uFF0C\u6CA1\u6709\u4F4D\u79FB */
.fh-character-body {
  transition: transform 460ms cubic-bezier(0.4, 0, 0.6, 1);
  transform-origin: 50% 100%;
}
.fh-character[data-fade="out"] .fh-character-body {
  transform: scale(0.9);
}
.fh-stage[data-room-light="off"] .fh-character[data-period="night"],
.fh-stage[data-room-light="off"] .fh-character[data-period="deepNight"] {
  filter: brightness(0.86) saturate(0.95);
}
/* \u70B9\u4E92\u52A8\u7269\u65F6\u671D\u90A3\u8FB9\u504F\u4E00\u4E0B\u5934 */
.fh-character-peek[data-dir="1"] {
  animation: fh-peek-right 1.15s ease;
  transform-origin: 50% 100%;
}
.fh-character-peek[data-dir="-1"] {
  animation: fh-peek-left 1.15s ease;
  transform-origin: 50% 100%;
}
@keyframes fh-peek-right {
  0%, 100% { transform: translateX(0) rotate(0deg); }
  25% { transform: translateX(7px) rotate(3deg); }
  55% { transform: translateX(3px) rotate(1.2deg); }
}
@keyframes fh-peek-left {
  0%, 100% { transform: translateX(0) rotate(0deg); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  55% { transform: translateX(-3px) rotate(-1.2deg); }
}

/* \u9009\u4E2D\u6846\u53F3\u4E0B\u89D2\u7684\u7F29\u653E\u624B\u67C4\u3002
   \u6CE8\u610F\uFF1ASVG \u5143\u7D20\u7684 transform-origin \u9ED8\u8BA4\u662F\u6574\u4E2A\u753B\u5E03\u7684 (0,0)\uFF0C\u4E0D\u662F\u5143\u7D20\u4E2D\u5FC3\uFF0C
   \u6240\u4EE5 hover \u65F6\u505A scale \u4F1A\u628A\u65B9\u5757\u300C\u7529\u300D\u5230\u522B\u5904 \u2192 \u6307\u9488\u79BB\u5F00\u5143\u7D20 \u2192 hover \u5931\u6548 \u2192 \u56DE\u6765\uFF0C
   \u9020\u6210\u624B\u578B\u548C\u7BAD\u5934\u75AF\u72C2\u95EA\u70C1\u3002\u8FD9\u91CC\u53EA\u6539\u989C\u8272\uFF0C\u4E0D\u6539\u51E0\u4F55\u3002 */
.fh-resize-handle {
  pointer-events: all;
}
.fh-resize-handle:hover {
  fill: #ffa254;
  stroke: #fff7ef;
}

/* \u7F16\u8F91\u6A21\u5F0F\u4E0B\u6240\u6709\u5BB6\u5177\u90FD\u80FD\u6293\u53D6\u62D6\u52A8 */
.fh-stage[data-edit="on"] .fh-prop {
  cursor: grab;
}
.fh-stage[data-edit="on"] .fh-prop:active {
  cursor: grabbing;
}
.fh-sprite-breathe {
  /* \u547C\u5438\u4E0D\u518D\u7528 CSS \u52A8\u753B\uFF1A\u7F29\u653E\u4EA4\u7ED9\u89D2\u8272 sprite \u5185\u90E8\u7684 SVG animateTransform\uFF0C
     \u8FD9\u6837\u539F\u70B9\u56FA\u5B9A\u5728\u811A\u5E95\uFF0C\u53EA\u6709\u5934\u9876\u8D77\u4F0F\uFF0C\u4E0D\u4F1A\u6574\u4F53\u4E0A\u4E0B\u98D8\u3002 */
}
@media (prefers-reduced-motion: reduce) {
  .fh-sprite-breathe { animation: none; }
  .fh-character { transition: none; }
}
.fh-character-moving .fh-sprite-breathe {
  animation: none;
}
.fh-lamp-img {
  transition: opacity 200ms ease;
}
.fh-prop {
  cursor: pointer;
}
.fh-prop .fh-prop-hit {
  display: none;
}
/* \u5BB6\u5177\u4E0D\u753B\u7126\u70B9\u63CF\u8FB9\uFF1A\u7F16\u8F91\u6A21\u5F0F\u7684\u9009\u4E2D\u53CD\u9988\u7531 SelectedBox\uFF08\u865A\u7EBF\u6846\uFF09\u8D1F\u8D23 */
.fh-prop:focus-visible,
.fh-stage svg :focus,
.fh-stage svg :focus-visible {
  outline: none;
}
.fh-prop:focus-visible polygon,
.fh-prop:focus-visible rect,
.fh-prop:focus-visible ellipse {
  stroke-width: inherit;
}
.fh-prop:hover polygon,
.fh-prop:hover ellipse {
  filter: brightness(1.08);
}
.fh-zzz {
  opacity: 0.85;
  animation: fh-float 3.2s ease-in-out infinite;
}
@keyframes fh-float {
  0%, 100% { transform: translateY(0); opacity: 0.5; }
  50% { transform: translateY(-6px); opacity: 0.95; }
}
.fh-room-badge {
  position: absolute;
  z-index: 2;
  top: 14px;
  left: 16px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 8px 12px;
  border-radius: 12px;
  background: rgba(255, 252, 245, 0.94);
  border: 1px solid rgba(120, 92, 62, 0.16);
  pointer-events: none;
  max-width: 55%;
}
.fh-room-name {
  font-size: 12.5px;
  font-weight: 600;
  color: #3f3428;
  letter-spacing: 0.01em;
}
.fh-room-meta {
  font-size: 11.5px;
  color: rgba(63, 52, 40, 0.66);
  font-variant-numeric: tabular-nums;
}
.fh-room-actions {
  position: absolute;
  z-index: 2;
  top: 14px;
  right: 14px;
  display: flex;
  gap: 6px;
}
.fh-room-action {
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(120, 92, 62, 0.18);
  background: rgba(255, 252, 245, 0.94);
  color: #4a3b2c;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color 140ms ease, transform 140ms ease;
}
.fh-room-action:hover {
  background: rgba(255, 255, 252, 0.95);
}
.fh-room-action:active {
  transform: scale(0.96);
}
.fh-room-action:focus-visible {
  outline: 2px solid #ffd9a3;
  outline-offset: 2px;
}
.fh-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.fh-toggle {
  height: 30px;
  padding: 0 13px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease, transform 140ms ease;
  font-variant-numeric: tabular-nums;
}
.fh-toggle:hover {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.fh-toggle.is-on {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: inset 0 0 0 1px var(--dsw-alias-brand-primary);
}
.fh-toggle:active {
  transform: scale(0.96);
}
.fh-toggle:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
  outline-offset: 2px;
}
.fh-hint {
  margin: 0;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.fh-toggle:disabled {
  opacity: 0.4;
  cursor: default;
  pointer-events: none;
}
.fh-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px dashed var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
}
.fh-editor-main {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.fh-editor-title {
  font-size: 12.5px;
  font-weight: 600;
}
.fh-editor-pick {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.fh-editor-select {
  font: inherit;
  font-size: 12px;
  padding: 3px 6px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.fh-editor-text {
  width: 100%;
  min-height: 150px;
  resize: vertical;
  font-family: var(--dsh-font-family-code, ui-monospace, monospace);
  font-size: 12px;
  line-height: 1.5;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.fh-editor-code {
  font-family: var(--dsh-font-family-code, ui-monospace, monospace);
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.fh-editor-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.fh-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 8px 12px;
}
.fh-field {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.fh-field-label {
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
}
.fh-field-body {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.fh-field-sep {
  opacity: 0.6;
  font-size: 12px;
}
.fh-field-unit {
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
}
.fh-input {
  width: 74px;
  font: inherit;
  font-size: 12px;
  padding: 4px 7px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.fh-input-text {
  width: 110px;
}
.fh-check {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.fh-mods {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
}
.fh-mod-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.fh-editor-hint {
  margin: 0;
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.85;
}
.fh-editor-status {
  margin: 0;
  font-size: 12px;
  color: var(--dsw-alias-brand-primary);
}
.fh-ghost-button.is-on {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: inset 0 0 0 1px var(--dsw-alias-brand-primary);
}
.fh-prop-selected {
  filter: brightness(1.06);
}
.fh-side {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}
.fh-card {
  border-radius: 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  padding: 14px 16px 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.fh-card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.fh-muted {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}
.fh-nowline {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.fh-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent);
  flex: none;
}
.fh-dot-sleep {
  background: var(--dsw-alias-state-idle-primary);
  box-shadow: none;
}
.fh-flavor {
  margin: 0;
  font-size: 12.5px;
  line-height: 19px;
  color: var(--dsw-alias-label-secondary);
}
.fh-progress {
  height: 3px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
  overflow: hidden;
}
.fh-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--dsw-alias-brand-primary);
  opacity: 0.55;
  transition: width 900ms ease;
}
.fh-meter {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.fh-meter-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.fh-meter-value {
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-primary);
}
.fh-meter-icon {
  margin-right: 5px;
  font-size: 12px;
}
.fh-card-icon {
  margin-right: 6px;
  opacity: 0.9;
}
/* \u4E09\u6839\u6761\u5404\u81EA\u7684\u8272\u76F8\uFF1A\u7CBE\u529B\u9EC4\u3001\u9971\u8179\u6A59\u3001\u5FC3\u60C5\u84DD */
.fh-meter-kind-energy .fh-meter-fill {
  background: linear-gradient(90deg, #f0b429, #ffd76e);
}
.fh-meter-kind-satiety .fh-meter-fill {
  background: linear-gradient(90deg, #ef8f4a, #ffb37a);
}
.fh-meter-kind-mood .fh-meter-fill {
  background: linear-gradient(90deg, #4a8ef0, #7fb4ff);
}
/* \u4F4E\u4E8E\u9608\u503C\u65F6\u7EDF\u4E00\u5207\u6210\u8B66\u793A\u8272\uFF08\u4F18\u5148\u7EA7\u9AD8\u4E8E\u4E0A\u9762\u7684\u8272\u76F8\uFF09 */
.fh-meter-mid .fh-meter-fill {
  background: linear-gradient(90deg, #e0a02a, #f3c765);
}
.fh-meter-low .fh-meter-fill {
  background: linear-gradient(90deg, #d9534f, #ef8b7f);
}
.fh-meter-track {
  height: 8px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
  overflow: hidden;
}
.fh-meter-fill {
  height: 100%;
  background: var(--dsw-alias-accent-filled);
  border-radius: 999px;
  transition: width 0.3s ease;
  background: var(--dsw-alias-brand-primary);
  transition: width 700ms ease;
}
.fh-meter-hint {
  margin: 0;
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.85;
}
.fh-log {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 300px;
  overflow: auto;
  padding-right: 4px;
}
.fh-log-row {
  display: flex;
  gap: 10px;
  font-size: 12.5px;
  line-height: 19px;
  align-items: baseline;
}
.fh-log-time {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
  font-size: 11.5px;
  opacity: 0.8;
}
.fh-log-text {
  color: var(--dsw-alias-label-primary);
}
.fh-empty {
  margin: 0;
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary);
}
.fh-foot {
  margin: 0;
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.8;
}
.fh-centered {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.fh-loading-card,
.fh-error-card {
  width: min(360px, 100%);
  border-radius: 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}
.fh-loading-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary);
  animation: fh-pulse 1.6s ease-in-out infinite;
}
@keyframes fh-pulse {
  0%, 100% { opacity: 0.35; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1); }
}
.fh-loading-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}
.fh-loading-hint {
  margin: 0;
  font-size: 12.5px;
  line-height: 19px;
  color: var(--dsw-alias-label-secondary);
  word-break: break-word;
}
.fh-error-box {
  margin: 24px;
  padding: 18px 20px;
  border-radius: 14px;
  background: #fff6ec;
  border: 1px solid #e8c9a8;
  color: #6b4b32;
}
.fh-error-box p {
  margin: 8px 0 14px;
  font-size: 13px;
  line-height: 1.5;
  word-break: break-word;
}

.fh-paths {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 6px;
}
.fh-path {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px solid #e2cdb4;
  background: #fffaf3;
  color: #6b4b32;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.fh-path:hover {
  background: #fff;
  border-color: #d9b98f;
}
.fh-path-label {
  flex: 0 0 auto;
  font-size: 12px;
  opacity: 0.75;
}
.fh-path code {
  flex: 1 1 auto;
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  opacity: 0.85;
}

.fh-chip-action {
  cursor: pointer;
  border: 1px dashed #d9b98f;
  background: #fff6ec;
  color: #7a5636;
  font: inherit;
  font-size: 12px;
  padding: 3px 9px;
  border-radius: 999px;
}
.fh-chip-action:hover {
  background: #fff;
  border-style: solid;
}

.fh-mini {
  padding: 2px 7px;
  border-radius: 8px;
  border: 1px solid #e2cdb4;
  background: #fffaf3;
  color: #6b4b32;
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.fh-mini:hover {
  background: #fff;
  border-color: #d9b98f;
}

/* \u914D\u7F6E\u6587\u4EF6\u5217\u8868\uFF1A\u540D\u5B57 + \u8DEF\u5F84 + \u6253\u5F00/\u5B9A\u4F4D */
.fh-open-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fh-open-row {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) auto auto;
  gap: 8px;
  align-items: center;
  padding: 4px 6px;
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.03));
}
.fh-open-name {
  font-size: 12px;
  color: var(--dsw-alias-text-secondary);
  white-space: nowrap;
}
.fh-open-path {
  font-size: 11px;
  color: var(--dsw-alias-text-tertiary, #8a8a8a);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fh-open-row .fh-toggle {
  padding: 2px 10px;
  font-size: 11.5px;
}

/* \u4F1A\u8BDD\u5361\uFF1ADSH \u771F\u5B9E\u4F1A\u8BDD\u7684\u6D3B\u52A8 */
.fh-activity-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-border-l1, #d8d2c6);
  margin-left: auto;
}
.fh-activity-dot.is-on {
  background: #57c07a;
  box-shadow: 0 0 0 3px rgba(87, 192, 122, 0.18);
  animation: fh-pulse 1.8s ease-in-out infinite;
}
.fh-activity-stats {
  display: flex;
  gap: 14px;
  font-size: 12px;
  color: var(--dsw-alias-text-secondary);
}
.fh-activity-stats b {
  margin-left: 5px;
  font-weight: 600;
  color: var(--dsw-alias-text-primary, #2b2b2b);
}
.fh-activity-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  font-size: 11.5px;
  color: var(--dsw-alias-text-secondary);
}
.fh-activity-list li {
  display: flex;
  gap: 8px;
  align-items: baseline;
}
.fh-activity-time {
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-text-tertiary, #8a8a8a);
}

/* \u4FBF\u6761\u8F93\u5165\uFF1A\u8DDF\u5979\u8BF4\u4E00\u53E5\u8BDD */
.fh-note {
  display: flex;
  gap: 6px;
  margin-top: 8px;
}
.fh-note-input {
  flex: 1;
  min-width: 0;
}
.fh-note-send {
  flex: none;
}
.fh-note-hint {
  margin: 5px 0 0;
  font-size: 11px;
  color: var(--dsw-alias-text-tertiary, #8a8a8a);
}

/* \u8BBE\u7F6E\u5E95\u90E8\u7684\u7248\u672C\u4FE1\u606F\uFF1A\u5224\u65AD Host \u91CD\u542F\u4E86\u6CA1\u3001\u754C\u9762\u5237\u65B0\u4E86\u6CA1 */
.fh-build-info {
  margin: 10px 0 0;
  font-size: 11px;
  color: var(--dsw-alias-text-tertiary, #9a9a9a);
  font-variant-numeric: tabular-nums;
}

/* \u4F1A\u8BDD\u5361\u91CC\u5408\u5E76\u540E\u7684\u6B21\u6570\uFF08\u8C03\u7528\u5DE5\u5177 \xD73\uFF09 */
.fh-activity-count {
  margin-left: 4px;
  padding: 0 5px;
  border-radius: 999px;
  background: rgba(150, 150, 150, 0.16);
  font-size: 11px;
  color: var(--dsw-alias-text-secondary, #7a7a7a);
  font-variant-numeric: tabular-nums;
}

/* \u95E8\uFF1A\u53EF\u70B9\u51FB\u7684\u51FA\u95E8\u5165\u53E3\uFF08\u7D20\u6750\u662F\u7CBE\u7075\uFF0C\u60AC\u505C\u65F6\u6574\u4F53\u4EAE\u4E00\u70B9\uFF09 */
.fh-prop-door { cursor: pointer; }
.fh-prop-door image { transition: filter 160ms ease; }
.fh-prop-door:hover image { filter: brightness(1.07) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.18)); }
/* \u8DEF\u5F84\u672C\u8EAB\u5C31\u662F\u590D\u5236\u6309\u94AE\uFF1A\u4E0D\u989D\u5916\u5360\u4E00\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u628A\u5E03\u5C40\u6491\u6362\u884C */
.fh-open-copy {
  appearance: none;
  border: 0;
  background: transparent;
  padding: 2px 4px;
  margin: 0;
  min-width: 0;
  width: 100%;
  text-align: left;
  font-family: inherit;
  font-size: 11px;
  border-radius: 6px;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fh-open-copy:hover {
  background: var(--dsw-alias-bg-hover, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-text-secondary);
}
/* \u8DEF\u5F84 + \u590D\u5236\u56FE\u6807\uFF1A\u653E\u5728\u540C\u4E00\u683C\u91CC\uFF0C\u53F3\u4FA7\u6309\u94AE\u6570\u91CF\u4E0D\u53D8\uFF0C\u884C\u4E0D\u4F1A\u88AB\u6491\u6362\u884C */
.fh-open-pathwrap {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.fh-open-pathwrap .fh-open-path {
  flex: 1 1 auto;
  min-width: 0;
}
.fh-open-copyicon {
  flex: 0 0 auto;
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-text-tertiary, #8a8a8a);
  font-size: 12px;
  line-height: 1;
  padding: 3px 5px;
  border-radius: 6px;
  cursor: pointer;
}
.fh-open-copyicon:hover {
  background: var(--dsw-alias-bg-hover, rgba(0, 0, 0, 0.05));
  border-color: var(--dsw-alias-border-subtle, rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-text-secondary);
}
/* ---- \u82B1\u56ED\u5929\u6C14\uFF1A\u96E8\u4E1D\u4E0B\u843D / \u96EA\u82B1\u98D8\u843D ----
 * \u53EA\u52A8\u4E00\u4E2A\u56FE\u5C42\uFF0C\u7C92\u5B50\u672C\u8EAB\u662F\u9759\u6001\u7684\uFF08\u56FE\u6848\u6BD4\u753B\u5E03\u9AD8\uFF0C\u5FAA\u73AF\u4E00\u6B21\u770B\u4E0D\u51FA\u63A5\u7F1D\uFF09\u3002
 * \u7CFB\u7EDF\u5F00\u4E86\u300C\u51CF\u5C11\u52A8\u6001\u6548\u679C\u300D\u5C31\u4E0D\u52A8\uFF0C\u5929\u6C14\u7167\u6837\u538B\u5728\u753B\u9762\u4E0A\u3002
 */
@keyframes fh-weather-fall {
  from { transform: translateY(-40px); }
  to { transform: translateY(0); }
}
.fh-weather-fall { animation: fh-weather-fall 1.1s linear infinite; }
.fh-weather-snow .fh-weather-fall { animation-duration: 7s; animation-timing-function: linear; }
.fh-weather-drizzle .fh-weather-fall { animation-duration: 1.6s; }
@media (prefers-reduced-motion: reduce) {
  .fh-weather-fall { animation: none; }
}
`;

  // src/model.js
  var model_exports = {};
  __export(model_exports, {
    ALARM_HOUR: () => ALARM_HOUR,
    ANIM_TAGS: () => ANIM_TAGS,
    BEHAVIORS: () => BEHAVIORS,
    BEHAVIOR_BY_ID: () => BEHAVIOR_BY_ID,
    DEFAULT_EVENTS: () => DEFAULT_EVENTS,
    DEFAULT_PROPS: () => DEFAULT_PROPS,
    EVENT_CARRY: () => EVENT_CARRY,
    FACTOR_VOCAB: () => FACTOR_VOCAB,
    HOME_MIGRATIONS: () => HOME_MIGRATIONS,
    LOG_DEDUPE_DEFAULT: () => LOG_DEDUPE_DEFAULT,
    LOG_DEDUPE_MS: () => LOG_DEDUPE_MS,
    LOG_WINDOWS: () => LOG_WINDOWS,
    NEW_MOON_AT: () => NEW_MOON_AT,
    OFFLINE_FAST_MS: () => OFFLINE_FAST_MS,
    OFFLINE_LOG_ALWAYS: () => OFFLINE_LOG_ALWAYS,
    OFFLINE_LOG_MIN_GAP_MS: () => OFFLINE_LOG_MIN_GAP_MS,
    SEASONS: () => SEASONS,
    SPOTS: () => SPOTS,
    SWING_PHASE_OFFSET: () => SWING_PHASE_OFFSET,
    SWING_SEAT_DELAY_MS: () => SWING_SEAT_DELAY_MS,
    SYNODIC_DAYS: () => SYNODIC_DAYS,
    WEATHER_IDS: () => WEATHER_IDS,
    WEATHER_TABLE: () => WEATHER_TABLE,
    WEEKDAYS_EN: () => WEEKDAYS_EN,
    WEEKDAYS_ZH: () => WEEKDAYS_ZH,
    WEIGHT_VOCAB: () => WEIGHT_VOCAB,
    activityRef: () => activityRef,
    activityWeightMul: () => activityWeightMul,
    alarmTargetHour: () => alarmTargetHour,
    applyEvents: () => applyEvents,
    behaviorByKey: () => behaviorByKey,
    behaviorKey: () => behaviorKey,
    behaviorKind: () => behaviorKind,
    behaviorWeight: () => behaviorWeight,
    blendIndoorTemp: () => blendIndoorTemp,
    buildAnimationView: () => buildAnimationView,
    clamp01: () => clamp01,
    clampCharacter: () => clampCharacter,
    clampNumber: () => clampNumber,
    compositePhaseTables: () => compositePhaseTables,
    createHome: () => createHome,
    currentWeather: () => currentWeather,
    daylight: () => daylight,
    defaultBehavior: () => defaultBehavior,
    enterBehavior: () => enterBehavior,
    eventIdMatches: () => eventIdMatches,
    fillText: () => fillText,
    findAnimation: () => findAnimation,
    finiteOr: () => finiteOr,
    frameIndexAt: () => frameIndexAt,
    hungerUrgeOf: () => hungerUrgeOf,
    indoorTemperature: () => indoorTemperature,
    isSleepingBehavior: () => isSleepingBehavior,
    legacyWeight: () => legacyWeight,
    matchReply: () => matchReply,
    mealSlotOf: () => mealSlotOf,
    migrateHome: () => migrateHome,
    moonLitPath: () => moonLitPath,
    moonPhase: () => moonPhase,
    moonPhaseKey: () => moonPhaseKey,
    normalizeActivity: () => normalizeActivity,
    normalizeEvent: () => normalizeEvent,
    normalizeHome: () => normalizeHome,
    normalizeReplies: () => normalizeReplies,
    normalizeRequest: () => normalizeRequest,
    normalizeSay: () => normalizeSay,
    outdoorComfortOf: () => outdoorComfortOf,
    outdoorTempOf: () => outdoorTempOf,
    pad2: () => pad2,
    periodOf: () => periodOf,
    pickBehavior: () => pickBehavior,
    pickDuration: () => pickDuration,
    pickSay: () => pickSay,
    pushLog: () => pushLog,
    refusalText: () => refusalText,
    replaceEvents: () => replaceEvents,
    requestAccepted: () => requestAccepted,
    runtimeState: () => runtimeState,
    seasonOf: () => seasonOf,
    setActivity: () => setActivity,
    sleepGate: () => sleepGate,
    sleepiness: () => sleepiness,
    stepHome: () => stepHome,
    swingPhaseOf: () => swingPhaseOf,
    swingState: () => swingState,
    timeSnapshot: () => timeSnapshot,
    weatherCodeToId: () => weatherCodeToId,
    weatherOf: () => weatherOf,
    weightFromData: () => weightFromData
  });
  var { PANEL_ID: PANEL_ID2, NS: NS2, ROUTE: ROUTE2, MODEL_VERSION: MODEL_VERSION2, LS_KEY: LS_KEY2, TICK_MS: TICK_MS2, SAVE_DEBOUNCE_MS: SAVE_DEBOUNCE_MS2, OFFLINE_MIN_GAP_MS: OFFLINE_MIN_GAP_MS2, OFFLINE_CAP_MS: OFFLINE_CAP_MS2, OFFLINE_STEP_MS: OFFLINE_STEP_MS2, MAX_LOG: MAX_LOG2, TIRED_ENERGY: TIRED_ENERGY2, SLEEP_ROOM: SLEEP_ROOM2, SESSION_FLAP_MS: SESSION_FLAP_MS2, WORK_NUDGE_MS: WORK_NUDGE_MS2, USER_PRIORITY_MS: USER_PRIORITY_MS2, NOTE_MARK: NOTE_MARK2 } = env_exports;
  var { ZH: ZH2, EN: EN2, localeRef: localeRef2, isZhLocale: isZhLocale2, readLocaleId: readLocaleId2, makeTranslate: makeTranslate2 } = locale_exports;
  function clampNumber(value, min, max, fallback) {
    const n = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }
  function clamp01(value) {
    return Math.min(1, Math.max(0, value));
  }
  function pad2(n) {
    return String(n).padStart(2, "0");
  }
  var SEASONS = ["spring", "summer", "autumn", "winter"];
  function seasonOf(date) {
    const month = date.getMonth();
    if (month >= 2 && month <= 4) return "spring";
    if (month >= 5 && month <= 7) return "summer";
    if (month >= 8 && month <= 10) return "autumn";
    return "winter";
  }
  function periodOf(hour) {
    if (hour < 5) return "deepNight";
    if (hour < 7) return "dawn";
    if (hour < 11) return "morning";
    if (hour < 13) return "noon";
    if (hour < 17) return "afternoon";
    if (hour < 20) return "evening";
    return "night";
  }
  var WEATHER_TABLE = {
    spring: [["clear", 5], ["overcast", 3], ["drizzle", 2], ["rain", 1]],
    summer: [["clear", 6], ["overcast", 2], ["drizzle", 1], ["rain", 1]],
    autumn: [["clear", 5], ["overcast", 3], ["drizzle", 1], ["rain", 1]],
    winter: [["clear", 4], ["overcast", 3], ["snow", 2], ["rain", 1]]
  };
  var WEATHER_IDS = ["clear", "overcast", "drizzle", "rain", "snow"];
  function weatherOf(nowMs, season) {
    const date = new Date(Number.isFinite(nowMs) ? nowMs : Date.now());
    const table = WEATHER_TABLE[season] || WEATHER_TABLE.spring;
    const start = new Date(date.getFullYear(), 0, 0);
    const dayIndex = Math.floor((date.getTime() - start.getTime()) / 864e5);
    const total = table.reduce((sum, entry) => sum + entry[1], 0);
    let pick = Math.abs(dayIndex * 31 + date.getFullYear() * 7) % total;
    for (const [id, weight] of table) {
      if (pick < weight) return id;
      pick -= weight;
    }
    return "clear";
  }
  function currentWeather(home) {
    const props = home && home.world && home.world.props || {};
    const code = Number(props.liveWeatherCode);
    const at = Number(props.liveWeatherAt);
    if (props.weatherEnabled === true && Number.isFinite(code) && Number.isFinite(at) && at > 0) {
      const snow = Number(props.liveSnow);
      if (Number.isFinite(snow) && snow > 0) return "snow";
      return weatherCodeToId(code);
    }
    return home && home.world && home.world.weather || "clear";
  }
  function weatherCodeToId(code) {
    const value = Number(code);
    if (!Number.isFinite(value)) return "clear";
    if (value === 0 || value === 1) return "clear";
    if (value === 2 || value === 3 || value === 45 || value === 48) return "overcast";
    if (value >= 51 && value <= 57) return "drizzle";
    if (value >= 61 && value <= 67 || value >= 80 && value <= 82) return "rain";
    if (value >= 71 && value <= 77 || value === 85 || value === 86) return "snow";
    if (value >= 95) return "rain";
    return "overcast";
  }
  function blendIndoorTemp(outdoor, season) {
    const base = indoorTemperature(season);
    if (outdoor === null || outdoor === void 0 || outdoor === "") return base;
    const value = Number(outdoor);
    if (!Number.isFinite(value)) return base;
    const mixed = base * 0.7 + value * 0.3;
    return Math.round(Math.min(30, Math.max(16, mixed)));
  }
  var SWING_PHASE_OFFSET = 0;
  var SWING_SEAT_DELAY_MS = 1100;
  var swingState = { frameIndex: -1 };
  var runtimeState = { offlineSettling: false };
  var OFFLINE_LOG_MIN_GAP_MS = 15 * 60 * 1e3;
  var OFFLINE_LOG_ALWAYS = /* @__PURE__ */ new Set([
    "sleep",
    "wake",
    "nap",
    "eat",
    "meal",
    "snack",
    "boot",
    "offline",
    "noteQueued",
    "noteReply",
    "noteDelivered",
    "agentReply",
    "sessionStart",
    "sessionEnd",
    "sessionError",
    "hungryWake"
  ]);
  var OFFLINE_FAST_MS = 60 * 60 * 1e3;
  var compositePhaseTables = /* @__PURE__ */ Object.create(null);
  swingState.phaseTable = ["front", "center", "back", "center"];
  swingState.frameDurations = [1e3, 1e3, 1e3, 1e3];
  function frameIndexAt(elapsedMs, durations) {
    const list = Array.isArray(durations) && durations.length > 0 ? durations : [1e3, 1e3, 1e3, 1e3];
    const total = list.reduce((sum, ms) => sum + (Number(ms) > 0 ? Number(ms) : 1e3), 0);
    let t = total > 0 ? (elapsedMs % total + total) % total : 0;
    for (let i = 0; i < list.length; i += 1) {
      const ms = Number(list[i]) > 0 ? Number(list[i]) : 1e3;
      if (t < ms) return i;
      t -= ms;
    }
    return list.length - 1;
  }
  function swingPhaseOf(home, nowMs) {
    const character = home && home.character;
    const cur = character ? behaviorByKey(character.behaviorId, home && home.world && home.world.map) : null;
    if (!character || !cur || cur.composite !== true) return "center";
    const since = Number(character.since);
    const now = Number.isFinite(nowMs) ? nowMs : Date.now();
    if (!Number.isFinite(since) || now < since) return "empty";
    const seatDelay = Number(cur.compositeDelayMs) > 0 ? Number(cur.compositeDelayMs) : SWING_SEAT_DELAY_MS;
    if (now - since < seatDelay) return "empty";
    const reg = compositePhaseTables[behaviorKey(cur)] || compositePhaseTables[cur.anim || cur.id] || null;
    const table = reg && reg.table && reg.table.length > 0 ? reg.table : swingState.phaseTable.length > 0 ? swingState.phaseTable : ["center", "front", "center", "back", "center"];
    const durations = reg && reg.durations && reg.durations.length > 0 ? reg.durations : swingState.frameDurations;
    const index = frameIndexAt(now - since, durations) + SWING_PHASE_OFFSET;
    const at = (index % table.length + table.length) % table.length;
    return table[at] || "center";
  }
  var SYNODIC_DAYS = 29.530588853;
  var NEW_MOON_AT = Date.UTC(2e3, 0, 6, 18, 14);
  function moonPhase(nowMs) {
    const ms = Number.isFinite(nowMs) ? nowMs : Date.now();
    const days = (ms - NEW_MOON_AT) / 864e5;
    let phase = days % SYNODIC_DAYS / SYNODIC_DAYS;
    if (phase < 0) phase += 1;
    const illumination = (1 - Math.cos(2 * Math.PI * phase)) / 2;
    return { phase, illumination, waxing: phase < 0.5 };
  }
  function moonPhaseKey(info) {
    const p = info && typeof info.phase === "number" ? info.phase : 0;
    const names = ["new", "waxingCrescent", "firstQuarter", "waxingGibbous", "full", "waningGibbous", "lastQuarter", "waningCrescent"];
    return names[Math.round(p * 8) % 8];
  }
  function moonLitPath(cx, cy, r, info) {
    const N = 48;
    const a = r * Math.abs(Math.cos(2 * Math.PI * info.phase));
    const side = info.waxing ? 1 : -1;
    const bulge = info.illumination < 0.5 ? 1 : -1;
    const points4 = [];
    for (let i = 0; i <= N; i += 1) {
      const t = -Math.PI / 2 + Math.PI * i / N;
      points4.push([cx + side * r * Math.cos(t), cy + r * Math.sin(t)]);
    }
    for (let i = N; i >= 0; i -= 1) {
      const t = -Math.PI / 2 + Math.PI * i / N;
      const dy = Math.sin(t);
      points4.push([cx + side * bulge * a * Math.sqrt(Math.max(0, 1 - dy * dy)), cy + r * dy]);
    }
    return `M${points4.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L")}Z`;
  }
  function daylight(hour) {
    const x = (hour - 6) / 12;
    if (x <= 0 || x >= 1) return 0;
    return Math.sin(Math.PI * x);
  }
  function sleepiness(hour) {
    const h = (hour % 24 + 24) % 24;
    if (h < 5) return 1;
    if (h < 7) return 0.55 - (h - 5) * 0.15;
    if (h < 21) return 0.08;
    if (h < 23) return 0.35 + (h - 21) * 0.2;
    return 0.95;
  }
  var WEEKDAYS_ZH = ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"];
  var WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function timeSnapshot(date, locale) {
    const zh = isZhLocale2(locale);
    const hour = date.getHours();
    const minute = date.getMinutes();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return {
      season: seasonOf(date),
      period: periodOf(hour),
      mealSlot: mealSlotOf(hour),
      hour,
      minute,
      clock: `${pad2(hour)}:${pad2(minute)}`,
      dateText: zh ? `${month} \u6708 ${day} \u65E5 \xB7 \u5468${WEEKDAYS_ZH[date.getDay()]}` : `${month}/${day} \xB7 ${WEEKDAYS_EN[date.getDay()]}`,
      daylight: daylight(hour + minute / 60),
      // 月相：满月 > 0.9，用来压住「睡不着」这类权重
      // 用传入的时间算月相（以前用 Date.now()，导致同一时刻的测试/回放结果随真实日期变化）
      moon: moonPhase(date.getTime()).illumination,
      weather: weatherOf(date.getTime(), seasonOf(date)),
      sleepiness: sleepiness(hour + minute / 60)
    };
  }
  function indoorTemperature(season) {
    if (season === "summer") return 27;
    if (season === "winter") return 18;
    if (season === "spring") return 22;
    return 21;
  }
  var DEFAULT_EVENTS = [
    {
      id: "idle",
      spot: "center",
      anim: "idle",
      duration: [60, 140],
      log: null,
      onTick: { mood: 3e-3 }
    },
    {
      id: "read",
      spot: "bookshelf",
      anim: "read",
      duration: [180, 360],
      log: "read",
      cooldown: 240,
      onTick: { mood: 0.01, energy: -3e-3 }
    },
    {
      id: "work",
      spot: "desk",
      anim: "work",
      duration: [240, 480],
      log: "work",
      cooldown: 180,
      onTick: { mood: 2e-3, energy: -5e-3 }
    },
    {
      id: "window",
      spot: "window",
      anim: "idle",
      duration: [90, 180],
      log: "window",
      cooldown: 200,
      onTick: { mood: 0.012 }
    },
    {
      id: "play",
      spot: "rug",
      anim: "play",
      duration: [60, 120],
      log: "play",
      cooldown: 300,
      onTick: { mood: 0.035, energy: -0.02, satiety: -8e-3 }
    },
    {
      id: "stretch",
      spot: "center",
      anim: "stretch",
      duration: [14, 22],
      log: null,
      cooldown: 420,
      onTick: { mood: 0.02, energy: 0.3 }
    },
    {
      id: "snack",
      spot: "desk",
      anim: "idle",
      duration: [30, 50],
      log: "snack",
      cooldown: 600,
      onTick: { mood: 0.02, satiety: 0.9 }
    },
    {
      id: "nap",
      spot: "bed",
      anim: "sleep",
      duration: [900, 1500],
      log: "nap",
      cooldown: 900,
      onTick: { energy: 0.02, satiety: -1e-3 }
    },
    {
      id: "sleep",
      spot: "bed",
      anim: "sleep",
      duration: [3600, 5400],
      log: "sleep",
      cooldown: 0,
      onTick: { energy: 6e-3, satiety: -15e-4 }
    }
  ];
  var BEHAVIORS = [];
  var BEHAVIOR_BY_ID = /* @__PURE__ */ Object.create(null);
  function mealSlotOf(hour) {
    const h = Number(hour);
    if (!Number.isFinite(h)) return null;
    if (h >= 7 && h < 9) return "breakfast";
    if (h >= 11 && h < 13.5) return "lunch";
    if (h >= 17 && h < 19.5) return "dinner";
    return null;
  }
  var WEIGHT_VOCAB = {
    morning: (c, clock) => clock.hour > 6 && clock.hour < 10,
    workHours: (c, clock) => clock.hour > 8 && clock.hour < 22,
    evening: (c, clock) => clock.hour > 14 && clock.hour < 23,
    night: (c, clock) => clock.period === "night" || clock.period === "deepNight",
    fullMoon: (c, clock) => (clock.moon || 0) > 0.9 && (clock.period === "night" || clock.period === "deepNight"),
    daylight: (c, clock) => clock.daylight > 0.22,
    lampOn: (c, clock, props) => props.deskLamp === true,
    curtainClosed: (c, clock, props) => props.curtainOpen !== true,
    noLight: (c, clock, props) => !(props.deskLamp === true || clock.daylight > 0.3),
    hungry: (c) => c.satiety < 45,
    starving: (c) => c.satiety < 22,
    starvingHard: (c) => c.satiety < 15,
    breakfast: (c, clock) => mealSlotOf(clock.hour) === "breakfast",
    lunch: (c, clock) => mealSlotOf(clock.hour) === "lunch",
    dinner: (c, clock) => mealSlotOf(clock.hour) === "dinner",
    // 饭点：早 7~9、午 11~13:30、晚 17~19:30
    mealWindow: (c, clock) => {
      const h = clock.hour + (Number.isFinite(clock.minute) ? clock.minute / 60 : 0);
      return h >= 7 && h < 9 || h >= 11 && h < 13.5 || h >= 17 && h < 19.5;
    },
    // 非饭点 + 有点饿（饱腹 40~62）→ 适合吃零食，别硬等到饭点
    offMealPeckish: (c, clock) => {
      const h = clock.hour + (Number.isFinite(clock.minute) ? clock.minute / 60 : 0);
      const inWindow = h >= 7 && h < 9 || h >= 11 && h < 13.5 || h >= 17 && h < 19.5;
      return !inWindow && c.satiety >= 35 && c.satiety < 62;
    },
    // 饭点 + 七八分饱 → 也优先去吃（不用饿到很低）
    mealWindowPeckish: (c, clock) => {
      const h = clock.hour + (Number.isFinite(clock.minute) ? clock.minute / 60 : 0);
      const inWindow = h >= 7 && h < 9 || h >= 11 && h < 13.5 || h >= 17 && h < 19.5;
      return inWindow && c.satiety < 85;
    },
    moodLow: (c) => c.mood < 60,
    moodVeryLow: (c) => c.mood < 55,
    energyLow: (c) => c.energy < 55,
    energyUnder35: (c) => c.energy < 35,
    energyVeryLow: (c) => c.energy < 22,
    energyHigh: (c) => c.energy > 72,
    // ---- 室外活动：天气 + 温度 ----
    rainy: (c, clock) => clock.weather === "drizzle" || clock.weather === "rain",
    snowy: (c, clock) => clock.weather === "snow",
    cloudy: (c, clock) => clock.weather === "overcast",
    // 温度适宜且不下雨。晴天时「怕冷」放宽、「怕热」收紧：
    //   晴天：16~24° 算舒服，<6 或 >26 就不适合出门
    //   非晴天：18~26° 算舒服，<10 或 >30 才不适合
    outdoorNice: (c, clock, props) => {
      const temp = outdoorTempOf(props, clock);
      const wet = clock.weather === "drizzle" || clock.weather === "rain" || clock.weather === "snow";
      const sunny = clock.weather === "clear";
      const low = sunny ? 16 : 18;
      const high = sunny ? 24 : 26;
      return !wet && temp >= low && temp <= high;
    },
    // 太冷 / 太热 / 下雨（雪单独算：白天可玩雪，晚上太冷）
    outdoorPoor: (c, clock, props) => {
      const temp = outdoorTempOf(props, clock);
      const wet = clock.weather === "drizzle" || clock.weather === "rain";
      const sunny = clock.weather === "clear";
      const coldLimit = sunny ? 6 : 10;
      const hotLimit = sunny ? 26 : 30;
      return wet || temp < coldLimit || temp > hotLimit;
    },
    // 下雪的白天：可以出去玩雪
    snowDay: (c, clock) => clock.weather === "snow" && (clock.daylight || 0) > 0.25,
    // 下雪的夜晚：不适合出门
    snowNight: (c, clock) => clock.weather === "snow" && (clock.daylight || 0) <= 0.25
  };
  function outdoorTempOf(props, clock) {
    const live = props && props.weatherEnabled === true ? Number(props.liveWeatherTemp) : NaN;
    if (Number.isFinite(live)) return live;
    return Number.isFinite(clock && clock.temperature) ? Number(clock.temperature) : 20;
  }
  function outdoorComfortOf(character, clock, props) {
    const temp = outdoorTempOf(props, clock);
    const sunny = clock.weather === "clear";
    const center = sunny ? 20 : 22;
    let value = Math.pow(0.94, Math.abs(temp - center));
    const day = (clock.daylight || 0) > 0.25;
    const weatherMul = clock.weather === "clear" ? 1.15 : clock.weather === "overcast" ? 0.95 : clock.weather === "drizzle" ? 0.5 : clock.weather === "rain" ? 0.3 : clock.weather === "snow" ? day ? 0.85 : 0.45 : 1;
    value *= weatherMul;
    return Math.min(1.6, Math.max(0.12, value));
  }
  function hungerUrgeOf(character) {
    const satiety = Number(character && character.satiety);
    if (!Number.isFinite(satiety)) return 1;
    const lack = Math.max(0, (70 - satiety) / 70);
    return 1 + Math.pow(lack, 1.5) * 3;
  }
  var FACTOR_VOCAB = {
    outdoorComfort: outdoorComfortOf,
    hungerUrge: hungerUrgeOf
  };
  var SPOTS = {
    center: { fx: 5.2, fy: 9.4, scale: 1 },
    desk: { fx: 1.6, fy: 8, scale: 0.96 },
    window: { fx: 3.4, fy: 5, scale: 0.94 },
    bookshelf: { fx: 2.6, fy: 10.8, scale: 0.94 },
    bed: { fx: 4.4, fy: 8, scale: 0.98 },
    rug: { fx: 4.6, fy: 10.6, scale: 1 }
  };
  var DEFAULT_PROPS = {
    deskLamp: false,
    // 花园：冬天是否积雪（切换 garden-winter / garden-winter-nosnow 两张图）
    gardenSnow: true,
    // 花园茶座的小夜灯
    teaLamp: false,
    // 实时天气的附加量：云量 %、降雪 mm
    liveCloud: 0,
    liveSnow: 0,
    // 花园茶座的遮阳伞（true=打开）
    teaUmbrella: true,
    // 真实天气（Open-Meteo）：开关 + 位置 + 最近一次结果
    weatherEnabled: false,
    weatherPlace: "",
    weatherLat: 0,
    weatherLon: 0,
    liveWeatherTemp: null,
    liveWeatherCode: null,
    liveWeatherAt: 0,
    bedLamp: false,
    livingLamp: false,
    curtainOpen: true,
    // 双层窗帘：蓝帘在外、白纱在内，各自可以单独拉上
    curtainBlueClosed: false,
    curtainWhiteClosed: false,
    // 电视开着（点电视切换；看 TV 事件期间也算开着）
    tvOn: false,
    whaleOnBed: true
  };
  var ALARM_HOUR = { weekday: 7 };
  function alarmTargetHour(now) {
    const d = new Date(now);
    const day = d.getDay();
    return day === 0 || day === 6 ? null : ALARM_HOUR.weekday;
  }
  function behaviorKind(idOrDef) {
    const def = typeof idOrDef === "string" ? BEHAVIOR_BY_ID[idOrDef] : idOrDef;
    if (def && typeof def.base === "string" && def.base !== "") return def.base;
    const id = typeof idOrDef === "string" ? idOrDef : idOrDef && idOrDef.id || "";
    return String(id).replace(/_(bedroom|living|garden)$/, "");
  }
  function behaviorKey(def) {
    if (!def) return "";
    const room = def.room || def.map || "";
    return room ? `${room}:${def.id}` : String(def.id || "");
  }
  function behaviorByKey(key, room) {
    const k = String(key || "");
    if (BEHAVIOR_BY_ID[k]) return BEHAVIOR_BY_ID[k];
    if (room && BEHAVIOR_BY_ID[`${room}:${k}`]) return BEHAVIOR_BY_ID[`${room}:${k}`];
    return BEHAVIORS.find((b) => b.id === k) || null;
  }
  function defaultBehavior(room) {
    if (room) {
      const idle = BEHAVIORS.find((b) => b.base === "idle" && (b.room || b.map) === room);
      if (idle) return idle;
    }
    return BEHAVIOR_BY_ID.idle || BEHAVIORS.find((b) => b.base === "idle") || BEHAVIORS[0] || null;
  }
  function eventIdMatches(base, id) {
    return behaviorKind(id) === String(base || "");
  }
  function isSleepingBehavior(behavior) {
    const id = String(behavior && behavior.id || "");
    return eventIdMatches("sleep", id) || eventIdMatches("nap", id);
  }
  function normalizeEvent(raw) {
    if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || raw.id === "") return null;
    const duration = Array.isArray(raw.duration) ? raw.duration.map(Number) : [];
    const min = Number.isFinite(duration[0]) && duration[0] > 0 ? duration[0] : 60;
    const max = Number.isFinite(duration[1]) && duration[1] > min ? duration[1] : min;
    const tick = raw.onTick && typeof raw.onTick === "object" ? raw.onTick : raw.perSecond;
    const onTick = {};
    if (tick && typeof tick === "object") {
      for (const key of ["energy", "satiety", "mood"]) {
        const value = Number(tick[key]);
        if (Number.isFinite(value) && value !== 0) onTick[key] = value;
      }
    }
    return {
      ...raw,
      id: raw.id,
      kind: typeof raw.kind === "string" && raw.kind !== "" ? raw.kind : "autonomous",
      label: raw.label && typeof raw.label === "object" ? raw.label : null,
      spot: typeof raw.spot === "string" && SPOTS[raw.spot] ? raw.spot : "center",
      anim: typeof raw.anim === "string" && raw.anim !== "" ? raw.anim : "idle",
      duration: [min, max],
      log: typeof raw.log === "string" && raw.log !== "" ? raw.log : null,
      cooldown: Number.isFinite(Number(raw.cooldown)) ? Number(raw.cooldown) : 0,
      onTick,
      weight: raw.weight && typeof raw.weight === "object" ? raw.weight : null,
      request: normalizeRequest(raw.request),
      say: normalizeSay(raw.say)
    };
  }
  function normalizeSay(raw) {
    if (!raw || typeof raw !== "object") return null;
    const lines = Array.isArray(raw.lines) ? raw.lines.filter((line) => line && (typeof line === "string" || typeof line === "object")) : [];
    if (lines.length === 0) return null;
    const chance = Number(raw.chance);
    return { chance: Number.isFinite(chance) ? Math.max(0, Math.min(1, chance)) : 0.4, lines };
  }
  function pickSay(event, locale) {
    const say = event && event.say;
    if (!say || !Array.isArray(say.lines) || say.lines.length === 0) return "";
    const line = say.lines[Math.floor(Math.random() * say.lines.length)];
    if (typeof line === "string") return line;
    const zh = isZhLocale2(locale);
    if (zh) return typeof line.zh === "string" ? line.zh : "";
    return typeof line.en === "string" ? line.en : typeof line.zh === "string" ? line.zh : "";
  }
  function normalizeRequest(raw) {
    if (!raw || typeof raw !== "object") return null;
    const accept = Array.isArray(raw.accept) ? raw.accept.map((key) => String(key)).filter((key) => Object.prototype.hasOwnProperty.call(WEIGHT_VOCAB, key)) : [];
    const refuseRaw = raw.refuse && typeof raw.refuse === "object" ? raw.refuse : {};
    const lines = Array.isArray(refuseRaw.lines) ? refuseRaw.lines.filter((line) => line && (typeof line === "string" || typeof line === "object")) : [];
    return {
      accept,
      refuse: {
        lines,
        anim: typeof refuseRaw.anim === "string" && refuseRaw.anim !== "" ? refuseRaw.anim : null,
        mood: Number.isFinite(Number(refuseRaw.mood)) ? Number(refuseRaw.mood) : 0
      }
    };
  }
  function requestAccepted(event, character, clock, props) {
    const request = event && event.request;
    if (!request) return true;
    if (!Array.isArray(request.accept) || request.accept.length === 0) return true;
    return request.accept.some((key) => {
      const check = WEIGHT_VOCAB[key];
      return typeof check === "function" ? !!check(character, clock, props || {}) : false;
    });
  }
  function refusalText(event, locale) {
    const request = event && event.request;
    const lines = request && request.refuse && Array.isArray(request.refuse.lines) ? request.refuse.lines : [];
    if (lines.length === 0) return "";
    const zh = isZhLocale2(locale);
    const line = lines[Math.floor(Math.random() * lines.length)];
    if (typeof line === "string") return line;
    if (zh) return typeof line.zh === "string" ? line.zh : "";
    return typeof line.en === "string" ? line.en : typeof line.zh === "string" ? line.zh : "";
  }
  function replaceEvents(list, lookup) {
    BEHAVIORS.length = 0;
    for (const key of Object.keys(BEHAVIOR_BY_ID)) delete BEHAVIOR_BY_ID[key];
    for (const event of list) BEHAVIORS.push(event);
    for (const event of Array.isArray(lookup) && lookup.length > 0 ? lookup : list) {
      BEHAVIOR_BY_ID[behaviorKey(event)] = event;
      if (!event.room && !event.map) BEHAVIOR_BY_ID[event.id] = event;
    }
  }
  var EVENT_CARRY = /* @__PURE__ */ Object.create(null);
  function applyEvents(list) {
    const clean = (Array.isArray(list) ? list : []).map(normalizeEvent).filter(Boolean);
    for (const item of clean) EVENT_CARRY[behaviorKey(item)] = item;
    const fallback = DEFAULT_EVENTS.map(normalizeEvent).filter(Boolean);
    const merged = { ...EVENT_CARRY };
    for (const item of fallback) if (!merged[behaviorKey(item)]) merged[behaviorKey(item)] = item;
    replaceEvents(clean.length > 0 ? clean : fallback, Object.values(merged));
    return BEHAVIORS;
  }
  applyEvents(null);
  function legacyWeight(id, character, clock, props) {
    const hour = clock.hour + clock.minute / 60;
    const day = clock.daylight;
    const sleepy = clock.sleepiness;
    switch (id) {
      case "idle":
        return 0.75;
      case "read":
        return (hour > 14 && hour < 23 ? 1.45 : 0.75) * (character.mood < 60 ? 1.35 : 1) * (character.energy > 12 ? 1 : 0.2);
      case "work":
        return (hour > 8 && hour < 22 ? 1.1 : 0.35) * (props.deskLamp || day > 0.3 ? 1 : 0.6) * (character.energy > 20 ? 1 : 0.2);
      case "window":
        return (day > 0.22 ? 1.15 : 0.15) * (props.curtainOpen ? 1.25 : 0.25);
      case "play":
        return (character.mood < 55 ? 1.9 : 0.85) * (character.energy > 22 ? 1 : 0.12);
      case "stretch":
        return (hour > 6 && hour < 10 ? 1.4 : 0.45) * (character.energy < 72 ? 1 : 0.55);
      case "snack":
        return character.satiety < 45 ? 3.6 : 0.12;
      case "nap":
        return (character.energy < 55 ? 2.1 : 0.12) * (character.energy < 35 ? 2 : 1);
      case "sleep": {
        if (sleepy < 0.25 && character.energy > 30) return 0;
        if (sleepy >= 0.85) {
          const tired2 = character.energy < 55 ? 2.2 : 1;
          return 12 * tired2 * (character.energy >= 96 ? 0.55 : 1);
        }
        const tired = character.energy < 55 ? 1 + (55 - character.energy) / 55 * 3 : 1.1;
        return (0.15 + sleepy * 2.4) * tired;
      }
      default:
        return 0.2;
    }
  }
  function weightFromData(weight, character, clock, props) {
    let value = Number(weight.base);
    if (!Number.isFinite(value)) return null;
    const mods = Array.isArray(weight.mods) ? weight.mods : [];
    for (const mod of mods) {
      if (!mod || typeof mod.when !== "string") continue;
      if (typeof mod.factor === "string") {
        const factorFn = FACTOR_VOCAB[mod.factor];
        let factorValue = typeof factorFn === "function" ? Number(factorFn(character, clock, props)) : NaN;
        const gain = Number(mod.gain);
        if (Number.isFinite(factorValue) && Number.isFinite(gain) && gain > 0) factorValue = Math.pow(factorValue, gain);
        if (Number.isFinite(factorValue)) value *= factorValue;
        continue;
      }
      const check = WEIGHT_VOCAB[mod.when];
      if (!check || !check(character, clock, props)) continue;
      const mul = Number(mod.mul);
      if (Number.isFinite(mul)) value *= mul;
    }
    return value;
  }
  function normalizeReplies(raw) {
    if (!raw || typeof raw !== "object") return { rules: [], fallback: [] };
    const pickLines = (value) => Array.isArray(value) ? value.filter((line) => line && (typeof line === "string" || typeof line === "object")).map((line) => typeof line === "string" ? { zh: line, en: line } : line) : [];
    const rules = (Array.isArray(raw.rules) ? raw.rules : []).filter((rule) => rule && typeof rule === "object").map((rule) => ({
      contains: (Array.isArray(rule.contains) ? rule.contains : []).filter((word) => typeof word === "string" && word !== ""),
      behavior: typeof rule.behavior === "string" && rule.behavior !== "" ? rule.behavior : null,
      say: pickLines(rule.say)
    }));
    return { rules, fallback: pickLines(raw.fallback) };
  }
  function matchReply(doc, text, locale) {
    const source = doc && typeof doc === "object" ? doc : { rules: [], fallback: [] };
    const lower = typeof text === "string" ? text.toLowerCase() : "";
    const zh = isZhLocale2(locale);
    const lineOf = (line) => {
      if (!line) return "";
      if (typeof line === "string") return line;
      const picked = zh ? line.zh : line.en;
      return typeof picked === "string" && picked !== "" ? picked : typeof line.zh === "string" ? line.zh : "";
    };
    const choose = (lines) => {
      if (!Array.isArray(lines) || lines.length === 0) return "";
      return lineOf(lines[Math.floor(Math.random() * lines.length)]);
    };
    if (lower !== "") {
      for (const rule of Array.isArray(source.rules) ? source.rules : []) {
        if (!rule || !Array.isArray(rule.contains) || rule.contains.length === 0) continue;
        if (!rule.contains.some((word) => lower.includes(String(word).toLowerCase()))) continue;
        const text2 = choose(rule.say) || choose(source.fallback);
        return { text: text2, behavior: rule.behavior || null };
      }
    }
    return { text: choose(source.fallback), behavior: null };
  }
  var activityRef = { current: null };
  function normalizeActivity(raw) {
    if (!raw || typeof raw !== "object") return null;
    const counters = raw.counters && typeof raw.counters === "object" ? raw.counters : {};
    const pick = (key) => Number.isFinite(Number(counters[key])) ? Number(counters[key]) : 0;
    const recent = Array.isArray(raw.recent) ? raw.recent.filter((item) => item && typeof item === "object" && typeof item.kind === "string").slice(-8).map((item) => ({ at: Number(item.at) || 0, kind: item.kind, detail: typeof item.detail === "string" ? item.detail : "" })) : [];
    return {
      running: Number.isFinite(Number(raw.running)) ? Number(raw.running) : 0,
      sessions: Number.isFinite(Number(raw.sessions)) ? Number(raw.sessions) : 0,
      counters: { messages: pick("messages"), tools: pick("tools"), errors: pick("errors"), workflows: pick("workflows"), subagents: pick("subagents") },
      recent,
      at: Date.now(),
      idleMs: Number.isFinite(Number(raw.idleMs)) ? Number(raw.idleMs) : -1,
      // 小屋便条的状态（预览/注入模式、待递张数）
      notes: raw.notes && typeof raw.notes === "object" ? {
        mode: raw.notes.mode === "inject" ? "inject" : "preview",
        pending: Number(raw.notes.pending) || 0,
        injected: Number(raw.notes.injected) || 0,
        preview: Number(raw.notes.preview) || 0,
        canInject: raw.notes.canInject === true,
        target: typeof raw.notes.target === "string" ? raw.notes.target : "",
        targetId: typeof raw.notes.targetFull === "string" ? raw.notes.targetFull : "",
        targetFresh: raw.notes.targetFresh === true,
        pinned: typeof raw.notes.pinned === "string" ? raw.notes.pinned : "",
        lastReply: raw.notes.lastReply && typeof raw.notes.lastReply === "object" && typeof raw.notes.lastReply.text === "string" ? { at: Number(raw.notes.lastReply.at) || 0, text: raw.notes.lastReply.text.slice(0, 240) } : null,
        sessions: Array.isArray(raw.notes.sessions) ? raw.notes.sessions.filter((item) => item && typeof item.id === "string").slice(0, 12).map((item) => ({
          id: item.id,
          label: typeof item.label === "string" && item.label !== "" ? item.label : item.id.slice(0, 8),
          running: item.running === true
        })) : []
      } : null
    };
  }
  function setActivity(raw) {
    activityRef.current = raw === null ? null : normalizeActivity(raw);
    return activityRef.current;
  }
  function sleepGate(behavior, clock, character) {
    if (!behavior) return 1;
    if (!isSleepingBehavior(behavior)) return 1;
    const sleepy = Number(clock && clock.sleepiness) || 0;
    const energy = Number(character && character.energy) || 0;
    const hour = Number(clock && clock.hour) || 0;
    const isNight = hour >= 21 || hour < 6;
    if (eventIdMatches("sleep", behavior.id || "")) {
      if (isNight) return 1;
      if (energy <= 18) return 0.8;
      return 0.02;
    }
    if (isNight) return sleepy >= 0.6 ? 0.5 : 0.2;
    if (sleepy >= 0.35) return 1;
    if (energy <= 45) return 0.8;
    return 0.3;
  }
  function activityWeightMul(behaviorId) {
    const activity = activityRef.current;
    const running = activity && Number.isFinite(activity.running) ? activity.running : 0;
    if (running <= 0) return 1;
    if (eventIdMatches("work", behaviorId || "")) return 1.8 + Math.min(3, running) * 0.9;
    if (eventIdMatches("read", behaviorId || "")) return 1.35;
    if (eventIdMatches("idle", behaviorId || "")) return 0.4;
    if (eventIdMatches("sleep", behaviorId || "") || eventIdMatches("nap", behaviorId || "")) return 0.18;
    return 1;
  }
  function behaviorWeight(behavior, character, clock, props) {
    if (behavior && behavior.weight) {
      const fromData = weightFromData(behavior.weight, character, clock, props);
      if (fromData !== null) return fromData;
    }
    return legacyWeight(behavior ? behavior.id : "", character, clock, props);
  }
  function pickBehavior(home, clock, props, now) {
    const character = home.character;
    const at = Number.isFinite(now) ? now : Date.now();
    const candidates = [];
    const here = home && home.world && typeof home.world.map === "string" ? home.world.map : "";
    for (const behavior of BEHAVIORS) {
      if (here && typeof behavior.room === "string" && behavior.room !== "" && behavior.room !== here) continue;
      if (here && BEHAVIORS.some((b) => b !== behavior && b.kind === behaviorKind(behavior) && (b.room || b.map) === here)) continue;
      const cooldownUntil = character.cooldowns[behavior.id] || 0;
      const deepNightSleep = eventIdMatches("sleep", behavior.id || "") && clock.sleepiness >= 0.85;
      if (cooldownUntil > at && !deepNightSleep) continue;
      let weight = behaviorWeight(behavior, character, clock, props);
      weight *= activityWeightMul(behavior.id);
      weight *= sleepGate(behavior, clock, character);
      if (character.behaviorId === behavior.id) weight *= 0.35;
      weight *= 0.72 + Math.random() * 0.56;
      if (weight > 0) candidates.push({ behavior, weight });
    }
    if (candidates.length === 0) return defaultBehavior(home.world && home.world.map);
    let total = 0;
    for (const candidate of candidates) total += candidate.weight;
    let roll = Math.random() * total;
    for (const candidate of candidates) {
      roll -= candidate.weight;
      if (roll <= 0) return candidate.behavior;
    }
    return candidates[candidates.length - 1].behavior;
  }
  function pickDuration(behavior) {
    const [min, max] = behavior.duration;
    const base = min + Math.random() * (max - min);
    const eating = /^(meal|snack|eat)/.test(String(behavior.id || ""));
    const id = String(behavior.id || "");
    const isIdle = eventIdMatches("idle", id);
    const shortcut = eventIdMatches("nap", id);
    const floorSec = isIdle ? 4 * 60 : 8 * 60;
    const paced = shortcut ? Math.min(Math.max(base, 10 * 60), 45 * 60) : eating ? Math.max(base * 10, 8 * 60) : isIdle ? Math.min(Math.max(base * 3, floorSec), 8 * 60) : Math.max(base * 6, floorSec);
    return paced * 1e3;
  }
  var LOG_DEDUPE_MS = 20 * 60 * 1e3;
  var LOG_WINDOWS = {
    work: 60 * 60 * 1e3,
    idle: 20 * 60 * 1e3,
    cook: 40 * 60 * 1e3,
    watch_tv: 40 * 60 * 1e3,
    read: 20 * 60 * 1e3,
    window: 25 * 60 * 1e3,
    play: 20 * 60 * 1e3,
    snack: 30 * 60 * 1e3,
    meal: 45 * 60 * 1e3,
    dream: 20 * 60 * 60 * 1e3,
    stretch: 25 * 60 * 1e3,
    sit: 25 * 60 * 1e3,
    sofa_play: 30 * 60 * 1e3,
    // 这几类必须每次都记：睡眠、醒来、便条、会话起停、出错
    sleep: 0,
    wake: 0,
    eat: 0,
    boot: 0,
    offline: 0,
    // 会话起停会随「一轮结束 / 下一轮开始」抖动，5 分钟内只记一条；出错仍每次都记
    sessionStart: 5 * 60 * 1e3,
    sessionEnd: 5 * 60 * 1e3,
    sessionError: 0,
    noteQueued: 0,
    noteReply: 0,
    noteDelivered: 0,
    agentReply: 0
  };
  var LOG_DEDUPE_DEFAULT = 10 * 60 * 1e3;
  function pushLog(home, at, code, arg) {
    if (code === "wake") {
      const sleptEntry = home.log.find((entry) => (entry.code === "sleep" || entry.code === "nap") && at - entry.at >= 0 && at - entry.at <= 12 * 3600 * 1e3);
      if (!sleptEntry) return;
      if (at - sleptEntry.at < 30 * 60 * 1e3) return;
      const lastWake = home.log.find((entry) => entry.code === "wake" && at - entry.at >= 0);
      if (lastWake && at - lastWake.at < 45 * 60 * 1e3) return;
    }
    const forceWrite = runtimeState.offlineSettling && (code === "meal" || code === "alarm");
    if (!forceWrite && runtimeState.offlineSettling && !OFFLINE_LOG_ALWAYS.has(code) && home.log.length > 0) {
      if (at - home.log[0].at < OFFLINE_LOG_MIN_GAP_MS) return;
    }
    const window2 = forceWrite ? 0 : LOG_WINDOWS[code] !== void 0 ? LOG_WINDOWS[code] : LOG_DEDUPE_DEFAULT;
    if (window2 > 0) {
      for (const entry of home.log) {
        if (entry.code !== code) {
          if (at - entry.at >= window2) break;
          continue;
        }
        if (at - entry.at < window2) return;
        break;
      }
    }
    home.log.unshift({ at, code, arg: arg === void 0 ? null : arg });
    if (home.log.length > MAX_LOG2) home.log.length = MAX_LOG2;
  }
  function enterBehavior(home, behavior, now) {
    const character = home.character;
    const prev = home.log && home.log[0];
    if (prev && prev.end === void 0 && Number.isFinite(prev.at) && now > prev.at) {
      prev.end = now;
    }
    const hourNow = new Date(now).getHours();
    if (behavior && eventIdMatches("nap", behavior.id || "") && (hourNow >= 22 || hourNow < 6)) {
      const sleepDef = behaviorByKey("sleep", home.world && home.world.map) || BEHAVIORS.find((b) => b.base === "sleep");
      if (sleepDef) behavior = sleepDef;
    } else if (behavior && eventIdMatches("nap", behavior.id || "")) {
      if (Math.random() < 0.4) {
        behavior = defaultBehavior(home.world && home.world.map) || behavior;
      }
    }
    const repeat = character.lastEventId === behavior.id && Number.isFinite(character.lastEventAt) && now - character.lastEventAt < LOG_DEDUPE_MS;
    if (typeof behavior.room === "string" && behavior.room !== "" && home.world && home.world.map !== behavior.room) {
      home.world.map = behavior.room;
    }
    character.behaviorId = behaviorKey(behavior);
    character.since = now;
    character.until = now + pickDuration(behavior);
    if (behavior.log && !repeat) pushLog(home, now, behavior.log, null);
    character.lastEventId = behavior.id;
    character.lastEventAt = now;
    if (behavior.cooldown) character.cooldowns[behavior.id] = now + behavior.cooldown * 1e3;
  }
  function createHome(now, characterName) {
    const behavior = defaultBehavior() || BEHAVIORS[0] || null;
    const name = characterName || "\u5927\u80A5\u9C7C";
    return {
      kind: "fishhome-state",
      version: MODEL_VERSION2,
      createdAt: now,
      updatedAt: now,
      // 三个可编辑的名字：称呼（别人怎么叫它）、自称（它怎么称自己）、房间名
      characterName: name,
      selfName: "\u6211",
      // 她怎么称呼用户（默认「用户」），可改
      userName: "\u7528\u6237",
      roomName: `${name}\u7684\u5C0F\u5C4B`,
      // 人工指定的便条目标会话（跟着存档走，重启后还能记住）
      noteTarget: "",
      world: {
        season: seasonOf(new Date(now)),
        period: periodOf(new Date(now).getHours()),
        temperature: indoorTemperature(seasonOf(new Date(now))),
        map: "",
        mapName: "",
        props: { ...DEFAULT_PROPS }
      },
      character: {
        energy: 72,
        satiety: 66,
        mood: 78,
        behaviorId: behavior.id,
        since: now,
        until: now + pickDuration(behavior),
        cooldowns: {},
        emote: null,
        say: null,
        patCount: 0
      },
      log: [
        { at: now, code: "boot", arg: null }
      ],
      stats: { daysLived: 1 }
    };
  }
  function finiteOr(value, fallback) {
    return Number.isFinite(value) ? value : fallback;
  }
  function clampCharacter(character, home) {
    character.energy = clamp01(finiteOr(character.energy, 72) / 100) * 100;
    character.satiety = clamp01(finiteOr(character.satiety, 66) / 100) * 100;
    character.mood = clamp01(finiteOr(character.mood, 78) / 100) * 100;
    character.patCount = Number.isFinite(character.patCount) ? character.patCount : 0;
    {
      const map = home && home.world && typeof home.world.map === "string" ? home.world.map : "";
      const cur = behaviorByKey(character.behaviorId, map);
      if (cur) {
        character.behaviorId = behaviorKey(cur);
      } else {
        const base = String(character.behaviorId || "").replace(/^.*:/, "").replace(/_(bedroom|living|garden)$/, "");
        const want = BEHAVIORS.find((b) => (b.base || b.id) === base && (!map || (b.room || b.map) === map));
        if (want) {
          character.behaviorId = behaviorKey(want);
        } else {
          const keep = eventIdMatches("sleep", character.behaviorId || "") || eventIdMatches("nap", character.behaviorId || "");
          if (!keep) character.behaviorId = behaviorKey(defaultBehavior(map));
        }
      }
    }
    if (!Number.isFinite(character.since)) character.since = Date.now();
    if (!Number.isFinite(character.until)) character.until = character.since + 6e4;
    if (!character.cooldowns || typeof character.cooldowns !== "object") character.cooldowns = {};
    if (character.emote && !Number.isFinite(character.emote.until)) character.emote = null;
    return character;
  }
  function fillText(text, home) {
    if (typeof text !== "string" || text === "") return "";
    const user = home && home.userName || "\u7528\u6237";
    const name = home && home.characterName || "";
    const self = home && home.selfName || "\u6211";
    return text.replace(/\{user\}/g, user).replace(/\{name\}/g, name).replace(/\{self\}/g, self);
  }
  var HOME_MIGRATIONS = {
    1: (raw) => ({ ...raw, version: 2 })
  };
  function migrateHome(raw) {
    if (!raw || typeof raw !== "object") return raw;
    let home = raw;
    let v = Number.isFinite(Number(home.version)) ? Number(home.version) : 1;
    let guard = 0;
    while (v < MODEL_VERSION2 && guard < 32) {
      guard += 1;
      const step = HOME_MIGRATIONS[v];
      if (typeof step === "function") home = step(home);
      v += 1;
      home = { ...home, version: v };
    }
    return home;
  }
  function normalizeHome(raw, now, fallbackName) {
    raw = migrateHome(raw);
    const home = createHome(now, fallbackName);
    if (!raw || typeof raw !== "object") return home;
    home.createdAt = Number.isFinite(raw.createdAt) ? raw.createdAt : now;
    home.updatedAt = Number.isFinite(raw.updatedAt) ? raw.updatedAt : now;
    home.characterName = typeof raw.characterName === "string" && raw.characterName.trim() !== "" ? raw.characterName.trim() : fallbackName || home.characterName;
    home.selfName = typeof raw.selfName === "string" && raw.selfName.trim() !== "" ? raw.selfName.trim() : home.selfName;
    home.userName = typeof raw.userName === "string" && raw.userName.trim() !== "" ? raw.userName.trim() : home.userName;
    home.noteTarget = typeof raw.noteTarget === "string" ? raw.noteTarget : "";
    home.roomName = typeof raw.roomName === "string" && raw.roomName.trim() !== "" ? raw.roomName.trim() : `${home.characterName}\u7684\u5C0F\u5C4B`;
    const world = raw.world && typeof raw.world === "object" ? raw.world : {};
    home.world = {
      season: SEASONS.includes(world.season) ? world.season : seasonOf(new Date(now)),
      period: typeof world.period === "string" ? world.period : periodOf(new Date(now).getHours()),
      temperature: Number.isFinite(world.temperature) ? world.temperature : indoorTemperature(seasonOf(new Date(now))),
      // 她人现在在哪个场景（和「用户正在看哪个场景」是两回事）
      map: typeof world.map === "string" && world.map !== "" ? world.map : home.world.map,
      mapName: typeof world.mapName === "string" && world.mapName !== "" ? world.mapName : home.world.mapName,
      props: { ...DEFAULT_PROPS, ...world.props && typeof world.props === "object" ? world.props : {} }
    };
    if (raw.character && typeof raw.character === "object") {
      home.character = clampCharacter({ ...home.character, ...raw.character }, home);
      if (!home.character.emote) home.character.emote = null;
    }
    if (Array.isArray(raw.log)) {
      home.log = raw.log.filter((entry) => entry && typeof entry.code === "string" && Number.isFinite(entry.at)).slice(0, MAX_LOG2);
    }
    if (raw.stats && typeof raw.stats === "object") {
      home.stats = {
        daysLived: Math.max(1, Math.floor((now - home.createdAt) / 864e5) + 1)
      };
    }
    return home;
  }
  function stepHome(home, now, dtOverride) {
    const previous = home.updatedAt;
    const gapMs = now - previous;
    const dt = clampNumber(
      dtOverride === void 0 ? gapMs / 1e3 : dtOverride,
      0,
      Math.max(1, gapMs / 1e3)
    );
    if (!Number.isFinite(dt) || dt <= 0) {
      home.updatedAt = Math.max(previous, now);
      return home;
    }
    const date = new Date(now);
    const clock = timeSnapshot(date, "zh");
    home.world.season = clock.season;
    home.world.period = clock.period;
    home.world.weather = home.world.weatherOverride || clock.weather;
    const liveTemp = home.world.props && home.world.props.weatherEnabled === true ? home.world.props.liveWeatherTemp : null;
    home.world.temperature = blendIndoorTemp(liveTemp, clock.season);
    const behavior = behaviorByKey(home.character.behaviorId, home.world && home.world.map) || defaultBehavior(home.world && home.world.map);
    const character = home.character;
    character.satiety -= 16e-4 * dt;
    if (!isSleepingBehavior(behavior)) character.energy -= 16e-4 * dt;
    for (const key of ["energy", "satiety", "mood"]) {
      const delta = behavior.onTick && behavior.onTick[key];
      if (typeof delta === "number") character[key] += delta * dt;
    }
    character.mood += (60 - character.mood) * 35e-5 * dt;
    if (character.emote && character.emote.until <= now) character.emote = null;
    if (!character.emote && !isSleepingBehavior(behavior) && dt > 0 && dt < 120) {
      const rhythm = eventIdMatches("idle", behavior.id || "") ? 42 : 110;
      if (Math.random() < dt / rhythm) {
        character.emote = {
          tag: Math.random() < 0.65 ? "stretch" : "play",
          until: now + 1100 + Math.random() * 900
        };
      }
    }
    if (eventIdMatches("sleep", behavior.id || "") && dt > 0 && dt < 300) {
      const dreamChance = dt / (36 * 3600);
      if (Math.random() < dreamChance) {
        const weatherNow = home.world && home.world.weather;
        const variant = Number(character.satiety) < 35 ? "hungry" : weatherNow === "rain" || weatherNow === "snow" || weatherNow === "drizzle" ? "weather" : Number(character.mood) < 50 ? "sad" : "sweet";
        pushLog(home, now, "dream", { variant });
        character.mood = Math.min(100, (Number(character.mood) || 60) + 2);
      }
    }
    if (eventIdMatches("sleep", behavior.id || "") && now >= character.until) {
      const d = new Date(now);
      const weekend = d.getDay() === 0 || d.getDay() === 6;
      const earliest = weekend ? 8 : 7;
      if (d.getHours() < earliest) {
        character.until = now + 30 * 60 * 1e3;
        clampCharacter(character, home);
        home.updatedAt = now;
        return home;
      }
    }
    if (eventIdMatches("sleep", behavior.id || "")) {
      const hourNow = new Date(now).getHours();
      const minuteNow = new Date(now).getMinutes();
      const target = alarmTargetHour(now);
      if (target !== null) {
        const dayKey = `${new Date(now).toDateString()}-${target}`;
        if (character.lastAlarmKey !== dayKey && (hourNow > target || hourNow === target && minuteNow >= 0)) {
          character.lastAlarmKey = dayKey;
          character.energy = Math.max(Number(character.energy) || 0, 70);
          if (Math.random() < 0.7) {
            pushLog(home, now, "alarm", { snoozed: false });
            character.cooldowns.sleep = now + 3 * 3600 * 1e3;
            enterBehavior(home, pickBehavior(home, clock, home.world.props, now), now);
          } else {
            pushLog(home, now, "alarm", { snoozed: true });
            character.until = Math.min(Number(character.until) || now, now + 30 * 60 * 1e3);
          }
        }
      }
    }
    if (eventIdMatches("sleep", behavior.id || "") && (Number(clock.sleepiness) || 0) <= 0.2 && Number(character.energy) > 55 && new Date(now).getHours() >= 7) {
      pushLog(home, now, "wake", null);
      enterBehavior(home, pickBehavior(home, clock, home.world.props, now), now);
    }
    const wakeDate = new Date(now);
    const wakeHour = wakeDate.getHours();
    const weekday = wakeDate.getDay();
    const isWeekend = weekday === 0 || weekday === 6;
    const hardWakeHour = isWeekend ? 12 : 10;
    const wakeChance = dt > 0 ? dt / 1800 : 1;
    const canWake = character.energy >= 98 && clock.sleepiness < 0.5 && wakeHour >= 7;
    const willWake = canWake && (wakeHour >= hardWakeHour || Math.random() < wakeChance);
    if (eventIdMatches("sleep", behavior.id || "") && willWake) {
      character.energy = 100;
      character.cooldowns.sleep = now + 3 * 3600 * 1e3;
      pushLog(home, now, "wake", null);
      enterBehavior(home, pickBehavior(home, clock, home.world.props, now), now);
    } else if (eventIdMatches("sleep", behavior.id || "") && character.energy >= 98) {
      character.energy = 100;
      character.until = now + 1800 * 1e3;
    } else if (eventIdMatches("nap", behavior.id || "") && character.energy >= 92) {
      character.cooldowns.nap = now + 45 * 60 * 1e3;
      pushLog(home, now, "wake", null);
      enterBehavior(home, pickBehavior(home, clock, home.world.props, now), now);
    } else if (eventIdMatches("sleep", behavior.id || "") && now >= character.until && character.energy < 96 && (clock.sleepiness > 0.35 || character.energy < 58)) {
      character.until = now + 1800 * 1e3;
    } else if (now >= character.until) {
      if ((eventIdMatches("sleep", behavior.id || "") || eventIdMatches("nap", behavior.id || "")) && !BEHAVIORS.some((item) => item.id === behavior.id)) {
        character.until = now + 30 * 60 * 1e3;
        clampCharacter(character, home);
        home.updatedAt = now;
        return home;
      }
      const restoreTo = Number(behavior.restoreSatietyTo);
      if (Number.isFinite(restoreTo) && restoreTo > 0) {
        character.satiety = Math.max(character.satiety, Math.min(restoreTo, 100));
      }
      enterBehavior(home, pickBehavior(home, clock, home.world.props, now), now);
    }
    clampCharacter(character);
    home.updatedAt = now;
    home.stats.daysLived = Math.max(1, Math.floor((now - home.createdAt) / 864e5) + 1);
    return home;
  }
  var ANIM_TAGS = {
    idle: ["idle"],
    walk: ["walk", "moving"],
    read: ["read"],
    work: ["working", "writing", "typing"],
    play: ["success", "happy"],
    stretch: ["greeting", "stretch"],
    sleep: ["sleep"]
  };
  function findAnimation(animations, tag) {
    const tags = ANIM_TAGS[tag] || [tag];
    for (const wanted of tags) {
      const direct = animations.find((anim) => (anim.tags || []).includes(wanted));
      if (direct) return direct;
    }
    for (const wanted of tags) {
      const byId = animations.find((anim) => typeof anim.id === "string" && anim.id.endsWith(`:${wanted}`));
      if (byId) return byId;
    }
    return null;
  }
  function buildAnimationView(animations, assets, tag, cell) {
    const anim = findAnimation(animations, tag) || findAnimation(animations, "idle") || animations[0];
    if (!anim || !Array.isArray(anim.frames) || anim.frames.length === 0) return null;
    const frames = [];
    for (const frame of anim.frames) {
      const asset = assets[frame.asset];
      if (!asset || typeof asset.path !== "string") continue;
      const rect = Array.isArray(frame.rect) ? frame.rect : null;
      const x = rect ? rect[0] : 0;
      const y = rect ? rect[1] : 0;
      const w = rect ? rect[2] : asset.width;
      const hh = rect ? rect[3] : asset.height;
      if (!(w > 0 && hh > 0)) continue;
      frames.push({
        url: `${ROUTE2}/pack/${encodeURIComponent(asset.path)}${anim.version ? `?v=${encodeURIComponent(anim.version)}` : ""}`,
        // 帧在精灵图上的裁剪框 + 整张图尺寸，SVG 端用嵌套 viewBox 裁切
        rect: { x, y, w, h: hh },
        sheet: { w: asset.width, h: asset.height },
        ms: clampNumber(frame.durationMs, 60, 6e3, 400),
        // squash：这一帧把显示高度压掉几个像素（做吃饭/呼吸的小起伏）
        squash: Number(frame.squash) > 0 ? Number(frame.squash) : 0
      });
    }
    if (frames.length === 0) return null;
    const first = frames[0];
    const ownCell = Array.isArray(anim.cell) && anim.cell.length >= 2 ? { width: Number(anim.cell[0]), height: Number(anim.cell[1]) } : null;
    const useCell = ownCell && ownCell.width > 0 && ownCell.height > 0 ? ownCell : cell;
    const cellW = useCell && Number(useCell.width) > 0 ? Number(useCell.width) : first.rect.w;
    const cellH = useCell && Number(useCell.height) > 0 ? Number(useCell.height) : first.rect.h;
    const bubbleSrc = anim.bubble && typeof anim.bubble.src === "string" ? anim.bubble.src : "";
    const bubble = bubbleSrc ? {
      url: `${ROUTE2}/pack/${encodeURIComponent(bubbleSrc)}${anim.version ? `?v=${encodeURIComponent(anim.version)}` : ""}`,
      size: Number(anim.bubble.size) > 0 ? Number(anim.bubble.size) : 120,
      dx: Number.isFinite(Number(anim.bubble.dx)) ? Number(anim.bubble.dx) : 0,
      dy: Number.isFinite(Number(anim.bubble.dy)) ? Number(anim.bubble.dy) : 0,
      aspect: Number(anim.bubble.aspect) > 0 ? Number(anim.bubble.aspect) : 0.8
    } : null;
    const scale = Number(anim.scale) > 0 ? Number(anim.scale) : 1;
    return {
      key: anim.id || tag,
      frames,
      cell: { w: cellW, h: cellH },
      scale,
      // randomStart：每次出现随机挑一帧（点心就是随机出一种）
      bubble,
      randomStart: anim.randomStart === true,
      // hold：停在当前帧不往下走
      hold: anim.hold === true,
      // groupSize：帧按组循环（比如每种食物 2 帧：正常 + 压 5px），
      // 配合 randomStart 就是「随机出一种食物，然后只在这两帧之间起伏」
      groupSize: Number(anim.groupSize) > 1 ? Math.round(Number(anim.groupSize)) : 1
    };
  }

  // src/model-offline.js
  var model_offline_exports = {};
  __export(model_offline_exports, {
    settleOffline: () => settleOffline,
    settleOfflineFast: () => settleOfflineFast
  });
  var { OFFLINE_MIN_GAP_MS: OFFLINE_MIN_GAP_MS3, OFFLINE_CAP_MS: OFFLINE_CAP_MS3, OFFLINE_STEP_MS: OFFLINE_STEP_MS3, MAX_LOG: MAX_LOG3 } = env_exports;
  var { clampNumber: clampNumber2, clamp01: clamp012, pad2: pad22, SEASONS: SEASONS2, seasonOf: seasonOf2, periodOf: periodOf2, WEATHER_TABLE: WEATHER_TABLE2, WEATHER_IDS: WEATHER_IDS2, weatherOf: weatherOf2, currentWeather: currentWeather2, weatherCodeToId: weatherCodeToId2, blendIndoorTemp: blendIndoorTemp2, SWING_PHASE_OFFSET: SWING_PHASE_OFFSET2, SWING_SEAT_DELAY_MS: SWING_SEAT_DELAY_MS2, swingState: swingState2, runtimeState: runtimeState2, OFFLINE_LOG_MIN_GAP_MS: OFFLINE_LOG_MIN_GAP_MS2, OFFLINE_LOG_ALWAYS: OFFLINE_LOG_ALWAYS2, OFFLINE_FAST_MS: OFFLINE_FAST_MS2, compositePhaseTables: compositePhaseTables2, frameIndexAt: frameIndexAt2, swingPhaseOf: swingPhaseOf2, SYNODIC_DAYS: SYNODIC_DAYS2, NEW_MOON_AT: NEW_MOON_AT2, moonPhase: moonPhase2, moonPhaseKey: moonPhaseKey2, moonLitPath: moonLitPath2, daylight: daylight2, sleepiness: sleepiness2, WEEKDAYS_ZH: WEEKDAYS_ZH2, WEEKDAYS_EN: WEEKDAYS_EN2, timeSnapshot: timeSnapshot2, indoorTemperature: indoorTemperature2, DEFAULT_EVENTS: DEFAULT_EVENTS2, BEHAVIORS: BEHAVIORS2, BEHAVIOR_BY_ID: BEHAVIOR_BY_ID2, mealSlotOf: mealSlotOf2, WEIGHT_VOCAB: WEIGHT_VOCAB2, outdoorTempOf: outdoorTempOf2, outdoorComfortOf: outdoorComfortOf2, hungerUrgeOf: hungerUrgeOf2, FACTOR_VOCAB: FACTOR_VOCAB2, SPOTS: SPOTS2, DEFAULT_PROPS: DEFAULT_PROPS2, ALARM_HOUR: ALARM_HOUR2, alarmTargetHour: alarmTargetHour2, behaviorKind: behaviorKind2, behaviorKey: behaviorKey2, behaviorByKey: behaviorByKey2, defaultBehavior: defaultBehavior2, eventIdMatches: eventIdMatches2, isSleepingBehavior: isSleepingBehavior2, normalizeEvent: normalizeEvent2, normalizeSay: normalizeSay2, pickSay: pickSay2, normalizeRequest: normalizeRequest2, requestAccepted: requestAccepted2, refusalText: refusalText2, replaceEvents: replaceEvents2, EVENT_CARRY: EVENT_CARRY2, applyEvents: applyEvents2, legacyWeight: legacyWeight2, weightFromData: weightFromData2, normalizeReplies: normalizeReplies2, matchReply: matchReply2, activityRef: activityRef2, normalizeActivity: normalizeActivity2, setActivity: setActivity2, sleepGate: sleepGate2, activityWeightMul: activityWeightMul2, behaviorWeight: behaviorWeight2, pickBehavior: pickBehavior2, pickDuration: pickDuration2, LOG_DEDUPE_MS: LOG_DEDUPE_MS2, LOG_WINDOWS: LOG_WINDOWS2, LOG_DEDUPE_DEFAULT: LOG_DEDUPE_DEFAULT2, pushLog: pushLog2, enterBehavior: enterBehavior2, createHome: createHome2, finiteOr: finiteOr2, clampCharacter: clampCharacter2, fillText: fillText2, HOME_MIGRATIONS: HOME_MIGRATIONS2, migrateHome: migrateHome2, normalizeHome: normalizeHome2, stepHome: stepHome2, ANIM_TAGS: ANIM_TAGS2, findAnimation: findAnimation2, buildAnimationView: buildAnimationView2 } = model_exports;
  function settleOfflineFast(home, now, capped) {
    const c = home.character;
    const startAt = now - capped;
    const seconds = capped / 1e3;
    c.satiety = clampNumber2(Number(c.satiety), 0, 100, 60);
    let nightMs = 0;
    let dayMs = 0;
    const step = 15 * 60 * 1e3;
    for (let t = startAt; t < now; t += step) {
      const h = new Date(t).getHours();
      const span = Math.min(step, now - t);
      if (h >= 22 || h < 6) nightMs += span;
      else dayMs += span;
    }
    const nightHours = nightMs / 36e5;
    const dayHours = dayMs / 36e5;
    c.energy = clampNumber2(Number(c.energy) + nightHours * 11 - dayHours * 2.2, 0, 100, 70);
    c.mood = clampNumber2(Number(c.mood) + (60 - Number(c.mood || 60)) * 0.15, 0, 100, 60);
    let nightHoursCount = 0;
    for (let t = startAt; t < now; t += 30 * 60 * 1e3) {
      const hh = new Date(t).getHours();
      if (hh >= 22 || hh < 6) nightHoursCount += 0.5;
    }
    const sleptHours = nightHoursCount;
    let wakeAt = startAt;
    if (nightMs > 60 * 60 * 1e3) {
      let t = startAt;
      wakeAt = now;
      while (t < now) {
        if (new Date(t).getHours() >= 6) {
          wakeAt = t;
          break;
        }
        t += 15 * 60 * 1e3;
      }
    }
    wakeAt = Math.min(wakeAt, now);
    const slots = [7, 11, 17];
    const day = new Date(startAt);
    day.setHours(0, 0, 0, 0);
    const mealTimes = [];
    for (let d = 0; d < 3; d += 1) {
      for (const hour of slots) {
        const mealJitter = Math.floor(Math.random() * 55) * 6e4;
        const at = day.getTime() + d * 864e5 + hour * 36e5 + mealJitter;
        if (at > startAt && at <= now) mealTimes.push(at);
      }
    }
    mealTimes.sort((a, b2) => a - b2);
    const logs = [];
    let cursor = startAt;
    let meals = 0;
    for (const at of mealTimes) {
      c.satiety = clampNumber2(Number(c.satiety) - 16e-4 * ((at - cursor) / 1e3), 0, 100, 60);
      cursor = at;
      if (meals >= 3) continue;
      if (at < wakeAt) {
        if (Number(c.satiety) >= 8) continue;
        wakeAt = at;
      }
      if (Number(c.satiety) >= 70) continue;
      c.satiety = Math.min(100, Math.max(Number(c.satiety), 70) + 6);
      c.mood = Math.min(100, Number(c.mood) + 2);
      logs.push({ at, end: at + 15 * 60 * 1e3, code: "meal" });
      meals += 1;
    }
    c.satiety = clampNumber2(Number(c.satiety) - 16e-4 * ((now - cursor) / 1e3), 0, 100, 60);
    let sleepAt = 0;
    if (sleptHours > 1) {
      for (let t = startAt; t < now; t += 15 * 60 * 1e3) {
        const hh = new Date(t).getHours();
        if (hh >= 22 || hh < 6) {
          sleepAt = t;
          break;
        }
      }
      if (sleepAt > 0) {
        let t2 = sleepAt;
        while (t2 < now) {
          const d2 = new Date(t2);
          const h2 = d2.getHours();
          if (h2 >= 6 && h2 < 12 && (h2 > 6 || d2.getMinutes() >= 30)) break;
          t2 += 15 * 60 * 1e3;
        }
        wakeAt = Math.min(now, t2);
      }
    }
    const busy = [];
    if (sleepAt > 0 && wakeAt > sleepAt) busy.push([sleepAt, wakeAt]);
    for (const entry of logs) {
      if (entry.code === "meal") busy.push([entry.at, entry.at + 15 * 60 * 1e3]);
    }
    const freeSlots = (from, to, minLen) => {
      const gaps = [];
      const sorted = busy.filter(([s0, e0]) => e0 > from && s0 < to).sort((a0, b0) => a0[0] - b0[0]);
      let cursor2 = from;
      for (const [s0, e0] of sorted) {
        if (s0 > cursor2) gaps.push([cursor2, Math.min(s0, to)]);
        cursor2 = Math.max(cursor2, e0);
        if (cursor2 >= to) break;
      }
      if (cursor2 < to) gaps.push([cursor2, to]);
      return gaps.filter(([s0, e0]) => e0 - s0 >= minLen);
    };
    const daily = ["read", "play", "window", "stretch", "tea", "sit", "stargaze"];
    const pool = BEHAVIORS2.filter((item) => daily.includes(item.id));
    const awakeFrom = Math.max(wakeAt, startAt);
    for (let i = 0; i < 3 && pool.length > 0; i += 1) {
      const act = pool[Math.floor(Math.random() * pool.length)];
      const gaps = freeSlots(awakeFrom, now, 20 * 60 * 1e3);
      if (gaps.length === 0) break;
      const [gs, ge] = gaps[Math.floor(Math.random() * gaps.length)];
      const dur = (20 + Math.random() * 25) * 60 * 1e3;
      const start = gs + Math.random() * Math.max(0, ge - gs - dur);
      busy.push([start, start + dur]);
      logs.push({ at: start, end: start + dur, code: act.log || act.id });
    }
    logs.sort((a, b2) => a.at - b2.at);
    for (const entry of logs) {
      pushLog2(home, entry.at, entry.code, null);
      if (entry.end) {
        const row = home.log.find((item) => item.code === entry.code && item.at === entry.at);
        if (row) row.end = entry.end;
      }
    }
    if (sleepAt > 0) {
      if (!Number.isFinite(wakeAt) || wakeAt <= sleepAt) {
        wakeAt = Math.min(now, sleepAt + 6 * 3600 * 1e3);
      }
      home.log.unshift({ at: Math.max(sleepAt, wakeAt), end: now, code: "wake", arg: null });
      home.log.unshift({ at: sleepAt, end: Math.max(sleepAt, wakeAt), code: "sleep", arg: null });
      home.log.sort((a, b2) => b2.at - a.at);
      if (home.log.length > MAX_LOG3) home.log.length = MAX_LOG3;
    }
    const hourNow = new Date(now).getHours();
    const sleepDef = behaviorByKey2("sleep", home.world && home.world.map) || BEHAVIORS2.find((b) => b.base === "sleep");
    const idleDef = defaultBehavior2(home.world && home.world.map);
    const target = (hourNow >= 22 || hourNow < 6) && sleepDef ? sleepDef : idleDef;
    if (target) {
      c.behaviorId = behaviorKey2(target);
      c.since = now;
      c.until = now + Number(behaviorKind2(target) === "sleep" ? 6 * 36e5 : 20 * 6e4);
    }
    clampCharacter2(c, home);
    return meals;
  }
  function settleOffline(home, now) {
    const gap = now - home.updatedAt;
    if (!Number.isFinite(gap) || gap < OFFLINE_MIN_GAP_MS3) return false;
    const capped = Math.min(gap, OFFLINE_CAP_MS3);
    if (capped > OFFLINE_FAST_MS2) {
      runtimeState2.offlineSettling = true;
      settleOfflineFast(home, now, capped);
      runtimeState2.offlineSettling = false;
      home.updatedAt = now;
      pushLog2(home, now, "offline", { minutes: Math.round(capped / 6e4), capped: gap > capped });
      if (gap >= 2 * 3600 * 1e3) {
        const hour = new Date(now).getHours();
        const code = hour >= 5 && hour < 11 ? "backMorning" : hour >= 21 || hour < 5 ? "backNight" : "back";
        home.character.say = { code, text: null, until: now + 4500 };
        home.character.emote = { tag: "stretch", until: now + 2600 };
      }
      return true;
    }
    let cursor = now - capped;
    let steps = 0;
    runtimeState2.offlineSettling = true;
    const eatenSlots = /* @__PURE__ */ new Set();
    while (cursor < now && steps < 220) {
      const next = Math.min(now, cursor + OFFLINE_STEP_MS3);
      stepHome2(home, next, (next - cursor) / 1e3);
      const when = new Date(next);
      const slot = mealSlotOf2(when.getHours());
      if (slot && home.character) {
        const key = `${when.getFullYear()}-${when.getMonth()}-${when.getDate()}-${slot}`;
        if (!eatenSlots.has(key) && home.character.satiety < 70) {
          eatenSlots.add(key);
          home.character.satiety = Math.min(100, home.character.satiety + 26);
          home.character.mood = Math.min(100, (home.character.mood || 70) + 2);
          pushLog2(home, next, "meal", null);
        }
      }
      cursor = next;
      steps += 1;
    }
    runtimeState2.offlineSettling = false;
    home.updatedAt = now;
    pushLog2(home, now, "offline", { minutes: Math.round(capped / 6e4), capped: gap > capped });
    if (gap >= 2 * 3600 * 1e3) {
      const hour = new Date(now).getHours();
      const code = hour >= 5 && hour < 11 ? "backMorning" : hour >= 21 || hour < 5 ? "backNight" : "back";
      home.character.say = { code, text: null, until: now + 4500 };
      home.character.emote = { tag: "stretch", until: now + 2600 };
    }
    return true;
  }

  // src/scene-geom.js
  var scene_geom_exports = {};
  __export(scene_geom_exports, {
    PALETTE: () => PALETTE,
    gradientVector: () => gradientVector,
    isoBox: () => isoBox,
    points: () => points,
    project: () => project,
    raise: () => raise
  });

  // src/scene-data.js
  var scene_data_exports = {};
  __export(scene_data_exports, {
    DEFAULT_BACKGROUND: () => DEFAULT_BACKGROUND,
    DEFAULT_FURNITURE: () => DEFAULT_FURNITURE,
    DEFAULT_ROOM: () => DEFAULT_ROOM,
    applyBackground: () => applyBackground,
    applyFurniture: () => applyFurniture,
    applyScene: () => applyScene,
    bgRef: () => bgRef,
    furnitureRef: () => furnitureRef,
    geom: () => geom,
    resolveDataPath: () => resolveDataPath,
    sceneRef: () => sceneRef
  });
  var { SPOTS: SPOTS3, clampNumber: clampNumber3 } = model_exports;
  var DEFAULT_ROOM = {
    cols: 12,
    rows: 12,
    wallHeight: 280,
    canvas: [1e3, 643],
    margin: { x: 24, top: 4 },
    projection: 0.375
  };
  var geom = {
    canvasW: 1e3,
    canvasH: 643,
    cols: 12,
    rows: 12,
    wall: 280,
    kx: 39.67,
    ky: 14.88,
    cx: 500,
    cy: 284,
    camera: { mode: "fixed", windowW: 1e3, windowH: 643, follow: 1 }
  };
  var sceneRef = { value: null };
  var bgRef = { value: null };
  function resolveDataPath(baseFile, relative) {
    if (typeof relative !== "string" || relative === "") return baseFile;
    if (relative.startsWith("/")) return relative.replace(/^\/+/, "");
    const baseDir = baseFile.includes("/") ? baseFile.slice(0, baseFile.lastIndexOf("/") + 1) : "";
    const out = [];
    for (const part of `${baseDir}${relative}`.split("/")) {
      if (part === "" || part === ".") continue;
      if (part === "..") out.pop();
      else out.push(part);
    }
    return out.join("/");
  }
  function applyScene(scene) {
    const room = scene && typeof scene === "object" && scene.room && typeof scene.room === "object" ? scene.room : DEFAULT_ROOM;
    const cols = clampNumber3(room.cols, 4, 64, DEFAULT_ROOM.cols);
    const rows = clampNumber3(room.rows, 4, 64, DEFAULT_ROOM.rows);
    const wall = clampNumber3(room.wallHeight, 60, 1200, DEFAULT_ROOM.wallHeight);
    const canvas = Array.isArray(room.canvas) ? room.canvas : DEFAULT_ROOM.canvas;
    const canvasW = clampNumber3(canvas[0], 400, 4e3, DEFAULT_ROOM.canvas[0]);
    const canvasH = clampNumber3(canvas[1], 300, 4e3, DEFAULT_ROOM.canvas[1]);
    const margin = room.margin && typeof room.margin === "object" ? room.margin : DEFAULT_ROOM.margin;
    const mx = clampNumber3(margin.x, 0, 240, DEFAULT_ROOM.margin.x);
    const top = clampNumber3(margin.top, 0, 240, DEFAULT_ROOM.margin.top);
    const kx = (canvasW - 2 * mx) / (cols + rows);
    geom.canvasW = canvasW;
    geom.canvasH = canvasH;
    geom.cols = cols;
    geom.rows = rows;
    geom.wall = wall;
    geom.kx = kx;
    geom.ky = kx * clampNumber3(Number(room && room.projection), 0.3, 0.6, 0.5);
    geom.cx = mx + rows * kx;
    geom.cy = top + wall;
    const cameraRaw = room.camera && typeof room.camera === "object" ? room.camera : {};
    const mode = cameraRaw.mode === "follow" || cameraRaw.mode === "soft" ? cameraRaw.mode : "fixed";
    const winW = clampNumber3(Array.isArray(cameraRaw.window) ? cameraRaw.window[0] : cameraRaw.window, 200, canvasW, canvasW);
    const winH = clampNumber3(Array.isArray(cameraRaw.window) ? cameraRaw.window[1] : cameraRaw.window, 150, canvasH, canvasH);
    geom.camera = { mode, windowW: winW, windowH: winH, follow: clampNumber3(cameraRaw.follow, 0, 1, mode === "soft" ? 0.35 : 1) };
    sceneRef.value = scene && typeof scene === "object" ? scene : null;
    const spots = scene && typeof scene === "object" && scene.spots && typeof scene.spots === "object" ? scene.spots : null;
    if (spots) {
      for (const key of Object.keys(spots)) {
        const spot = spots[key];
        if (!spot || typeof spot !== "object") continue;
        const fx = Number(spot.fx);
        const fy = Number(spot.fy);
        if (!Number.isFinite(fx) || !Number.isFinite(fy)) continue;
        SPOTS3[key] = { fx, fy, scale: 1 };
      }
    }
    return geom;
  }
  applyScene(null);
  var DEFAULT_BACKGROUND = {
    layers: [
      {
        id: "floor",
        kind: "floor",
        fill: { type: "linear", angle: 90, stops: [{ at: 0, color: "#ddcaac" }, { at: 1, color: "#c9b18d" }] },
        grid: { color: "#b89f7c", opacity: 0.35, step: 1 }
      },
      {
        id: "wall_left",
        kind: "wall",
        side: "fx0",
        fill: { type: "linear", angle: 27, stops: [{ at: 0, color: "#efe0cb" }, { at: 1, color: "#ead9c2" }] },
        trim: { top: { color: "#8a6748", height: 18 }, base: { color: "#c4a887", height: 9 } }
      },
      {
        id: "wall_right",
        kind: "wall",
        side: "fy0",
        fill: { type: "linear", angle: 27, stops: [{ at: 0, color: "#f3e6d3" }, { at: 1, color: "#e6d4bb" }] },
        trim: { top: { color: "#6f5137", height: 18 }, base: { color: "#cdb392", height: 9 } }
      }
    ],
    renderOrder: ["floor", "wall_left", "wall_right"]
  };
  bgRef.value = DEFAULT_BACKGROUND;
  function applyBackground(bg) {
    if (!bg || typeof bg !== "object" || !Array.isArray(bg.layers)) return bgRef.value;
    const layers = bg.layers.filter((layer) => layer && typeof layer.id === "string" && (layer.kind === "floor" || layer.kind === "wall"));
    if (layers.length === 0) return bgRef.value;
    const renderOrder = Array.isArray(bg.renderOrder) && bg.renderOrder.length > 0 ? bg.renderOrder : layers.map((layer) => layer.id);
    bgRef.value = { layers, renderOrder };
    return bgRef.value;
  }
  var DEFAULT_FURNITURE = [
    { id: "rug", parts: [{ id: "body", preset: "rug", z: 5 }] },
    {
      id: "desk",
      parts: [
        { id: "body", preset: "desk", z: 70 },
        {
          id: "glow",
          preset: "desk_glow",
          layer: "light",
          z: 70,
          visibleWhen: { state: { deskLamp: true } }
        }
      ],
      click: { type: "event", id: "work" }
    },
    { id: "shelf", parts: [{ id: "body", preset: "shelf", z: 80 }], click: { type: "event", id: "read" } },
    {
      id: "bed",
      parts: [{
        id: "frame",
        z: 85,
        sprite: { src: "bed.png", rect: [451, 189, 390, 307], skew: -0.14, flipX: true }
      }],
      click: { type: "event", id: "bed" }
    },
    {
      id: "night_lamp",
      parts: [
        { id: "body", preset: "night_lamp", z: 95 },
        {
          id: "glow",
          preset: "night_lamp_glow",
          layer: "light",
          z: 95,
          visibleWhen: { state: { bedLamp: true } }
        }
      ],
      click: { type: "toggle", key: "bedLamp" }
    },
    { id: "plant", parts: [{ id: "body", preset: "plant", z: 120 }] }
  ];
  var furnitureRef = { value: DEFAULT_FURNITURE };
  function applyFurniture(defs) {
    if (!Array.isArray(defs)) return furnitureRef.value;
    if (defs.length === 0) {
      furnitureRef.value = [];
      return furnitureRef.value;
    }
    const clean = defs.filter((def) => def && typeof def.id === "string" && Array.isArray(def.parts) && def.parts.length > 0);
    if (clean.length === 0) return furnitureRef.value;
    furnitureRef.value = clean;
    return furnitureRef.value;
  }

  // src/scene-geom.js
  var { clampNumber: clampNumber4 } = model_exports;
  var { geom: geom2 } = scene_data_exports;
  function project(fx, fy) {
    return [geom2.cx + (fx - fy) * geom2.kx, geom2.cy + (fx + fy) * geom2.ky];
  }
  function points(list) {
    return list.map((p) => `${Math.round(p[0] * 10) / 10},${Math.round(p[1] * 10) / 10}`).join(" ");
  }
  function raise(p, dy) {
    return [p[0], p[1] - dy];
  }
  function isoBox(fx0, fy0, fx1, fy1, height, palette) {
    const a = project(fx0, fy0);
    const b = project(fx1, fy0);
    const c = project(fx1, fy1);
    const d = project(fx0, fy1);
    const hh = height;
    return runtime.h(
      "g",
      null,
      runtime.h("polygon", {
        points: points([raise(d, hh), raise(c, hh), c, d]),
        fill: palette.left,
        stroke: palette.stroke || "rgba(80,52,30,0.16)",
        strokeWidth: palette.strokeWidth || 1
      }),
      runtime.h("polygon", {
        points: points([raise(b, hh), raise(c, hh), c, b]),
        fill: palette.right,
        stroke: palette.stroke || "rgba(80,52,30,0.16)",
        strokeWidth: palette.strokeWidth || 1
      }),
      runtime.h("polygon", {
        points: points([raise(a, hh), raise(b, hh), raise(c, hh), raise(d, hh)]),
        fill: palette.top,
        stroke: palette.stroke || "rgba(80,52,30,0.16)",
        strokeWidth: palette.strokeWidth || 1
      })
    );
  }
  var PALETTE = {
    floorA: "#ddcaac",
    floorB: "#c9b18d",
    floorLine: "#b89f7c",
    wallLeft: "#ead9c2",
    wallRight: "#f3e6d3",
    wallTrim: "#8a6748",
    wallTrimDark: "#6f5137",
    woodTop: "#c99a6d",
    woodRight: "#a87a52",
    woodLeft: "#8a6039",
    bedTop: "#d6ab7c",
    cream: "#fbf7ef",
    linen: "#f7f2e6",
    blanket: "#a9cde9",
    blanketDeep: "#7fb0d8",
    rug: "#d9c6a6",
    rugDark: "#c3ac89",
    plant: "#6f9a63",
    plantDark: "#4f7a49",
    metal: "#7b6a58",
    screen: "#8fd0e8",
    glass: "#f8fbff"
  };
  function gradientVector(angle) {
    const rad = clampNumber4(angle, 0, 360, 90) * Math.PI / 180;
    const dx = Math.cos(rad) / 2;
    const dy = Math.sin(rad) / 2;
    return { x1: 0.5 - dx, y1: 0.5 - dy, x2: 0.5 + dx, y2: 0.5 + dy };
  }

  // src/store-save.js
  var store_save_exports = {};
  __export(store_save_exports, {
    EVENT_IDS: () => EVENT_IDS,
    cloneJson: () => cloneJson,
    fetchJson: () => fetchJson2,
    loadCharacterActions: () => loadCharacterActions2,
    loadReplies: () => loadReplies2,
    readLocalSave: () => readLocalSave,
    readSave: () => readSave2,
    spriteRectSignature: () => spriteRectSignature,
    stripRuntimeKeys: () => stripRuntimeKeys,
    writeLocalSave: () => writeLocalSave,
    writeSave: () => writeSave2
  });

  // src/store.js
  var store_exports = {};
  __export(store_exports, {
    HomeStore: () => HomeStore
  });
  var { ROUTE: ROUTE3, TICK_MS: TICK_MS3 } = env_exports;
  var { normalizeHome: normalizeHome3 } = model_exports;
  var { settleOffline: settleOffline2 } = model_offline_exports;
  var { fetchJson, loadCharacterActions, loadReplies, readSave, writeSave } = store_save_exports;
  var HomeStore = class {
    constructor() {
      this.home = null;
      this.activity = null;
      this.replies = { rules: [], fallback: [] };
      this.clientSessions = null;
      this.activityBusy = false;
      this.meta = null;
      this.animations = null;
      this.packViews = null;
      this.phase = "loading";
      this.error = null;
      this.sceneWarning = null;
      this.saveState = "idle";
      this.mapPath = null;
      this.furnitureSource = null;
      this.sceneDoc = null;
      this.sceneSource = null;
      this.sceneDirty = false;
      this.removedFurniture = [];
      this.history = [];
      this.historyKey = "";
      this.historyAt = 0;
      this.listeners = /* @__PURE__ */ new Set();
      this.timer = null;
      this.saveTimer = null;
      this.saving = false;
      this.pendingSave = false;
      this.snapshot = {
        phase: "loading",
        error: null,
        home: null,
        now: Date.now(),
        meta: null,
        views: null,
        saveState: "idle",
        lastSavedAt: 0
      };
    }
    subscribe(listener) {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    }
    getSnapshot() {
      return this.snapshot;
    }
    publish() {
      this.snapshot = {
        phase: this.phase,
        error: this.error,
        home: this.home,
        now: Date.now(),
        meta: this.meta,
        views: this.packViews,
        activity: this.activity,
        saveState: this.saveState,
        lastSavedAt: this.lastSavedAt || 0
      };
      for (const listener of this.listeners) listener(this.snapshot);
    }
    start() {
      if (this.timer !== null) return;
      this.timer = setInterval(() => this.tick(), TICK_MS3);
      void this.boot();
    }
    stop() {
      if (this.timer !== null) clearInterval(this.timer);
      if (this.saveTimer !== null) clearTimeout(this.saveTimer);
      this.timer = null;
      this.saveTimer = null;
      if (this.home) void writeSave(this.home);
    }
    async boot() {
      this.phase = "loading";
      this.error = null;
      this.publish();
      try {
        const meta = await fetchJson(`${ROUTE3}/api/meta`);
        if (!meta || !meta.ok) throw new Error("\u5BB6\u56ED\u670D\u52A1\u6CA1\u6709\u54CD\u5E94");
        this.meta = meta;
        const savedEarly = await readSave();
        const herMap = savedEarly && savedEarly.world && typeof savedEarly.world.map === "string" ? savedEarly.world.map : "";
        const remembered = this.currentMap();
        meta.map = herMap || remembered || meta.map;
        meta.mapPath = `maps/${meta.map}/scene.json`;
        await this.loadScene(meta);
        if (meta.pack) {
          this.animations = await loadCharacterActions(meta.pack);
          this.replies = await loadReplies();
          void this.restoreNoteTarget();
          this.packWarning = null;
        } else {
          this.animations = [];
          this.packWarning = "\u89D2\u8272\u5305\u6CA1\u6709\u5C31\u7EEA\uFF1A\u89D2\u8272\u5148\u7528\u5360\u4F4D\u5757";
        }
        this.packViews = this.buildViews();
        const saved = savedEarly;
        const now = Date.now();
        this.home = normalizeHome3(saved, now, meta.characterName);
        if (!this.home.world.map) this.home.world.map = meta.map || "bedroom";
        settleOffline2(this.home, now);
        this.lastSavedAt = meta.savedAt || 0;
        this.phase = "ready";
        this.publish();
        this.scheduleSave();
      } catch (error) {
        this.phase = "error";
        this.error = error instanceof Error ? error.message : String(error);
        this.publish();
      }
    }
  };

  // src/store-save.js
  var { LS_KEY: LS_KEY3, ROUTE: ROUTE4 } = env_exports;
  var { normalizeReplies: normalizeReplies3 } = model_exports;
  var { applyFurniture: applyFurniture2 } = scene_data_exports;
  var { HomeStore: HomeStore2 } = store_exports;
  async function fetchJson2(url, init) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 8e3) : null;
    try {
      const response = await fetch(url, {
        ...init,
        signal: controller ? controller.signal : void 0,
        headers: { accept: "application/json", ...init && init.headers ? init.headers : {} }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally {
      if (timer !== null) clearTimeout(timer);
    }
  }
  async function loadReplies2() {
    try {
      const payload = await fetchJson2(`${ROUTE4}/data/replies.json`);
      return normalizeReplies3(payload);
    } catch {
      return { rules: [], fallback: [] };
    }
  }
  async function readSave2() {
    try {
      const payload = await fetchJson2(`${ROUTE4}/api/state`);
      if (payload && payload.state) return payload.state;
      if (payload && payload.corrupt) return readLocalSave();
    } catch {
      return readLocalSave();
    }
    return readLocalSave();
  }
  function readLocalSave() {
    try {
      const raw = window.localStorage.getItem(LS_KEY3);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.kind === "fishhome-state" ? parsed : null;
    } catch {
      return null;
    }
  }
  function writeLocalSave(home) {
    try {
      window.localStorage.setItem(LS_KEY3, JSON.stringify(home));
    } catch {
    }
  }
  async function loadCharacterActions2(pack) {
    const stamp = `${pack && typeof pack.version === "string" && pack.version !== "" ? `?v=${encodeURIComponent(pack.version)}` : "?"}${pack && pack.version ? "&" : ""}t=${Math.floor(Date.now() / 6e4)}`;
    try {
      const index = await fetchJson2(`${ROUTE4}/pack/actions/index.json${stamp}`);
      const names = Array.isArray(index && index.actions) ? index.actions : [];
      const list = [];
      for (const name of names) {
        if (typeof name !== "string" || name === "") continue;
        try {
          const action = await fetchJson2(`${ROUTE4}/pack/actions/${encodeURIComponent(name)}.json${stamp}`);
          if (!action || !Array.isArray(action.frames) || action.frames.length === 0) continue;
          list.push({
            id: `action:${action.id || name}`,
            name: action.name || action.id || name,
            tags: Array.isArray(action.tags) ? action.tags : [action.id || name],
            // 动作可以自带显示格（图纸格子比例不同时用），必须带下去
            cell: Array.isArray(action.cell) && action.cell.length >= 2 ? action.cell : void 0,
            version: stamp ? stamp.slice(3) : void 0,
            scale: Number(action.scale) > 0 ? Number(action.scale) : void 0,
            randomStart: action.randomStart === true ? true : void 0,
            hold: action.hold === true ? true : void 0,
            groupSize: Number(action.groupSize) > 1 ? Number(action.groupSize) : void 0,
            bubble: action.bubble && typeof action.bubble === "object" ? action.bubble : void 0,
            frames: action.frames.map((frame) => ({
              asset: frame.asset || action.asset || "sheet",
              rect: frame.rect,
              durationMs: frame.durationMs,
              squash: Number(frame.squash) > 0 ? Number(frame.squash) : 0,
              // 秋千用：这一帧对应哪个相位（front/center/back），别在映射时丢掉
              phase: typeof frame.phase === "string" && frame.phase !== "" ? frame.phase : void 0
            }))
          });
        } catch {
        }
      }
      if (list.length > 0) return list;
    } catch {
    }
    try {
      const animationsFile = encodeURIComponent(pack && pack.animations || "animations.json");
      const animations = await fetchJson2(`${ROUTE4}/pack/${animationsFile}${stamp}`);
      return Array.isArray(animations) ? animations : [];
    } catch {
      return [];
    }
  }
  async function writeSave2(home) {
    writeLocalSave(home);
    try {
      const response = await fetch(`${ROUTE4}/api/state`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(home)
      });
      return response.ok;
    } catch {
      return false;
    }
  }
  function spriteRectSignature(sprite) {
    return Array.isArray(sprite && sprite.rect) ? sprite.rect.map(Number).join(",") : "";
  }
  var EVENT_IDS = ["idle", "read", "work", "window", "play", "stretch", "snack", "nap", "sleep"];
  function cloneJson(value) {
    return value === void 0 ? value : JSON.parse(JSON.stringify(value));
  }
  function stripRuntimeKeys(value) {
    if (Array.isArray(value)) return value.map(stripRuntimeKeys);
    if (value && typeof value === "object") {
      const out = {};
      for (const key of Object.keys(value)) {
        if (key.startsWith("__")) continue;
        out[key] = stripRuntimeKeys(value[key]);
      }
      return out;
    }
    return value;
  }

  // src/store-scene.js
  var store_scene_exports = {};
  __export(store_scene_exports, {
    SCENE_METHODS: () => SCENE_METHODS
  });
  var { LS_KEY: LS_KEY4, ROUTE: ROUTE5 } = env_exports;
  var { localeRef: localeRef3, makeTranslate: makeTranslate3 } = locale_exports;
  var { SPOTS: SPOTS4, applyEvents: applyEvents3, behaviorByKey: behaviorByKey3, currentWeather: currentWeather3, defaultBehavior: defaultBehavior3, fillText: fillText3, pushLog: pushLog3 } = model_exports;
  var { project: project2 } = scene_geom_exports;
  var { applyBackground: applyBackground2, applyFurniture: applyFurniture3, applyScene: applyScene2, furnitureRef: furnitureRef2, resolveDataPath: resolveDataPath2, sceneRef: sceneRef2 } = scene_data_exports;
  var { EVENT_IDS: EVENT_IDS2, cloneJson: cloneJson2, fetchJson: fetchJson3 } = store_save_exports;
  var { HomeStore: HomeStore3 } = store_exports;
  var SCENE_METHODS = {
    /**
     * 读场景定义（scene.json + background.json）。
     * 读不到就退回内置默认房间，不让整块面板挂掉。
     */
    /** 点门出门：切到另一个场景（她自己留不留下由 bringPetHere 决定） */
    async gotoScene(mapId2) {
      if (typeof mapId2 !== "string" || mapId2 === "") return false;
      const now = Date.now();
      if (this.home) {
        pushLog3(this.home, now, "roomOut", { map: mapId2 });
        if (this.home.character) {
          this.home.character.emote = { tag: "walk", until: now + 1400 };
          const translate = makeTranslate3(localeRef3.value);
          this.home.character.say = { text: fillText3(translate("door.leave"), this.home), until: now + 2600 };
        }
        this.publish();
      }
      await this.setMap(mapId2);
      return true;
    },
    /** 当前场景 id（localStorage 记住，下次打开还是它） */
    currentMap() {
      try {
        const saved = window.localStorage.getItem(`${LS_KEY4}:map`);
        if (typeof saved === "string" && saved !== "") return saved;
      } catch {
      }
      return "";
    },
    /** 切场景：重新拉 scene/background/furniture/events */
    /**
    * 拉一次真实天气（Host 负责请求 + 6h 缓存），把结果写进 props。
    * 没开开关 / 没坐标 / 请求失败 → 什么都不改，花园继续用按日期摇号的天气。
    */
    async refreshWeather() {
      const home = this.home;
      if (!home || !home.world || !home.world.props) return false;
      const props = home.world.props;
      if (props.weatherEnabled !== true) return false;
      const lat = Number(props.weatherLat);
      const lon = Number(props.weatherLon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return false;
      const place = encodeURIComponent(String(props.weatherPlace || ""));
      try {
        const response = await fetch(ROUTE5 + "/api/weather?lat=" + lat + "&lon=" + lon + "&place=" + place, {
          headers: { accept: "application/json" }
        });
        if (!response.ok) return false;
        const data = await response.json();
        if (!data || data.ok !== true) return false;
        const hourly = Array.isArray(data.hourly) ? data.hourly : [];
        let temp = Number(data.current && data.current.temp);
        let code = Number(data.current && data.current.code);
        if (hourly.length > 0) {
          let hh = (/* @__PURE__ */ new Date()).getHours();
          let mm = (/* @__PURE__ */ new Date()).getMinutes();
          try {
            if (data.timezone) {
              const parts = (/* @__PURE__ */ new Date()).toLocaleString("en-US", { timeZone: data.timezone, hour12: false, hour: "2-digit", minute: "2-digit" });
              const [h2, m2] = parts.split(":").map(Number);
              if (Number.isFinite(h2) && Number.isFinite(m2)) {
                hh = h2 % 24;
                mm = m2;
              }
            }
          } catch {
          }
          const hourOf = (entry) => Number(String(entry.hour || "").slice(0, 2));
          const nowIndex = hourly.findIndex((entry) => hourOf(entry) === hh);
          if (nowIndex >= 0) {
            const a = hourly[nowIndex];
            const b = hourly[nowIndex + 1] || a;
            const k = Math.max(0, Math.min(1, mm / 60));
            const ta = Number(a.temp);
            const tb = Number(b.temp);
            const ha = Number(a.code);
            if (Number.isFinite(ta)) temp = Number.isFinite(tb) ? ta + (tb - ta) * k : ta;
            if (Number.isFinite(ha)) code = ha;
            const cloudA = Number(a.cloud);
            if (Number.isFinite(cloudA)) props.liveCloud = cloudA;
            const snowA = Number(a.snow);
            if (Number.isFinite(snowA)) props.liveSnow = snowA;
          }
        }
        if (!Number.isFinite(temp) || !Number.isFinite(code)) return false;
        props.liveWeatherTemp = temp;
        props.liveWeatherCode = code;
        props.liveWeatherAt = Date.now();
        home.world.weather = currentWeather3(home);
        if (typeof this.publish === "function") this.publish();
        if (typeof this.scheduleSave === "function") this.scheduleSave(800);
        return true;
      } catch {
        return false;
      }
    },
    /** 固定花园天气（调试/预览用），空字符串 = 恢复自动 */
    setWeatherOverride(value) {
      const next = value ? String(value) : "";
      if (next) this.home.world.weatherOverride = next;
      else delete this.home.world.weatherOverride;
      this.home.world.weather = next || void 0;
      if (typeof this.publish === "function") this.publish();
    },
    async setMap(mapId2) {
      if (typeof mapId2 !== "string" || mapId2 === "") return false;
      try {
        window.localStorage.setItem(`${LS_KEY4}:map`, mapId2);
      } catch {
      }
      this.history = [];
      const loaded = await this.loadScene({ map: mapId2 });
      if (loaded !== true) return false;
      this.meta = { ...this.meta || {}, map: mapId2, mapPath: `maps/${mapId2}/scene.json` };
      this.publish();
      return true;
    },
    /** data/maps 下有哪些场景（Host 提供；老版本 Host 没有这个接口就只会返回当前场景） */
    async loadMaps() {
      try {
        const data = await fetchJson3(`${ROUTE5}/api/maps`);
        if (Array.isArray(data && data.maps) && data.maps.length > 0) return data.maps;
      } catch {
      }
      try {
        const fallback = await fetchJson3(`${ROUTE5}/data/maps/index.json`);
        if (Array.isArray(fallback && fallback.maps) && fallback.maps.length > 0) return fallback.maps;
      } catch {
      }
      return [];
    },
    /** 重新读一遍当前场景（改完 data/ 下的 JSON 后不用重启插件） */
    async reloadScene() {
      const mapId2 = this.sceneDoc && this.sceneDoc.id || this.home && this.home.world && this.home.world.map || this.meta && this.meta.map;
      if (!mapId2 || typeof this.loadScene !== "function") return false;
      try {
        await this.loadScene(mapId2);
        if (typeof this.publish === "function") this.publish();
        return true;
      } catch {
        return false;
      }
    },
    async loadScene(meta) {
      const token = (this.sceneToken || 0) + 1;
      this.sceneToken = token;
      const alive = () => this.sceneToken === token;
      const mapPath = typeof meta.mapPath === "string" && meta.mapPath !== "" ? meta.mapPath : `maps/${typeof meta.map === "string" && meta.map !== "" ? meta.map : "bedroom"}/scene.json`;
      this.mapPath = mapPath;
      try {
        const scene = await fetchJson3(`${ROUTE5}/data/${mapPath}`);
        if (!alive()) return false;
        const bgFile = scene && typeof scene.background === "string" && scene.background !== "" ? scene.background : "background.json";
        const bgPath = resolveDataPath2(mapPath, bgFile);
        const bg = await fetchJson3(`${ROUTE5}/data/${bgPath}`);
        if (!alive()) return false;
        const list = scene && Array.isArray(scene.furniture) ? scene.furniture : [];
        const defs = await Promise.all(list.map(async (id) => {
          if (typeof id !== "string" || id === "") return null;
          try {
            return await fetchJson3(`${ROUTE5}/data/${resolveDataPath2(mapPath, `furniture/${id}.json`)}`);
          } catch {
            return null;
          }
        }));
        if (!alive()) return false;
        const eventList = scene && Array.isArray(scene.events) && scene.events.length > 0 ? scene.events : EVENT_IDS2;
        const eventDefs = await Promise.all(eventList.map(async (id) => {
          if (typeof id !== "string" || id === "") return null;
          try {
            return await fetchJson3(`${ROUTE5}/data/${resolveDataPath2(mapPath, `events/${id}.json`)}`);
          } catch {
            return null;
          }
        }));
        if (!alive()) return false;
        const loaded = defs.filter(Boolean);
        const loadedEvents = eventDefs.filter(Boolean);
        const sceneId = scene && typeof scene.id === "string" ? scene.id : "";
        if (sceneId) for (const def of loaded) def.__scene = sceneId;
        applyScene2(scene);
        applyBackground2(bg);
        applyFurniture3(loaded);
        let allEvents = loadedEvents;
        try {
          const res = await fetchJson3(`${ROUTE5}/api/events`);
          if (res && res.ok === true && Array.isArray(res.events) && res.events.length > 0) {
            allEvents = res.events.map((item) => ({
              ...item,
              room: typeof item.room === "string" && item.room !== "" ? item.room : item.map
            }));
          }
        } catch {
        }
        if (!alive()) return false;
        applyEvents3(allEvents);
        this.eventsGlobal = cloneJson2(allEvents);
        if (this.home && this.home.world && scene && scene.id === this.home.world.map) {
          this.home.world.mapName = scene.name && (scene.name.zh || scene.name.en) || scene.id;
        }
        this.furnitureSource = cloneJson2(loaded);
        this.sceneDoc = cloneJson2(scene) || null;
        this.sceneSource = cloneJson2(scene) || null;
        this.sceneDirty = false;
        this.removedFurniture = [];
        this.eventsSource = cloneJson2(loadedEvents);
        this.sceneWarning = null;
        return true;
      } catch (error) {
        if (!alive()) return false;
        applyScene2(null);
        applyBackground2(null);
        this.sceneWarning = error instanceof Error ? error.message : String(error);
        return false;
      }
    },
    furnitureUrl(id) {
      return `${ROUTE5}/data/${resolveDataPath2(this.mapPath || "maps/bedroom/scene.json", `furniture/${id}.json`)}`;
    },
    /** 某个互动物在画面上的 x（用来决定往哪边偏头）。interact 的 target 和数据的 click 不是一套名字，这里做映射 */
    targetScreenX(target) {
      const aliases = {
        desk: ["work", "desk"],
        work: ["work", "desk"],
        bookshelf: ["read", "shelf"],
        read: ["read", "shelf"],
        window: ["window", "curtainOpen"],
        curtain: ["curtainOpen", "window"],
        bed: ["bed"],
        deskLamp: ["deskLamp", "lamp"],
        bedLamp: ["bedLamp"],
        whale: ["play", "whale"],
        play: ["play", "whale"]
      }[target] || [target];
      for (const def of furnitureRef2.value) {
        const click = def.click || {};
        const keys = [def.id, click.id, click.key].filter(Boolean);
        if (!keys.some((key) => aliases.includes(key))) continue;
        const part = (def.parts || []).find((item) => item.sprite && Array.isArray(item.sprite.rect));
        if (part) return Number(part.sprite.rect[0]) + Number(part.sprite.rect[2]) / 2;
      }
      return null;
    },
    /** 角色当前站在画面的 x */
    characterScreenX() {
      const behavior = behaviorByKey3(this.home.character.behaviorId, this.home.world && this.home.world.map) || defaultBehavior3(this.home.world && this.home.world.map);
      const spot = SPOTS4[behavior.spot] || SPOTS4.center;
      return project2(spot.fx, spot.fy)[0];
    },
    /** 往 target 偏一下头（dir = 1 右 / -1 左） */
    leanToward(target) {
      const targetX = typeof target === "number" ? target : this.targetScreenX(target);
      const selfX = this.characterScreenX();
      if (!Number.isFinite(targetX)) return;
      const dir = targetX < selfX ? -1 : 1;
      this.home.character.lean = { dir, until: Date.now() + 1200 };
      this.home.character.face = dir;
    },
    /** 她当前所在的场景 id（存档里那个） */
    petScene() {
      return this.home && this.home.world ? this.home.world.map || "" : "";
    },
    /** 你正在看的场景 id */
    viewScene() {
      const sceneId = sceneRef2.value && typeof sceneRef2.value.id === "string" ? sceneRef2.value.id : "";
      return sceneId || this.meta && this.meta.map || "";
    },
    /**
     * 让大肥鱼到「你现在看的这个房间」来。
     * 手动切场景不会调用它（你只是去别的房间看了一眼）；互动或点名才会。
     */
    bringPetHere() {
      const view = this.viewScene();
      if (!view || !this.home || !this.home.world) return false;
      if (this.home.world.map === view) return false;
      this.home.world.map = view;
      const name = sceneRef2.value && sceneRef2.value.name;
      this.home.world.mapName = name && (name.zh || name.en) || view;
      const last = this.home.log && this.home.log[0];
      if (!last || last.code !== "move" || Date.now() - last.at > 2 * 60 * 1e3) {
        pushLog3(this.home, Date.now(), "move", null);
      }
      return true;
    }
  };
  Object.assign(HomeStore3.prototype, SCENE_METHODS);

  // src/store-edit.js
  var store_edit_exports = {};
  __export(store_edit_exports, {
    EDIT_METHODS: () => EDIT_METHODS
  });
  var { ROUTE: ROUTE6 } = env_exports;
  var { BEHAVIORS: BEHAVIORS3, applyEvents: applyEvents4 } = model_exports;
  var { DEFAULT_FURNITURE: DEFAULT_FURNITURE2, applyFurniture: applyFurniture4, furnitureRef: furnitureRef3, geom: geom3 } = scene_data_exports;
  var { cloneJson: cloneJson3, fetchJson: fetchJson4, spriteRectSignature: spriteRectSignature2, stripRuntimeKeys: stripRuntimeKeys2 } = store_save_exports;
  var { HomeStore: HomeStore4 } = store_exports;
  var EDIT_METHODS = {
    /** 选中件的 part 拿一份深拷贝改完再整体替换，保证 React 能看出变化 */
    updatePart(defId, partId, mutate) {
      const defs = cloneJson3(furnitureRef3.value);
      const def = defs.find((item) => item.id === defId);
      if (!def) return false;
      const part = def.parts.find((item) => (item.id || "part") === partId);
      if (!part) return false;
      mutate(part);
      applyFurniture4(defs);
      this.publish();
      return true;
    },
    /**
     * 同一件家具里的「状态变体」（比如书桌的关灯/开灯两张）在改位置、尺寸、角度、层级时
     * 要整组一起改，否则切换状态会跳。
     *
     * 分组规则（按优先级）：
     *   1. 显式写了 `sprite.group: "body"` → 同名 group 一起改（推荐，位置漂了也不会分家）
     *   2. 没写 group → 退回到「rect 完全一样」的旧判定
     *
     * build(target) 返回 { sprite?, part? }：按目标算出要写的值，
     * 整组都写同一份，所以即使某个变体之前漂了，改一次就对回一起。
     */
    applyToVariantGroup(defId, partId, build) {
      const defs = cloneJson3(furnitureRef3.value);
      const def = defs.find((item) => item.id === defId);
      if (!def) return false;
      if (partId === "*") {
        this.pushHistory(`${defId}:*`);
        for (const part of def.parts) {
          const change2 = build(part);
          if (!change2) continue;
          if (change2.part) Object.assign(part, change2.part);
          if (change2.sprite && part.sprite) Object.assign(part.sprite, change2.sprite);
        }
        applyFurniture4(defs);
        this.publish();
        return true;
      }
      const target = def.parts.find((item) => (item.id || "part") === partId);
      if (!target) return false;
      const targetSprite = target.sprite;
      const group = targetSprite && typeof targetSprite.group === "string" ? targetSprite.group : "";
      const signature = targetSprite ? spriteRectSignature2(targetSprite) : null;
      const change = build(target);
      if (!change) return false;
      this.pushHistory(`${defId}:${partId}`);
      const sameGroup = (part) => {
        if (part === target) return true;
        if (!targetSprite || !part.sprite) return false;
        const partGroup = typeof part.sprite.group === "string" ? part.sprite.group : "";
        if (group !== "" && partGroup === group) return true;
        if (group === "" && partGroup === "" && signature !== "" && spriteRectSignature2(part.sprite) === signature) return true;
        return false;
      };
      for (const part of def.parts) {
        if (!sameGroup(part)) continue;
        if (change.part) Object.assign(part, change.part);
        if (change.sprite) {
          if (!part.sprite) continue;
          Object.assign(part.sprite, change.sprite);
        }
      }
      applyFurniture4(defs);
      this.publish();
      return true;
    },
    /** 屏幕像素位移 → 素材图直接改 rect；preset 换算成地板 offset */
    /** 拖拽过程中的实时移动：不写历史（进入拖拽时只记一次） */
    movePartLive(defId, partId, dxPx, dyPx) {
      const prev = this._suppressHistory;
      this._suppressHistory = true;
      try {
        return this.movePart(defId, partId, dxPx, dyPx);
      } finally {
        this._suppressHistory = prev;
      }
    },
    movePart(defId, partId, dxPx, dyPx) {
      if (!Number.isFinite(dxPx) || !Number.isFinite(dyPx)) return false;
      return this.applyToVariantGroup(defId, partId, (part) => {
        if (part.sprite && Array.isArray(part.sprite.rect)) {
          const rect = part.sprite.rect.map(Number);
          return { sprite: { rect: [rect[0] + dxPx, rect[1] + dyPx, rect[2], rect[3]] } };
        }
        const fx = (dxPx / geom3.kx + dyPx / geom3.ky) / 2;
        const fy = (dyPx / geom3.ky - dxPx / geom3.kx) / 2;
        const offset = part.offset || { fx: 0, fy: 0 };
        return {
          part: {
            offset: {
              fx: Math.round(((Number(offset.fx) || 0) + fx) * 100) / 100,
              fy: Math.round(((Number(offset.fy) || 0) + fy) * 100) / 100
            }
          }
        };
      });
    },
    movePartByGrid(defId, partId, dfx, dfy) {
      if (!Number.isFinite(dfx) || !Number.isFinite(dfy)) return false;
      return this.updatePart(defId, partId, (part) => {
        const offset = part.offset || { fx: 0, fy: 0 };
        part.offset = {
          fx: Math.round(((Number(offset.fx) || 0) + dfx) * 100) / 100,
          fy: Math.round(((Number(offset.fy) || 0) + dfy) * 100) / 100
        };
      });
    },
    bumpPartZ(defId, partId, delta) {
      return this.applyToVariantGroup(defId, partId, (part) => ({
        part: { z: (Number(part.z) || 0) + delta }
      }));
    },
    /** 改之前先拍一张快照；同一个物件 600ms 内的连续改动合并成一步（拖拽/长按方向键不会塞满历史） */
    pushHistory(...args) {
      if (this._suppressHistory) return;
      return this.pushHistoryInner(...args);
    },
    pushHistoryInner(key = "") {
      const now = Date.now();
      if (key && key === this.historyKey && now - this.historyAt < 600) {
        this.historyAt = now;
        return;
      }
      this.history.push({
        furniture: cloneJson3(furnitureRef3.value),
        removed: this.removedFurniture.slice()
      });
      if (this.history.length > 60) this.history.shift();
      this.historyKey = key;
      this.historyAt = now;
    },
    canUndo() {
      return this.history.length > 0;
    },
    /**
     * 用系统默认程序打开配置文件，或在资源管理器里定位。
     * target 形如 data/maps/living/scene.json、pack/pet.json、save/state.json
     */
    /** data/… pack/… save/… → 绝对路径（DSH 的原生打开要绝对路径） */
    absolutePathFor(target) {
      const meta = this.meta || {};
      const match = /^(data|pack|save)\/(.+)$/.exec(String(target || ""));
      if (!match) return "";
      const root = match[1] === "data" ? meta.dataDir : match[1] === "pack" ? meta.packDir : meta.saveDir;
      if (typeof root !== "string" || root === "") return "";
      const base = root.replace(/\\/g, "/").replace(/\/+$/, "");
      return `${base}/${match[2]}`;
    },
    async openPath(kind, target) {
      const mode = kind === "folder" || kind === "reveal" ? kind : "file";
      const absolute = this.absolutePathFor(target);
      if (absolute !== "" && typeof this.openRemote === "function") {
        let remoteTarget = absolute;
        let remoteReveal = mode === "reveal";
        if (mode === "folder") {
          try {
            const probe = await fetchJson4(`${ROUTE6}/api/probe`, {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ path: target })
            });
            if (probe && probe.ok && probe.child) {
              remoteTarget = String(probe.child).replace(/\\/g, "/");
              remoteReveal = true;
            }
          } catch {
          }
        }
        const remote = await this.openRemote(remoteTarget, remoteReveal);
        if (remote === "ok") return { ok: true, error: "", openedWith: "dsh", absolute };
        if (remote !== "unavailable") {
          return { ok: false, error: `DSH \u539F\u751F\u6253\u5F00\u5931\u8D25\uFF1A${remote}`, openedWith: "", absolute };
        }
        this.lastOpenRemoteError = remote;
      }
      if (mode !== "file" && typeof this.openRemote !== "function") {
        return {
          ok: false,
          error: "\u5F53\u524D\u73AF\u5883\u62FF\u4E0D\u5230 DSH \u7684\u539F\u751F\u6253\u5F00\u901A\u9053\uFF08ctx.remote\uFF09\uFF0C\u65E0\u6CD5\u6253\u5F00\u76EE\u5F55\uFF1B\u8DEF\u5F84\u5DF2\u590D\u5236",
          openedWith: "",
          absolute
        };
      }
      try {
        const payload = await fetchJson4(`${ROUTE6}/api/open`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ kind: mode, path: target })
        });
        const remoteNote = this.lastOpenRemoteError && this.lastOpenRemoteError !== "unavailable" ? ` \uFF5C DSH \u539F\u751F\u6253\u5F00\uFF1A${this.lastOpenRemoteError}` : "";
        return {
          ok: !!(payload && payload.ok),
          error: payload && payload.error ? `${String(payload.error)}${remoteNote}` : "",
          // electron / spawn / dry-run：看出到底走的哪条路（排查「提示成功但没窗口」）
          openedWith: payload && payload.openedWith ? String(payload.openedWith) : "",
          absolute: payload && payload.absolute ? String(payload.absolute) : ""
        };
      } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : String(error) };
      }
    },
    /** 保存房间截图：把客户端栅格化的 PNG 交给 Host 落到 test/shots（本地调试用，不进仓库） */
    async saveShot(payload) {
      try {
        const data = await fetchJson4(`${ROUTE6}/api/shot`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload)
        });
        const ok = !!(data && data.ok);
        return {
          ok,
          error: data && data.error ? String(data.error) : "",
          file: data && data.file ? String(data.file) : "",
          dir: data && data.dir ? String(data.dir) : ""
        };
      } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : String(error), file: "", dir: "" };
      }
    },
    /** 回退一步：家具表、删除清单、scene 清单一起回滚 */
    undo() {
      const snapshot = this.history.pop();
      if (!snapshot) return false;
      this.historyKey = "";
      this.historyAt = 0;
      this.removedFurniture = (snapshot.removed || []).slice();
      applyFurniture4(snapshot.furniture);
      this.syncSceneFurniture(snapshot.furniture.map((def) => def.id));
      this.publish();
      return true;
    },
    /** scene.json 的 furniture 清单跟着内存里的家具表走 */
    syncSceneFurniture(ids) {
      if (!this.sceneDoc) return;
      this.sceneDoc.furniture = ids.slice();
      this.sceneDirty = true;
    },
    /** 新建一件家具：先给个占位块（没有图），选中后可以用「换图」换成素材 */
    addFurniture() {
      this.pushHistory("add");
      const defs = cloneJson3(furnitureRef3.value);
      let index = 1;
      let id = `item-${index}`;
      while (defs.some((def) => def.id === id)) {
        index += 1;
        id = `item-${index}`;
      }
      defs.push({
        id,
        name: { zh: "\u65B0\u5BB6\u5177", en: "New item" },
        type: "furniture",
        parts: [
          {
            id: "body",
            z: 90,
            sprite: { rect: [430, 250, 160, 160] }
          }
        ]
      });
      this.removedFurniture = this.removedFurniture.filter((gone) => gone !== id);
      applyFurniture4(defs);
      this.syncSceneFurniture(defs.map((def) => def.id));
      this.publish();
      return id;
    },
    /** 复制一件家具：新 id 自动避让，精灵图往右前挪一格 */
    duplicateFurniture(defId) {
      const defs = cloneJson3(furnitureRef3.value);
      const source = defs.find((def) => def.id === defId);
      if (!source) return null;
      this.pushHistory("duplicate");
      let index = 1;
      let id = `${defId}-copy`;
      while (defs.some((def) => def.id === id)) {
        index += 1;
        id = `${defId}-copy${index}`;
      }
      const copy = cloneJson3(source);
      copy.id = id;
      for (const part of copy.parts || []) {
        if (part.sprite && Array.isArray(part.sprite.rect)) {
          const rect = part.sprite.rect.map(Number);
          part.sprite.rect = [rect[0] + geom3.kx, rect[1] + geom3.ky, rect[2], rect[3]];
        } else {
          const offset = part.offset || { fx: 0, fy: 0 };
          part.offset = { fx: Math.round(((Number(offset.fx) || 0) + 1) * 100) / 100, fy: offset.fy || 0 };
        }
      }
      defs.push(copy);
      this.removedFurniture = this.removedFurniture.filter((gone) => gone !== id);
      applyFurniture4(defs);
      this.syncSceneFurniture(defs.map((def) => def.id));
      this.publish();
      return id;
    },
    /**
     * 复制「选中的部件」（比如石头路里的一块石头），不是整件家具。
     * 新部件偏移一个等距格，id 自动避让。
     */
    duplicatePart(defId, partId) {
      const defs = cloneJson3(furnitureRef3.value);
      const def = defs.find((item) => item.id === defId);
      if (!def || !Array.isArray(def.parts) || partId === "*") return null;
      const index = def.parts.findIndex((part) => (part.id || "part") === partId);
      if (index < 0) return null;
      const source = def.parts[index];
      this.pushHistory("duplicate-part");
      const copy = cloneJson3(source);
      let n = 1;
      const baseId = source.id || "part";
      let id = `${baseId}-copy`;
      while (def.parts.some((part) => (part.id || "") === id)) {
        n += 1;
        id = `${baseId}-copy${n}`;
      }
      copy.id = id;
      if (copy.sprite && Array.isArray(copy.sprite.rect)) {
        const rect = copy.sprite.rect.map(Number);
        copy.sprite.rect = [rect[0] + geom3.kx, rect[1] + geom3.ky, rect[2], rect[3]];
      }
      def.parts.splice(index + 1, 0, copy);
      applyFurniture4(defs);
      this.publish();
      return { defId, partId: id };
    },
    /** 删除一件家具：先从内存里拿掉，保存时才真正删文件 */
    removeFurniture(defId) {
      this.pushHistory("remove");
      const defs = cloneJson3(furnitureRef3.value);
      const index = defs.findIndex((def) => def.id === defId);
      if (index < 0) return false;
      defs.splice(index, 1);
      if (!this.removedFurniture.includes(defId)) this.removedFurniture.push(defId);
      applyFurniture4(defs);
      this.syncSceneFurniture(defs.map((def) => def.id));
      this.publish();
      return true;
    },
    /** 把当前家具定义逐件写回 data/（每件一个文件），并同步 scene.json / 删掉被移除的文件 */
    async saveFurniture() {
      const defs = furnitureRef3.value.map((def) => stripRuntimeKeys2(def));
      let saved = 0;
      for (const def of defs) {
        if (!def || typeof def.id !== "string") continue;
        const response = await fetch(this.furnitureUrl(def.id), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(def)
        });
        if (!response.ok) {
          throw new Error(`\u4FDD\u5B58 ${def.id} \u5931\u8D25\uFF1AHTTP ${response.status}`);
        }
        saved += 1;
      }
      if (this.sceneDirty && this.sceneDoc) {
        const response = await fetch(`${ROUTE6}/data/${this.mapPath || "maps/bedroom/scene.json"}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(this.sceneDoc)
        });
        if (!response.ok) throw new Error(`\u4FDD\u5B58 scene.json \u5931\u8D25\uFF1AHTTP ${response.status}`);
        this.sceneSource = cloneJson3(this.sceneDoc);
        this.sceneDirty = false;
      }
      for (const gone of this.removedFurniture.splice(0)) {
        const response = await fetch(this.furnitureUrl(gone), { method: "DELETE" });
        if (!response.ok && response.status !== 404) {
          throw new Error(`\u5220\u9664 ${gone} \u5931\u8D25\uFF1AHTTP ${response.status}`);
        }
      }
      this.furnitureSource = cloneJson3(defs);
      return saved;
    },
    /** 放弃未保存的改动，回到上次读到的状态 */
    discardFurniture() {
      applyFurniture4(cloneJson3(this.furnitureSource || DEFAULT_FURNITURE2));
      this.sceneDoc = cloneJson3(this.sceneSource);
      this.sceneDirty = false;
      this.removedFurniture = [];
      this.publish();
    },
    /** 只对素材图有意义：绕支点转 deg 度 */
    rotatePart(defId, partId, deg) {
      if (!Number.isFinite(deg)) return false;
      return this.applyToVariantGroup(defId, partId, (part) => {
        if (!part.sprite) return null;
        const next = (Number(part.sprite.rotate) || 0) + deg;
        return { sprite: { rotate: Math.round(next * 10) / 10 } };
      });
    },
    /** 平行四边形畸变：sprite.skew 存斜率（tan），0 = 正对镜头，0.375 = 跟墙/地平行 */
    setPartSkew(defId, partId, value) {
      const num = Number(value);
      if (!Number.isFinite(num)) return false;
      const clamped = Math.max(-0.8, Math.min(0.8, num));
      return this.applyToVariantGroup(defId, partId, (part) => {
        if (!part.sprite) return null;
        return { sprite: { skew: Math.round(clamped * 1e3) / 1e3 } };
      });
    },
    /** 左右镜像 */
    flipPart(defId, partId) {
      return this.applyToVariantGroup(defId, partId, (part) => {
        if (!part.sprite) return null;
        return { sprite: { flipX: part.sprite.flipX !== true } };
      });
    },
    /** 改素材图的显示尺寸（底边保持不动） */
    resizePart(defId, partId, width, height) {
      return this.applyToVariantGroup(defId, partId, (part) => {
        if (!part.sprite || !Array.isArray(part.sprite.rect)) return null;
        const rect = part.sprite.rect.map(Number);
        const w = Math.max(8, Math.round(Number(width) || rect[2]));
        const hh = Math.max(8, Math.round(Number(height) || rect[3]));
        return { sprite: { rect: [rect[0], rect[1] + (rect[3] - hh), w, hh] } };
      });
    },
    /**
     * 换图：只换源、不动尺寸（尺寸自己用「尺寸」两个数字框调），
     * 这样换状态图不会把调好的大小重置掉。
     */
    setPartImage(defId, partId, src) {
      if (typeof src !== "string" || src === "") return false;
      return this.updatePart(defId, partId, (part) => {
        if (!part.sprite) return;
        part.sprite.src = src;
        if (!Array.isArray(part.sprite.rect)) part.sprite.rect = [320, 220, 200, 200];
      });
    },
    /** 角色包目录里能用哪些图（换图下拉框） */
    async loadPackFiles() {
      if (Array.isArray(this.packFiles)) return this.packFiles;
      try {
        const data = await fetchJson4(`${ROUTE6}/api/pack-files`);
        this.packFiles = Array.isArray(data.files) ? data.files : [];
      } catch {
        this.packFiles = [];
      }
      return this.packFiles;
    },
    /** 改称呼 / 自称 / 房间名：纯显示字段，立刻存档 */
    updateProfile(patch) {
      if (!this.home || !patch || typeof patch !== "object") return false;
      const clean = (value, fallback, max) => {
        if (typeof value !== "string") return fallback;
        const trimmed = value.trim().slice(0, max);
        return trimmed === "" ? fallback : trimmed;
      };
      const props = this.home.world.props;
      if (typeof patch.weatherEnabled === "boolean") props.weatherEnabled = patch.weatherEnabled;
      if (typeof patch.weatherPlace === "string") {
        const place = patch.weatherPlace.trim().slice(0, 16);
        props.weatherPlace = place === "" ? "\u6210\u90FD" : place;
      }
      for (const [key, fallback, max] of [["weatherLat", 30.5728, 90], ["weatherLon", 104.0668, 180]]) {
        if (patch[key] === void 0) continue;
        const value = Number(patch[key]);
        if (Number.isFinite(value) && Math.abs(value) <= max) props[key] = value;
        else if (String(patch[key]).trim() === "") props[key] = fallback;
      }
      this.home.characterName = clean(patch.characterName, this.home.characterName, 12);
      this.home.selfName = clean(patch.selfName, this.home.selfName, 8);
      this.home.roomName = clean(patch.roomName, this.home.roomName, 16);
      this.home.userName = clean(patch.userName, this.home.userName, 8);
      this.publish();
      this.scheduleSave(600);
      return true;
    },
    /** 改一个事件定义（内存里，保存才写盘） */
    updateEvent(id, raw) {
      if (!raw || typeof raw !== "object") return false;
      const list = cloneJson3(BEHAVIORS3);
      const place = raw.map || raw.room || "";
      const index = list.findIndex((event) => event.id === id && (!place || (event.map || event.room) === place));
      if (index < 0) return false;
      list[index] = { ...raw, id };
      applyEvents4(list);
      this.publish();
      return true;
    },
    /** 把事件表逐件写回 data/maps/<map>/events/*.json */
    async saveEvents() {
      let saved = 0;
      for (const event of BEHAVIORS3) {
        const place = event.map || event.room || (this.mapPath || "maps/bedroom/scene.json").split("/")[1] || "bedroom";
        const response = await fetch(`${ROUTE6}/data/maps/${place}/events/${event.id}.json`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(event)
        });
        if (!response.ok) throw new Error(`\u4FDD\u5B58\u4E8B\u4EF6 ${event.id} \u5931\u8D25\uFF1AHTTP ${response.status}`);
        saved += 1;
      }
      this.eventsSource = cloneJson3(BEHAVIORS3);
      return saved;
    }
  };
  Object.assign(HomeStore4.prototype, EDIT_METHODS);

  // src/store-view.js
  var store_view_exports = {};
  __export(store_view_exports, {
    VIEW_METHODS: () => VIEW_METHODS,
    activitySignature: () => activitySignature
  });
  var { NOTE_MARK: NOTE_MARK3, OFFLINE_MIN_GAP_MS: OFFLINE_MIN_GAP_MS4, ROUTE: ROUTE7, SAVE_DEBOUNCE_MS: SAVE_DEBOUNCE_MS3, SESSION_FLAP_MS: SESSION_FLAP_MS3, SLEEP_ROOM: SLEEP_ROOM3, USER_PRIORITY_MS: USER_PRIORITY_MS3, WORK_NUDGE_MS: WORK_NUDGE_MS3 } = env_exports;
  var { localeRef: localeRef4, makeTranslate: makeTranslate4 } = locale_exports;
  var { BEHAVIORS: BEHAVIORS4, BEHAVIOR_BY_ID: BEHAVIOR_BY_ID3, DEFAULT_PROPS: DEFAULT_PROPS3, behaviorByKey: behaviorByKey4, behaviorKey: behaviorKey3, behaviorKind: behaviorKind3, buildAnimationView: buildAnimationView3, clampNumber: clampNumber5, compositePhaseTables: compositePhaseTables3, defaultBehavior: defaultBehavior4, enterBehavior: enterBehavior3, eventIdMatches: eventIdMatches3, matchReply: matchReply3, normalizeActivity: normalizeActivity3, normalizeHome: normalizeHome4, pickSay: pickSay3, pushLog: pushLog4, refusalText: refusalText3, requestAccepted: requestAccepted3, setActivity: setActivity3, stepHome: stepHome3, swingState: swingState3, timeSnapshot: timeSnapshot3 } = model_exports;
  var { settleOffline: settleOffline3 } = model_offline_exports;
  var { furnitureRef: furnitureRef4, sceneRef: sceneRef3 } = scene_data_exports;
  var { fetchJson: fetchJson5, readSave: readSave3, writeSave: writeSave3 } = store_save_exports;
  var { HomeStore: HomeStore5 } = store_exports;
  function activitySignature(snapshot) {
    if (!snapshot) return "";
    const counters = snapshot.counters || {};
    const recent = Array.isArray(snapshot.recent) ? snapshot.recent[snapshot.recent.length - 1] : null;
    const notes = snapshot.notes || {};
    return [
      snapshot.running,
      counters.messages,
      counters.tools,
      counters.errors,
      counters.workflows,
      counters.subagents,
      recent ? `${recent.at}:${recent.kind}` : "",
      notes.mode,
      notes.pending,
      notes.injected,
      notes.preview,
      notes.pinned,
      notes.targetFull,
      notes.lastReply ? notes.lastReply.at : "",
      Array.isArray(notes.sessions) ? notes.sessions.length : 0
    ].join("|");
  }
  var VIEW_METHODS = {
    buildViews() {
      const assets = this.meta && this.meta.pack && this.meta.pack.assets || {};
      const cell = this.meta && this.meta.pack ? this.meta.pack.canvas : null;
      const animations = this.animations || [];
      const views = {};
      for (const anim of animations) {
        const tags = Array.isArray(anim.tags) && anim.tags.length > 0 ? anim.tags : [anim.id];
        for (const tag of tags) {
          if (typeof tag !== "string" || views[tag]) continue;
          const view = buildAnimationView3(animations, assets, tag, cell);
          if (view) views[tag] = view;
        }
      }
      for (const tag of ["idle", "walk", "read", "work", "play", "stretch", "sleep"]) {
        if (views[tag]) continue;
        const view = buildAnimationView3(animations, assets, tag, cell);
        if (view) views[tag] = view;
      }
      const swingAnim = animations.find((anim) => anim && (anim.id === "swing" || anim.id === "action:swing" || Array.isArray(anim.tags) && anim.tags.includes("swing")));
      if (swingAnim && Array.isArray(swingAnim.frames)) {
        const table = swingAnim.frames.map((frame) => frame && frame.phase || "center");
        if (table.some((p) => p !== "center")) swingState3.phaseTable = table;
        swingState3.frameDurations = swingAnim.frames.map((frame) => Number(frame && frame.durationMs) > 0 ? Number(frame.durationMs) : 1e3);
      }
      for (const anim of animations) {
        const frames = anim && anim.frames;
        if (!Array.isArray(frames) || frames.length === 0) continue;
        const table = frames.map((frame) => frame && frame.phase || "center");
        if (!table.some((p) => p !== "center")) continue;
        const entry = {
          table,
          durations: frames.map((frame) => Number(frame && frame.durationMs) > 0 ? Number(frame.durationMs) : 1e3)
        };
        if (anim.id) compositePhaseTables3[anim.id] = entry;
        for (const tag of anim.tags || []) compositePhaseTables3[tag] = entry;
        compositePhaseTables3[`anim:${anim.id}`] = entry;
      }
      if (!views.idle) {
        const fallback = buildAnimationView3(animations, assets, "idle", cell);
        if (fallback) views.idle = fallback;
      }
      return views;
    },
    tick() {
      if (this.phase !== "ready" || !this.home) return;
      const now = Date.now();
      const gap = now - this.home.updatedAt;
      if (gap > OFFLINE_MIN_GAP_MS4) {
        settleOffline3(this.home, now);
      } else {
        stepHome3(this.home, now);
      }
      this.syncSleepRoom(now);
      this.syncMealRoom(now);
      this.releaseStaleWork(now);
      this.syncMapName();
      this.syncLights();
      this.syncBehaviorRoom();
      this.syncMapName();
      this.syncSleepResume(now);
      void this.refreshActivity();
      this.publish();
      this.scheduleSave();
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
      if (!this.resumeSleepPending) return;
      const home = this.home;
      if (!home || !home.character) return;
      const c = home.character;
      if (now > (Number(this.resumeSleepDeadline) || 0)) {
        this.resumeSleepPending = false;
        this.sawMealAfterWake = false;
        return;
      }
      if (behaviorKind3(c.behaviorId) === "meal" || behaviorKind3(c.behaviorId) === "snack") {
        this.sawMealAfterWake = true;
        return;
      }
      if (!this.sawMealAfterWake) return;
      if (Number(c.satiety) < 60) return;
      const hour = new Date(now).getHours();
      if (hour >= 22 || hour < 6) this.forceBehavior("sleep");
      this.resumeSleepPending = false;
      this.sawMealAfterWake = false;
    },
    /**
     * 「被打扰」的统一反应（数据和代码分离）：
     *   disturb: { chance, hurry, say: [文案 key...], log, arg }
     *   - hurry：把剩余时长压到这么多秒（吃饭时「马上吃完来陪你」）
     *   - say：随机说一句（气泡）
     *   - log：顺便记一条日志（比如做梦）
     */
    applyDisturb(behavior) {
      const d = behavior && behavior.disturb;
      if (!d || typeof d !== "object") return;
      const home = this.home;
      if (!home || !home.character) return;
      const now = Date.now();
      const c = home.character;
      const chance = Number.isFinite(Number(d.chance)) ? Number(d.chance) : 1;
      if (Math.random() > chance) return;
      const hurry = Number(d.hurry);
      if (Number.isFinite(hurry) && hurry > 0 && Number.isFinite(c.until)) {
        c.until = Math.min(c.until, now + hurry * 1e3);
      }
      if (Array.isArray(d.say) && d.say.length > 0) {
        try {
          const t = makeTranslate4(localeRef4.value);
          const key = d.say[Math.floor(Math.random() * d.say.length)];
          const text = runtime.t(key);
          if (text && text !== key) c.say = { text, until: now + 4200 };
        } catch {
        }
      }
      if (typeof d.log === "string" && d.log !== "") pushLog4(home, now, d.log, d.arg || null);
    },
    releaseStaleWork(now) {
      const home = this.home;
      if (!home || !home.character) return;
      const character = home.character;
      if (behaviorKind3(character.behaviorId) !== "work") return;
      const running = Number(this.activity && this.activity.running || 0);
      if (running > 0) return;
      const since = Number(character.since) || 0;
      if (now - since < 90 * 1e3) return;
      const streakStart = Number(this.workStreakStart) || since;
      if (now - streakStart > 90 * 60 * 1e3) {
        this.workBreakUntil = now + 5 * 60 * 1e3;
        this.workStreakStart = 0;
      }
      this.forceBehavior(this.behaviorForRoom("stretch"));
    },
    syncMealRoom(now) {
      const home = this.home;
      if (!home || !home.character || !home.world) return;
      const bid = String(home.character.behaviorId || "");
      if (eventIdMatches3("sleep", bid) || eventIdMatches3("nap", bid)) return;
      const satiety = Number(home.character.satiety);
      if (!Number.isFinite(satiety)) return;
      if (satiety < 8) {
        const behavior2 = home.character.behaviorId;
        if (behavior2 === "sleep" || behavior2 === "nap") {
          home.character.behaviorId = behaviorKey3(defaultBehavior4(home.world && home.world.map));
          home.character.since = now;
          home.character.until = now + 5 * 60 * 1e3;
          home.character.lastEventId = null;
          this.resumeSleepPending = true;
          this.resumeSleepDeadline = now + 3 * 3600 * 1e3;
          if (this.pushLog || true) {
            if (typeof pushLog4 === "function") pushLog4(home, now, "hungryWake", null);
          }
        }
      }
      const behavior = home.character.behaviorId;
      if (behavior === "sleep" || behavior === "nap") return;
      const current = typeof home.world.map === "string" && home.world.map !== "" ? home.world.map : "living";
      const viewing = this.currentMap ? this.currentMap() : current;
      const hourNow = new Date(now).getHours() + new Date(now).getMinutes() / 60;
      const nearMeal = hourNow >= 7 && hourNow < 9.5 || hourNow >= 11 && hourNow < 14 || hourNow >= 17 && hourNow < 20;
      if ((satiety < 35 || nearMeal && satiety < 85) && current !== "living") {
        home.world.map = "living";
        this.publish && this.publish();
      }
    },
    syncSleepRoom(now) {
      const home = this.home;
      if (!home || !home.character || !home.world) return;
      const sid = String(home.character.behaviorId || "");
      const sleeping = eventIdMatches3("sleep", sid) || eventIdMatches3("nap", sid);
      const current = typeof home.world.map === "string" && home.world.map !== "" ? home.world.map : SLEEP_ROOM3;
      if (sleeping) {
        const bidNow = String(home.character.behaviorId || "");
        const wantHere = BEHAVIORS4.find((b) => b.kind === behaviorKind3(bidNow) && (b.room || b.map) === current);
        if (wantHere && behaviorKey3(wantHere) !== bidNow) home.character.behaviorId = behaviorKey3(wantHere);
        if (current !== SLEEP_ROOM3) {
          home.world.map = SLEEP_ROOM3;
          const swapped = BEHAVIORS4.find((b) => b.kind === behaviorKind3(home.character.behaviorId) && (b.room || b.map) === SLEEP_ROOM3);
          if (swapped) home.character.behaviorId = behaviorKey3(swapped);
          pushLog4(home, now, "goBedroom", null);
          this.lastSleeping = true;
        }
        return;
      }
      if (this.lastSleeping) {
        this.lastSleeping = false;
        const viewed = this.currentMap();
        if (viewed && viewed !== home.world.map) {
          home.world.map = viewed;
          pushLog4(home, now, "backHere", null);
        }
      }
    },
    /**
     * 取一次 DSH 会话活动，并按「开始/结束/出错」做一次性反应。
     * Host 没有 webserver 或没有会话服务时，这里只会拿到空快照，静默降级。
     */
    async refreshActivity() {
      if (this.activityBusy) return this.activity;
      this.activityBusy = true;
      try {
        const payload = await fetchJson5(`${ROUTE7}/api/activity`);
        const next = normalizeActivity3(payload);
        if (next) this.applyActivity(next);
      } catch {
      } finally {
        this.activityBusy = false;
      }
      return this.activity;
    },
    /** 会话里对便条的回复 → 让她在屋里说出来（气泡 + 日志） */
    surfaceReply(reply) {
      if (!reply || typeof reply.text !== "string" || reply.text === "") return;
      if (this.lastReplyAt === reply.at) return;
      this.lastReplyAt = reply.at;
      const now = Date.now();
      if (this.home && this.home.character) {
        this.home.character.say = { text: reply.text, until: now + 9e3 };
        this.publish();
      }
    },
    /** 活动变化 → 她的反应（只在「状态跳变」时触发，避免每 5 秒刷屏） */
    applyActivity(next) {
      if (next.notes && next.notes.lastReply) this.surfaceReply(next.notes.lastReply);
      const signature = activitySignature(next);
      const unchanged = signature === this.activitySignature;
      this.activitySignature = signature;
      const previous = this.activity;
      if (unchanged && previous) return;
      this.activity = next;
      setActivity3(next);
      if (!this.home || !this.home.character) return;
      const now = Date.now();
      const character = this.home.character;
      const wasRunning = previous ? previous.running : 0;
      const nowRunning = next.running;
      const passive = ["idle", "read", "stretch", "window"];
      const sleepId = String(character.behaviorId || "");
      const isSleeping = eventIdMatches3("sleep", sleepId) || eventIdMatches3("nap", sleepId);
      if (isSleeping && nowRunning > 0 && wasRunning === 0) {
        if (Math.random() < 0.45) {
          try {
            const t = makeTranslate4(localeRef4.value);
            const text = runtime.t("say.sleepTalk");
            if (text && text !== "say.sleepTalk") character.say = { text, until: now + 4200 };
          } catch {
          }
          pushLog4(this.home, now, "dream", { variant: "talk" });
        }
        return;
      }
      const noteQuiet = now < (Number(this.noteQuietUntil) || 0);
      if (nowRunning > 0 && wasRunning === 0 && noteQuiet) this.noteSuppressedSession = true;
      if (nowRunning > 0 && now >= (Number(this.workBreakUntil) || 0) && wasRunning === 0 && !noteQuiet) {
        const flapping = now - (Number(this.lastSessionStartAt) || 0) < SESSION_FLAP_MS3;
        if (!flapping) {
          this.lastSessionStartAt = now;
          pushLog4(this.home, now, "sessionStart", null);
        } else {
          const stale = this.home.log.findIndex((entry) => entry.code === "sessionEnd");
          if (stale >= 0 && now - this.home.log[stale].at < SESSION_FLAP_MS3) this.home.log.splice(stale, 1);
        }
        if (passive.includes(behaviorKind3(character.behaviorId))) {
          this.lastWorkNudgeAt = now;
          if (!this.workStreakStart) this.workStreakStart = now;
          this.forceBehavior(this.behaviorForRoom("work"));
        }
      }
      if (nowRunning > 0 && !noteQuiet && passive.includes(behaviorKind3(character.behaviorId))) {
        const sinceNudge = now - (Number(this.lastWorkNudgeAt) || 0);
        const sinceUserAction = now - (Number(this.lastUserActionAt) || 0);
        if (sinceNudge > WORK_NUDGE_MS3 && sinceUserAction > USER_PRIORITY_MS3) {
          this.lastWorkNudgeAt = now;
          this.forceBehavior(this.behaviorForRoom("work"));
        }
      }
      if (nowRunning === 0 && wasRunning > 0 && isSleeping) {
        this.noteSuppressedSession = false;
        return;
      }
      if (nowRunning === 0 && wasRunning > 0) {
        const fromNote = this.noteSuppressedSession === true;
        this.noteSuppressedSession = false;
        const flapping = now - (Number(this.lastSessionEndAt) || 0) < SESSION_FLAP_MS3;
        if (!flapping && !fromNote) {
          this.lastSessionEndAt = now;
          pushLog4(this.home, now, "sessionEnd", null);
          character.mood = clampNumber5(character.mood + 4, 0, 100, character.mood);
          if (eventIdMatches3("work", character.behaviorId || "")) this.forceBehavior(this.behaviorForRoom("stretch"));
        }
      }
      const previousErrors = previous ? previous.counters.errors : 0;
      if (next.counters.errors > previousErrors) {
        pushLog4(this.home, now, "sessionError", null);
        character.mood = clampNumber5(character.mood - 5, 0, 100, character.mood);
      }
    },
    /**
     * 小屋便条：跟她说一句话（L3）。
     * 先在屋子里说出来（气泡 + 日志），再交给 Host 决定要不要送进当前会话。
     */
    async sendNote(text) {
      const clean = typeof text === "string" ? text.trim() : "";
      if (clean === "") return { ok: false, error: "\u7A7A\u4FBF\u6761" };
      if (!this.home) return { ok: false, error: "\u8FD8\u6CA1\u51C6\u5907\u597D" };
      const now = Date.now();
      this.replyLocally(clean, now);
      const targetId = this.activity && this.activity.notes && this.activity.notes.targetId || (this.home && typeof this.home.noteTarget === "string" ? this.home.noteTarget : "");
      if (this.clientSessions && targetId) {
        const delivered = await this.promptSession(targetId, `${NOTE_MARK3}${clean}`);
        if (delivered) {
          this.noteQuietUntil = Date.now() + 150 * 1e3;
          void fetchJson5(`${ROUTE7}/api/note`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ text: clean, delivered: true, sessionId: targetId, clientSessions: true })
          }).catch(() => {
          });
          pushLog4(this.home, now, "noteDelivered", null);
          this.publish();
          return { ok: true, delivered: true, target: targetId };
        }
      }
      try {
        const payload = await fetchJson5(`${ROUTE7}/api/note`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ text: clean, clientSessions: !!this.clientSessions, sessionId: targetId })
        });
        this.publish();
        void this.refreshActivity();
        return { ok: true, mode: payload && payload.mode ? payload.mode : "preview", pending: payload && payload.pending ? payload.pending : 0 };
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return { ok: false, error: message };
      }
    },
    /** 在小屋里回一句（气泡 + 日志 + 可能的动作），不依赖会话 */
    replyLocally(text, now) {
      const character = this.home && this.home.character;
      if (!character) return;
      const reply = matchReply3(this.replies, text, localeRef4.value);
      pushLog4(this.home, now, "noteQueued", null);
      if (reply.text) pushLog4(this.home, now, "noteReply", { text: reply.text });
      const passive = ["idle", "read", "stretch", "window"];
      if (reply.behavior && passive.includes(behaviorKind3(character.behaviorId))) {
        this.forceBehavior(reply.behavior);
      }
      character.say = { text: reply.text || text, until: now + 6e3 };
    },
    /** 用客户端 sessions 服务把一句话发进会话（等同在聊天框里发消息） */
    async promptSession(sessionId, text) {
      try {
        let delivered = false;
        await this.clientSessions.using(sessionId, { source: "gateway" }, async (reference) => {
          const session = reference && reference.binding && reference.binding.session;
          if (!session || typeof session.prompt !== "function") return;
          const result = await session.prompt([{ type: "text", text }], "queue");
          delivered = !!(result && result.ok);
        });
        return delivered;
      } catch {
        return false;
      }
    },
    /** 设置里的下拉框：指定便条送进哪个会话（空 = 自动） */
    async setNoteTarget(sessionId) {
      const wanted = typeof sessionId === "string" ? sessionId : "";
      try {
        const payload = await fetchJson5(`${ROUTE7}/api/note-target`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ sessionId: wanted })
        });
        const nextNotes = normalizeActivity3({ notes: payload });
        if (nextNotes && nextNotes.notes) {
          this.activity = { ...this.activity || normalizeActivity3({}), notes: nextNotes.notes };
          this.publish();
        }
        if (this.home) {
          this.home.noteTarget = wanted;
          this.publish();
          this.scheduleSave(400);
        }
        return { ok: true };
      } catch (error) {
        if (this.home && this.home.noteTarget === wanted) {
          this.home.noteTarget = "";
          this.publish();
          this.scheduleSave(400);
        }
        return { ok: false, error: error instanceof Error ? error.message : String(error) };
      }
    },
    /** 启动时把存档里记住的目标会话重新登记给 Host */
    async restoreNoteTarget() {
      const saved = this.home && typeof this.home.noteTarget === "string" ? this.home.noteTarget : "";
      if (saved === "") return;
      await this.setNoteTarget(saved);
    },
    /** 给面板用的活动快照（没有就是 null） */
    activityView() {
      return this.activity || null;
    },
    scheduleSave(delayMs) {
      if (!this.home) return;
      if (this.saveTimer !== null) return;
      this.saveState = "dirty";
      this.saveTimer = setTimeout(() => {
        this.saveTimer = null;
        void this.flushSave();
      }, delayMs === void 0 ? SAVE_DEBOUNCE_MS3 : delayMs);
    },
    async flushSave() {
      if (!this.home) return;
      if (this.saving) {
        this.pendingSave = true;
        return;
      }
      this.saving = true;
      this.saveState = "saving";
      this.publish();
      const ok = await writeSave3(this.home);
      this.saving = false;
      this.saveState = ok ? "saved" : "offline";
      if (ok) this.lastSavedAt = Date.now();
      if (this.pendingSave) {
        this.pendingSave = false;
        this.scheduleSave(1200);
      }
      this.publish();
    },
    async reload() {
      if (this.phase === "error") {
        void this.boot();
        return;
      }
      try {
        const saved = await readSave3();
        if (!saved) return;
        const now = Date.now();
        this.home = normalizeHome4(saved, now, this.meta ? this.meta.characterName : void 0);
        settleOffline3(this.home, now);
        this.publish();
      } catch {
      }
    },
    toggleProp(key) {
      if (!this.home || !(key in DEFAULT_PROPS3)) return;
      const props = this.home.world.props;
      props[key] = !props[key];
      const SILENT = /* @__PURE__ */ new Set(["gardenSnow", "teaUmbrella"]);
      if (!SILENT.has(key)) {
        const code = `${key}${props[key] ? "On" : "Off"}`;
        pushLog4(this.home, Date.now(), code, null);
      }
      if (key === "curtainOpen") {
        this.home.log[0].code = props[key] ? "curtainOpen" : "curtainClose";
      }
      this.publish();
      this.scheduleSave(1500);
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
      const home = this.home;
      if (!home || !home.character || !home.world) return;
      const bid = String(home.character.behaviorId || "");
      const map = typeof home.world.map === "string" ? home.world.map : "";
      if (!bid || !map) return;
      const cur = behaviorByKey4(bid, map);
      const base = cur ? cur.base || cur.id : String(bid).replace(/^.*:/, "").replace(/_(bedroom|living|garden)$/, "");
      if (!base) return;
      const want = BEHAVIORS4.find((b) => (b.base || b.id) === base && (b.room || b.map) === map);
      if (want && behaviorKey3(want) !== bid) home.character.behaviorId = behaviorKey3(want);
    },
    /**
     * 取「她当前房间」里的同名事件（work → work_living），没有就退回原名。
     * 会话开始/结束强制切行为时必须用它，否则会在客厅"凭空敲键盘"。
     */
    behaviorForRoom(base) {
      const home = this.home;
      const map = home && home.world && typeof home.world.map === "string" ? home.world.map : "";
      if (map) {
        const found = BEHAVIORS4.find((b) => b.kind === base && (b.room || b.map) === map);
        if (found) return behaviorKey3(found);
      }
      return base;
    },
    syncLights() {
      const home = this.home;
      if (!home || !home.world || !home.character) return;
      const props = home.world.props;
      if (!props) return;
      const id = String(home.character.behaviorId || "");
      const sleeping = eventIdMatches3("sleep", id) || eventIdMatches3("nap", id);
      const KEYS = ["deskLamp", "bedLamp", "livingLamp"];
      const watching = eventIdMatches3("watch_tv", id);
      const inLiving = home.world.map === "living";
      if (props.tvOn === true && !watching && (!inLiving || sleeping)) props.tvOn = false;
      if (sleeping) {
        if (!this.lightSnapshot) {
          const snap = {};
          for (const key of KEYS) snap[key] = props[key] === true;
          this.lightSnapshot = snap;
        }
        for (const key of KEYS) props[key] = false;
      } else if (this.lightSnapshot) {
        const hour = (/* @__PURE__ */ new Date()).getHours();
        const dark = hour >= 18 || hour < 7;
        if (dark) {
          for (const key of KEYS) props[key] = this.lightSnapshot[key] === true;
        }
        this.lightSnapshot = null;
      }
    },
    syncMapName() {
      const home = this.home;
      if (!home || !home.world) return;
      const map = home.world.map;
      if (!map) return;
      let name = "";
      try {
        const t = makeTranslate4(localeRef4.value);
        const text = runtime.t(`map.${map}`);
        name = text && text !== `map.${map}` ? text : "";
      } catch {
      }
      const next = name || map;
      if (home.world.mapName !== next) home.world.mapName = next;
    },
    /** 她所在的房间名：地图 id → 本地化名字（换房间时同步，避免显示上一个房间） */
    syncMapName() {
      const home = this.home;
      if (!home || !home.world) return;
      const map = home.world.map;
      if (!map) return;
      let name = "";
      try {
        const t = makeTranslate4(localeRef4.value);
        const text = runtime.t(`map.${map}`);
        name = text && text !== `map.${map}` ? text : "";
      } catch {
      }
      const next = name || map;
      if (home.world.mapName !== next) home.world.mapName = next;
    },
    /**
     * 同一个事件 id 在多个房间各有一份定义（比如 play）。
     * 用户在当前房间点东西时，应当用「这个房间」的那一份，否则她会被带到别的房间去演。
     */
    preferLocalEvent(id) {
      return false;
    },
    pullToViewedRoom() {
      const view = typeof this.viewScene === "function" ? this.viewScene() : "";
      if (!view || !this.home || !this.home.world) return false;
      if (this.home.world.map === view) return false;
      this.home.world.map = view;
      const name = sceneRef3.value && sceneRef3.value.name;
      this.home.world.mapName = name && (name.zh || name.en) || view;
      return true;
    },
    interact(target, furnitureId) {
      this.pullToViewedRoom();
      if (!this.home) return;
      const moved = this.bringPetHere();
      const now = Date.now();
      this.lastUserActionAt = now;
      if (target && target !== "reset") this.leanToward(target);
      const def = typeof furnitureId === "string" ? furnitureRef4.value.find((item) => item && item.id === furnitureId) : null;
      const cycle = def && Array.isArray(def.animations) ? def.animations.filter((item) => item && typeof item.event === "string") : [];
      if (cycle.length > 0) {
        const key = def.id;
        const index = Number(this.cycleIndex && this.cycleIndex[key]) || 0;
        const next = cycle[index % cycle.length];
        this.cycleIndex = this.cycleIndex || {};
        this.cycleIndex[key] = (index + 1) % cycle.length;
        this.preferLocalEvent(next.event);
        return this.forceBehavior(next.event, { pull: true });
      }
      const props = this.home.world.props;
      if (target === "desk" || target === "work") return this.forceBehavior("work", { pull: true });
      if (target === "bed") {
        const sleepy = this.home.character.energy < 42;
        return this.forceBehavior(sleepy ? "sleep" : "nap", { pull: true });
      }
      if (target === "window") {
        this.preferLocalEvent("window");
        return this.forceBehavior("window", { pull: true });
      }
      if (target === "bookshelf" || target === "read") {
        this.preferLocalEvent("read");
        return this.forceBehavior("read", { pull: true });
      }
      if (target === "whale" || target === "play") {
        this.preferLocalEvent("play");
        return this.forceBehavior("play", { pull: true });
      }
      if (target === "deskLamp") return this.toggleProp("deskLamp");
      if (target === "bedLamp") return this.toggleProp("bedLamp");
      if (target === "curtain") return this.toggleProp("curtainOpen");
      if (target === "pat") {
        this.home.character.mood = Math.min(100, this.home.character.mood + 6);
        this.home.character.patCount += 1;
        this.home.character.emote = { tag: "stretch", until: now + 4200 };
        const quietPat = now - (Number(this.home.character.lastSaidAt) || 0);
        if (quietPat > 90 * 1e3 || Math.random() < 0.45) {
          const n = 1 + Math.floor(Math.random() * 3);
          this.home.character.say = { code: `pat${n}`, text: null, until: now + 2600 };
          this.home.character.lastSaidAt = now;
        }
        pushLog4(this.home, now, "pat", null);
        this.publish();
        this.scheduleSave(1500);
        return;
      }
      if (typeof target === "string" && behaviorByKey4(target, this.home.world && this.home.world.map)) {
        this.preferLocalEvent(target);
        return this.forceBehavior(target, { pull: true });
      }
      if (typeof target === "string" && Object.prototype.hasOwnProperty.call(DEFAULT_PROPS3, target)) {
        return this.toggleProp(target);
      }
      if (target === "reset") {
        this.forceBehavior("idle", { pull: true });
      }
    },
    /** 用户请求：可能被拒绝。拒绝了就冒个气泡（动作沿用当前，除非事件里指定了 refuse.anim） */
    forceBehavior(id, opts) {
      if (!this.home) return false;
      const mapNow = this.home.world && this.home.world.map;
      const resolved = behaviorByKey4(id, mapNow);
      if (resolved) id = behaviorKey3(resolved);
      if (!BEHAVIOR_BY_ID3[id]) return false;
      if (opts && opts.pull === true) this.pullToViewedRoom();
      const current = behaviorByKey4(this.home.character && this.home.character.behaviorId, mapNow);
      if (current && current.uninterruptible === true && current.id !== id) {
        this.applyDisturb(current);
        return false;
      }
      const behavior = BEHAVIOR_BY_ID3[id];
      if (behavior && typeof behavior.room === "string" && behavior.room !== "" && this.home.world && this.home.world.map !== behavior.room) {
        this.home.world.map = behavior.room;
      }
      const now = Date.now();
      const clock = timeSnapshot3(new Date(now), localeRef4.value);
      const character = this.home.character;
      if (!requestAccepted3(behavior, character, clock, this.home.world.props)) {
        const request = behavior.request || {};
        const refuse = request.refuse || {};
        const text = refusalText3(behavior, localeRef4.value);
        if (text) character.say = { text, until: now + 3200 };
        if (refuse.anim && (BEHAVIOR_BY_ID3[refuse.anim] || behaviorByKey4(refuse.anim, mapNow))) {
          character.emote = { tag: refuse.anim, until: now + 3e3 };
        }
        if (Number.isFinite(refuse.mood) && refuse.mood !== 0) {
          character.mood = Math.max(0, Math.min(100, Number(character.mood || 0) + refuse.mood));
        }
        this.publish();
        this.scheduleSave(1200);
        return false;
      }
      enterBehavior3(this.home, behavior, now);
      const quietFor = now - (Number(character.lastSaidAt) || 0);
      const shouldSay = behavior.say && (quietFor > 90 * 1e3 || Math.random() < behavior.say.chance);
      if (shouldSay) {
        const text = pickSay3(behavior, localeRef4.value);
        if (text) {
          character.say = { text, until: now + 3200 };
          character.lastSaidAt = now;
        }
      }
      this.publish();
      this.scheduleSave(1500);
      return true;
    }
  };
  Object.assign(HomeStore5.prototype, VIEW_METHODS);

  // src/scene-art.js
  var scene_art_exports = {};
  __export(scene_art_exports, {
    Backdrop: () => Backdrop,
    BackgroundDefs: () => BackgroundDefs,
    DeskGlow: () => DeskGlow,
    DeskView: () => DeskView,
    NIGHT_LAMP: () => NIGHT_LAMP,
    NightLampGlow: () => NightLampGlow,
    NightLampView: () => NightLampView,
    PlantView: () => PlantView,
    RoomDefs: () => RoomDefs,
    RugView: () => RugView,
    ShelfView: () => ShelfView,
    texturePattern: () => texturePattern
  });
  var { ROUTE: ROUTE8 } = env_exports;
  var { clamp01: clamp013, clampNumber: clampNumber6 } = model_exports;
  var { PALETTE: PALETTE2, gradientVector: gradientVector2, isoBox: isoBox2, points: points2, project: project3, raise: raise2 } = scene_geom_exports;
  var { bgRef: bgRef2, geom: geom4 } = scene_data_exports;
  function BackgroundDefs() {
    const bg = bgRef2.value;
    return bg.layers.map((layer) => {
      const fill = layer.fill && typeof layer.fill === "object" ? layer.fill : {};
      const stops = Array.isArray(fill.stops) && fill.stops.length > 0 ? fill.stops : [{ at: 0, color: "#ffffff" }, { at: 1, color: "#dddddd" }];
      return runtime.h(
        "linearGradient",
        { key: `bg-${layer.id}`, id: `fh-bg-${layer.id}`, ...gradientVector2(fill.angle) },
        stops.map((stop, index) => runtime.h("stop", {
          key: index,
          offset: `${clamp013(Number(stop.at) || 0) * 100}%`,
          stopColor: typeof stop.color === "string" ? stop.color : "#cccccc"
        }))
      );
    });
  }
  function texturePattern(layer) {
    const tile = layer && layer.tile && typeof layer.tile === "object" ? layer.tile : null;
    if (!tile || typeof tile.art !== "string" || tile.art === "") return null;
    const size = Array.isArray(tile.size) ? tile.size.map(Number) : [];
    const tw = Number.isFinite(size[0]) && size[0] > 0.1 ? size[0] : 2;
    const th = Number.isFinite(size[1]) && size[1] > 0.1 ? size[1] : 2;
    const kx = geom4.kx;
    const ky = geom4.ky;
    const side = layer.side === "fx0" ? -1 : 1;
    const transform = layer.kind === "floor" ? `matrix(${kx} ${ky} ${-kx} ${ky} 0 0)` : `matrix(${side * kx} ${ky} 0 -1 ${geom4.cx} ${geom4.cy})`;
    return runtime.h(
      "pattern",
      {
        key: `tex-${layer.id}`,
        id: `fh-tex-${layer.id}`,
        patternUnits: "userSpaceOnUse",
        width: tw,
        height: th,
        patternTransform: transform
      },
      runtime.h("image", {
        href: `${ROUTE8}/pack/${encodeURIComponent(tile.art)}`,
        x: 0,
        y: 0,
        width: tw,
        height: th,
        preserveAspectRatio: "none"
      })
    );
  }
  function RoomDefs() {
    return runtime.h(
      "defs",
      null,
      BackgroundDefs(),
      (bgRef2.value.layers || []).map((layer) => texturePattern(layer)),
      runtime.h(
        "radialGradient",
        { id: "fh-shadow" },
        runtime.h("stop", { offset: "0%", stopColor: "#000000", stopOpacity: 0.35 }),
        runtime.h("stop", { offset: "100%", stopColor: "#000000", stopOpacity: 0 })
      ),
      runtime.h(
        "radialGradient",
        { id: "fh-lamp-glow" },
        runtime.h("stop", { offset: "0%", stopColor: "#ffd79a", stopOpacity: 0.95 }),
        runtime.h("stop", { offset: "100%", stopColor: "#ffd79a", stopOpacity: 0 })
      ),
      // 电视屏幕的光晕：冷白偏蓝，中心亮边缘散
      runtime.h(
        "radialGradient",
        { id: "fh-tv-halo" },
        runtime.h("stop", { offset: "0%", stopColor: "#ffffff", stopOpacity: 0.9 }),
        runtime.h("stop", { offset: "45%", stopColor: "#dbe9ff", stopOpacity: 0.45 }),
        runtime.h("stop", { offset: "100%", stopColor: "#cfe0ff", stopOpacity: 0 })
      ),
      runtime.h(
        "radialGradient",
        { id: "fh-moon-light" },
        runtime.h("stop", { offset: "0%", stopColor: "#eaf2ff", stopOpacity: 0.75 }),
        runtime.h("stop", { offset: "45%", stopColor: "#cfe0ff", stopOpacity: 0.28 }),
        runtime.h("stop", { offset: "100%", stopColor: "#cfe0ff", stopOpacity: 0 })
      ),
      runtime.h(
        "radialGradient",
        { id: "fh-sun-light" },
        runtime.h("stop", { offset: "0%", stopColor: "#fff0c9", stopOpacity: 0.85 }),
        runtime.h("stop", { offset: "100%", stopColor: "#fff0c9", stopOpacity: 0 })
      ),
      // 房间灯（吸顶灯）的暖光池：夜里开灯时铺满屋子
      runtime.h(
        "radialGradient",
        { id: "fh-room-light" },
        runtime.h("stop", { offset: "0%", stopColor: "#fff1d2", stopOpacity: 0.5 }),
        runtime.h("stop", { offset: "58%", stopColor: "#ffd9a6", stopOpacity: 0.16 }),
        runtime.h("stop", { offset: "100%", stopColor: "#ffd9a6", stopOpacity: 0 })
      ),
      runtime.h(
        "linearGradient",
        { id: "fh-sky-dawn", x1: "0", y1: "0", x2: "0", y2: "1" },
        runtime.h("stop", { offset: "0%", stopColor: "#5d5a86" }),
        runtime.h("stop", { offset: "55%", stopColor: "#d79a86" }),
        runtime.h("stop", { offset: "100%", stopColor: "#f4cda2" })
      ),
      runtime.h(
        "linearGradient",
        { id: "fh-sky-morning", x1: "0", y1: "0", x2: "0", y2: "1" },
        runtime.h("stop", { offset: "0%", stopColor: "#5c9bd8" }),
        runtime.h("stop", { offset: "100%", stopColor: "#e9f4fb" })
      ),
      runtime.h(
        "linearGradient",
        { id: "fh-sky-noon", x1: "0", y1: "0", x2: "0", y2: "1" },
        runtime.h("stop", { offset: "0%", stopColor: "#2f7ccd" }),
        runtime.h("stop", { offset: "100%", stopColor: "#d8ecfa" })
      ),
      runtime.h(
        "linearGradient",
        { id: "fh-sky-afternoon", x1: "0", y1: "0", x2: "0", y2: "1" },
        runtime.h("stop", { offset: "0%", stopColor: "#3d87d8" }),
        runtime.h("stop", { offset: "70%", stopColor: "#8fc4ec" }),
        runtime.h("stop", { offset: "100%", stopColor: "#d9ecf9" })
      ),
      runtime.h(
        "linearGradient",
        { id: "fh-sky-evening", x1: "0", y1: "0", x2: "0", y2: "1" },
        runtime.h("stop", { offset: "0%", stopColor: "#5d4e78" }),
        runtime.h("stop", { offset: "60%", stopColor: "#dd9a83" }),
        runtime.h("stop", { offset: "100%", stopColor: "#f6cfa2" })
      ),
      runtime.h(
        "linearGradient",
        { id: "fh-sky-night", x1: "0", y1: "0", x2: "0", y2: "1" },
        runtime.h("stop", { offset: "0%", stopColor: "#1b2444" }),
        runtime.h("stop", { offset: "100%", stopColor: "#3b4775" })
      ),
      runtime.h(
        "linearGradient",
        { id: "fh-sky-deepNight", x1: "0", y1: "0", x2: "0", y2: "1" },
        runtime.h("stop", { offset: "0%", stopColor: "#131a33" }),
        runtime.h("stop", { offset: "100%", stopColor: "#26305a" })
      ),
      runtime.h(
        "filter",
        { id: "fh-soft", x: "-20%", y: "-20%", width: "140%", height: "140%" },
        runtime.h("feGaussianBlur", { stdDeviation: 9 })
      )
    );
  }
  function Backdrop() {
    const bg = bgRef2.value;
    const cols = geom4.cols;
    const rows = geom4.rows;
    const a = project3(0, 0);
    const b = project3(cols, 0);
    const c = project3(cols, rows);
    const d = project3(0, rows);
    const up = (p, dy) => [p[0], p[1] - dy];
    const ordered = (bg.renderOrder || []).map((id) => bg.layers.find((layer) => layer.id === id)).filter(Boolean);
    const out = [];
    for (const layer of ordered) {
      if (layer.kind === "floor") {
        out.push(runtime.h("polygon", {
          key: `${layer.id}-fill`,
          points: points2([a, b, c, d]),
          fill: `url(#fh-bg-${layer.id})`
        }));
        if (layer.tile && typeof layer.tile.art === "string" && layer.tile.art !== "") {
          out.push(runtime.h("polygon", {
            key: `${layer.id}-tex`,
            points: points2([a, b, c, d]),
            fill: `url(#fh-tex-${layer.id})`
          }));
        }
        const grid = layer.grid && typeof layer.grid === "object" ? layer.grid : null;
        if (grid) {
          const step = clampNumber6(grid.step, 0.5, 8, 1);
          const color = typeof grid.color === "string" ? grid.color : "#b89f7c";
          const opacity = clampNumber6(grid.opacity, 0, 1, 0.35);
          const lines = [];
          for (let fx = step; fx < cols - 1e-3; fx += step) {
            lines.push(runtime.h("line", {
              key: `gx-${fx.toFixed(2)}`,
              x1: project3(fx, 0)[0],
              y1: project3(fx, 0)[1],
              x2: project3(fx, rows)[0],
              y2: project3(fx, rows)[1],
              stroke: color,
              strokeWidth: 1,
              opacity
            }));
          }
          for (let fy = step; fy < rows - 1e-3; fy += step) {
            lines.push(runtime.h("line", {
              key: `gy-${fy.toFixed(2)}`,
              x1: project3(0, fy)[0],
              y1: project3(0, fy)[1],
              x2: project3(cols, fy)[0],
              y2: project3(cols, fy)[1],
              stroke: color,
              strokeWidth: 1,
              opacity: opacity * 0.62
            }));
          }
          out.push(runtime.h("g", { key: `${layer.id}-grid`, pointerEvents: "none" }, lines));
        }
        continue;
      }
      if (layer.kind === "wall") {
        const height = clampNumber6(layer.height, 40, 1600, geom4.wall);
        const quad = layer.side === "fx0" ? [a, d, up(d, height), up(a, height)] : [a, b, up(b, height), up(a, height)];
        out.push(runtime.h("polygon", {
          key: `${layer.id}-fill`,
          points: points2(quad),
          fill: `url(#fh-bg-${layer.id})`
        }));
        if (layer.tile && typeof layer.tile.art === "string" && layer.tile.art !== "") {
          out.push(runtime.h("polygon", {
            key: `${layer.id}-tex`,
            points: points2(quad),
            fill: `url(#fh-tex-${layer.id})`
          }));
        }
        const trim = layer.trim && typeof layer.trim === "object" ? layer.trim : {};
        const base = trim.base;
        if (base && typeof base.color === "string") {
          const baseH = clampNumber6(base.height, 2, 40, 9);
          out.push(runtime.h("polyline", {
            key: `${layer.id}-base`,
            points: points2(layer.side === "fx0" ? [up(a, 8), up(d, 8), d] : [up(a, 8), up(b, 8), b]),
            fill: "none",
            stroke: base.color,
            strokeWidth: baseH,
            opacity: 0.9
          }));
        }
        const top = trim.top;
        if (top && typeof top.color === "string") {
          const topH = clampNumber6(top.height, 2, 60, 18);
          const dy = height - topH - 8;
          out.push(runtime.h("polyline", {
            key: `${layer.id}-beam`,
            points: points2(layer.side === "fx0" ? [up(a, dy), up(d, dy)] : [up(a, dy), up(b, dy)]),
            fill: "none",
            stroke: top.color,
            strokeWidth: topH,
            strokeLinecap: "round"
          }));
        }
      }
    }
    const rightWall = bg.layers.find((layer) => layer.kind === "wall" && layer.side === "fy0");
    const rightTop = rightWall && rightWall.trim && rightWall.trim.top;
    if (rightTop && typeof rightTop.color === "string") {
      const rightHeight = clampNumber6(rightWall && rightWall.height, 40, 500, geom4.wall);
      out.push(runtime.h("polygon", {
        key: "corner",
        points: points2([
          up(a, rightHeight - 40),
          up(a, rightHeight - 12),
          [up(a, rightHeight - 12)[0] + 12, up(a, rightHeight - 12)[1]],
          [up(a, rightHeight - 40)[0] + 12, up(a, rightHeight - 40)[1]]
        ]),
        fill: rightTop.color
      }));
    }
    return runtime.h("g", { className: "fh-backdrop" }, out);
  }
  function DeskView(props) {
    const { lamp, glow } = props;
    const lampBase = project3(2, 5.6);
    return runtime.h(
      "g",
      { className: "fh-desk" },
      isoBox2(0.5, 2.6, 2.5, 6.4, 64, { top: PALETTE2.woodTop, right: PALETTE2.woodRight, left: PALETTE2.woodLeft }),
      // 桌腿
      runtime.h("rect", {
        x: project3(0.7, 6.4)[0] - 3,
        y: project3(0.7, 6.4)[1] - 62,
        width: 6,
        height: 62,
        fill: PALETTE2.woodLeft,
        opacity: 0.85
      }),
      // 笔记本
      isoBox2(0.95, 3.5, 1.85, 4.3, 74, { top: "#4a4550", right: "#38333f", left: "#2c2734" }),
      runtime.h("polygon", {
        points: points2([
          raise2(project3(1, 3.5), 78),
          raise2(project3(1.8, 3.5), 78),
          raise2(project3(1.8, 3.5), 116),
          raise2(project3(1, 3.5), 116)
        ]),
        fill: PALETTE2.screen,
        stroke: "#4a4550",
        strokeWidth: 2
      }),
      // 书
      isoBox2(0.75, 4.9, 1.45, 5.5, 72, { top: "#c9a06f", right: "#a8825a", left: "#8a6a48" }),
      isoBox2(0.8, 4.96, 1.4, 5.44, 82, { top: "#8f9bd0", right: "#7883b6", left: "#626c9b" }),
      // 马克杯
      runtime.h("circle", {
        cx: project3(2.1, 4.4)[0],
        cy: raise2(project3(2.1, 4.4), 68)[1],
        r: 7,
        fill: "#f2ece0",
        stroke: "#c7b49b",
        strokeWidth: 1.5
      }),
      // 台灯（矢量：灯杆 + 灯罩，开灯时亮）；光晕单独渲染在环境光之上
      runtime.h("rect", {
        x: lampBase[0] - 2,
        y: lampBase[1] - 78,
        width: 4,
        height: 78,
        fill: PALETTE2.metal
      }),
      runtime.h("polygon", {
        points: points2([
          [lampBase[0] - 22, lampBase[1] - 74],
          [lampBase[0] + 22, lampBase[1] - 74],
          [lampBase[0] + 13, lampBase[1] - 96],
          [lampBase[0] - 13, lampBase[1] - 96]
        ]),
        fill: lamp ? "#f7d79b" : "#b9a48c",
        stroke: "#8a7358",
        strokeWidth: 1.5
      })
    );
  }
  function DeskGlow(props) {
    const { lamp, glow } = props;
    if (!lamp) return null;
    const lampBase = project3(2, 5.6);
    return runtime.h(
      "g",
      { className: "fh-light-source" },
      runtime.h("ellipse", {
        cx: lampBase[0],
        cy: lampBase[1] - 62,
        rx: 120,
        ry: 62,
        fill: "url(#fh-lamp-glow)",
        opacity: 0.55
      }),
      glow ? runtime.h("ellipse", {
        cx: project3(1.8, 5.6)[0],
        cy: project3(1.8, 5.6)[1] + 8,
        rx: 140,
        ry: 62,
        fill: "url(#fh-lamp-glow)",
        opacity: 0.22
      }) : null
    );
  }
  var NIGHT_LAMP = {
    off: `${ROUTE8}/pack/lamp-off.png`,
    on: `${ROUTE8}/pack/lamp-on.png`,
    x: 848,
    y: 352,
    width: 72,
    height: 128,
    skew: 0
  };
  function NightLampView(props) {
    const { lamp } = props;
    const { off, on, x, y, width, height, skew } = NIGHT_LAMP;
    return runtime.h(
      "g",
      { className: "fh-nightstand" },
      runtime.h(
        "g",
        { transform: `translate(${x}, ${y}) skewY(${(Math.atan(skew) * 180 / Math.PI).toFixed(3)})` },
        runtime.h("image", {
          href: off,
          x: 0,
          y: 0,
          width,
          height,
          preserveAspectRatio: "none",
          className: "fh-lamp-img",
          style: { opacity: lamp ? 0 : 1 }
        }),
        runtime.h("image", {
          href: on,
          x: 0,
          y: 0,
          width,
          height,
          preserveAspectRatio: "none",
          className: "fh-lamp-img",
          style: { opacity: lamp ? 1 : 0 }
        })
      )
    );
  }
  function NightLampGlow(props) {
    const { lamp } = props;
    if (!lamp) return null;
    const { x, y, width, height } = NIGHT_LAMP;
    return runtime.h(
      "g",
      { className: "fh-light-source" },
      runtime.h("ellipse", {
        cx: x + width / 2,
        cy: y + height * 0.28,
        rx: 96,
        ry: 58,
        fill: "url(#fh-lamp-glow)",
        opacity: 0.55
      })
    );
  }
  function ShelfView() {
    return runtime.h(
      "g",
      { className: "fh-shelf" },
      isoBox2(0.5, 8.6, 2.3, 10.2, 148, { top: PALETTE2.woodTop, right: PALETTE2.woodRight, left: PALETTE2.woodLeft }),
      runtime.h("polygon", {
        points: points2([
          raise2(project3(0.5, 10.2), 146),
          raise2(project3(2.3, 10.2), 146),
          raise2(project3(2.3, 10.2), 4),
          raise2(project3(0.5, 10.2), 4)
        ]),
        fill: "#5d4530",
        opacity: 0.5
      }),
      [44, 84, 124].map((dy) => runtime.h("line", {
        key: `shelf-${dy}`,
        x1: raise2(project3(0.5, 10.2), dy)[0],
        y1: raise2(project3(0.5, 10.2), dy)[1],
        x2: raise2(project3(2.3, 10.2), dy)[0],
        y2: raise2(project3(2.3, 10.2), dy)[1],
        stroke: "#6b4e34",
        strokeWidth: 3
      })),
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const fx = 0.72 + i % 4 * 0.36;
        const dy = 14 + Math.floor(i / 4) * 40;
        const p = raise2(project3(fx, 10.2), dy);
        return runtime.h("rect", {
          key: `book-${i}`,
          x: p[0] - 4,
          y: p[1] - 24,
          width: 8,
          height: 24,
          rx: 1,
          fill: ["#e0a98f", "#9fb6d8", "#a9c49a", "#d3b0d0", "#e6cb92", "#8fc0bc", "#d99a9a", "#b0b6d8"][i % 8]
        });
      })
    );
  }
  function RugView() {
    return runtime.h(
      "g",
      null,
      runtime.h("polygon", {
        points: points2([project3(2.4, 8.8), project3(6.4, 8.8), project3(6.4, 12.4), project3(2.4, 12.4)]),
        fill: PALETTE2.rug,
        opacity: 0.85,
        stroke: PALETTE2.rugDark,
        strokeWidth: 2
      }),
      runtime.h("polygon", {
        points: points2([project3(2.9, 9.3), project3(5.9, 9.3), project3(5.9, 11.9), project3(2.9, 11.9)]),
        fill: "none",
        stroke: "#efdfc2",
        strokeWidth: 2,
        opacity: 0.7
      })
    );
  }
  function PlantView() {
    const p = project3(10.85, 6.05);
    return runtime.h(
      "g",
      { className: "fh-plant" },
      isoBox2(10.4, 5.6, 11.3, 6.5, 32, { top: "#c98c6c", right: "#a9714f", left: "#8b5c3f" }),
      runtime.h("path", {
        d: `M ${p[0]} ${p[1] - 32} C ${p[0] - 27} ${p[1] - 72} ${p[0] - 10} ${p[1] - 98} ${p[0] + 4} ${p[1] - 76} C ${p[0] + 18} ${p[1] - 102} ${p[0] + 31} ${p[1] - 68} ${p[0] + 6} ${p[1] - 42} Z`,
        fill: PALETTE2.plant
      }),
      runtime.h("path", {
        d: `M ${p[0] + 2} ${p[1] - 34} C ${p[0] - 10} ${p[1] - 48} ${p[0] - 31} ${p[1] - 56} ${p[0] - 25} ${p[1] - 38} Z`,
        fill: PALETTE2.plantDark
      })
    );
  }

  // src/scene-light.js
  var scene_light_exports = {};
  __export(scene_light_exports, {
    DAYLIGHT_TINTS: () => DAYLIGHT_TINTS,
    TVGlow: () => TVGlow,
    WindowLight: () => WindowLight,
    localizeText: () => localizeText,
    renderWindowLight: () => renderWindowLight,
    windowLightColor: () => windowLightColor
  });
  var { clampNumber: clampNumber7 } = model_exports;
  var { points: points3, project: project4 } = scene_geom_exports;
  var { geom: geom5 } = scene_data_exports;
  var DAYLIGHT_TINTS = {
    dawn: "#ffd0a2",
    morning: "#fff0c8",
    noon: "#fffbe4",
    afternoon: "#ffeecb",
    evening: "#ffb27a",
    night: "#9db4e0",
    deepNight: "#8fa6d6"
  };
  function windowLightColor(spec, period) {
    if (spec && typeof spec.color === "string" && spec.color !== "") return spec.color;
    return DAYLIGHT_TINTS[period] || "#ffe9c4";
  }
  function WindowLight(props) {
    const { specs, day, period } = props;
    const list = Array.isArray(specs) ? specs : specs ? [specs] : [];
    if (list.length === 0 || !Number.isFinite(day) || day < 0.12) return null;
    return runtime.h(
      "g",
      { className: "fh-window-lights", pointerEvents: "none" },
      list.map((spec, index) => renderWindowLight(spec, day, period, index))
    );
  }
  function renderWindowLight(spec, day, period, index) {
    if (!spec || typeof spec !== "object") return null;
    const color = windowLightColor(spec, period);
    const fromRight = spec.from !== "left";
    const cols = geom5.cols;
    const rows = geom5.rows;
    const at = clampNumber7(spec.at, 0, 1, 0.62);
    const spread = clampNumber7(spec.spread, 0.5, 16, 3);
    const reach = clampNumber7(spec.reach, 0.5, rows, 2.8);
    const skew = clampNumber7(spec.skew, -3, 3, fromRight ? 0.9 : -0.9);
    const center = fromRight ? at * cols : (1 - at) * cols;
    const half = spread / 2;
    const near = 0.12;
    const quad = [
      [center - half, near],
      [center + half, near],
      [center + half + skew, Math.min(rows, near + reach)],
      [center - half + skew, Math.min(rows, near + reach)]
    ];
    const alpha = (0.16 + day * 0.4) * clampNumber7(spec.alpha, 0, 1, 0.55);
    return runtime.h(
      "g",
      { className: "fh-window-light", pointerEvents: "none" },
      runtime.h("polygon", {
        points: points3(quad.map(([fx, fy]) => project4(fx, fy))),
        fill: color,
        opacity: alpha,
        filter: "url(#fh-soft)"
      }),
      // 光打在墙面上的那一小块：贴着墙脚、往上一小截
      runtime.h("polygon", {
        points: points3([
          project4(quad[0][0], near),
          project4(quad[1][0], near),
          [project4(quad[1][0], near)[0], project4(quad[1][0], near)[1] - clampNumber7(spec.wallGlow, 0, 300, 90)],
          [project4(quad[0][0], near)[0], project4(quad[0][0], near)[1] - clampNumber7(spec.wallGlow, 0, 300, 90)]
        ]),
        fill: color,
        opacity: alpha * 0.55,
        filter: "url(#fh-soft)"
      })
    );
  }
  function TVGlow(props) {
    const { spec, rect, on, day, roomLit } = props;
    if (!on || !spec || !Array.isArray(rect)) return null;
    const ratio = Array.isArray(spec.screen) && spec.screen.length === 4 ? spec.screen.map((v) => clampNumber7(v, 0, 1, 0)) : [0.22, 0.02, 0.58, 0.46];
    const sx = rect[0] + rect[2] * ratio[0];
    const sy = rect[1] + rect[3] * ratio[1];
    const sw = Math.max(8, rect[2] * ratio[2]);
    const sh = Math.max(8, rect[3] * ratio[3]);
    const scx = sx + sw / 2;
    const scy = sy + sh / 2;
    const night = 1 - clampNumber7(day, 0, 1, 1);
    const baseAlpha = clampNumber7(spec.alpha, 0, 1, 0.55);
    const alpha = baseAlpha * (0.05 + night * 0.95) * (roomLit ? 0.45 : 1);
    if (alpha <= 0.01) return null;
    const bx = rect[0] + rect[2] / 2;
    const by = rect[1] + rect[3];
    const gfx = ((bx - geom5.cx) / geom5.kx + (by - geom5.cy) / geom5.ky) / 2;
    const gfy = ((by - geom5.cy) / geom5.ky - (bx - geom5.cx) / geom5.kx) / 2;
    const halfW = clampNumber7(spec.width, 0.2, 12, sw / geom5.kx * 0.75);
    const reach = clampNumber7(spec.reach, 0.3, 10, 2.4);
    const offX = Array.isArray(spec.offset) ? clampNumber7(spec.offset[0], -600, 600, 0) : 0;
    const offY = Array.isArray(spec.offset) ? clampNumber7(spec.offset[1], -600, 600, 0) : 0;
    const pool = [
      project4(gfx - halfW, Math.max(0, gfy - 0.1)),
      project4(gfx + halfW, Math.max(0, gfy - 0.1)),
      project4(gfx + halfW * 1.3, gfy + reach),
      project4(gfx - halfW * 1.3, gfy + reach)
    ].map((pt) => [pt[0] + offX, pt[1] + offY]);
    const halo = Math.max(sw, sh) * 0.7;
    return runtime.h(
      "g",
      { className: "fh-tv-glow", pointerEvents: "none" },
      // 地面光池
      runtime.h("polygon", { points: points3(pool), fill: "#eef4ff", opacity: alpha * 0.85, filter: "url(#fh-soft)" }),
      // 屏幕光晕（绑在屏幕中心）
      runtime.h("ellipse", { cx: scx, cy: scy, rx: halo, ry: halo * 0.8, fill: "url(#fh-tv-halo)", opacity: Math.min(0.95, alpha * 1.25) }),
      // 屏幕表面的一层提亮，看起来像「真的在发光」
      runtime.h("rect", { x: sx, y: sy, width: sw, height: sh, fill: "#ffffff", opacity: Math.min(0.35, alpha * 0.45) })
    );
  }
  function localizeText(text, locale) {
    if (typeof text === "string") return text;
    if (!text || typeof text !== "object") return "";
    const lang = locale === "en" ? "en" : "zh";
    return text[lang] || text.zh || text.en || "";
  }

  // src/scene-parts.js
  var scene_parts_exports = {};
  __export(scene_parts_exports, {
    Ambient: () => Ambient,
    CHARACTER_Z: () => CHARACTER_Z,
    DECOR_Z: () => DECOR_Z,
    OVERLAY_Z: () => OVERLAY_Z,
    PRESETS: () => PRESETS,
    Placeholder: () => Placeholder,
    PropGroup: () => PropGroup,
    RoomGlow: () => RoomGlow,
    SEASON_CONSTELLATIONS: () => SEASON_CONSTELLATIONS,
    SEASON_SEED: () => SEASON_SEED,
    SelectedBox: () => SelectedBox,
    SpritePart: () => SpritePart,
    WEATHER_SEED: () => WEATHER_SEED,
    anchorPointOnPart: () => anchorPointOnPart,
    constellationsForSeason: () => constellationsForSeason,
    curtainLightFactor: () => curtainLightFactor,
    furnitureItems: () => furnitureItems,
    gardenBody: () => gardenBody,
    labelHue: () => labelHue,
    normalizeAnchor: () => normalizeAnchor,
    normalizeControls: () => normalizeControls,
    parseAnchorRef: () => parseAnchorRef,
    partOffsetTransform: () => partOffsetTransform,
    partVisible: () => partVisible,
    resolveAnchor: () => resolveAnchor,
    roomLightOn: () => roomLightOn,
    roomLightState: () => roomLightState,
    seededRandom: () => seededRandom,
    spotOf: () => spotOf,
    spriteTransform: () => spriteTransform,
    sunAltitude: () => sunAltitude,
    sunMoonWindow: () => sunMoonWindow,
    unionSprite: () => unionSprite
  });
  var { ROUTE: ROUTE9 } = env_exports;
  var { CSS: CSS2 } = styles_exports;
  var { SPOTS: SPOTS5, clampNumber: clampNumber8, currentWeather: currentWeather4, daylight: daylight3, eventIdMatches: eventIdMatches4, moonLitPath: moonLitPath3, moonPhase: moonPhase3, swingPhaseOf: swingPhaseOf3 } = model_exports;
  var { furnitureRef: furnitureRef5, geom: geom6, sceneRef: sceneRef4 } = scene_data_exports;
  var { DeskGlow: DeskGlow2, DeskView: DeskView2, NightLampGlow: NightLampGlow2, NightLampView: NightLampView2, PlantView: PlantView2, RugView: RugView2, ShelfView: ShelfView2 } = scene_art_exports;
  function normalizeControls(raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    raw.forEach((item, index) => {
      if (!item || typeof item !== "object") return;
      const kind = typeof item.kind === "string" ? item.kind : "";
      const key = `ctrl-${index}`;
      if (kind === "toggle" && typeof item.key === "string" && item.key !== "") {
        out.push({ kind, key, prop: item.key, label: item.label, suffix: item.suffix === "state", variants: item.variants && typeof item.variants === "object" ? item.variants : null });
      } else if (kind === "event" && typeof item.id === "string" && item.id !== "") {
        out.push({ kind, key, id: item.id, label: item.label });
      } else if (kind === "reset") {
        out.push({ kind, key, label: item.label });
      }
    });
    return out;
  }
  function PropGroup(props) {
    const { className, label, onActivate, onPointerDown, focusable, children } = props;
    if (typeof onActivate !== "function") return runtime.h("g", { className }, children);
    const canFocus = focusable === true;
    return runtime.h(
      "g",
      {
        className: `fh-prop ${className}`,
        role: canFocus ? "button" : void 0,
        tabIndex: canFocus ? 0 : void 0,
        "aria-label": label,
        onPointerDown: typeof onPointerDown === "function" ? onPointerDown : void 0,
        onClick: (event) => {
          event.stopPropagation();
          onActivate();
        },
        onKeyDown: canFocus ? (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onActivate();
          }
        } : void 0
      },
      children
    );
  }
  function sunAltitude(hour, latDeg) {
    const rad = Math.PI / 180;
    const date = /* @__PURE__ */ new Date();
    const start = new Date(date.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((date.getTime() - start.getTime()) / 864e5);
    const declination = -23.44 * Math.cos(2 * Math.PI * (dayOfYear + 10) / 365);
    const hourAngle = (hour - 12) * 15 * rad;
    const phi = (Number.isFinite(Number(latDeg)) ? Number(latDeg) : 35) * rad;
    const decl = declination * rad;
    const sinAlt = Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(hourAngle);
    return Math.asin(Math.max(-1, Math.min(1, sinAlt))) / rad;
  }
  function sunMoonWindow(kind, nowMs, lat) {
    const date = new Date(nowMs);
    const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 864e5);
    const latRad = (Number(lat) || 35) * Math.PI / 180;
    const decl = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (dayOfYear - 81) / 365);
    const cosH = -Math.tan(latRad) * Math.tan(decl);
    const H = Math.acos(Math.max(-1, Math.min(1, cosH)));
    const half = H * 180 / Math.PI / 15;
    let rise = 12 - half;
    let set = 12 + half;
    if (kind === "moon") {
      const SYNODIC = 29.530588853;
      const refNewMoon = Date.UTC(2e3, 0, 6, 18, 14) / 1e3;
      const days = (nowMs / 1e3 - refNewMoon) / 86400;
      const age = (days % SYNODIC + SYNODIC) % SYNODIC;
      const shift = age * 0.8;
      rise += shift;
      set += shift;
    }
    return { rise, set, dayOfYear };
  }
  function gardenBody(kind, nowMs, band, latitude) {
    const ms = Number.isFinite(nowMs) ? nowMs : Date.now();
    const date = new Date(ms);
    const hour = date.getHours() + date.getMinutes() / 60;
    const W = geom6.canvasW || 1200;
    const H = geom6.canvasH || 677;
    const isSun = kind === "sun";
    let t;
    const props2 = null;
    const win = sunMoonWindow(isSun ? "sun" : "moon", ms, latitude);
    if (isSun) {
      const pad = 2.5;
      const rise = win.rise - pad;
      const set = win.set + pad;
      if (hour <= rise || hour >= set) return null;
      t = (hour - rise) / Math.max(0.4, set - rise);
    } else {
      const monthPhase = moonPhase3(ms);
      const moonHour = hour;
      const moonWin = sunMoonWindow("moon", ms, latitude);
      const mRise = (moonWin.rise % 24 + 24) % 24;
      let mSet = (moonWin.set % 24 + 24) % 24;
      if (mSet <= mRise) mSet += 24;
      const hh = moonHour < mRise ? moonHour + 24 : moonHour;
      if (hh <= mRise || hh >= mSet) return null;
      t = (hh - mRise) / Math.max(0.2, mSet - mRise);
    }
    const strip = Number.isFinite(Number(band)) && Number(band) > 0 ? Number(band) : Math.round(H * 0.16);
    const r = Math.min(Math.max(10, strip * 0.26), Math.max(10, W * 0.026));
    const x = W * (0.9 - 0.8 * t);
    const rawY = strip * (0.52 - Math.sin(Math.PI * t) * 0.3);
    let y = Math.min(Math.max(rawY, r + 2), Math.max(r + 2, strip - r - 2));
    if (isSun) {
      let maxAlt = 1;
      for (let probe = 5; probe <= 19; probe += 0.25) {
        maxAlt = Math.max(maxAlt, sunAltitude(probe, latitude));
      }
      const alt = Math.max(0, sunAltitude(hour, latitude));
      const top = Math.max(r + 3, strip * 0.22);
      const bottom = Math.max(top + 1, strip * 0.9);
      const ratio = Math.pow(Math.max(0, alt) / maxAlt, 1.8);
      y = bottom - ratio * (bottom - top);
    }
    const alpha = isSun ? Math.min(1, 0.2 + daylight3(hour) * 1.2) : 0.85;
    return { x, y, r, alpha: Math.max(0, Math.min(1, alpha)), t };
  }
  var SEASON_CONSTELLATIONS = {
    spring: [
      { id: "leo", name: "\u72EE\u5B50\u5EA7", box: [0.08, 0.18, 0.24, 0.5], stars: [[0.1, 0.82], [0.05, 0.55], [0.3, 0.62], [0.48, 0.85], [0.7, 0.6], [0.86, 0.42], [0.66, 0.2]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
      { id: "virgo", name: "\u5BA4\u5973\u5EA7", box: [0.42, 0.3, 0.22, 0.42], stars: [[0.1, 0.7], [0.35, 0.45], [0.55, 0.6], [0.8, 0.35], [0.6, 0.15]], lines: [[0, 1], [1, 2], [2, 3], [3, 4]] },
      { id: "ursa-major", name: "\u5927\u718A\u5EA7", box: [0.7, 0.5, 0.26, 0.3], stars: [[0.05, 0.55], [0.2, 0.65], [0.35, 0.75], [0.5, 0.7], [0.6, 0.5], [0.72, 0.62], [0.85, 0.55]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]] }
    ],
    summer: [
      { id: "scorpius", name: "\u5929\u874E\u5EA7", box: [0.06, 0.25, 0.26, 0.55], stars: [[0.12, 0.2], [0.2, 0.35], [0.28, 0.5], [0.42, 0.62], [0.58, 0.7], [0.72, 0.62], [0.8, 0.45], [0.7, 0.3]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]] },
      { id: "cygnus", name: "\u5929\u9E45\u5EA7", box: [0.42, 0.18, 0.22, 0.5], stars: [[0.5, 0.05], [0.5, 0.4], [0.5, 0.95], [0.15, 0.55], [0.85, 0.55]], lines: [[0, 1], [1, 2], [3, 1], [1, 4]] },
      { id: "sagittarius", name: "\u4EBA\u9A6C\u5EA7", box: [0.7, 0.42, 0.24, 0.42], stars: [[0.2, 0.8], [0.35, 0.5], [0.45, 0.2], [0.65, 0.35], [0.72, 0.7], [0.5, 0.75]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] }
    ],
    autumn: [
      { id: "cassiopeia", name: "\u4ED9\u540E\u5EA7", box: [0.1, 0.2, 0.26, 0.4], stars: [[0.05, 0.7], [0.28, 0.3], [0.5, 0.62], [0.72, 0.25], [0.92, 0.6]], lines: [[0, 1], [1, 2], [2, 3], [3, 4]] },
      { id: "pegasus", name: "\u98DE\u9A6C\u5EA7", box: [0.42, 0.25, 0.26, 0.5], stars: [[0.1, 0.15], [0.8, 0.2], [0.85, 0.75], [0.15, 0.8], [0.95, 0.45]], lines: [[0, 1], [1, 4], [4, 2], [2, 3], [3, 0]] },
      { id: "andromeda", name: "\u4ED9\u5973\u5EA7", box: [0.72, 0.4, 0.24, 0.35], stars: [[0.05, 0.75], [0.3, 0.55], [0.55, 0.42], [0.82, 0.25]], lines: [[0, 1], [1, 2], [2, 3]] }
    ],
    winter: [
      { id: "orion", name: "\u730E\u6237\u5EA7", box: [0.08, 0.25, 0.24, 0.6], stars: [[0.15, 0.12], [0.85, 0.2], [0.45, 0.5], [0.55, 0.52], [0.65, 0.54], [0.1, 0.85], [0.9, 0.9]], lines: [[0, 2], [1, 4], [2, 3], [3, 4], [0, 5], [1, 6]] },
      { id: "taurus", name: "\u91D1\u725B\u5EA7", box: [0.4, 0.35, 0.22, 0.45], stars: [[0.2, 0.85], [0.35, 0.5], [0.6, 0.35], [0.85, 0.45], [0.75, 0.15]], lines: [[0, 1], [1, 2], [2, 3], [2, 4]] },
      { id: "canis-major", name: "\u5927\u72AC\u5EA7", box: [0.7, 0.5, 0.24, 0.4], stars: [[0.15, 0.3], [0.45, 0.5], [0.7, 0.65], [0.9, 0.8], [0.6, 0.85]], lines: [[0, 1], [1, 2], [2, 3], [2, 4]] }
    ]
  };
  function seededRandom(seed) {
    let value = seed % 2147483647;
    if (value <= 0) value += 2147483646;
    return () => {
      value = value * 16807 % 2147483647;
      return (value - 1) / 2147483646;
    };
  }
  var SEASON_SEED = { spring: 11, summer: 37, autumn: 59, winter: 83 };
  var WEATHER_SEED = { overcast: 5, drizzle: 17, rain: 23, snow: 41 };
  function constellationsForSeason(season) {
    return SEASON_CONSTELLATIONS[season] || SEASON_CONSTELLATIONS.spring;
  }
  var PRESETS = {
    // 占位锚点：不画任何东西，但部件带 rect，可以被 animations 的 part 引用
    none: () => null,
    desk: (props) => runtime.h(DeskView2, { lamp: props.home.world.props.deskLamp }),
    desk_glow: (props) => runtime.h(DeskGlow2, {
      lamp: props.home.world.props.deskLamp,
      // 正在用电脑时，屏幕本身也该亮着（哪怕台灯没开）
      glow: props.home.world.props.deskLamp || props.home.world.props.bedLamp || props.home.character && eventIdMatches4("work", props.home.character.behaviorId || "")
    }),
    shelf: () => runtime.h(ShelfView2, null),
    rug: () => runtime.h(RugView2, null),
    plant: () => runtime.h(PlantView2, null),
    night_lamp: (props) => runtime.h(NightLampView2, { lamp: props.home.world.props.bedLamp }),
    night_lamp_glow: (props) => runtime.h(NightLampGlow2, { lamp: props.home.world.props.bedLamp }),
    // 花园天气：阴天 / 小雨 / 大雨 / 雪。只在花园用，别的房间不画。
    garden_weather: (props) => {
      const world = props && props.home && props.home.world ? props.home.world : {};
      const weather = currentWeather4(props && props.home);
      if (weather === "clear") return null;
      const W = geom6.canvasW || 1200;
      const H = geom6.canvasH || 677;
      const random = seededRandom(WEATHER_SEED[weather] || 13);
      const veil = weather === "overcast" ? { color: "#5f6673", opacity: 0.22 } : weather === "drizzle" ? { color: "#586274", opacity: 0.26 } : weather === "rain" ? { color: "#48536b", opacity: 0.34 } : { color: "#c9d6e8", opacity: 0.18 };
      const drops = [];
      if (weather === "drizzle" || weather === "rain") {
        const count = weather === "rain" ? 170 : 110;
        const len = weather === "rain" ? 18 : 13;
        for (let i = 0; i < count; i += 1) {
          const x = random() * (W + 120) - 60;
          const y = random() * (H + 40) - 40;
          drops.push(runtime.h("line", {
            key: `drop-${i}`,
            x1: x.toFixed(1),
            y1: y.toFixed(1),
            x2: (x - len * 0.28).toFixed(1),
            y2: (y + len).toFixed(1),
            stroke: "#dbe6f5",
            strokeWidth: weather === "rain" ? 1.6 : 1.1,
            strokeLinecap: "round",
            opacity: (0.3 + random() * 0.45).toFixed(2)
          }));
        }
      }
      if (weather === "snow") {
        for (let i = 0; i < 90; i += 1) {
          const x = random() * W;
          const y = random() * (H + 30) - 30;
          const r = 1 + random() * 2.2;
          drops.push(runtime.h("circle", {
            key: `flake-${i}`,
            cx: x.toFixed(1),
            cy: y.toFixed(1),
            r: r.toFixed(1),
            fill: "#ffffff",
            opacity: (0.35 + random() * 0.45).toFixed(2)
          }));
        }
      }
      const falling = weather !== "overcast";
      return runtime.h(
        "g",
        { className: `fh-weather fh-weather-${weather}`, "data-weather": weather, pointerEvents: "none" },
        runtime.h("rect", { x: 0, y: 0, width: W, height: H, fill: veil.color, opacity: veil.opacity }),
        runtime.h("g", { className: falling ? "fh-weather-fall" : void 0 }, drops)
      );
    },
    // 花园：夜间光照衰减。白天不画，夜里以「墙面灯笼」为中心向外压暗，
    // 用 multiply 混合，所以离灯越远越黑，比平铺一层灰更像真的光。
    garden_night: (props) => {
      const W = geom6.canvasW || 1200;
      const H = geom6.canvasH || 677;
      const now = /* @__PURE__ */ new Date();
      const hour = now.getHours() + now.getMinutes() / 60;
      const dark = Math.pow(1 - daylight3(hour), 1.15);
      if (dark <= 0.04) return null;
      const part = props && props.part || {};
      const rect = Array.isArray(part.anchorRect) ? part.anchorRect.map(Number) : null;
      const rawLamps = Array.isArray(part.lights) && part.lights.length > 0 ? part.lights : [[0.42, 0.42], [0.62, 0.42]];
      const lamps = rect ? rawLamps.map((lamp) => [rect[0] + lamp[0] * rect[2], rect[1] + lamp[1] * rect[3]]) : rawLamps.map((lamp) => [lamp[0] * W, lamp[1] * H]);
      const radius = Number(part.radius) > 0 ? Number(part.radius) : 0.62;
      return runtime.h(
        "g",
        { className: "fh-garden-night", "data-dark": dark.toFixed(2), pointerEvents: "none" },
        runtime.h(
          "defs",
          null,
          runtime.h(
            "radialGradient",
            { id: "fh-garden-night-grad", cx: "50%", cy: "42%", r: `${Math.round(radius * 100)}%` },
            runtime.h("stop", { offset: "0%", stopColor: "#fff0d2", stopOpacity: 0 }),
            runtime.h("stop", { offset: "40%", stopColor: "#3a3350", stopOpacity: 0.18 }),
            runtime.h("stop", { offset: "72%", stopColor: "#241f38", stopOpacity: 0.46 }),
            runtime.h("stop", { offset: "100%", stopColor: "#151228", stopOpacity: 0.72 })
          )
        ),
        runtime.h("rect", {
          x: 0,
          y: 0,
          width: W,
          height: H,
          fill: "url(#fh-garden-night-grad)",
          opacity: dark,
          style: { mixBlendMode: "multiply" }
        }),
        // 门口/墙灯的暖光池（screen 叠加，越靠近灯越亮）
        runtime.h(
          "g",
          { opacity: dark * 0.85, style: { mixBlendMode: "screen" } },
          lamps.map((lamp, index) => runtime.h("circle", {
            key: `lamp-${index}`,
            cx: rect ? lamp[0] : lamp[0] * W,
            cy: rect ? lamp[1] : lamp[1] * H,
            r: Math.max(90, W * 0.085),
            fill: "url(#fh-room-light)"
          }))
        )
      );
    },
    // 花园：云层（阴/雨/雪天出现，比日月飘得快；大小与位置按天随机，避免重复感）
    garden_clouds: (props) => {
      const home = props && props.home;
      const weather = currentWeather4(home);
      const coverRaw = Number((home && home.world && home.world.props || {}).liveCloud);
      const hasCover = Number.isFinite(coverRaw);
      if (weather === "clear" && (!hasCover || coverRaw < 25)) return null;
      const part = props && props.part || {};
      const W = geom6.canvasW || 1200;
      const band = Number(part.band) > 0 ? Number(part.band) : Math.round((geom6.canvasH || 677) * 0.16);
      const list = Array.isArray(part.clouds) && part.clouds.length > 0 ? part.clouds : ["cloud-1.png"];
      const worldProps = home && home.world && home.world.props || {};
      const cloudCover = Number(worldProps.liveCloud);
      const cover = Number.isFinite(cloudCover) ? Math.max(0, Math.min(100, cloudCover)) : NaN;
      const count = Number(part.count) > 0 ? Number(part.count) : Number.isFinite(cover) ? cover < 20 ? 2 : cover < 40 ? 4 : cover < 70 ? 6 : weather === "rain" ? 10 : 8 : weather === "rain" ? 9 : weather === "drizzle" ? 8 : weather === "snow" ? 6 : 7;
      const speed = Number(part.speed) > 0 ? Number(part.speed) : 1.4;
      const now = Date.now() / 1e3;
      const date = /* @__PURE__ */ new Date();
      const daySeed = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 864e5);
      const rnd = seededRandom(daySeed * 131 + 17);
      const nodes = [];
      for (let i = 0; i < count; i += 1) {
        const src = list[Math.floor(rnd() * list.length) % list.length];
        const sizeK = 0.72 + rnd() * 0.5;
        const h0 = band * (0.22 + rnd() * 0.16) * sizeK;
        const w0 = h0 * (1.9 + rnd() * 0.5);
        const y0 = band * (0.02 + rnd() * 0.46);
        const v = 0.8 * speed * (0.75 + rnd() * 0.6);
        const span = W + w0 * 2;
        const x0 = (now * v + rnd() * span) % span - w0;
        nodes.push(runtime.h("image", {
          key: `cloud-${i}`,
          href: `${ROUTE9}/pack/${encodeURIComponent(src)}`,
          x: x0.toFixed(1),
          y: y0.toFixed(1),
          width: w0.toFixed(1),
          height: h0.toFixed(1),
          opacity: (0.75 + rnd() * 0.25).toFixed(2),
          preserveAspectRatio: "none"
        }));
      }
      return runtime.h("g", { className: "fh-garden-clouds", "data-count": count }, nodes);
    },
    // 花园：星空 + 当季星座（只在天空带里画，天亮了自动淡出）
    garden_stars: (props) => {
      const home = props && props.home;
      const world = home && home.world ? home.world : {};
      const season = world.season || "spring";
      const period = world.period || "noon";
      const W = geom6.canvasW || 1200;
      const H = geom6.canvasH || 677;
      const band = Number(props && props.part && props.part.band) > 0 ? Number(props.part.band) : Math.round(H * 0.16);
      if (currentWeather4(home) !== "clear") return null;
      const nightness = period === "deepNight" ? 1 : period === "night" ? 0.9 : period === "evening" || period === "dawn" ? 0.35 : 0;
      if (nightness <= 0.02) return null;
      const random = seededRandom(SEASON_SEED[season] || 7);
      const dots = [];
      for (let i = 0; i < 90; i += 1) {
        const x = random() * W;
        const y = random() * band * 0.92 + band * 0.04;
        const r = 0.6 + random() * 1.4;
        dots.push(runtime.h("circle", {
          key: `star-${i}`,
          cx: x.toFixed(1),
          cy: y.toFixed(1),
          r: r.toFixed(2),
          fill: "#eef4ff",
          opacity: (0.25 + random() * 0.6) * nightness
        }));
      }
      const shapes = [];
      const list = constellationsForSeason(season);
      list.forEach((item, index) => {
        const [bx, by] = item.box;
        const side = band * 0.62;
        const ox = bx * W;
        const oy = Math.min(by * band, Math.max(0, band - side * 0.95));
        const point = (p) => [ox + p[0] * side, oy + p[1] * side];
        const pts = item.stars.map(point);
        shapes.push(runtime.h(
          "g",
          { key: `line-${item.id}`, className: "fh-constellation", opacity: 0.16 * nightness },
          item.lines.map((pair, k) => runtime.h("line", {
            key: `l${k}`,
            x1: pts[pair[0]][0].toFixed(1),
            y1: pts[pair[0]][1].toFixed(1),
            x2: pts[pair[1]][0].toFixed(1),
            y2: pts[pair[1]][1].toFixed(1),
            stroke: "#cfe0ff",
            strokeWidth: 0.9
          }))
        ));
        pts.forEach((p, k) => {
          shapes.push(runtime.h("circle", {
            key: `star-${item.id}-${k}`,
            cx: p[0].toFixed(1),
            cy: p[1].toFixed(1),
            r: k < 2 ? 2 : 1.5,
            fill: "#f4f8ff",
            opacity: 0.85 * nightness
          }));
        });
      });
      return runtime.h("g", { className: "fh-garden-stars", "data-season": season }, dots, shapes);
    },
    // 花园：整块天空（按时段取渐变）
    garden_sky: (props) => {
      const period = props && props.home && props.home.world ? props.home.world.period : "noon";
      const weather = currentWeather4(props && props.home);
      const W = geom6.canvasW || 1200;
      const H = geom6.canvasH || 677;
      const veil = weather === "overcast" ? { color: "#93a3b8", opacity: 0.24 } : weather === "drizzle" ? { color: "#8593a8", opacity: 0.3 } : weather === "rain" ? { color: "#6b7689", opacity: 0.58 } : weather === "snow" ? { color: "#d3dcea", opacity: 0.22 } : null;
      const world = props && props.home && props.home.world ? props.home.world : null;
      const season = world && typeof world.season === "string" ? world.season : "";
      const daytime = period === "morning" || period === "noon" || period === "afternoon" || period === "evening";
      const warmStrength = { morning: 0.12, noon: 0.18, afternoon: 0.2, evening: 0.1 };
      const warm = season === "winter" && daytime ? { color: "#ffc98a", opacity: warmStrength[period] || 0.14 } : null;
      return runtime.h(
        "g",
        null,
        runtime.h("rect", { x: 0, y: 0, width: W, height: H, fill: `url(#fh-sky-${period || "noon"})` }),
        // 冬天的阳光偏黄：只染地平线附近，天空本身仍保持蓝色
        season === "winter" && daytime ? runtime.h("rect", { x: 0, y: H * 0.55, width: W, height: H * 0.45, fill: "#ffcf9a", opacity: warmStrength[period] || 0.14, className: "fh-sky-warm-band" }) : null,
        veil ? runtime.h("rect", { x: 0, y: 0, width: W, height: H, fill: veil.color, opacity: veil.opacity }) : null
      );
    },
    garden_sun: (props) => {
      if (currentWeather4(props && props.home) !== "clear") return null;
      const lat = props && props.home && props.home.world && props.home.world.props ? props.home.world.props.weatherLat : 35;
      const body = gardenBody("sun", void 0, props && props.part ? props.part.band : 0, lat);
      if (!body) return null;
      const seasonNow = props && props.home && props.home.world ? props.home.world.season : "";
      return runtime.h(
        "g",
        {
          className: "fh-garden-sun",
          "data-band": typeof lat === "number" ? props.part && props.part.band || "auto" : "auto",
          opacity: body.alpha,
          // 冬天太阳偏黄：sepia + 略微提亮，白色光晕会变成暖金色
          // canvas 的 globalCompositeOperation='lighter' 等价于 CSS mix-blend-mode: plus-lighter
          style: {
            mixBlendMode: "screen",
            ...seasonNow === "winter" ? { filter: "sepia(0.35) saturate(1.25) brightness(1.04)" } : {}
          }
        },
        // 晴天太阳：预制眩光贴图（黑底）+ screen 混合 —— 纯黑处完全透明，亮部与天空相加
        runtime.h("image", {
          className: "fh-garden-sun-flare",
          href: `${ROUTE9}/pack/${encodeURIComponent("sun-flare.png")}?v=3`,
          // 带版本号，避免浏览器缓存旧贴图
          x: body.x - body.r * 4.6,
          y: body.y - body.r * 4.6,
          width: body.r * 9.2,
          height: body.r * 9.2,
          preserveAspectRatio: "xMidYMid meet",
          style: { mixBlendMode: "screen", transformOrigin: `${body.x}px ${body.y}px` }
        })
      );
    },
    garden_moon: (props) => {
      if (moonPhase3().illumination < 0.05) return null;
      const periodNow = props && props.home && props.home.world ? props.home.world.period : "";
      if (periodNow !== "evening" && periodNow !== "night" && periodNow !== "deepNight") return null;
      if (currentWeather4(props && props.home) !== "clear") return null;
      const body = gardenBody("moon", void 0, props && props.part ? props.part.band : 0);
      if (!body) return null;
      const r = body.r * 0.92;
      const info = moonPhase3();
      const glowAlpha = body.alpha * (0.35 + info.illumination * 0.65);
      const lit = info.illumination < 0.02 ? null : info.illumination > 0.98 ? runtime.h("circle", { cx: body.x, cy: body.y, r, fill: "#f2f7ff", opacity: body.alpha }) : runtime.h("path", { d: moonLitPath3(body.x, body.y, r, info), fill: "#f2f7ff", opacity: body.alpha });
      return runtime.h(
        "g",
        { className: "fh-garden-moon", "data-phase": info.phase.toFixed(2) },
        runtime.h("circle", { cx: body.x, cy: body.y, r: body.r * 3.6, fill: "url(#fh-moon-light)", opacity: glowAlpha }),
        // 暗面：很淡的冷灰，让"被遮住的那半"也能看出轮廓
        runtime.h("circle", { cx: body.x, cy: body.y, r, fill: "#7d8bab", opacity: body.alpha * 0.45 }),
        lit
      );
    },
    // 小夜灯/蜡烛：以部件 rect 为中心的一小团暖光（弱光源）
    candle_glow: (props) => {
      const part = props.part || {};
      const r = Array.isArray(part.rect) ? part.rect.map(Number) : null;
      if (!r) return null;
      const cx = r[0] + r[2] / 2;
      const cy = r[1] + r[3] * 0.45;
      const radius = Math.max(r[2], r[3]) * 1.4;
      return runtime.h(
        "g",
        { className: "fh-candle-glow", pointerEvents: "none" },
        runtime.h("circle", { cx, cy, r: radius, fill: "url(#fh-lamp-glow)", opacity: 0.5 }),
        runtime.h("circle", { cx, cy, r: radius * 0.45, fill: "url(#fh-lamp-glow)", opacity: 0.35 })
      );
    },
    // 通用灯罩发光：位置取 part.rect（灯罩光晕 + 地面光池），客厅落地灯用
    lamp_glow: (props) => {
      const part = props.part || {};
      const r = Array.isArray(part.rect) ? part.rect.map(Number) : null;
      if (!r) return null;
      const cx = r[0] + r[2] / 2;
      const headY = r[1] + r[3] * 0.16;
      return runtime.h(
        "g",
        { className: "fh-lamp-glow", pointerEvents: "none" },
        runtime.h("circle", { cx, cy: headY, r: Math.max(r[2], 70) * 1.25, fill: "url(#fh-lamp-glow)", opacity: 0.7 }),
        runtime.h("ellipse", { cx, cy: r[1] + r[3], rx: r[2] * 2.2, ry: r[2] * 0.55, fill: "url(#fh-lamp-glow)", opacity: 0.45 })
      );
    }
  };
  var DECOR_Z = { windowLight: 7 };
  var CHARACTER_Z = 100;
  var OVERLAY_Z = 1e4;
  function normalizeAnchor(raw) {
    const source = raw && typeof raw === "object" ? raw : {};
    const position = source.position && typeof source.position === "object" ? source.position : {};
    const facing = typeof source.facing === "string" && source.facing !== "" ? source.facing : "front";
    const layer = source.renderLayer;
    return {
      id: typeof source.id === "string" && source.id !== "" ? source.id : "default",
      position: {
        x: clampNumber8(position.x, 0, 1, 0.5),
        y: clampNumber8(position.y, 0, 1, 0.92)
      },
      facing,
      pose: typeof source.pose === "string" && source.pose !== "" ? source.pose : null,
      renderLayer: typeof layer === "string" ? layer : Number.isFinite(Number(layer)) ? Number(layer) : "front",
      animation: typeof source.animation === "string" && source.animation !== "" ? source.animation : null,
      // 指定立在家具的哪个部件上（默认取第一个有 sprite 的部件）
      part: typeof source.part === "string" && source.part !== "" ? source.part : null,
      // 接触点偏移（画布像素）：家具自己决定「角色落点相对接触点该偏多少」
      pivot: Array.isArray(source.pivot) ? [Number(source.pivot[0]) || 0, Number(source.pivot[1]) || 0] : [0, 0]
    };
  }
  function parseAnchorRef(ref) {
    if (typeof ref !== "string" || ref === "") return null;
    const parts = ref.split(":");
    return {
      furnitureId: parts[0],
      anchorId: parts.length > 1 && parts[1] !== "" ? parts[1] : "default"
    };
  }
  function anchorPointOnPart(part, pivotX, fx, fy) {
    const sprite = part && part.sprite ? part.sprite : {};
    const rect = Array.isArray(sprite.rect) ? sprite.rect.map(Number) : [0, 0, 100, 100];
    const [x, y, w, h] = rect;
    const projNow = geom6 && geom6.kx ? geom6.ky / geom6.kx : 0.375;
    const attach = typeof sprite.attach === "string" ? sprite.attach.toLowerCase() : "";
    const manualSkew = sprite.skew !== void 0 && sprite.skew !== null ? Number(sprite.skew) : NaN;
    const tan = Number.isFinite(manualSkew) ? manualSkew : attach ? /left|y$/.test(attach) ? -projNow : projNow : 0;
    const flip = sprite.flipX === true;
    const rotate = Number(sprite.rotate) || 0;
    const fxv = Number.isFinite(Number(fx)) ? Number(fx) : 0.5;
    const fyv = Number.isFinite(Number(fy)) ? Number(fy) : 0.92;
    const lx = w * fxv;
    const ly = h * fyv;
    const anchorX = flip ? x + w : x;
    const compensate = Number.isFinite(pivotX) ? tan * (anchorX - pivotX) : 0;
    let sx = flip ? x + w - lx : x + lx;
    let sy = y + compensate + ly + tan * lx;
    if (rotate !== 0) {
      const px = x + w / 2;
      const py = y + (sprite.pivot === "center" ? h / 2 : h);
      const rad = rotate * Math.PI / 180;
      const dx = sx - px;
      const dy = sy - py;
      sx = px + dx * Math.cos(rad) - dy * Math.sin(rad);
      sy = py + dx * Math.sin(rad) + dy * Math.cos(rad);
    }
    const offset = part && part.offset && typeof part.offset === "object" ? part.offset : null;
    if (offset) {
      const fxOff = Number(offset.fx) || 0;
      const fyOff = Number(offset.fy) || 0;
      sx += (fxOff - fyOff) * geom6.kx;
      sy += (fxOff + fyOff) * geom6.ky;
    }
    return [sx, sy];
  }
  function resolveAnchor(ref) {
    const parsed = parseAnchorRef(ref);
    if (!parsed) return null;
    const def = furnitureRef5.value.find((item) => item && item.id === parsed.furnitureId);
    if (!def) return null;
    const list = Array.isArray(def.animations) ? def.animations : Array.isArray(def.interactionAnchors) ? def.interactionAnchors : [];
    if (list.length === 0) return null;
    const raw = list.find((item) => item && (item.id || "default") === parsed.anchorId) || list[0];
    const anchor = normalizeAnchor(raw);
    const rectParts = (def.parts || []).filter((item) => item && item.sprite && Array.isArray(item.sprite.rect));
    const part = (anchor.part ? rectParts.find((item) => item.id === anchor.part) : null) || rectParts[0];
    if (!part) return null;
    const surf = def.surface && typeof def.surface === "object" ? def.surface : null;
    let surfacePivot;
    if (surf) {
      const xs = rectParts.map((item) => Number(item.sprite.rect[0])).filter((value) => Number.isFinite(value));
      if (xs.length > 0) surfacePivot = Math.min(...xs);
    }
    const spriteForAnchor = surf && !part.sprite.attach && typeof surf.attach === "string" ? { ...part.sprite, attach: surf.attach } : part.sprite;
    const [ax, ay] = anchorPointOnPart({ ...part, sprite: spriteForAnchor }, surfacePivot, anchor.position.x, anchor.position.y);
    const baseZ = Number(part.z) || 0;
    const layer = anchor.renderLayer;
    const z = Number.isFinite(layer) ? layer : layer === "behind" || layer === "behind_furniture" || layer === "behind_blanket" ? baseZ - 1 : layer === "on_furniture" || layer === "on" ? baseZ + 1 : CHARACTER_Z;
    return {
      def,
      anchor,
      x: ax + anchor.pivot[0],
      y: ay + anchor.pivot[1],
      z,
      facing: anchor.facing,
      animation: anchor.animation || anchor.pose || null
    };
  }
  function spotOf(behavior) {
    return behavior && SPOTS5[behavior.spot] || SPOTS5.center;
  }
  function partVisible(part, home) {
    const when = part && part.visibleWhen;
    if (!when || typeof when !== "object") return true;
    if (Array.isArray(when.any)) {
      return when.any.some((one) => one && partVisible({ visibleWhen: one }, home));
    }
    const matchEvent = (id, list) => list.some((item) => eventIdMatches4(item, id));
    if (Array.isArray(when.characterEvent) && !matchEvent(home.character.behaviorId, when.characterEvent)) {
      return false;
    }
    if (Array.isArray(when.characterEventNot) && matchEvent(home.character.behaviorId, when.characterEventNot)) {
      return false;
    }
    if (Array.isArray(when.room) && home.world && !when.room.includes(home.world.map)) {
      return false;
    }
    if (Array.isArray(when.period) && !when.period.includes(home.world.period)) {
      return false;
    }
    if (Array.isArray(when.swing)) {
      if (!when.swing.includes(swingPhaseOf3(home, Date.now()))) return false;
    }
    if (when.season !== void 0 && when.season !== null) {
      const seasons = Array.isArray(when.season) ? when.season : [when.season];
      if (seasons.length > 0 && !seasons.includes(home.world.season)) {
        return false;
      }
    }
    if (when.state && typeof when.state === "object") {
      for (const key of Object.keys(when.state)) {
        if (home.world.props[key] !== when.state[key]) return false;
      }
    }
    return true;
  }
  function partOffsetTransform(part) {
    const offset = part && part.offset;
    if (!offset || typeof offset !== "object") return null;
    const fx = Number(offset.fx) || 0;
    const fy = Number(offset.fy) || 0;
    if (fx === 0 && fy === 0) return null;
    return `translate(${((fx - fy) * geom6.kx).toFixed(2)}, ${((fx + fy) * geom6.ky).toFixed(2)})`;
  }
  function spriteTransform(sprite, pivotX) {
    const rect = Array.isArray(sprite && sprite.rect) ? sprite.rect.map(Number) : [0, 0, 100, 100];
    const [x, y, w, hh] = rect;
    const attach = sprite && typeof sprite.attach === "string" ? sprite.attach.toLowerCase() : "";
    const manualSkew = sprite && sprite.skew !== void 0 && sprite.skew !== null ? Number(sprite.skew) : NaN;
    const projNow = geom6 && geom6.kx ? geom6.ky / geom6.kx : 0.375;
    const attachSkew = /left|y$/.test(attach) ? -projNow : projNow;
    const skew = Number.isFinite(manualSkew) ? manualSkew : attach ? attachSkew : 0;
    const rotate = Number(sprite && sprite.rotate) || 0;
    const pivot = sprite && sprite.pivot === "center" ? "center" : "bottom";
    const px = x + w / 2;
    const py = y + (pivot === "center" ? hh / 2 : hh);
    const skewDeg = Math.atan(skew) * 180 / Math.PI;
    const anchorX = sprite && sprite.flipX === true ? x + w : x;
    const compensate = Number.isFinite(pivotX) ? skew * (anchorX - pivotX) : 0;
    const base = sprite && sprite.flipX === true ? `translate(${x + w}, ${y + compensate}) scale(-1, 1) skewY(${skewDeg.toFixed(3)})` : `translate(${x}, ${y + compensate}) skewY(${skewDeg.toFixed(3)})`;
    const transform = rotate === 0 ? base : `translate(${px.toFixed(2)} ${py.toFixed(2)}) rotate(${rotate}) translate(${(-px).toFixed(2)} ${(-py).toFixed(2)}) ${base}`;
    return { rect, base, transform, rotate, pivot, pivotPoint: [px, py] };
  }
  function labelHue(label) {
    let hash = 0;
    for (let i = 0; i < label.length; i += 1) hash = (hash * 31 + label.charCodeAt(i)) % 360;
    return hash;
  }
  function Placeholder(props) {
    const { rect, label, note } = props;
    const [x, y, w, hh] = rect;
    const hue = labelHue(label);
    const fontSize = Math.max(11, Math.min(18, Math.round(w / 12)));
    return runtime.h(
      "g",
      { className: "fh-placeholder" },
      runtime.h("rect", {
        x,
        y,
        width: w,
        height: hh,
        rx: Math.min(8, Math.min(w, hh) * 0.1),
        fill: `hsla(${hue}, 55%, 70%, 0.35)`,
        stroke: `hsla(${hue}, 45%, 45%, 0.9)`,
        strokeWidth: 2,
        strokeDasharray: "8 5"
      }),
      runtime.h("text", {
        x: x + w / 2,
        y: y + hh / 2 - (note ? 7 : 0),
        textAnchor: "middle",
        dominantBaseline: "middle",
        fontSize,
        fill: `hsl(${hue}, 45%, 32%)`,
        fontFamily: "inherit"
      }, label),
      note ? runtime.h("text", {
        x: x + w / 2,
        y: y + hh / 2 + 11,
        textAnchor: "middle",
        dominantBaseline: "middle",
        fontSize: 10,
        fill: `hsl(${hue}, 30%, 40%)`,
        opacity: 0.85,
        fontFamily: "inherit"
      }, note) : null
    );
  }
  function SpritePart(props) {
    const { sprite, label, pivotX } = props;
    const [failed, setFailed] = runtime.useState(false);
    const src = sprite && typeof sprite.src === "string" ? sprite.src : "";
    const url = src ? `${ROUTE9}/pack/${encodeURIComponent(src)}` : "";
    runtime.useEffect(() => {
      if (!url || typeof Image !== "function") return void 0;
      let alive = true;
      const probe = new Image();
      probe.onerror = () => {
        if (alive) setFailed(true);
      };
      probe.src = url;
      return () => {
        alive = false;
      };
    }, [url]);
    const rect = Array.isArray(sprite && sprite.rect) ? sprite.rect.map(Number) : null;
    if (!src) {
      return runtime.h(Placeholder, { rect: rect || [40, 60, 160, 120], label, note: "\u7F3A\u56FE" });
    }
    if (!rect || !(rect[2] > 0 && rect[3] > 0)) {
      return runtime.h(Placeholder, { rect: rect || [40, 60, 160, 120], label, note: "rect \u65E0\u6548" });
    }
    if (failed) {
      return runtime.h(Placeholder, { rect, label, note: "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25" });
    }
    const MAX_PART_PX = 4e3;
    const [x, y, rawW, rawH] = rect;
    const w = Math.min(MAX_PART_PX, Math.max(1, rawW));
    const hh = Math.min(MAX_PART_PX, Math.max(1, rawH));
    const repeat = sprite && sprite.repeat && typeof sprite.repeat === "object" ? sprite.repeat : null;
    const count = repeat ? clampNumber8(repeat.count, 1, 40, 1) : 1;
    const stepX = repeat && Number.isFinite(Number(repeat.dx)) ? Number(repeat.dx) : 0;
    const stepY = repeat && Number.isFinite(Number(repeat.dy)) ? Number(repeat.dy) : 0;
    const images = [];
    for (let index = 0; index < count; index += 1) {
      images.push(runtime.h("image", {
        key: `piece-${index}`,
        href: url,
        x: index * stepX,
        y: index * stepY,
        width: w,
        height: hh,
        preserveAspectRatio: "none",
        draggable: false,
        onError: () => setFailed(true)
      }));
    }
    return runtime.h(
      "g",
      { transform: spriteTransform(sprite, pivotX).transform, className: "fh-sprite-part" },
      count === 1 ? images[0] : images
    );
  }
  function SelectedBox(props) {
    const { sprite, onResizeStart, pivotX } = props;
    const geo = spriteTransform(sprite, pivotX);
    const rect = geo.rect;
    if (!rect || !(rect[2] > 0 && rect[3] > 0)) return null;
    const resizable = typeof onResizeStart === "function";
    return runtime.h(
      "g",
      { transform: geo.transform },
      runtime.h("rect", {
        x: -3,
        y: -3,
        width: rect[2] + 6,
        height: rect[3] + 6,
        fill: "none",
        stroke: "#e07a2f",
        strokeWidth: 2,
        strokeDasharray: "7 5",
        pointerEvents: "none"
      }),
      resizable ? runtime.h("rect", {
        className: "fh-resize-handle",
        // flipX 时局部 x 方向是镜像的，手柄要放在「视觉上」的右下角
        x: sprite && sprite.flipX === true ? 10 : rect[2] - 10,
        y: rect[3] - 10,
        width: 14,
        height: 14,
        rx: 3,
        fill: "#e07a2f",
        stroke: "#fff",
        strokeWidth: 2,
        style: { cursor: "nwse-resize" },
        onPointerDown: (event) => {
          if (typeof event.stopPropagation === "function") event.stopPropagation();
          onResizeStart(event);
        }
      }) : null
    );
  }
  function unionSprite(def) {
    const rects = (def.parts || []).map((part) => part && part.sprite && Array.isArray(part.sprite.rect) ? part.sprite.rect.map(Number) : null).filter(Boolean);
    if (rects.length === 0) return null;
    const x0 = Math.min(...rects.map((r) => r[0]));
    const y0 = Math.min(...rects.map((r) => r[1]));
    const x1 = Math.max(...rects.map((r) => r[0] + r[2]));
    const y1 = Math.max(...rects.map((r) => r[1] + r[3]));
    const first = def.parts.find((part) => part && part.sprite && !part.preset);
    const sprite = { rect: [x0, y0, x1 - x0, y1 - y0] };
    if (first && first.sprite) {
      if (first.sprite.attach) sprite.attach = first.sprite.attach;
      if (Number.isFinite(Number(first.sprite.skew))) sprite.skew = Number(first.sprite.skew);
    }
    return sprite;
  }
  function furnitureItems(defs, home, t, actions, edit) {
    const items = [];
    const editing = !!(edit && edit.on);
    for (const def of defs) {
      const surf = def.surface && typeof def.surface === "object" ? def.surface : null;
      let surfacePivot;
      if (surf) {
        const xs = def.parts.map((item) => item && item.sprite && Array.isArray(item.sprite.rect) ? Number(item.sprite.rect[0]) : NaN).filter((value) => Number.isFinite(value));
        if (xs.length > 0) surfacePivot = Math.min(...xs);
      }
      const editAsOne = def.editAsOne === true;
      const followMap = /* @__PURE__ */ Object.create(null);
      for (const part of def.parts) {
        if (!part || !part.sprite) continue;
        const follow = part.follow;
        if (follow && typeof follow === "object" && typeof follow.of === "string" && followMap[follow.of]) {
          const base = followMap[follow.of];
          const w = Number(part.sprite.rect && part.sprite.rect[2]) || Number(base[2]);
          const h = Number(part.sprite.rect && part.sprite.rect[3]) || Number(base[3]);
          const x = base[0] + (Number(follow.x) || 0) * base[2] - w / 2;
          const y = base[1] + (Number(follow.y) || 0) * base[3] - h;
          part.sprite = { ...part.sprite, rect: [x, y, w, h] };
        }
        followMap[part.id] = part.sprite.rect;
      }
      for (const part of def.parts) {
        if (!part || !partVisible(part, home)) continue;
        const partKey = editAsOne ? "*" : part.id || "part";
        const partLabel = part.id ? `${def.id}:${part.id}` : def.id;
        let content;
        let partWithAnchor = part;
        if (part.anchor) {
          const target = defs.find((item) => item && item.id === part.anchor);
          const targetPart = target && Array.isArray(target.parts) ? part.anchorPart ? target.parts.find((item) => item && item.id === part.anchorPart) : target.parts.find((item) => item && item.sprite && Array.isArray(item.sprite.rect)) : null;
          if (targetPart && Array.isArray(targetPart.sprite && targetPart.sprite.rect)) {
            partWithAnchor = { ...part, anchorRect: targetPart.sprite.rect };
          }
        }
        if (part.preset) {
          content = PRESETS[part.preset] ? runtime.h(PRESETS[part.preset], { home, part: partWithAnchor }) : runtime.h(Placeholder, { rect: [40, 60, 200, 120], label: partLabel, note: `\u672A\u77E5 preset: ${part.preset}` });
        } else {
          const spriteForRender = surf && part.sprite && !part.sprite.attach && typeof surf.attach === "string" ? { ...part.sprite, attach: surf.attach } : part.sprite;
          content = runtime.h(SpritePart, { sprite: spriteForRender, label: partLabel, pivotX: surfacePivot });
        }
        if (!content) continue;
        const offset = partOffsetTransform(part);
        const inner = offset ? runtime.h("g", { transform: offset }, content) : content;
        const click = def.click && typeof def.click === "object" ? def.click : null;
        const label = t(`scene.${def.id}`);
        let onActivate;
        if (editing) {
          onActivate = () => actions.select(def.id, partKey);
        } else if (click) {
          onActivate = () => {
            if (click.type === "toggle") actions.toggle(click.key);
            else if (click.type === "scene") actions.gotoScene && actions.gotoScene(click.id);
            else actions.interact(click.id, def.id);
          };
        }
        const selected = editing && edit.selected && edit.selected.defId === def.id && edit.selected.partId === partKey;
        const locked = def.locked === true;
        const node = runtime.h(
          PropGroup,
          {
            className: `fh-prop-${def.id}${selected ? " fh-prop-selected" : ""}${locked ? " fh-prop-locked" : ""}`,
            label,
            focusable: editing && !locked,
            onActivate,
            onPointerDown: editing && !locked && typeof actions.dragStart === "function" ? (event) => actions.dragStart(def.id, partKey, event) : void 0
          },
          inner
        );
        items.push({
          key: `${def.id}:${partKey}`,
          z: Number(part.z) || 0,
          layer: part.layer === "light" ? "light" : "scene",
          node
        });
        if (selected) {
          items.push({
            key: `${def.id}:${partKey}:sel`,
            z: 9990,
            node: runtime.h(SelectedBox, {
              sprite: editAsOne ? unionSprite(def) : part.sprite,
              pivotX: surfacePivot,
              onResizeStart: editing && typeof actions.resizeStart === "function" ? (event) => actions.resizeStart(def.id, partKey, event) : void 0
            })
          });
        }
      }
    }
    return items;
  }
  function Ambient() {
    return runtime.h("rect", {
      className: "fh-ambient",
      x: 0,
      y: 0,
      width: geom6.canvasW,
      height: geom6.canvasH,
      pointerEvents: "none"
    });
  }
  function curtainLightFactor(props) {
    const conf = sceneRef4.value && sceneRef4.value.curtainLight ? sceneRef4.value.curtainLight : null;
    if (!props) return 1;
    if (props.curtainBlueClosed) return conf && Number.isFinite(Number(conf.blue)) ? Number(conf.blue) : 0.42;
    if (props.curtainWhiteClosed) return conf && Number.isFinite(Number(conf.white)) ? Number(conf.white) : 0.94;
    return 1;
  }
  function roomLightState(home, clock) {
    const conf = sceneRef4.value && sceneRef4.value.roomLight ? sceneRef4.value.roomLight : null;
    if (conf && conf.mode === "prop" && typeof conf.prop === "string") {
      return !!(home && home.world && home.world.props && home.world.props[conf.prop]);
    }
    return roomLightOn(home, clock);
  }
  function roomLightOn(home, clock) {
    const id = String(home && home.character && home.character.behaviorId || "");
    if (eventIdMatches4("sleep", id) || eventIdMatches4("nap", id)) return false;
    const period = home && home.world && typeof home.world.period === "string" ? home.world.period : clock ? clock.period : "";
    if (period === "night" || period === "deepNight") return true;
    return clock ? clock.daylight < 0.25 : false;
  }
  function RoomGlow() {
    return runtime.h(
      "g",
      { className: "fh-room-glow", pointerEvents: "none" },
      runtime.h("ellipse", {
        cx: geom6.canvasW / 2,
        cy: geom6.canvasH * 0.46,
        rx: geom6.canvasW * 0.62,
        ry: geom6.canvasH * 0.58,
        fill: "url(#fh-room-light)",
        opacity: 0.55
      })
    );
  }

  // src/scene-render.js
  var scene_render_exports = {};
  __export(scene_render_exports, {
    SceneSvg: () => SceneSvg
  });
  var { localeRef: localeRef5 } = locale_exports;
  var { behaviorByKey: behaviorByKey5, behaviorKind: behaviorKind4, clampNumber: clampNumber9, daylight: daylight4, defaultBehavior: defaultBehavior5, timeSnapshot: timeSnapshot4 } = model_exports;
  var { project: project5 } = scene_geom_exports;
  var { furnitureRef: furnitureRef6, geom: geom7, sceneRef: sceneRef5 } = scene_data_exports;
  var { Backdrop: Backdrop2, RoomDefs: RoomDefs2 } = scene_art_exports;
  var { TVGlow: TVGlow2, WindowLight: WindowLight2 } = scene_light_exports;
  var { Ambient: Ambient2, CHARACTER_Z: CHARACTER_Z2, DECOR_Z: DECOR_Z2, OVERLAY_Z: OVERLAY_Z2, RoomGlow: RoomGlow2, curtainLightFactor: curtainLightFactor2, furnitureItems: furnitureItems2, resolveAnchor: resolveAnchor2, roomLightState: roomLightState2, spotOf: spotOf2 } = scene_parts_exports;
  function SceneSvg(props) {
    const { home, views, t, now, onProp, onToggle, edit, onSelect, onDragStart, onResizeStart, onScene, zoom } = props;
    const propsState = home.world.props;
    const clock = timeSnapshot4(new Date(now || Date.now()), localeRef5.value);
    const bid = home.character && home.character.behaviorId;
    const bmap = home.world && typeof home.world.map === "string" ? home.world.map : "";
    const currentBehavior = behaviorByKey5(bid, bmap) || defaultBehavior5(bmap);
    const anchorRef = currentBehavior ? currentBehavior.anchor || (currentBehavior.furniture ? `${currentBehavior.furniture}:default` : "") : "";
    const characterAnchor = anchorRef ? resolveAnchor2(anchorRef) : null;
    const sceneLightConf = sceneRef5.value && sceneRef5.value.light ? sceneRef5.value.light : null;
    const screenGlows = (furnitureRef6.value || []).map((def) => {
      const spec = def && def.screenGlow && typeof def.screenGlow === "object" ? def.screenGlow : null;
      if (!spec) return null;
      const part = (def.parts || []).find((item) => item && item.sprite && Array.isArray(item.sprite.rect));
      if (!part) return null;
      const propKey = typeof spec.prop === "string" && spec.prop !== "" ? spec.prop : "tvOn";
      const behaviorId = typeof spec.behavior === "string" && spec.behavior !== "" ? spec.behavior : "watch_tv";
      const on = !!(propsState[propKey] === true || home.character && behaviorKind4(home.character.behaviorId) === behaviorKind4(behaviorId));
      if (!on) return null;
      return { id: def.id, spec, rect: part.sprite.rect };
    }).filter(Boolean);
    const roomLitNow = roomLightState2(home, clock);
    const curtainFactor = curtainLightFactor2(propsState);
    const lightDay = clampNumber9(clock.daylight * curtainFactor, 0, 1, 0);
    const sceneLights = sceneLightConf ? Array.isArray(sceneLightConf.sources) ? sceneLightConf.sources : sceneLightConf.window ? [sceneLightConf.window] : [] : [];
    const sceneId = sceneRef5.value && typeof sceneRef5.value.id === "string" ? sceneRef5.value.id : "";
    const homeMap = home.world && typeof home.world.map === "string" ? home.world.map : "";
    const petHere = !homeMap || !sceneId || homeMap === sceneId;
    const characterZ = characterAnchor ? characterAnchor.z : CHARACTER_Z2;
    const effectsOnFlag = !(sceneRef5.value && sceneRef5.value.effects === false);
    const currentSceneId = sceneId;
    const liveFurniture = (furnitureRef6.value || []).filter((def) => {
      if (!def || !def.__scene) return true;
      return !currentSceneId || def.__scene === currentSceneId;
    });
    const parts = furnitureItems2(liveFurniture, home, t, { interact: onProp, toggle: onToggle, select: onSelect, dragStart: onDragStart, resizeStart: onResizeStart, gotoScene: onScene }, edit);
    const sceneParts = parts.filter((item) => item.layer !== "light");
    const lightParts = parts.filter((item) => item.layer === "light");
    if (roomLitNow) {
      lightParts.push({ key: "room-light", z: -1e3, node: runtime.h(RoomGlow2) });
    }
    for (const glow of screenGlows) {
      lightParts.push({
        key: `screen-glow:${glow.id}`,
        z: 200,
        node: runtime.h(TVGlow2, { spec: glow.spec, rect: glow.rect, on: true, day: clock.daylight, roomLit: roomLitNow })
      });
    }
    const cam = geom7.camera || { mode: "fixed", windowW: geom7.canvasW, windowH: geom7.canvasH, follow: 1 };
    const zoomValue = clampNumber9(Number(zoom), 0.3, 1, 1);
    const baseWinW = Math.min(cam.windowW, geom7.canvasW);
    const baseWinH = Math.min(cam.windowH, geom7.canvasH);
    const camWindowW = zoom === "fit" ? geom7.canvasW : Math.min(geom7.canvasW, Math.max(200, baseWinW / zoomValue));
    const camWindowH = zoom === "fit" ? geom7.canvasH : Math.min(geom7.canvasH, Math.max(150, baseWinH / zoomValue));
    let camX = 0;
    let camY = 0;
    if (cam.mode !== "fixed") {
      const spot = spotOf2(currentBehavior);
      const charX = characterAnchor ? characterAnchor.x : project5(spot.fx, spot.fy)[0];
      const charY = characterAnchor ? characterAnchor.y : project5(spot.fx, spot.fy)[1];
      const follow = cam.follow || 1;
      if (geom7.canvasW > camWindowW) {
        const raw = (charX - camWindowW / 2) * follow;
        camX = Math.max(0, Math.min(geom7.canvasW - camWindowW, raw));
      }
      if (geom7.canvasH > camWindowH) {
        const raw = (charY - camWindowH * 0.62) * follow;
        camY = Math.max(0, Math.min(geom7.canvasH - camWindowH, raw));
      }
      camX = Math.round(camX * 100) / 100;
      camY = Math.round(camY * 100) / 100;
    }
    const effectsOn = effectsOnFlag;
    const items = [
      effectsOn ? { key: "windowLight", z: DECOR_Z2.windowLight, node: runtime.h(WindowLight2, { specs: sceneLights, day: lightDay, period: clock.period }) } : null,
      ...sceneParts,
      ...petHere ? [{ key: "character", z: characterZ, node: runtime.h(runtime.CharacterNode, { home, views, now, t, anchor: characterAnchor }) }] : [],
      effectsOn ? { key: "ambient", z: OVERLAY_Z2, node: runtime.h(Ambient2) } : null
    ];
    const orderedItems = items.filter(Boolean).sort((a, b) => a.z - b.z || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
    lightParts.sort((a, b) => a.z - b.z || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
    const cameraStyle = {
      transform: `translate(${-camX}px, ${-camY}px)`,
      transition: cam.mode === "fixed" ? "none" : "transform 430ms cubic-bezier(.33, .8, .3, 1)"
    };
    return runtime.h(
      "svg",
      {
        viewBox: `0 0 ${camWindowW} ${camWindowH}`,
        preserveAspectRatio: "xMidYMid slice",
        className: "fh-scene",
        role: "img",
        "aria-label": t("scene.aria")
      },
      runtime.h(RoomDefs2),
      runtime.h(
        "g",
        { className: "fh-camera", style: cameraStyle, "data-camera": cam.mode },
        runtime.h(Backdrop2),
        orderedItems.filter((item) => item.key !== "ambient").map((item) => runtime.h("g", { key: item.key, "data-z": item.z }, item.node)),
        // 光源层：画在环境光之上，所以夜里是「亮」的，不会被压暗
        effectsOn && lightParts.length > 0 ? runtime.h("g", { className: "fh-lights" }, lightParts.map((item) => runtime.h("g", { key: item.key, "data-z": item.z }, item.node))) : null
      ),
      // 环境光不跟着镜头动，始终铺满可视窗口
      orderedItems.filter((item) => item.key === "ambient").map((item) => runtime.h("g", { key: item.key, "data-z": item.z }, item.node))
    );
  }

  // .build-entry.js
  window.__ModuleLoader__.load({
    id: "dsh-fishhome",
    factory(require2) {
      const React = require2("react");
      const h = React.createElement;
      const { useState, useEffect, useRef, useMemo } = React;
      const { runtime: runtime2 } = runtime_exports;
      const { PANEL_ID: PANEL_ID3, NS: NS3, ROUTE: ROUTE10, MODEL_VERSION: MODEL_VERSION3, LS_KEY: LS_KEY5, TICK_MS: TICK_MS4, SAVE_DEBOUNCE_MS: SAVE_DEBOUNCE_MS4, OFFLINE_MIN_GAP_MS: OFFLINE_MIN_GAP_MS5, OFFLINE_CAP_MS: OFFLINE_CAP_MS4, OFFLINE_STEP_MS: OFFLINE_STEP_MS4, MAX_LOG: MAX_LOG4, TIRED_ENERGY: TIRED_ENERGY3, SLEEP_ROOM: SLEEP_ROOM4, SESSION_FLAP_MS: SESSION_FLAP_MS4, WORK_NUDGE_MS: WORK_NUDGE_MS4, USER_PRIORITY_MS: USER_PRIORITY_MS4, NOTE_MARK: NOTE_MARK4 } = env_exports;
      const { ZH: ZH3, EN: EN3, localeRef: localeRef6, isZhLocale: isZhLocale3, readLocaleId: readLocaleId3, makeTranslate: makeTranslate5 } = locale_exports;
      const { CSS: CSS3 } = styles_exports;
      const { clampNumber: clampNumber10, clamp01: clamp014, pad2: pad23, SEASONS: SEASONS3, seasonOf: seasonOf3, periodOf: periodOf3, WEATHER_TABLE: WEATHER_TABLE3, WEATHER_IDS: WEATHER_IDS3, weatherOf: weatherOf3, currentWeather: currentWeather5, weatherCodeToId: weatherCodeToId3, blendIndoorTemp: blendIndoorTemp3, SWING_PHASE_OFFSET: SWING_PHASE_OFFSET3, SWING_SEAT_DELAY_MS: SWING_SEAT_DELAY_MS3, swingState: swingState4, runtimeState: runtimeState3, OFFLINE_LOG_MIN_GAP_MS: OFFLINE_LOG_MIN_GAP_MS3, OFFLINE_LOG_ALWAYS: OFFLINE_LOG_ALWAYS3, OFFLINE_FAST_MS: OFFLINE_FAST_MS3, compositePhaseTables: compositePhaseTables4, frameIndexAt: frameIndexAt3, swingPhaseOf: swingPhaseOf4, SYNODIC_DAYS: SYNODIC_DAYS3, NEW_MOON_AT: NEW_MOON_AT3, moonPhase: moonPhase4, moonPhaseKey: moonPhaseKey3, moonLitPath: moonLitPath4, daylight: daylight5, sleepiness: sleepiness3, WEEKDAYS_ZH: WEEKDAYS_ZH3, WEEKDAYS_EN: WEEKDAYS_EN3, timeSnapshot: timeSnapshot5, indoorTemperature: indoorTemperature3, DEFAULT_EVENTS: DEFAULT_EVENTS3, BEHAVIORS: BEHAVIORS5, BEHAVIOR_BY_ID: BEHAVIOR_BY_ID4, mealSlotOf: mealSlotOf3, WEIGHT_VOCAB: WEIGHT_VOCAB3, outdoorTempOf: outdoorTempOf3, outdoorComfortOf: outdoorComfortOf3, hungerUrgeOf: hungerUrgeOf3, FACTOR_VOCAB: FACTOR_VOCAB3, SPOTS: SPOTS6, DEFAULT_PROPS: DEFAULT_PROPS4, ALARM_HOUR: ALARM_HOUR3, alarmTargetHour: alarmTargetHour3, behaviorKind: behaviorKind5, behaviorKey: behaviorKey4, behaviorByKey: behaviorByKey6, defaultBehavior: defaultBehavior6, eventIdMatches: eventIdMatches5, isSleepingBehavior: isSleepingBehavior3, normalizeEvent: normalizeEvent3, normalizeSay: normalizeSay3, pickSay: pickSay4, normalizeRequest: normalizeRequest3, requestAccepted: requestAccepted4, refusalText: refusalText4, replaceEvents: replaceEvents3, EVENT_CARRY: EVENT_CARRY3, applyEvents: applyEvents5, legacyWeight: legacyWeight3, weightFromData: weightFromData3, normalizeReplies: normalizeReplies4, matchReply: matchReply4, activityRef: activityRef3, normalizeActivity: normalizeActivity4, setActivity: setActivity4, sleepGate: sleepGate3, activityWeightMul: activityWeightMul3, behaviorWeight: behaviorWeight3, pickBehavior: pickBehavior3, pickDuration: pickDuration3, LOG_DEDUPE_MS: LOG_DEDUPE_MS3, LOG_WINDOWS: LOG_WINDOWS3, LOG_DEDUPE_DEFAULT: LOG_DEDUPE_DEFAULT3, pushLog: pushLog5, enterBehavior: enterBehavior4, createHome: createHome3, finiteOr: finiteOr3, clampCharacter: clampCharacter3, fillText: fillText4, HOME_MIGRATIONS: HOME_MIGRATIONS3, migrateHome: migrateHome3, normalizeHome: normalizeHome5, stepHome: stepHome4, ANIM_TAGS: ANIM_TAGS3, findAnimation: findAnimation3, buildAnimationView: buildAnimationView4 } = model_exports;
      const { settleOfflineFast: settleOfflineFast2, settleOffline: settleOffline4 } = model_offline_exports;
      const { project: project6, points: points4, raise: raise3, isoBox: isoBox3, PALETTE: PALETTE3, gradientVector: gradientVector3 } = scene_geom_exports;
      const { DEFAULT_ROOM: DEFAULT_ROOM2, geom: geom8, sceneRef: sceneRef6, bgRef: bgRef3, resolveDataPath: resolveDataPath3, applyScene: applyScene3, DEFAULT_BACKGROUND: DEFAULT_BACKGROUND2, applyBackground: applyBackground3, DEFAULT_FURNITURE: DEFAULT_FURNITURE3, furnitureRef: furnitureRef7, applyFurniture: applyFurniture5 } = scene_data_exports;
      const { fetchJson: fetchJson6, loadReplies: loadReplies3, readSave: readSave4, readLocalSave: readLocalSave2, writeLocalSave: writeLocalSave2, spriteRectSignature: spriteRectSignature3, EVENT_IDS: EVENT_IDS3, cloneJson: cloneJson4, stripRuntimeKeys: stripRuntimeKeys3, loadCharacterActions: loadCharacterActions3, writeSave: writeSave4 } = store_save_exports;
      const { HomeStore: HomeStore6 } = store_exports;
      const { SCENE_METHODS: SCENE_METHODS2 } = store_scene_exports;
      const { EDIT_METHODS: EDIT_METHODS2 } = store_edit_exports;
      const { activitySignature: activitySignature2, VIEW_METHODS: VIEW_METHODS2 } = store_view_exports;
      const { BackgroundDefs: BackgroundDefs2, texturePattern: texturePattern2, RoomDefs: RoomDefs3, Backdrop: Backdrop3, DeskView: DeskView3, DeskGlow: DeskGlow3, NIGHT_LAMP: NIGHT_LAMP2, NightLampView: NightLampView3, NightLampGlow: NightLampGlow3, ShelfView: ShelfView3, RugView: RugView3, PlantView: PlantView3 } = scene_art_exports;
      const { DAYLIGHT_TINTS: DAYLIGHT_TINTS2, windowLightColor: windowLightColor2, WindowLight: WindowLight3, renderWindowLight: renderWindowLight2, TVGlow: TVGlow3, localizeText: localizeText2 } = scene_light_exports;
      const { normalizeControls: normalizeControls2, PropGroup: PropGroup2, sunAltitude: sunAltitude2, sunMoonWindow: sunMoonWindow2, gardenBody: gardenBody2, SEASON_CONSTELLATIONS: SEASON_CONSTELLATIONS2, seededRandom: seededRandom2, SEASON_SEED: SEASON_SEED2, WEATHER_SEED: WEATHER_SEED2, constellationsForSeason: constellationsForSeason2, PRESETS: PRESETS2, DECOR_Z: DECOR_Z3, CHARACTER_Z: CHARACTER_Z3, OVERLAY_Z: OVERLAY_Z3, normalizeAnchor: normalizeAnchor2, parseAnchorRef: parseAnchorRef2, anchorPointOnPart: anchorPointOnPart2, resolveAnchor: resolveAnchor3, spotOf: spotOf3, partVisible: partVisible2, partOffsetTransform: partOffsetTransform2, spriteTransform: spriteTransform2, labelHue: labelHue2, Placeholder: Placeholder2, SpritePart: SpritePart2, SelectedBox: SelectedBox2, unionSprite: unionSprite2, furnitureItems: furnitureItems3, Ambient: Ambient3, curtainLightFactor: curtainLightFactor3, roomLightState: roomLightState3, roomLightOn: roomLightOn2, RoomGlow: RoomGlow3 } = scene_parts_exports;
      const { SceneSvg: SceneSvg2 } = scene_render_exports;
      runtime2.h = h;
      runtime2.useState = useState;
      runtime2.useEffect = useEffect;
      const BUILD_REV = "81f5b38c";
      function useNow(intervalMs) {
        const [now, setNow] = useState(Date.now());
        useEffect(() => {
          const timer = setInterval(() => setNow(Date.now()), intervalMs);
          return () => clearInterval(timer);
        }, [intervalMs]);
        return now;
      }
      let reduceMotionCache = null;
      function prefersReducedMotion() {
        if (reduceMotionCache !== null) return reduceMotionCache;
        try {
          reduceMotionCache = typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
        } catch {
          reduceMotionCache = false;
        }
        return reduceMotionCache;
      }
      function CharacterSprite(props) {
        const { view } = props;
        const frames = view.frames;
        const groupSize = Number(view.groupSize) > 1 ? Math.round(Number(view.groupSize)) : 1;
        const groups = Math.max(1, Math.floor(frames.length / groupSize));
        const [index, setIndex] = useState(() => {
          if (!view.randomStart) return 0;
          const g = Math.floor(Math.random() * groups);
          return g * groupSize;
        });
        useEffect(() => {
          setIndex(0);
        }, [view.key]);
        useEffect(() => {
          swingState4.frameIndex = index % Math.max(1, frames.length);
          const frame2 = frames[index % frames.length];
          if (view.hold || frames.length <= 1) return void 0;
          const timer = setTimeout(() => {
            setIndex((current) => {
              const base = groupSize > 1 ? Math.floor(current / groupSize) * groupSize : 0;
              const span = groupSize > 1 ? groupSize : frames.length;
              return base + (current - base + 1) % span;
            });
          }, frame2.ms);
          return () => clearTimeout(timer);
        }, [index, view.key, frames]);
        const frame = frames[index % frames.length];
        const cell = view.cell || frame.rect;
        const sceneOverride = sceneRef6.value && Number.isFinite(sceneRef6.value.characterHeight) ? Number(sceneRef6.value.characterHeight) : 0;
        const sceneScale = sceneRef6.value && Number.isFinite(sceneRef6.value.characterScale) && Number(sceneRef6.value.characterScale) > 0 ? Number(sceneRef6.value.characterScale) : 1;
        const charHeight = (sceneOverride > 0 ? sceneOverride : (geom8.wall || 280) * 0.62) * sceneScale;
        const baseHeight = charHeight * (Number(view.scale) > 0 ? Number(view.scale) : 1);
        const height = baseHeight - (Number(frame.squash) > 0 ? Number(frame.squash) : 0);
        const width = height * (cell.w / cell.h);
        const bubble = view.bubble;
        const bubbleSize = bubble ? Math.max(24, Number(bubble.size) || 120) : 0;
        const bubbleW = bubbleSize;
        const bubbleH = bubble ? bubbleSize * (Number(bubble.aspect) || 0.8) : 0;
        const breathe = prefersReducedMotion() ? null : h("animateTransform", {
          attributeName: "transform",
          type: "scale",
          values: "1 1; 1 1.025; 1 1",
          keyTimes: "0;0.5;1",
          calcMode: "spline",
          keySplines: "0.42 0 0.58 1;0.42 0 0.58 1",
          dur: "2s",
          repeatCount: "indefinite"
        });
        return h(
          "g",
          { className: "fh-sprite-breathe" },
          breathe,
          h(
            "svg",
            {
              x: -width / 2,
              y: -height,
              width,
              height,
              viewBox: `${frame.rect.x} ${frame.rect.y} ${frame.rect.w} ${frame.rect.h}`,
              preserveAspectRatio: "none",
              overflow: "hidden"
            },
            h("image", {
              href: frame.url,
              x: 0,
              y: 0,
              width: frame.sheet.w,
              height: frame.sheet.h,
              preserveAspectRatio: "none"
            })
          ),
          bubble ? h("image", {
            className: "fh-thought-bubble",
            href: bubble.url,
            x: (Number(bubble.dx) || 0) - bubbleW / 2,
            y: -height - (Number(bubble.dy) || 0) - bubbleH * 0.35,
            width: bubbleW,
            height: bubbleH,
            preserveAspectRatio: "none"
          }) : null
        );
      }
      function CharacterNode(props) {
        const { home, views, now, t, anchor } = props;
        const character = home.character;
        const behavior = behaviorByKey6(character.behaviorId, home.world && home.world.map) || defaultBehavior6(home.world && home.world.map);
        const spot = SPOTS6[behavior.spot] || SPOTS6.center;
        const emote = character.emote && character.emote.until > now ? character.emote : null;
        const sleeping = !emote && (eventIdMatches5("sleep", character.behaviorId || "") || eventIdMatches5("nap", character.behaviorId || ""));
        const targetX = anchor ? anchor.x : project6(spot.fx, spot.fy)[0];
        const targetY = anchor ? anchor.y : project6(spot.fx, spot.fy)[1];
        const [place, setPlace] = useState({ x: targetX, y: targetY });
        const [visible, setVisible] = useState(true);
        const placeRef = useRef({ x: targetX, y: targetY });
        useEffect(() => {
          const last = placeRef.current;
          if (Math.abs(last.x - targetX) < 0.5 && Math.abs(last.y - targetY) < 0.5) return void 0;
          setVisible(false);
          const timer = setTimeout(() => {
            placeRef.current = { x: targetX, y: targetY };
            setPlace({ x: targetX, y: targetY });
            setVisible(true);
          }, 460);
          return () => clearTimeout(timer);
        }, [targetX, targetY]);
        const sayRaw = character.say && character.say.until > now ? character.say : null;
        const sayText = sayRaw ? typeof sayRaw.text === "string" && sayRaw.text !== "" ? sayRaw.text : sayRaw.code && typeof t === "function" ? t(`say.${sayRaw.code}`) : "" : "";
        const say = sayText ? { text: sayText } : null;
        const lean = character.lean && character.lean.until > now ? character.lean : null;
        const anchorTag = anchor && anchor.animation ? anchor.animation : null;
        let tag = emote ? emote.tag : behavior.anim && views[behavior.anim] ? behavior.anim : anchorTag || behavior.anim;
        if (!emote && !anchorTag && home.character.energy < TIRED_ENERGY3 && views[`${tag}_tired`]) {
          tag = `${tag}_tired`;
        }
        const view = views[tag] || views.idle;
        const swingElapsed = home && home.character ? Date.now() - Number(home.character.since) : 0;
        const __curBeh = home && home.character ? behaviorByKey6(home.character.behaviorId, home.world && home.world.map) : null;
        const __compDelay = __curBeh && Number(__curBeh.compositeDelayMs) > 0 ? Number(__curBeh.compositeDelayMs) : SWING_SEAT_DELAY_MS3;
        const seatedForSwing = !!(home && home.character && __curBeh && __curBeh.composite === true && Number.isFinite(swingElapsed) && swingElapsed >= __compDelay);
        const blankCharacter = String(view && view.key || "") === "blank" || seatedForSwing;
        const characterNode = view && !blankCharacter ? h(CharacterSprite, { view }) : blankCharacter ? null : h(Placeholder2, {
          rect: [-45, -135, 90, 135],
          label: home.characterName || "character",
          note: "\u7F3A\u89D2\u8272\u56FE"
        });
        if (sleeping && !anchor) return null;
        const x = place.x;
        const y = place.y;
        return h(
          "g",
          {
            className: "fh-character",
            "data-period": home.world.period,
            "data-fade": visible ? "in" : "out",
            style: { transform: `translate(${x}px, ${y}px)`, opacity: visible ? 1 : 0 }
          },
          h(
            "g",
            { className: "fh-character-body" },
            h("ellipse", {
              className: "fh-character-shadow",
              cx: 0,
              cy: 0,
              rx: (geom8.wall || 280) * 0.09,
              ry: (geom8.wall || 280) * 0.024,
              fill: "url(#fh-shadow)"
            }),
            // 偏头：每次点互动物重挂一次，动画才会重新播
            h(
              "g",
              {
                key: lean ? `lean-${lean.until}` : "rest",
                className: lean ? "fh-character-peek" : void 0,
                "data-dir": lean ? String(lean.dir) : void 0
              },
              // 朝向：左向的锚点把立绘水平镜像（正面立绘看不出，换侧身素材后生效）
              h("g", { className: "fh-facing-flip", transform: anchor && /left/i.test(String(anchor.facing)) ? "scale(-1, 1)" : void 0 }, characterNode)
            )
          ),
          // 气泡：贴着角色头顶，宽度按字数估
          say ? (() => {
            const text = fillText4(String(say.text), home);
            const fontSize = 18;
            const lineHeight = 26;
            const padX = 16;
            const padY = 10;
            const wrapped = wrapBubbleText(text, { fontSize, maxWidth: 250, maxLines: 3 });
            const boxW = Math.max(90, Math.min(282, wrapped.width + padX * 2));
            const boxH = wrapped.lines.length * lineHeight + padY * 2;
            const bubbleScale = sceneRef6.value && Number.isFinite(sceneRef6.value.characterScale) && Number(sceneRef6.value.characterScale) > 0 ? Number(sceneRef6.value.characterScale) : 1;
            const top = -Math.round((sceneRef6.value && Number.isFinite(sceneRef6.value.characterHeight) ? sceneRef6.value.characterHeight : (geom8.wall || 280) * 0.62) * bubbleScale) - 18 - boxH;
            return h(
              "g",
              { className: "fh-say", pointerEvents: "none" },
              h("rect", {
                x: -boxW / 2,
                y: top,
                width: boxW,
                height: boxH,
                rx: 14,
                fill: "#fffdf7",
                stroke: "#c9a882",
                strokeWidth: 2
              }),
              h("polygon", {
                points: `-7,${top + boxH} 7,${top + boxH} 0,${top + boxH + 10}`,
                fill: "#fffdf7",
                stroke: "#c9a882",
                strokeWidth: 2
              }),
              h("text", {
                x: 0,
                y: top + padY + fontSize,
                textAnchor: "middle",
                fontSize,
                fill: "#5b4636"
              }, wrapped.lines.map((line, index) => h("tspan", {
                key: index,
                x: 0,
                dy: index === 0 ? 0 : lineHeight
              }, line)))
            );
          })() : null
        );
      }
      function wrapBubbleText(text, options) {
        const config = options || {};
        const fontSize = Number(config.fontSize) > 0 ? Number(config.fontSize) : 18;
        const maxWidth = Number(config.maxWidth) > 0 ? Number(config.maxWidth) : 250;
        const maxLines = Number(config.maxLines) > 0 ? Number(config.maxLines) : 3;
        const charWidth = (ch) => {
          const code = ch.codePointAt(0);
          if (code >= 11904) return fontSize;
          if (ch === " ") return fontSize * 0.3;
          if (/[iIl1.,'!|:;]/.test(ch)) return fontSize * 0.32;
          if (/[A-Z0-9]/.test(ch)) return fontSize * 0.64;
          return fontSize * 0.54;
        };
        const widthOf = (line2) => {
          let width2 = 0;
          for (const ch of line2) width2 += charWidth(ch);
          return width2;
        };
        const source = typeof text === "string" ? text : "";
        const lines = [];
        let line = "";
        let width = 0;
        const push = (value) => lines.push(value.replace(/^\s+/, "").replace(/\s+$/, ""));
        for (const ch of source) {
          if (ch === "\n") {
            push(line);
            line = "";
            width = 0;
            continue;
          }
          const w = charWidth(ch);
          if (width + w > maxWidth && line !== "") {
            push(line);
            line = "";
            width = 0;
          }
          line += ch;
          width += w;
        }
        if (line !== "") push(line);
        if (lines.length === 0) lines.push("");
        const truncated = lines.length > maxLines;
        const kept = truncated ? lines.slice(0, maxLines) : lines;
        if (truncated) {
          const last = kept[kept.length - 1];
          kept[kept.length - 1] = last.length > 1 ? `${last.slice(0, -1)}\u2026` : "\u2026";
        }
        const boxWidth = Math.max(...kept.map((item) => widthOf(item)));
        return { lines: kept, width: boxWidth, truncated };
      }
      function RoomStage(props) {
        const { home, views, now, t, actions, edit, onSelect, onDragStart, onResizeStart, zoom, sceneKey } = props;
        const clock = timeSnapshot5(new Date(now), localeRef6.value);
        const roomLit = roomLightState3(home, clock);
        const worldProps = home.world.props || {};
        const curtainFactor = curtainLightFactor3(worldProps);
        const daylightEff = clock.daylight * curtainFactor;
        const ambientAlpha = (0.01 + (1 - daylightEff) * 0.14) * (roomLit ? 0.4 : 1);
        return h(
          "div",
          {
            className: "fh-stage",
            "data-period": home.world.period,
            "data-season": home.world.season || "",
            // 注意：要看的是「当前正在看的房间」，不是她所在的房间，否则切到花园看也不会变色
            "data-map": sceneRef6.value && sceneRef6.value.id || home.world.map || "",
            "data-room-light": roomLit ? "on" : "off",
            "data-edit": edit && edit.on ? "on" : "off",
            style: {
              aspectRatio: (() => {
                if (zoom === "fit") return `${geom8.canvasW} / ${geom8.canvasH}`;
                const z = Number(zoom);
                const k = Number.isFinite(z) && z > 0 ? z : 1;
                const w = Math.min(geom8.canvasW, (geom8.camera && geom8.camera.windowW ? geom8.camera.windowW : geom8.canvasW) / k);
                const h2 = Math.min(geom8.canvasH, (geom8.camera && geom8.camera.windowH ? geom8.camera.windowH : geom8.canvasH) / k);
                return `${w} / ${h2}`;
              })(),
              "--fh-ambient-alpha": ambientAlpha.toFixed(3)
            }
          },
          h(SceneSvg2, {
            // 切房间时强制重挂载：万一家具数据换了而某类节点没被 diff 掉（残留旧房间的窗），
            // 重建整棵场景树最稳；代价只是切场景那一下动画从头开始。
            key: sceneKey || "scene",
            home,
            views,
            t,
            now,
            onProp: (target) => actions.interact(target),
            onScene: (id) => actions.gotoScene && actions.gotoScene(id),
            zoom,
            onToggle: (key) => actions.toggle(key),
            edit,
            onSelect,
            onDragStart,
            onResizeStart
          }),
          h(
            "div",
            { className: "fh-room-badge" },
            h("span", { className: "fh-room-name" }, home.roomName || t("room.title", { name: home.characterName })),
            h("span", { className: "fh-room-meta" }, `${clock.clock} \xB7 ${t(`season.${home.world.season}`)} ${home.world.temperature}\xB0${outdoorSuffix(home)}`)
          ),
          h(
            "div",
            { className: "fh-room-actions" },
            h("button", { type: "button", className: "fh-room-action", onClick: () => actions.interact("pat") }, t("action.pat")),
            h("button", { type: "button", className: "fh-room-action", onClick: () => actions.openCharacter() }, t("action.character"))
          )
        );
      }
      function Chip(props) {
        const { children, tone } = props;
        return h("span", { className: `fh-chip${tone ? ` fh-chip-${tone}` : ""}` }, children);
      }
      function Meter(props) {
        const { label, value, hint, icon, tone, kind } = props;
        const rounded = Math.round(value);
        return h(
          "div",
          { className: `fh-meter${kind ? ` fh-meter-kind-${kind}` : ""}${tone ? ` fh-meter-${tone}` : ""}` },
          h(
            "div",
            { className: "fh-meter-head" },
            h("span", { className: "fh-meter-label" }, icon ? h("span", { className: "fh-meter-icon" }, icon) : null, label),
            h("span", { className: "fh-meter-value" }, `${rounded}`)
          ),
          h("div", {
            className: "fh-meter-track",
            role: "progressbar",
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": rounded,
            "aria-label": label
          }, h("div", { className: "fh-meter-fill", style: { width: `${Math.max(2, rounded)}%` } })),
          hint ? h("p", { className: "fh-meter-hint" }, hint) : null
        );
      }
      function StatusCard(props) {
        const { home, now, t } = props;
        const character = home.character;
        const behavior = behaviorByKey6(character.behaviorId, home.world && home.world.map) || defaultBehavior6(home.world && home.world.map);
        const total = Math.max(1, character.until - character.since);
        const elapsed = clamp014((now - character.since) / total);
        const sleeping = eventIdMatches5("sleep", character.behaviorId || "") || eventIdMatches5("nap", character.behaviorId || "");
        const remain = Math.max(0, Math.ceil((character.until - now) / 1e3));
        return h(
          "section",
          { className: "fh-card" },
          h(
            "header",
            { className: "fh-card-head" },
            h("span", null, h("span", { className: "fh-card-icon" }, "\u23F0"), t("status.title")),
            h("span", { className: "fh-muted" }, t("status.remain", { seconds: remain }))
          ),
          h(
            "div",
            { className: "fh-nowline" },
            h("span", { className: `fh-dot${sleeping ? " fh-dot-sleep" : ""}` }),
            h("span", { className: "fh-now" }, t(`behavior.${behavior.id}`))
          ),
          h("p", { className: "fh-flavor" }, t(`flavor.${behavior.id}`)),
          h(
            "div",
            { className: "fh-progress" },
            h("div", { className: "fh-progress-fill", style: { width: `${Math.round(elapsed * 100)}%` } })
          )
        );
      }
      function NeedsCard(props) {
        const { home, t } = props;
        const character = home.character;
        return h(
          "section",
          { className: "fh-card" },
          h(
            "header",
            { className: "fh-card-head" },
            h("span", null, fillText4(t("needs.title"), home)),
            h("span", { className: "fh-muted" }, t("needs.day", { days: home.stats.daysLived }))
          ),
          h(Meter, { icon: "\u26A1", kind: "energy", tone: energyTier(character.energy), label: t("needs.energy"), value: character.energy, hint: t(`needs.energyHint.${energyTier(character.energy)}`) }),
          h(Meter, { icon: "\u{1F35A}", kind: "satiety", tone: satietyTier(character.satiety), label: t("needs.satiety"), value: character.satiety, hint: t(`needs.satietyHint.${satietyTier(character.satiety)}`) }),
          h(Meter, { icon: "\u{1F499}", kind: "mood", tone: moodTier(character.mood), label: t("needs.mood"), value: character.mood, hint: t(`needs.moodHint.${moodTier(character.mood)}`) })
        );
      }
      function ActivityCard(props) {
        const { t, activity, home, now } = props;
        const [note, setNote] = useState("");
        const [tip, setTip] = useState("");
        if (!activity) return null;
        const running = Number(activity.running) || 0;
        const counters = activity.counters || {};
        const rawRecent = Array.isArray(activity.recent) ? activity.recent.slice(-8).reverse() : [];
        const recent = [];
        for (const item of rawRecent) {
          const key = `${item.kind}|${item.detail || ""}`;
          const found = recent.find((row) => row.key === key);
          if (found) {
            found.count += 1;
            continue;
          }
          if (recent.length >= 3) continue;
          recent.push({ key, kind: item.kind, detail: item.detail, at: item.at, count: 1 });
        }
        const time = (at) => {
          const date = new Date(Number(at) || now);
          return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
        };
        return h(
          "section",
          { className: "fh-card fh-activity" },
          h(
            "header",
            { className: "fh-card-head" },
            h("span", null, t("activity.title")),
            h("span", { className: `fh-activity-dot${running > 0 ? " is-on" : ""}` }),
            h("span", { className: "fh-muted" }, running > 0 ? t("activity.busy", { count: running }) : t("activity.idle"))
          ),
          h("p", { className: "fh-flavor" }, fillText4(t(running > 0 ? "activity.hintBusy" : "activity.hintIdle"), home)),
          h(
            "div",
            { className: "fh-activity-stats" },
            h("span", null, t("activity.tools"), h("b", null, String(Number(counters.tools) || 0))),
            h("span", null, t("activity.messages"), h("b", null, String(Number(counters.messages) || 0))),
            h("span", null, t("activity.errors"), h("b", null, String(Number(counters.errors) || 0)))
          ),
          // 跟她说一句：预览模式只在屋子里说，inject 模式会送进当前会话
          props.onNote ? h(
            "div",
            { className: "fh-note" },
            h("input", {
              type: "text",
              className: "fh-input fh-input-text fh-note-input",
              value: note,
              maxLength: 200,
              placeholder: t("activity.notePlaceholder"),
              onChange: (event) => setNote(event.target.value),
              onKeyDown: (event) => {
                if (event.key !== "Enter") return;
                event.preventDefault();
                const text = note.trim();
                if (text === "") return;
                setNote("");
                void props.onNote(text).then((result) => {
                  if (!result) return setTip("");
                  if (result.delivered) return setTip(t("activity.noteSent"));
                  setTip(result.ok ? "" : result.error || "");
                });
              }
            }),
            h("button", {
              type: "button",
              className: "fh-toggle fh-note-send",
              disabled: note.trim() === "",
              onClick: () => {
                const text = note.trim();
                if (text === "") return;
                setNote("");
                void props.onNote(text).then((result) => setTip(result && result.ok ? "" : result && result.error || ""));
              }
            }, t("activity.noteSend"))
          ) : null,
          props.onNote ? h(
            "p",
            { className: "fh-note-hint" },
            t((props.canDeliver !== void 0 ? props.canDeliver : !!(activity.notes && activity.notes.mode === "inject")) ? "activity.noteInject" : "activity.notePreview"),
            activity.notes && activity.notes.mode === "inject" ? ` \xB7 ${activity.notes.targetFresh ? t("activity.noteTarget", { target: activity.notes.target }) : t("activity.noteNoTarget")}` : null,
            activity.notes && activity.notes.pending > 0 ? ` \xB7 ${t("activity.notePending", { count: activity.notes.pending })}` : null,
            tip ? ` \xB7 ${tip}` : null
          ) : null,
          recent.length > 0 ? h(
            "ul",
            { className: "fh-activity-list" },
            recent.map((item) => h(
              "li",
              { key: item.key },
              h("span", { className: "fh-activity-time" }, time(item.at)),
              h("span", null, t(`activity.kind.${item.kind}`)),
              item.detail ? h("span", { className: "fh-muted" }, item.detail) : null,
              item.count > 1 ? h("span", { className: "fh-activity-count" }, `\xD7${item.count}`) : null
            ))
          ) : null
        );
      }
      function energyTier(v) {
        return v < 30 ? "low" : v < 65 ? "mid" : "high";
      }
      function satietyTier(v) {
        return v < 30 ? "low" : v < 65 ? "mid" : "high";
      }
      function moodTier(v) {
        return v < 35 ? "low" : v < 70 ? "mid" : "high";
      }
      function LogCard(props) {
        const { home, t } = props;
        const entries = home.log.slice(0, 40);
        return h(
          "section",
          { className: "fh-card fh-card-log" },
          h(
            "header",
            { className: "fh-card-head" },
            h("span", null, t("log.title")),
            h("span", { className: "fh-muted" }, t("log.count", { count: home.log.length }))
          ),
          entries.length === 0 ? h("p", { className: "fh-empty" }, t("log.empty")) : h(
            "ul",
            { className: "fh-log" },
            entries.map((entry) => h(
              "li",
              { key: `${entry.at}-${entry.code}-${entry.at % 997}`, className: "fh-log-row" },
              h("span", { className: "fh-log-time" }, formatLogTime(entry.at)),
              h("span", { className: "fh-log-text" }, fillText4(logText(t, entry), home))
            ))
          )
        );
      }
      function formatLogTime(at) {
        const date = new Date(at);
        return `${pad23(date.getHours())}:${pad23(date.getMinutes())}`;
      }
      function logText(t, entry) {
        switch (entry.code) {
          case "offline": {
            const minutes = entry.arg && Number.isFinite(entry.arg.minutes) ? entry.arg.minutes : 0;
            return t("log.offline", { span: formatSpan(t, minutes) });
          }
          case "read":
            return t("log.read");
          case "work":
            return t("log.work");
          case "window":
            return t("log.window");
          case "hungryWake":
            return t("log.hungryWake");
          case "meal":
            return t("log.meal");
          case "tea":
            return t("log.tea");
          case "swing":
            return t("behavior.swing");
          case "stargaze":
            return t("log.stargaze");
          case "play":
            return t("log.play");
          case "snack":
            return t("log.snack");
          case "nap":
            return t("log.nap");
          case "sleep":
            return t("log.sleep");
          case "dream": {
            const variant = entry.arg && typeof entry.arg.variant === "string" ? entry.arg.variant : "sweet";
            return t(`log.dream.${variant}`);
          }
          case "alarm": {
            const snoozed = entry.arg && entry.arg.snoozed === true;
            return t(snoozed ? "log.alarm.snooze" : "log.alarm");
          }
          case "wake":
            return t("log.wake");
          case "goBedroom":
            return t("log.goBedroom");
          case "backHere":
            return t("log.backHere");
          case "roomOut": {
            const mapId2 = entry.arg && typeof entry.arg.map === "string" ? entry.arg.map : "";
            const roomName = mapId2 ? t(`map.${mapId2}`) : "";
            return t("log.roomOut", { room: roomName });
          }
          case "pat":
            return t("log.pat");
          case "boot":
            return t("log.boot");
          case "deskLampOn":
            return t("log.deskLampOn");
          case "deskLampOff":
            return t("log.deskLampOff");
          case "bedLampOn":
            return t("log.bedLampOn");
          case "bedLampOff":
            return t("log.bedLampOff");
          case "move":
            return t("log.move");
          case "bench_rest":
            return t("log.bench_rest");
          case "sit":
            return t("log.sit");
          case "watch_tv":
            return t("log.watch_tv");
          case "cook":
            return t("log.cook");
          case "eat":
            return t("log.eat");
          case "doze":
            return t("log.doze");
          case "sofa_play":
            return t("log.sofa_play");
          case "stretch":
            return t("log.stretch");
          case "idle":
            return t("log.idle");
          case "agentReply": {
            const text = entry.arg && typeof entry.arg.text === "string" ? entry.arg.text : "";
            return t("log.agentReply", { text });
          }
          case "noteDelivered":
            return t("log.noteDelivered");
          case "noteReply": {
            const text = entry.arg && typeof entry.arg.text === "string" ? entry.arg.text : "";
            return t("log.noteReply", { text });
          }
          case "noteQueued":
            return t("log.noteQueued");
          case "sessionStart":
            return t("log.sessionStart");
          case "sessionEnd":
            return t("log.sessionEnd");
          case "sessionError":
            return t("log.sessionError");
          case "curtainOpen":
            return t("log.curtainOpen");
          case "curtainClose":
            return t("log.curtainClose");
          default: {
            const toggle = /^(.+?)(On|Off)$/.exec(String(entry.code || ""));
            if (toggle) {
              const key = toggle[1];
              const shortKey = `prop.toggle.${key}`;
              const shortName = t(shortKey);
              const what = shortName !== shortKey ? shortName : t(`prop.${key}`);
              if (what !== `prop.${key}`) {
                const isCurtain = /curtain/i.test(key);
                const turnedOn = toggle[2] === "On";
                const opens = /Closed$/i.test(key) ? !turnedOn : turnedOn;
                const stateText = isCurtain ? opens ? t("state.openIt") : t("state.closeIt") : turnedOn ? t("state.on") : t("state.off");
                return t("log.toggle", { what, state: stateText });
              }
            }
            const label = entry.arg && typeof entry.arg.label === "string" ? entry.arg.label : "";
            return t("log.fallback", { label });
          }
        }
      }
      function formatSpan(t, minutes) {
        if (minutes < 60) return t("span.minutes", { minutes });
        const hours = Math.floor(minutes / 60);
        const rest = minutes % 60;
        return rest === 0 ? t("span.hours", { hours }) : t("span.hoursMinutes", { hours, minutes: rest });
      }
      async function rasterizeSceneSvg(svg, lines, options = {}) {
        const injectCss = options.injectCss !== false;
        const scale = Number(options.scale) > 0 ? Number(options.scale) : 2;
        const clone = svg.cloneNode(true);
        for (const ambient of Array.from(clone.querySelectorAll(".fh-ambient"))) {
          ambient.setAttribute("fill", "none");
          ambient.setAttribute("opacity", "0");
        }
        const images = Array.from(clone.querySelectorAll("image"));
        let inlined = 0;
        const failed = [];
        const readAsDataUrl = (blob2) => new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ""));
          reader.onerror = () => resolve("");
          reader.readAsDataURL(blob2);
        });
        const inlineOne = async (href) => {
          const candidates = [href];
          try {
            const absolute = new URL(href, typeof location !== "undefined" ? location.href : "http://localhost").href;
            if (absolute !== href) candidates.push(absolute);
          } catch {
          }
          let lastError = null;
          for (const url2 of candidates) {
            try {
              const response = await fetch(url2);
              if (!response.ok) throw new Error(`HTTP ${response.status}`);
              const dataUrl = await readAsDataUrl(await response.blob());
              if (!dataUrl) throw new Error("empty data url");
              return dataUrl;
            } catch (error) {
              lastError = error;
            }
          }
          throw lastError || new Error("fetch failed");
        };
        await Promise.all(images.map(async (node) => {
          const href = node.getAttribute("href") || node.getAttribute("xlink:href");
          if (!href || href.startsWith("data:")) return;
          try {
            const dataUrl = await inlineOne(href);
            node.setAttribute("href", dataUrl);
            inlined += 1;
          } catch (error) {
            failed.push(`${href}\uFF08${error && error.message ? error.message : error}\uFF09`);
          }
        }));
        try {
          if (!injectCss) throw new Error("skip css");
          const css = Array.from(document.styleSheets).map((sheet) => {
            try {
              return Array.from(sheet.cssRules).map((rule) => rule.cssText).join("\n");
            } catch {
              return "";
            }
          }).join("\n");
          if (css !== "") {
            const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
            style.textContent = css;
            clone.insertBefore(style, clone.firstChild);
          }
        } catch {
        }
        const viewBox = svg.viewBox && svg.viewBox.baseVal;
        const width = viewBox && viewBox.width > 0 ? viewBox.width : svg.clientWidth || 1e3;
        const height = viewBox && viewBox.height > 0 ? viewBox.height : svg.clientHeight || 643;
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clone.setAttribute("width", String(width));
        clone.setAttribute("height", String(height));
        if (Array.isArray(lines) && lines.length > 0) {
          const fontSize = Math.max(10, Math.round(width / 78));
          const pad = Math.round(fontSize * 0.6);
          const lineHeight = Math.round(fontSize * 1.35);
          const boxW = Math.min(width - pad * 2, Math.max(...lines.map((line) => line.length)) * fontSize * 0.62 + pad * 2);
          const boxH = lineHeight * lines.length + pad * 2;
          const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
          const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
          rect.setAttribute("x", String(pad));
          rect.setAttribute("y", String(pad));
          rect.setAttribute("width", String(boxW));
          rect.setAttribute("height", String(boxH));
          rect.setAttribute("rx", String(Math.round(fontSize * 0.5)));
          rect.setAttribute("fill", "rgba(20, 28, 44, 0.55)");
          group.appendChild(rect);
          lines.forEach((line, index) => {
            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", String(pad * 2));
            text.setAttribute("y", String(pad * 2 + lineHeight * (index + 1) - lineHeight * 0.25));
            text.setAttribute("fill", "#f4f8ff");
            text.setAttribute("font-family", "Consolas, Menlo, monospace");
            text.setAttribute("font-size", String(fontSize));
            text.textContent = line;
            group.appendChild(text);
          });
          clone.appendChild(group);
        }
        const source = new XMLSerializer().serializeToString(clone);
        const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        try {
          const image = await new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error("SVG \u8F6C\u56FE\u7247\u5931\u8D25"));
            img.src = url;
          });
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(width * scale);
          canvas.height = Math.round(height * scale);
          const context = canvas.getContext("2d");
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          const probe = document.createElement("canvas");
          probe.width = 200;
          probe.height = 130;
          const probeCtx = probe.getContext("2d");
          probeCtx.drawImage(image, 0, 0, probe.width, probe.height);
          const pixels = probeCtx.getImageData(0, 0, probe.width, probe.height).data;
          let solid = 0;
          let dark = 0;
          for (let i = 0; i < pixels.length; i += 4) {
            if (pixels[i + 3] <= 8) continue;
            solid += 1;
            if (pixels[i] + pixels[i + 1] + pixels[i + 2] < 60) dark += 1;
          }
          const coverage = solid / (probe.width * probe.height);
          const darkRatio = solid > 0 ? dark / solid : 1;
          if (typeof console !== "undefined") {
            console.log("[fishhome] \u622A\u56FE\u81EA\u68C0", { coverage: Math.round(coverage * 100) / 100, darkRatio: Math.round(darkRatio * 100) / 100, inlined, images: images.length });
          }
          if (darkRatio > 0.85 && coverage > 0.15) {
            throw new Error(`\u753B\u9762\u51E0\u4E4E\u5168\u9ED1\uFF08\u6697\u50CF\u7D20 ${Math.round(darkRatio * 100)}%\uFF0C\u53EF\u80FD\u662F\u6837\u5F0F\u8868\u7684\u53D8\u91CF\u5728\u8FD9\u4E2A\u4E0A\u4E0B\u6587\u91CC\u6CA1\u89E3\u6790\uFF09`);
          }
          if (failed.length > 0 && typeof console !== "undefined") {
            console.warn("[fishhome] \u622A\u56FE\uFF1A\u8FD9\u4E9B\u56FE\u6CA1\u80FD\u5185\u8054", failed.slice(0, 5));
          }
          if (coverage < 0.15) {
            const hint = failed.length > 0 ? `\uFF0C\u9996\u5F20\u5931\u8D25\uFF1A${failed[0]}` : "";
            throw new Error(`\u753B\u9762\u51E0\u4E4E\u7A7A\u767D\uFF08\u8986\u76D6\u7387 ${Math.round(coverage * 100)}%\uFF0C\u56FE\u7247 ${inlined}/${images.length} \u5DF2\u5185\u8054${hint}\uFF09`);
          }
          return canvas.toDataURL("image/png");
        } finally {
          URL.revokeObjectURL(url);
        }
      }
      function outdoorSuffix(home) {
        const props = home && home.world && home.world.props || {};
        const temp = Number(props.liveWeatherTemp);
        if (props.weatherEnabled !== true || !Number.isFinite(temp) || !(Number(props.liveWeatherAt) > 0)) return "";
        return ` \xB7 \u5BA4\u5916 ${Math.round(temp)}\xB0`;
      }
      function HeaderActions(props) {
        const { t, clock, onRefresh, saveState, editOn, onToggleEdit, settingsOn, onToggleSettings, maps, currentMap, onSwitchMap, elsewhere, elsewhereName, onCallPet, zoom, onZoom, onShot, shotTip, weather } = props;
        const saveLabel = saveState === "saved" ? t("head.saved") : saveState === "saving" ? t("head.saving") : saveState === "offline" ? t("head.offline") : t("head.pending");
        const weatherNow = weather || clock && clock.weather || "clear";
        const weatherChip = currentMap === "garden" ? h(Chip, { title: t("scene.garden_weather") }, fillText4(t(`weather.${weatherNow}`))) : null;
        const moonInfo = moonPhase4();
        const moonChip = h(Chip, {
          title: `${Math.round(moonInfo.illumination * 100)}%`
        }, fillText4(t("moon.chip", { name: t(`moon.${moonPhaseKey3(moonInfo)}`) })));
        return h(
          "div",
          { className: "fh-head-side" },
          h(
            "div",
            { className: "fh-head-chips" },
            elsewhere ? h("button", {
              type: "button",
              className: "fh-chip fh-chip-action",
              title: t("head.callHint"),
              onClick: () => onCallPet && onCallPet()
            }, fillText4(t("head.elsewhere", { room: elsewhere }), { characterName: elsewhereName })) : null,
            h(Chip, null, clock.dateText),
            weatherChip,
            moonChip,
            h(Chip, null, `${clock.clock}`),
            h(Chip, null, t(`season.${clock.season}`)),
            h(Chip, null, t(`period.${clock.period}`))
          ),
          h(
            "select",
            {
              className: "fh-map-select",
              value: String(zoom),
              title: t("head.zoom"),
              onChange: (event) => onZoom(event.target.value)
            },
            h("option", { value: "1" }, t("zoom.near")),
            h("option", { value: "0.75" }, t("zoom.mid")),
            h("option", { value: "0.5" }, t("zoom.far")),
            h("option", { value: "fit" }, t("zoom.fit"))
          ),
          Array.isArray(maps) && maps.length > 1 ? h("select", {
            className: "fh-map-select",
            value: currentMap || maps[0],
            title: t("head.map"),
            onChange: (event) => onSwitchMap(event.target.value)
          }, maps.map((id) => h("option", { key: id, value: id }, id))) : null,
          h("button", {
            type: "button",
            className: `fh-ghost-button${editOn ? " is-on" : ""}`,
            "aria-pressed": !!editOn,
            onClick: onToggleEdit
          }, t("head.edit")),
          h("button", {
            type: "button",
            className: `fh-ghost-button${settingsOn ? " is-on" : ""}`,
            "aria-pressed": !!settingsOn,
            onClick: onToggleSettings
          }, t("head.settings")),
          h("button", {
            type: "button",
            className: "fh-ghost-button",
            onClick: onRefresh,
            title: saveLabel
          }, t("head.refresh")),
          h("button", {
            type: "button",
            className: "fh-ghost-button",
            onClick: onShot,
            title: shotTip || t("head.shotHint")
          }, t("head.shot"))
        );
      }
      function SettingsBar(props) {
        const { t, profile, onChange, onSave, onClose, paths, configs, onOpen, onCopy, openTip, sessionTargets, noteTarget, onNoteTarget, hostRev } = props;
        const field = (label, key, placeholder) => h(
          "label",
          { className: "fh-field" },
          h("span", { className: "fh-field-label" }, label),
          h("input", {
            type: "text",
            className: "fh-input fh-input-text",
            value: profile[key] || "",
            placeholder,
            onChange: (event) => onChange(key, event.target.value)
          })
        );
        return h(
          "div",
          { className: "fh-editor" },
          h(
            "div",
            { className: "fh-editor-main" },
            h("span", { className: "fh-editor-title" }, t("settings.title")),
            h("span", { className: "fh-muted" }, t("settings.hint"))
          ),
          h(
            "div",
            { className: "fh-form" },
            h(
              "label",
              { className: "fh-field" },
              h("span", { className: "fh-field-label" }, t("settings.weather")),
              h(
                "span",
                { className: "fh-field-row" },
                h("input", {
                  type: "checkbox",
                  checked: profile.weatherEnabled === true,
                  onChange: (event) => onChange("weatherEnabled", event.target.checked)
                }),
                h("span", { className: "fh-muted" }, t("settings.weatherHint"))
              )
            ),
            field(t("settings.weatherPlace"), "weatherPlace", "\u6210\u90FD"),
            field(t("settings.weatherLat"), "weatherLat", "30.5728"),
            field(t("settings.weatherLon"), "weatherLon", "104.0668"),
            field(t("settings.characterName"), "characterName", "\u5927\u80A5\u9C7C"),
            field(t("settings.selfName"), "selfName", "\u6211"),
            field(t("settings.userName"), "userName", "\u7528\u6237"),
            field(t("settings.roomName"), "roomName", "\u5927\u80A5\u9C7C\u7684\u5C0F\u5C4B")
          ),
          // 文件位置：点一下复制路径，省得去翻目录
          paths && paths.length > 0 ? h(
            "div",
            { className: "fh-form" },
            h("span", { className: "fh-field-label" }, t("settings.files")),
            h(
              "div",
              { className: "fh-paths" },
              paths.map((item) => h("button", {
                key: item.label,
                type: "button",
                className: "fh-path",
                title: item.value,
                onClick: () => {
                  if (typeof navigator !== "undefined" && navigator.clipboard) {
                    void navigator.clipboard.writeText(item.value);
                  }
                }
              }, h("span", { className: "fh-path-label" }, item.label), h("code", null, item.value)))
            )
          ) : null,
          // 配置文件：一键用系统默认程序打开，不用自己去翻目录
          configs && configs.length > 0 ? h(
            "div",
            { className: "fh-form" },
            h("span", { className: "fh-field-label" }, t("settings.configs")),
            h(
              "div",
              { className: "fh-open-list" },
              configs.map((item) => h(
                "div",
                { key: item.path, className: "fh-open-row" },
                h("span", { className: "fh-open-name" }, item.label),
                h(
                  "div",
                  { className: "fh-open-pathwrap" },
                  h("code", { className: "fh-open-path", title: item.path }, item.path),
                  h("button", {
                    type: "button",
                    className: "fh-open-copyicon",
                    title: t("settings.copyHint"),
                    "aria-label": t("settings.copy"),
                    onClick: () => onCopy(item.path)
                  }, "\u29C9")
                ),
                h("button", {
                  type: "button",
                  className: "fh-toggle",
                  onClick: () => onOpen(item.kind || "file", item.path)
                }, item.kind === "folder" ? t("settings.openFolder") : t("settings.open")),
                h("button", {
                  type: "button",
                  className: "fh-toggle",
                  onClick: () => onOpen("reveal", item.path)
                }, t("settings.reveal"))
              ))
            ),
            openTip ? h("span", { className: "fh-muted" }, openTip) : null
          ) : null,
          // 便条送进哪个会话（有活会话时才列出来）
          sessionTargets && sessionTargets.length > 0 ? h(
            "div",
            { className: "fh-form" },
            h(
              "label",
              { className: "fh-field" },
              h("span", { className: "fh-field-label" }, t("settings.noteTarget")),
              h(
                "select",
                {
                  className: "fh-editor-select",
                  value: noteTarget || "",
                  onChange: (event) => onNoteTarget(event.target.value)
                },
                h("option", { value: "" }, t("settings.noteTargetAuto")),
                sessionTargets.map((item) => h(
                  "option",
                  { key: item.id, value: item.id },
                  `${item.label}${item.running ? " \xB7 \u8FD0\u884C\u4E2D" : ""}`
                ))
              )
            ),
            h("span", { className: "fh-muted" }, t("settings.noteTargetHint"))
          ) : null,
          h("p", { className: "fh-build-info", title: "client / host \u6784\u5EFA\u53F7" }, t("settings.buildInfo", { host: props.hostRev || "?", client: BUILD_REV })),
          h(
            "div",
            { className: "fh-editor-actions" },
            h("button", { type: "button", className: "fh-toggle", onClick: onSave }, t("settings.save")),
            h("button", { type: "button", className: "fh-toggle", onClick: onClose }, t("settings.close"))
          )
        );
      }
      function EditorBar(props) {
        const {
          t,
          edit,
          info,
          canTransform,
          images,
          currentSrc,
          size,
          objects,
          selectedId,
          onPickObject,
          onBumpZ,
          onRotate,
          onFlip,
          onImage,
          onResize,
          onAdd,
          onRemove,
          onDuplicate,
          eventsOpen,
          onToggleEvents,
          onOpenSource,
          mapId: mapId2,
          skew,
          onSkew,
          canUndo,
          onUndo,
          proj,
          onSave,
          onDiscard,
          onExit
        } = props;
        const options = [];
        for (const name of [currentSrc].concat(images || [])) {
          if (typeof name === "string" && name !== "" && !options.includes(name)) options.push(name);
        }
        return h(
          "div",
          { className: "fh-editor" },
          h(
            "div",
            { className: "fh-editor-main" },
            h("span", { className: "fh-editor-title" }, t("edit.title")),
            Array.isArray(objects) && objects.length > 0 ? h(
              "select",
              {
                className: "fh-map-select",
                value: selectedId || "",
                title: t("edit.pickObjectHint"),
                onChange: (event) => onPickObject(event.target.value)
              },
              h("option", { value: "" }, t("edit.pickObject")),
              objects.map((item) => h("option", { key: item.id, value: item.id }, `${item.label}\uFF08${item.id}\uFF09`))
            ) : null,
            info ? h("code", { className: "fh-editor-code" }, info) : h("span", { className: "fh-muted" }, t("edit.none"))
          ),
          h(
            "div",
            { className: "fh-editor-actions" },
            h("button", { type: "button", className: "fh-toggle", onClick: () => onBumpZ(1) }, "z +1"),
            h("button", { type: "button", className: "fh-toggle", onClick: () => onBumpZ(-1) }, "z \u22121"),
            h("button", { type: "button", className: "fh-toggle", disabled: !canTransform, onClick: () => onRotate(-5) }, "\u27F2 5\xB0"),
            h("button", { type: "button", className: "fh-toggle", disabled: !canTransform, onClick: () => onRotate(5) }, "\u27F3 5\xB0"),
            h("button", { type: "button", className: "fh-toggle", disabled: !canTransform, onClick: onFlip }, t("edit.flip")),
            canTransform && options.length > 0 ? h(
              "label",
              { className: "fh-editor-pick" },
              t("edit.image"),
              h("select", {
                className: "fh-editor-select",
                value: currentSrc || "",
                onChange: (event) => onImage(event.target.value)
              }, options.map((name) => h("option", { key: name, value: name }, name)))
            ) : null,
            canTransform && size ? h(
              "label",
              { className: "fh-editor-pick" },
              t("edit.size"),
              h("input", {
                type: "number",
                className: "fh-input",
                min: 8,
                step: 2,
                value: size.w,
                onChange: (event) => onResize(Number(event.target.value), size.h)
              }),
              h("span", { className: "fh-field-sep" }, "\xD7"),
              h("input", {
                type: "number",
                className: "fh-input",
                min: 8,
                step: 2,
                value: size.h,
                onChange: (event) => onResize(size.w, Number(event.target.value))
              })
            ) : null,
            canTransform && skew !== null ? h(
              "label",
              { className: "fh-editor-pick", title: t("edit.skewHint") },
              t("edit.skew"),
              // 贴墙预设：斜率 = ±房间 projection（左墙负、右墙正）
              h("button", {
                type: "button",
                className: "fh-mini",
                title: t("edit.skewLeftHint"),
                onClick: () => onSkew(-Math.max(0.05, Math.min(0.8, proj || 0.375)))
              }, t("edit.skewLeft")),
              h("button", {
                type: "button",
                className: "fh-mini",
                title: t("edit.skewRightHint"),
                onClick: () => onSkew(Math.max(0.05, Math.min(0.8, proj || 0.375)))
              }, t("edit.skewRight")),
              h("input", {
                type: "number",
                className: "fh-input",
                min: -0.8,
                max: 0.8,
                step: 0.01,
                value: skew,
                onChange: (event) => onSkew(Number(event.target.value))
              })
            ) : null,
            h("button", {
              type: "button",
              className: "fh-toggle",
              disabled: !canUndo,
              onClick: onUndo,
              title: t("edit.undoHint")
            }, t("edit.undo")),
            h("button", { type: "button", className: "fh-toggle", onClick: onAdd }, t("edit.addFurniture")),
            h("button", {
              type: "button",
              className: "fh-toggle",
              disabled: !edit.selected,
              onClick: onRemove
            }, t("edit.removeFurniture")),
            h("button", {
              type: "button",
              className: "fh-toggle",
              disabled: !edit.selected,
              onClick: onDuplicate
            }, t("edit.duplicate")),
            h("button", {
              type: "button",
              className: "fh-toggle",
              disabled: !edit.selected,
              title: t("edit.openSourceHint"),
              onClick: () => {
                if (!edit.selected) return;
                onOpenSource({ kind: "file", path: `data/maps/${mapId2}/furniture/${edit.selected.defId}.json` });
              }
            }, t("edit.openSource")),
            h("button", {
              type: "button",
              className: `fh-toggle${eventsOpen ? " is-on" : ""}`,
              "aria-expanded": !!eventsOpen,
              onClick: onToggleEvents
            }, t("edit.events")),
            h("button", { type: "button", className: "fh-toggle", onClick: onSave }, t("edit.save")),
            h("button", { type: "button", className: "fh-toggle", onClick: onDiscard }, t("edit.discard")),
            h("button", { type: "button", className: "fh-toggle", onClick: onExit }, t("edit.exit"))
          ),
          h("p", { className: "fh-editor-hint" }, t("edit.hint")),
          edit.status ? h("p", { className: "fh-editor-status" }, edit.status) : null
        );
      }
      function cloneEvent(event) {
        return event ? JSON.parse(JSON.stringify(event)) : null;
      }
      function EventForm(props) {
        const { t, draft, events, spots, anims, vocabs, onPick, onChange, onApply, onOpenSource, mapId: mapId2 } = props;
        if (!draft) return null;
        const label = draft.label && typeof draft.label === "object" ? draft.label : {};
        const duration = Array.isArray(draft.duration) ? draft.duration : [60, 140];
        const tick = draft.onTick && typeof draft.onTick === "object" ? draft.onTick : {};
        const weight = draft.weight && typeof draft.weight === "object" ? draft.weight : null;
        const mods = weight && Array.isArray(weight.mods) ? weight.mods : [];
        const toNumber = (value) => Number.isFinite(Number(value)) ? Number(value) : 0;
        const numberInput = (value, handler, step) => h("input", {
          type: "number",
          className: "fh-input",
          step: step || 1,
          value: toNumber(value),
          onChange: (event) => handler(toNumber(event.target.value))
        });
        const textInput = (value, handler) => h("input", {
          type: "text",
          className: "fh-input fh-input-text",
          value: typeof value === "string" ? value : "",
          onChange: (event) => handler(event.target.value)
        });
        const selectInput = (options, value, handler) => h("select", {
          className: "fh-editor-select",
          value: value || "",
          onChange: (event) => handler(event.target.value)
        }, options.map((option) => h("option", { key: option, value: option }, option)));
        const field = (title, children) => h(
          "div",
          { className: "fh-field" },
          h("span", { className: "fh-field-label" }, title),
          h("div", { className: "fh-field-body" }, children)
        );
        const setWeightMods = (next) => onChange({ weight: { ...weight, mods: next } });
        return h(
          "div",
          { className: "fh-editor" },
          h(
            "div",
            { className: "fh-editor-main" },
            h("span", { className: "fh-editor-title" }, t("edit.events")),
            h("select", {
              className: "fh-editor-select",
              value: draft.id,
              onChange: (event) => onPick(event.target.value)
            }, events.map((event) => h("option", { key: event.id, value: event.id }, event.id))),
            h("button", { type: "button", className: "fh-toggle", onClick: onApply }, t("edit.apply")),
            onOpenSource ? h("button", {
              type: "button",
              className: "fh-toggle",
              title: t("edit.openSourceHint"),
              onClick: () => onOpenSource({ kind: "file", path: `data/maps/${mapId2}/events/${draft.id}.json` })
            }, t("edit.openSource")) : null
          ),
          h(
            "div",
            { className: "fh-form" },
            field(t("edit.field.label"), textInput(label.zh, (value) => onChange({ label: { ...label, zh: value } }))),
            field(t("edit.field.spot"), selectInput(spots, draft.spot, (value) => onChange({ spot: value }))),
            field(t("edit.field.anim"), selectInput(anims, draft.anim, (value) => onChange({ anim: value }))),
            field(t("edit.field.duration"), [
              numberInput(duration[0], (value) => onChange({ duration: [value, toNumber(duration[1])] })),
              h("span", { className: "fh-field-sep" }, "~"),
              numberInput(duration[1], (value) => onChange({ duration: [toNumber(duration[0]), value] })),
              h("span", { className: "fh-field-unit" }, t("edit.unit.second"))
            ]),
            field(t("edit.field.cooldown"), [
              numberInput(draft.cooldown, (value) => onChange({ cooldown: value })),
              h("span", { className: "fh-field-unit" }, t("edit.unit.second"))
            ]),
            field(t("edit.field.log"), textInput(draft.log, (value) => onChange({ log: value }))),
            field(t("edit.field.ontick"), [
              h("span", { className: "fh-field-unit" }, t("needs.energy")),
              numberInput(tick.energy, (value) => onChange({ onTick: { ...tick, energy: value } }), 1e-3),
              h("span", { className: "fh-field-unit" }, t("needs.satiety")),
              numberInput(tick.satiety, (value) => onChange({ onTick: { ...tick, satiety: value } }), 1e-3),
              h("span", { className: "fh-field-unit" }, t("needs.mood")),
              numberInput(tick.mood, (value) => onChange({ onTick: { ...tick, mood: value } }), 1e-3)
            ]),
            field(t("edit.field.weight"), [
              h(
                "label",
                { className: "fh-check" },
                h("input", {
                  type: "checkbox",
                  checked: !!weight,
                  onChange: (event) => onChange({
                    weight: event.target.checked ? { base: 1, mods: [] } : null
                  })
                }),
                t("edit.weightEnable")
              ),
              weight ? numberInput(weight.base, (value) => onChange({ weight: { ...weight, base: value } }), 0.05) : null
            ])
          ),
          weight ? h(
            "div",
            { className: "fh-mods" },
            mods.map((mod, index) => h(
              "div",
              { className: "fh-mod-row", key: `mod-${index}` },
              selectInput(vocabs, mod.when, (value) => {
                const next = mods.slice();
                next[index] = { ...mod, when: value };
                setWeightMods(next);
              }),
              h("span", { className: "fh-field-sep" }, "\xD7"),
              numberInput(mod.mul, (value) => {
                const next = mods.slice();
                next[index] = { ...mod, mul: value };
                setWeightMods(next);
              }, 0.05),
              h("button", {
                type: "button",
                className: "fh-toggle",
                onClick: () => setWeightMods(mods.filter((_, at) => at !== index))
              }, t("edit.remove"))
            )),
            h("button", {
              type: "button",
              className: "fh-toggle",
              onClick: () => setWeightMods(mods.concat([{ when: vocabs[0], mul: 1 }]))
            }, t("edit.addMod"))
          ) : null,
          h("p", { className: "fh-editor-hint" }, t("edit.eventsHint"))
        );
      }
      function LoadingView(props) {
        const { t } = props;
        return h(
          "div",
          { className: "fh-centered" },
          h(
            "div",
            { className: "fh-loading-card" },
            h("div", { className: "fh-loading-dot" }),
            h("p", { className: "fh-loading-title" }, t("loading.title")),
            h("p", { className: "fh-loading-hint" }, t("loading.hint"))
          )
        );
      }
      function ErrorView(props) {
        const { t, error, onRetry } = props;
        return h(
          "div",
          { className: "fh-centered" },
          h(
            "div",
            { className: "fh-error-card" },
            h("p", { className: "fh-loading-title" }, t("error.title")),
            h("p", { className: "fh-loading-hint" }, error),
            h("button", { type: "button", className: "fh-primary-button", onClick: onRetry }, t("error.retry"))
          )
        );
      }
      function FishHomePanel(props) {
        return h(PanelBoundary, null, h(FishHomePanelView, props));
      }
      function SidebarIcon(props) {
        const size = props.size || 20;
        return h(
          "svg",
          {
            width: size,
            height: size,
            viewBox: "0 0 32 32",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.7,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true"
          },
          h("path", { d: "M4.6 14.2 16 5.4l11.4 8.8" }),
          h("path", { d: "M7 12.7v13.5a1.2 1.2 0 0 0 1.2 1.2h15.6a1.2 1.2 0 0 0 1.2-1.2V12.7" }),
          h("ellipse", { cx: 14.6, cy: 21.4, rx: 4.4, ry: 2.9 }),
          h("path", { d: "M18.9 21.4 22 19.2v4.4z" })
        );
      }
      const BoundaryBase = React && typeof React.Component === "function" ? React.Component : null;
      const PanelBoundary = BoundaryBase ? class PanelBoundary extends BoundaryBase {
        constructor(props) {
          super(props);
          this.state = { error: null };
          this.retry = this.retry.bind(this);
        }
        static getDerivedStateFromError(error) {
          return { error };
        }
        componentDidCatch(error, info) {
          if (typeof console !== "undefined" && console.error) {
            console.error("[fishhome] panel render error", error, info);
          }
        }
        retry() {
          this.setState({ error: null });
        }
        render() {
          const { error } = this.state;
          if (!error) return this.props.children;
          return h(
            "div",
            { className: "fh-panel" },
            h(
              "div",
              { className: "fh-error-box" },
              h("strong", null, "\u5BB6\u56ED\u9762\u677F\u51FA\u4E86\u70B9\u95EE\u9898"),
              h("p", null, String(error && error.message || error)),
              h("button", { type: "button", className: "fh-toggle", onClick: this.retry }, "\u91CD\u8BD5")
            )
          );
        }
      } : function PanelBoundary2(props) {
        return props.children;
      };
      function FishHomePanelView(props) {
        const { store: store2, translate, localeSubscribe } = props;
        const [snapshot, setSnapshot] = useState(store2.getSnapshot());
        const [, setLocaleTick] = useState(0);
        const [edit, setEdit] = useState({ on: false, selected: null, status: "" });
        const [packImages, setPackImages] = useState([]);
        const [settingsOpen, setSettingsOpen] = useState(false);
        const [openTip, setOpenTip] = useState("");
        const [eventsOpen, setEventsOpen] = useState(false);
        const [zoom, setZoom] = useState(() => {
          try {
            const saved = window.localStorage.getItem(`${LS_KEY5}:zoom`);
            if (saved === "fit") return "fit";
            const n = Number(saved);
            if (Number.isFinite(n) && n >= 0.3 && n <= 1) return n;
          } catch {
          }
          return 1;
        });
        const [dragging, setDragging] = useState(false);
        const [resizing, setResizing] = useState(false);
        const resizeRef = useRef(null);
        const dragRef = useRef(null);
        const [maps, setMaps] = useState([]);
        const [profile, setProfile] = useState({ characterName: "", selfName: "", roomName: "", userName: "" });
        const [draft, setDraft] = useState(null);
        useEffect(() => store2.subscribe(setSnapshot), [store2]);
        useEffect(() => {
          if (typeof window === "undefined") return void 0;
          window.__fhSwing = () => {
            const home = store2 && store2.home;
            const character = home && home.character;
            return {
              behavior: character ? character.behaviorId : "?",
              herIndex: typeof swingState4.frameIndex === "number" ? swingState4.frameIndex : -1,
              chairPhase: home ? swingPhaseOf4(home, Date.now()) : "?",
              table: Array.isArray(swingState4.phaseTable) ? swingState4.phaseTable.slice() : null,
              offset: typeof SWING_PHASE_OFFSET3 === "number" ? SWING_PHASE_OFFSET3 : null,
              leadMs: typeof SWING_CHAIR_LEAD_MS === "number" ? SWING_CHAIR_LEAD_MS : null,
              since: character ? character.since : 0,
              now: Date.now()
            };
          };
          return () => {
            delete window.__fhSwing;
          };
        }, [store2]);
        useEffect(() => {
          if (typeof store2.refreshWeather !== "function") return void 0;
          let alive = true;
          let timer = null;
          const delays = [0, 5e3, 3e4, 12e4];
          const tick = async (index) => {
            if (!alive) return;
            const done = await store2.refreshWeather();
            if (!alive || done === true) {
              if (alive) {
                timer = setInterval(() => {
                  void store2.refreshWeather();
                }, 10 * 60 * 1e3);
              }
              return;
            }
            if (index + 1 < delays.length) {
              timer = setTimeout(() => {
                void tick(index + 1);
              }, delays[index + 1]);
            } else {
              if (typeof console !== "undefined") console.warn("[fishhome] \u771F\u5B9E\u5929\u6C14\u591A\u6B21\u62C9\u53D6\u5931\u8D25\uFF0C\u6CBF\u7528\u4E0A\u6B21\u6570\u636E");
            }
          };
          void tick(0);
          return () => {
            alive = false;
            if (timer) {
              clearTimeout(timer);
              clearInterval(timer);
            }
          };
        }, [store2]);
        useEffect(() => {
          if (typeof store2.loadMaps !== "function") return void 0;
          let alive = true;
          void store2.loadMaps().then((list) => {
            if (alive) setMaps(list);
          });
          return () => {
            alive = false;
          };
        }, [store2]);
        useEffect(() => localeSubscribe(() => setLocaleTick((n) => n + 1)), [localeSubscribe]);
        useEffect(() => {
          if (!edit.on) return void 0;
          let alive = true;
          void store2.loadPackFiles().then((files) => {
            if (alive) setPackImages(files);
          });
          return () => {
            alive = false;
          };
        }, [edit.on, store2]);
        const [shotBusy, setShotBusy] = useState(false);
        const [shotTip, setShotTip] = useState("");
        const captureShot = async () => {
          try {
            const svg = typeof document !== "undefined" ? document.querySelector("svg.fh-scene") : null;
            if (!svg) {
              setShotTip(t("shot.noScene"));
              return;
            }
            const meta = snapshot.meta || {};
            const home = snapshot.home || {};
            const world = home.world || {};
            const character = home.character || {};
            const clockNow = timeSnapshot5(new Date(snapshot.now || Date.now()), localeRef6.value);
            const map = meta.map || "room";
            const behaviorLabel = t(`behavior.${behaviorKind5(character.behaviorId) || "idle"}`);
            const lines = [
              `${map} \xB7 ${clockNow.dateText} ${clockNow.clock} \xB7 ${t(`season.${world.season || "autumn"}`)} ${t(`period.${clockNow.period || "day"}`)} \xB7 ${world.temperature ?? "?"}\xB0C`,
              `\u884C\u4E3A ${behaviorLabel} \xB7 \u7CBE\u529B ${Math.round(character.energy || 0)} \xB7 \u9971\u8179 ${Math.round(character.satiety || 0)} \xB7 \u5FC3\u60C5 ${Math.round(character.mood || 0)}`,
              `\u5BB6\u5177 ${(furnitureRef7.value || []).length} \xB7 \u7F29\u653E ${String(zoom)} \xB7 pack ${meta.pack && meta.pack.version || "?"}`,
              `client ${BUILD_REV} \xB7 host ${meta.hostRev || "?"}`
            ];
            if (typeof window !== "undefined") {
              window.__fhShot = captureShot;
              window.__fhWeather = (value) => {
                const target = !value || value === "auto" ? "" : String(value);
                if (target && !["overcast", "drizzle", "rain", "snow"].includes(target)) {
                  return { ok: false, error: `\u672A\u77E5\u5929\u6C14: ${target}` };
                }
                if (store2 && typeof store2.setWeatherOverride === "function") store2.setWeatherOverride(target);
                return { ok: true, weatherOverride: target };
              };
            }
            let dataUrl = "";
            let lastError = null;
            for (const attempt of [{ injectCss: true, scale: 2 }, { injectCss: false, scale: 2 }, { injectCss: false, scale: 1 }]) {
              try {
                dataUrl = await rasterizeSceneSvg(svg, lines, attempt);
                lastError = null;
                break;
              } catch (error) {
                lastError = error;
                if (typeof console !== "undefined") console.warn("[fishhome] \u622A\u56FE\u5C1D\u8BD5\u5931\u8D25", attempt, error);
              }
            }
            if (!dataUrl) throw lastError || new Error("\u622A\u56FE\u6E32\u67D3\u5931\u8D25");
            if (dataUrl.length > 3 * 1024 * 1024) {
              try {
                dataUrl = await rasterizeSceneSvg(svg, lines, { injectCss: false, scale: 1 });
              } catch (error) {
                if (typeof console !== "undefined") console.warn("[fishhome] \u964D\u5206\u8FA8\u7387\u91CD\u622A\u5931\u8D25", error);
              }
            }
            if (typeof store2.saveShot !== "function") {
              setShotTip(t("shot.noHost"));
              return;
            }
            const result = await store2.saveShot({ map, dataUrl });
            const shotPath = result && result.dir ? `${String(result.dir).replace(/[\\/]+$/, "")}\\${result.file}` : result && result.file || "";
            setShotTip(result.ok ? t("shot.saved", { file: shotPath }) : t("shot.failed", { error: result.error || "?" }));
            if (typeof console !== "undefined") {
              console.log("[fishhome] \u622A\u56FE\u7ED3\u679C", { ok: result.ok, file: result.file, bytes: result.bytes, payloadKb: Math.round(dataUrl.length / 1024) });
            }
          } catch (error) {
            setShotTip(t("shot.failed", { error: error instanceof Error ? error.message : String(error) }));
          } finally {
            setShotBusy(false);
          }
        };
        const now = useNow(1e3);
        const t = translate;
        const clock = timeSnapshot5(new Date(snapshot.now || now), localeRef6.value);
        const actions = useMemo(() => ({
          interact: (target, furnitureId) => store2.interact(target, furnitureId),
          gotoScene: (id) => {
            if (typeof store2.gotoScene === "function") void store2.gotoScene(id);
          },
          toggle: (key) => store2.toggleProp(key),
          refresh: () => void store2.reload(),
          retry: () => void store2.boot(),
          openCharacter: () => store2.interact("pat")
        }), [store2]);
        const selectPart = (defId, partId) => {
          const def = furnitureRef7.value.find((item) => item.id === defId);
          const part = def && (partId === "*" ? def.parts.find((item) => item && item.sprite && !item.preset) : def.parts.find((item) => (item.id || "part") === partId));
          const isSprite = !!(part && part.sprite && !part.preset);
          setEdit((prev) => ({ ...prev, selected: { defId, partId, isSprite }, status: "" }));
        };
        const undo = () => {
          const done = store2.undo();
          setEdit((prev) => ({ ...prev, status: done ? "\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B65" : "\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u6539\u52A8" }));
        };
        const openSource = (spec) => {
          if (!spec || typeof spec.path !== "string" || spec.path === "") return;
          void store2.openPath(spec.kind || "file", spec.path).then((result) => {
            const via = result.openedWith ? `\uFF08${result.openedWith}\uFF09` : "";
            const text = result.ok ? `\u5DF2\u6253\u5F00 ${spec.path}${via}` : `\u6253\u4E0D\u5F00\uFF1A${result.error || "\u672A\u77E5\u9519\u8BEF"}`;
            setOpenTip(text);
            setEdit((prev) => ({ ...prev, status: text }));
          });
        };
        useEffect(() => {
          if (!edit.on) return void 0;
          const onKey = (event) => {
            const target = event.target;
            if (target && typeof target.tagName === "string" && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
            if ((event.ctrlKey || event.metaKey) && (event.key === "z" || event.key === "Z")) {
              event.preventDefault();
              const done = store2.undo();
              setEdit((prev) => ({ ...prev, status: done ? "\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B65" : "\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u6539\u52A8" }));
              return;
            }
            if (!edit.selected) return;
            const { defId, partId, isSprite } = edit.selected;
            const px = event.shiftKey ? 10 : 1;
            const grid = event.shiftKey ? 0.5 : 0.1;
            let handled = true;
            if (event.key === "ArrowLeft") {
              if (isSprite) store2.movePart(defId, partId, -px, 0);
              else store2.movePartByGrid(defId, partId, -grid, 0);
            } else if (event.key === "ArrowRight") {
              if (isSprite) store2.movePart(defId, partId, px, 0);
              else store2.movePartByGrid(defId, partId, grid, 0);
            } else if (event.key === "ArrowUp") {
              if (isSprite) store2.movePart(defId, partId, 0, -px);
              else store2.movePartByGrid(defId, partId, 0, -grid);
            } else if (event.key === "ArrowDown") {
              if (isSprite) store2.movePart(defId, partId, 0, px);
              else store2.movePartByGrid(defId, partId, 0, grid);
            } else if (event.key === "PageUp") {
              store2.bumpPartZ(defId, partId, 1);
            } else if (event.key === "PageDown") {
              store2.bumpPartZ(defId, partId, -1);
            } else if (event.key === "[" && isSprite) {
              store2.rotatePart(defId, partId, event.shiftKey ? -15 : -5);
            } else if (event.key === "]" && isSprite) {
              store2.rotatePart(defId, partId, event.shiftKey ? 15 : 5);
            } else if ((event.key === "f" || event.key === "F") && isSprite) {
              store2.flipPart(defId, partId);
            } else if (event.key === "Escape") {
              setEdit((prev) => ({ ...prev, selected: null }));
            } else {
              handled = false;
            }
            if (handled) event.preventDefault();
          };
          window.addEventListener("keydown", onKey);
          return () => window.removeEventListener("keydown", onKey);
        }, [edit, store2]);
        const resizeStart = (defId, partId, event) => {
          if (!edit.on || !event) return;
          const target = event.currentTarget;
          const svg = target && target.ownerSVGElement;
          if (!svg || typeof svg.getScreenCTM !== "function" || typeof DOMPoint !== "function") return;
          const def = furnitureRef7.value.find((item) => item.id === defId);
          const part = def && def.parts.find((item) => (item.id || "part") === partId);
          const rect = part && part.sprite && Array.isArray(part.sprite.rect) ? part.sprite.rect.map(Number) : null;
          if (!rect) return;
          const ctm = svg.getScreenCTM();
          if (!ctm) return;
          const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse());
          resizeRef.current = { defId, partId, svg, rect, start: { x: point.x, y: point.y } };
          setResizing(true);
          if (typeof event.preventDefault === "function") event.preventDefault();
          if (typeof event.stopPropagation === "function") event.stopPropagation();
        };
        useEffect(() => {
          if (!resizing) return void 0;
          const onMove = (event) => {
            const drag = resizeRef.current;
            if (!drag) return;
            const ctm = drag.svg.getScreenCTM();
            if (!ctm) return;
            const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse());
            const width = Math.max(16, Math.round(point.x - drag.rect[0]));
            const height = Math.max(16, Math.round(drag.rect[1] + drag.rect[3] - point.y));
            if (width === drag.lastW && height === drag.lastH) return;
            drag.lastW = width;
            drag.lastH = height;
            store2.resizePart(drag.defId, drag.partId, width, height);
          };
          const onUp = () => {
            resizeRef.current = null;
            setResizing(false);
          };
          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
          window.addEventListener("pointercancel", onUp);
          return () => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            window.removeEventListener("pointercancel", onUp);
          };
        }, [resizing, store2]);
        const dragStart = (defId, partId, event) => {
          if (!edit.on || !event) return;
          const target = event.currentTarget;
          const svg = target && target.ownerSVGElement;
          if (!svg || typeof svg.getScreenCTM !== "function" || typeof DOMPoint !== "function") return;
          const ctm = svg.getScreenCTM();
          if (!ctm) return;
          const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse());
          dragRef.current = { defId, partId, svg, start: { x: point.x, y: point.y }, applied: { x: 0, y: 0 } };
          if (typeof store2.pushHistory === "function") store2.pushHistory(`${defId}:drag`);
          selectPart(defId, partId);
          setDragging(true);
          if (typeof event.preventDefault === "function") event.preventDefault();
        };
        useEffect(() => {
          if (!dragging) return void 0;
          const onMove = (event) => {
            const drag = dragRef.current;
            if (!drag) return;
            const ctm = drag.svg.getScreenCTM();
            if (!ctm) return;
            const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse());
            const stepX = point.x - drag.start.x - drag.applied.x;
            const stepY = point.y - drag.start.y - drag.applied.y;
            if (Math.abs(stepX) < 0.01 && Math.abs(stepY) < 0.01) return;
            drag.applied.x += stepX;
            drag.applied.y += stepY;
            drag.pending = drag.pending || { x: 0, y: 0 };
            drag.pending.x += stepX;
            drag.pending.y += stepY;
            if (!drag.scheduled) {
              drag.scheduled = true;
              requestAnimationFrame(() => {
                drag.scheduled = false;
                const p = drag.pending;
                drag.pending = { x: 0, y: 0 };
                if (p && (Math.abs(p.x) > 0.01 || Math.abs(p.y) > 0.01)) {
                  store2.movePartLive(drag.defId, drag.partId, p.x, p.y);
                }
              });
            }
          };
          const onUp = () => {
            dragRef.current = null;
            setDragging(false);
          };
          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
          window.addEventListener("pointercancel", onUp);
          return () => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            window.removeEventListener("pointercancel", onUp);
          };
        }, [dragging, store2]);
        const objects = (furnitureRef7.value || []).map((def) => ({
          id: def.id,
          label: def.name && (def.name.zh || def.name.en) || def.id,
          parts: def.parts ? def.parts.length : 0
        }));
        const selectedInfo = (() => {
          if (!edit.selected) return "";
          const def = furnitureRef7.value.find((item) => item.id === edit.selected.defId);
          if (def && edit.selected.partId === "*") {
            return `${def.id} \xB7 \u6574\u4EF6\uFF08${def.parts.length} \u4E2A\u90E8\u4EF6\uFF09`;
          }
          const part = def && def.parts.find((item) => (item.id || "part") === edit.selected.partId);
          if (!part) return "";
          const where = part.sprite && Array.isArray(part.sprite.rect) ? `rect ${part.sprite.rect.map((n) => Math.round(Number(n))).join(", ")}` : `offset ${part.offset && part.offset.fx || 0}, ${part.offset && part.offset.fy || 0}`;
          const sprite = part.sprite ? ` \xB7 \u65CB\u8F6C ${Math.round((Number(part.sprite.rotate) || 0) * 10) / 10}\xB0${part.sprite.flipX ? " \xB7 \u955C\u50CF" : ""}` : "";
          return `${edit.selected.defId}:${edit.selected.partId} \xB7 z ${part.z || 0} \xB7 ${where}${sprite}`;
        })();
        const selectedSprite = (() => {
          if (!edit.selected) return null;
          const def = furnitureRef7.value.find((item) => item.id === edit.selected.defId);
          if (!def) return null;
          if (edit.selected.partId === "*") {
            const first = def.parts.find((item) => item && item.sprite && !item.preset);
            return first && first.sprite ? first.sprite : null;
          }
          const part = def.parts.find((item) => (item.id || "part") === edit.selected.partId);
          return part && part.sprite ? part.sprite : null;
        })();
        const body = snapshot.phase === "loading" ? h(LoadingView, { t }) : snapshot.phase === "error" ? h(ErrorView, { t, error: snapshot.error, onRetry: actions.retry }) : h(
          "div",
          { className: "fh-inner" },
          h(
            "header",
            { className: "fh-head" },
            h(
              "div",
              null,
              h("h1", { className: "fh-title" }, t("panel.title")),
              h("p", { className: "fh-sub" }, t("panel.subtitle"))
            ),
            h(HeaderActions, {
              t,
              clock,
              onRefresh: () => {
                actions.refresh();
                if (store2 && typeof store2.reloadScene === "function") void store2.reloadScene();
              },
              onShot: () => {
                if (shotBusy) return;
                setShotBusy(true);
                void captureShot();
              },
              shotTip,
              maps,
              zoom,
              onZoom: (value) => {
                try {
                  window.localStorage.setItem(`${LS_KEY5}:zoom`, String(value));
                } catch {
                }
                setZoom(value === "fit" ? "fit" : Number(value));
              },
              currentMap: snapshot.meta && snapshot.meta.map || "",
              elsewhere: (() => {
                const homeMap = snapshot.home && snapshot.home.world ? snapshot.home.world.map : "";
                const viewMap = snapshot.meta && snapshot.meta.map || "";
                if (!homeMap || !viewMap || homeMap === viewMap) return "";
                const name = snapshot.home.world.mapName || homeMap;
                return name;
              })(),
              elsewhereName: snapshot.home.characterName || "",
              onCallPet: () => {
                if (typeof store2.bringPetHere === "function") {
                  store2.bringPetHere();
                  store2.publish();
                }
              },
              onSwitchMap: (id) => {
                if (typeof store2.setMap === "function") void store2.setMap(id);
              },
              saveState: snapshot.saveState,
              editOn: edit.on,
              onToggleEdit: () => {
                const next = !edit.on;
                if (next) setDraft(cloneEvent(BEHAVIORS5[0]));
                setEdit((prev) => ({ ...prev, on: next, selected: null, status: "" }));
              },
              settingsOn: settingsOpen,
              weather: snapshot.home ? currentWeather5(snapshot.home) : "clear",
              onToggleSettings: () => {
                const next = !settingsOpen;
                if (next && snapshot.home) {
                  setProfile({
                    characterName: snapshot.home.characterName || "",
                    selfName: snapshot.home.selfName || "\u6211",
                    userName: snapshot.home.userName || "\u7528\u6237",
                    roomName: snapshot.home.roomName || "",
                    weatherEnabled: (snapshot.home.world && snapshot.home.world.props && snapshot.home.world.props.weatherEnabled) === true,
                    weatherPlace: snapshot.home.world && snapshot.home.world.props && snapshot.home.world.props.weatherPlace || "\u6210\u90FD",
                    weatherLat: String((snapshot.home.world && snapshot.home.world.props && snapshot.home.world.props.weatherLat) ?? 30.5728),
                    weatherLon: String((snapshot.home.world && snapshot.home.world.props && snapshot.home.world.props.weatherLon) ?? 104.0668)
                  });
                }
                setSettingsOpen(next);
              }
            })
          ),
          settingsOpen ? h(SettingsBar, {
            t,
            profile,
            paths: [
              { label: "\u573A\u666F\u6570\u636E", value: (snapshot.meta && snapshot.meta.dataDir ? snapshot.meta.dataDir : "") + "\\maps" },
              { label: "\u5B58\u6863\u6587\u4EF6", value: snapshot.meta && snapshot.meta.saveFile || "" },
              { label: "\u89D2\u8272\u5305", value: snapshot.meta && snapshot.meta.packDir || "" }
            ].filter((item) => item.value !== ""),
            // 当前房间的配置文件：一键用系统程序打开 / 在资源管理器里定位
            configs: (() => {
              const map = snapshot.meta && snapshot.meta.map || "bedroom";
              return [
                { label: t("settings.file.scene"), path: `data/maps/${map}/scene.json` },
                { label: t("settings.file.background"), path: `data/maps/${map}/background.json` },
                { label: t("settings.file.events"), path: `data/maps/${map}/events`, kind: "folder" },
                { label: t("settings.file.furniture"), path: `data/maps/${map}/furniture`, kind: "folder" },
                { label: t("settings.file.pet"), path: "pack/pet.json" },
                { label: t("settings.file.actions"), path: "pack/actions", kind: "folder" },
                { label: t("settings.file.save"), path: "save/state.json" }
              ];
            })(),
            openTip,
            hostRev: snapshot.meta && snapshot.meta.hostRev || "",
            sessionTargets: snapshot.activity && snapshot.activity.notes && snapshot.activity.notes.sessions || [],
            noteTarget: snapshot.activity && snapshot.activity.notes && snapshot.activity.notes.pinned || "",
            onNoteTarget: (id) => {
              void store2.setNoteTarget(id).then(() => {
                setOpenTip(id === "" ? t("settings.noteTargetAuto") : id.slice(0, 8));
              });
            },
            onOpen: (kind, target) => {
              void store2.openPath(kind, target).then(async (result) => {
                if (result.ok) {
                  setOpenTip(t("settings.opened", { path: target, via: result.openedWith ? `\uFF08${result.openedWith}\uFF09` : "" }));
                  return;
                }
                const absolute = result.absolute || (typeof store2.absolutePathFor === "function" ? store2.absolutePathFor(target) : "");
                let copied = false;
                try {
                  if (absolute && typeof navigator !== "undefined" && navigator.clipboard) {
                    await navigator.clipboard.writeText(absolute.replace(/\//g, "\\"));
                    copied = true;
                  }
                } catch {
                }
                setOpenTip(t("settings.openFailed", { error: result.error || "\u672A\u77E5\u9519\u8BEF" }) + (copied ? t("settings.openFailedCopied", { path: absolute }) : ""));
              });
            },
            onCopy: (target) => {
              const absolute = typeof store2.absolutePathFor === "function" ? store2.absolutePathFor(target) : "";
              const text = absolute || target;
              void (async () => {
                try {
                  if (typeof navigator !== "undefined" && navigator.clipboard) await navigator.clipboard.writeText(text);
                  setOpenTip(t("settings.copied", { path: text }));
                } catch {
                  setOpenTip(t("settings.copyFailed", { path: text }));
                }
              })();
            },
            onChange: (key, value) => setProfile((prev) => ({ ...prev, [key]: value })),
            onSave: () => {
              store2.updateProfile(profile);
              if (typeof store2.refreshWeather === "function") void store2.refreshWeather();
              setSettingsOpen(false);
            },
            onClose: () => setSettingsOpen(false)
          }) : null,
          edit.on ? h(EditorBar, {
            t,
            edit,
            info: selectedInfo,
            objects,
            mapId: snapshot.meta && snapshot.meta.map || "bedroom",
            onOpenSource: openSource,
            selectedId: edit.selected ? edit.selected.defId : "",
            onPickObject: (id) => {
              const def = furnitureRef7.value.find((item) => item.id === id);
              if (!def) return;
              const partId = def.editAsOne === true ? "*" : def.parts[0] && (def.parts[0].id || "part") || "part";
              selectPart(id, partId);
            },
            canTransform: !!(edit.selected && edit.selected.isSprite),
            images: packImages,
            currentSrc: selectedSprite ? selectedSprite.src : "",
            size: selectedSprite && Array.isArray(selectedSprite.rect) ? { w: Math.round(Number(selectedSprite.rect[2])), h: Math.round(Number(selectedSprite.rect[3])) } : null,
            canUndo: typeof store2.canUndo === "function" ? store2.canUndo() : false,
            onUndo: undo,
            skew: selectedSprite ? Number(selectedSprite.skew) || 0 : null,
            proj: geom8.ky && geom8.kx ? geom8.ky / geom8.kx : 0.375,
            onSkew: (value) => {
              if (edit.selected) store2.setPartSkew(edit.selected.defId, edit.selected.partId, value);
            },
            onBumpZ: (delta) => {
              if (!edit.selected) return;
              const done = store2.bumpPartZ(edit.selected.defId, edit.selected.partId, delta);
              setEdit((prev) => ({ ...prev, status: done ? `z ${delta > 0 ? "+" : ""}${delta}\uFF08${prev.selected && prev.selected.partId === "*" ? "\u6574\u4EF6" : "\u8BE5\u90E8\u4EF6"}\uFF09` : "\u8C03\u6574 z \u5931\u8D25" }));
            },
            onRotate: (deg) => {
              if (edit.selected) store2.rotatePart(edit.selected.defId, edit.selected.partId, deg);
            },
            onFlip: () => {
              if (edit.selected) store2.flipPart(edit.selected.defId, edit.selected.partId);
            },
            onAdd: () => {
              const id = store2.addFurniture();
              setEdit((prev) => ({ ...prev, selected: { defId: id, partId: "body", isSprite: true }, status: "\u5DF2\u65B0\u5EFA\u5BB6\u5177\uFF0C\u8BB0\u5F97\u6362\u4E2A\u56FE" }));
            },
            onRemove: () => {
              if (!edit.selected) return;
              const gone = edit.selected.defId;
              const whole = edit.selected.partId === "*";
              const ok = store2.removeFurniture(gone);
              setEdit((prev) => ({ ...prev, selected: null, status: ok ? `\u5DF2\u5220\u9664 ${gone}${whole ? "\uFF08\u6574\u4EF6\uFF09" : ""}\uFF08\u4FDD\u5B58\u540E\u624D\u4F1A\u5220\u6587\u4EF6\uFF09` : "\u5220\u9664\u5931\u8D25" }));
            },
            onDuplicate: () => {
              if (!edit.selected) return;
              if (edit.selected.partId && edit.selected.partId !== "*" && typeof store2.duplicatePart === "function") {
                const made = store2.duplicatePart(edit.selected.defId, edit.selected.partId);
                if (made) {
                  setEdit((prev) => ({
                    ...prev,
                    selected: {
                      defId: made.defId,
                      partId: made.partId,
                      isSprite: true
                    },
                    status: `\u5DF2\u590D\u5236\u90E8\u4EF6 ${made.partId}\uFF08\u4FDD\u5B58\u540E\u624D\u4F1A\u5199\u6587\u4EF6\uFF09`
                  }));
                  return;
                }
              }
              const id = store2.duplicateFurniture(edit.selected.defId);
              if (!id) return;
              const def = furnitureRef7.value.find((item) => item.id === id);
              const first = def && def.parts[0];
              setEdit((prev) => ({
                ...prev,
                selected: first ? { defId: id, partId: def.editAsOne === true ? "*" : first.id || "part", isSprite: !!(first.sprite && !first.preset) } : null,
                status: `\u5DF2\u590D\u5236\u6210 ${id}\uFF08\u4FDD\u5B58\u540E\u624D\u4F1A\u5199\u6587\u4EF6\uFF09`
              }));
            },
            eventsOpen,
            onToggleEvents: () => setEventsOpen((open) => !open),
            onResize: (w, h2) => {
              if (edit.selected) store2.resizePart(edit.selected.defId, edit.selected.partId, w, h2);
            },
            onImage: (name) => {
              if (edit.selected) store2.setPartImage(edit.selected.defId, edit.selected.partId, name);
            },
            onSave: () => {
              void (async () => {
                try {
                  const furnitureCount = await store2.saveFurniture();
                  const eventCount = await store2.saveEvents();
                  setEdit((prev) => ({ ...prev, status: `\u5DF2\u4FDD\u5B58 ${furnitureCount} \u4EF6\u5BB6\u5177\u3001${eventCount} \u4E2A\u4E8B\u4EF6` }));
                } catch (error) {
                  setEdit((prev) => ({ ...prev, status: `\u4FDD\u5B58\u5931\u8D25\uFF1A${error.message}` }));
                }
              })();
            },
            onDiscard: () => {
              store2.discardFurniture();
              setEdit((prev) => ({ ...prev, status: "\u5DF2\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u6539\u52A8" }));
            },
            onExit: () => setEdit({ on: false, selected: null, status: "" })
          }) : null,
          edit.on && eventsOpen ? h(EventForm, {
            t,
            events: BEHAVIORS5,
            mapId: snapshot.meta && snapshot.meta.map || "bedroom",
            onOpenSource: openSource,
            draft,
            spots: Object.keys(SPOTS6),
            anims: Object.keys(ANIM_TAGS3),
            vocabs: Object.keys(WEIGHT_VOCAB3),
            onPick: (id) => setDraft(cloneEvent(BEHAVIOR_BY_ID4[id] || behaviorByKey6(id, mapId))),
            onChange: (patch) => setDraft((prev) => prev ? { ...prev, ...patch } : prev),
            onApply: () => {
              if (!draft) return;
              const ok = store2.updateEvent(draft.id, draft);
              setDraft(cloneEvent(BEHAVIOR_BY_ID4[draft.id] || behaviorByKey6(draft.id, mapId)));
              setEdit((prev) => ({
                ...prev,
                status: ok ? `${draft.id} \u5DF2\u5E94\u7528\uFF08\u8FD8\u6CA1\u5199\u76D8\uFF09` : "\u5E94\u7528\u5931\u8D25\uFF1A\u4E8B\u4EF6 id \u4E0D\u5339\u914D"
              }));
            }
          }) : null,
          h(
            "div",
            { className: "fh-grid" },
            h(
              "div",
              { className: "fh-room-wrap" },
              h(RoomStage, {
                // 切房间就换 key：强制整棵场景树重挂载，避免残留上一个房间的家具节点
                sceneKey: "scene:" + (snapshot.meta && snapshot.meta.map || "") + ":" + (store2.sceneToken || 0),
                home: snapshot.home,
                views: snapshot.views || {},
                now,
                t,
                actions,
                edit,
                onSelect: selectPart,
                onDragStart: dragStart,
                onResizeStart: resizeStart,
                zoom
              }),
              h("div", { className: "fh-controls" }, (() => {
                const lang = localeRef6.value;
                const props2 = snapshot.home.world.props || {};
                const declared = normalizeControls2(sceneRef6.value && sceneRef6.value.controls);
                if (declared.length === 0) {
                  return [
                    h(
                      "button",
                      { key: "legacy-desk", type: "button", className: `fh-toggle${props2.deskLamp ? " is-on" : ""}`, onClick: () => actions.toggle("deskLamp") },
                      `${t("prop.deskLamp")} ${props2.deskLamp ? t("state.on") : t("state.off")}`
                    ),
                    h(
                      "button",
                      { key: "legacy-bed", type: "button", className: `fh-toggle${props2.bedLamp ? " is-on" : ""}`, onClick: () => actions.toggle("bedLamp") },
                      `${t("prop.bedLamp")} ${props2.bedLamp ? t("state.on") : t("state.off")}`
                    ),
                    h(
                      "button",
                      { key: "legacy-curtain", type: "button", className: "fh-toggle", onClick: () => actions.toggle("curtainOpen") },
                      props2.curtainOpen ? t("prop.curtainClose") : t("prop.curtainOpen")
                    ),
                    h("button", { key: "legacy-whale", type: "button", className: "fh-toggle", onClick: () => actions.interact("whale") }, t("prop.whale")),
                    h("button", { key: "legacy-read", type: "button", className: "fh-toggle", onClick: () => actions.interact("read") }, t("prop.book")),
                    h("button", { key: "legacy-sleep", type: "button", className: "fh-toggle", onClick: () => actions.interact("bed") }, t("prop.bed")),
                    h("button", { key: "legacy-reset", type: "button", className: "fh-toggle", onClick: () => actions.interact("reset") }, t("prop.reset"))
                  ];
                }
                return declared.map((item) => {
                  if (item.kind === "toggle") {
                    const on = !!props2[item.prop];
                    let text = localizeText2(item.label, lang);
                    if (item.variants) {
                      const variant = on ? item.variants.on : item.variants.off;
                      if (variant) text = localizeText2(variant, lang);
                    } else if (item.suffix) {
                      text = `${text} ${on ? t("state.on") : t("state.off")}`;
                    }
                    return h("button", { key: item.key, type: "button", className: `fh-toggle${on ? " is-on" : ""}`, "aria-pressed": on, onClick: () => actions.toggle(item.prop) }, text);
                  }
                  if (item.kind === "event") {
                    return h("button", { key: item.key, type: "button", className: "fh-toggle", onClick: () => actions.interact(item.id) }, localizeText2(item.label, lang));
                  }
                  return h("button", { key: item.key, type: "button", className: "fh-toggle", onClick: () => actions.interact("reset") }, localizeText2(item.label, lang));
                });
              })()),
              h("p", { className: "fh-hint" }, shotTip || t("room.hint"))
            ),
            h(
              "div",
              { className: "fh-side" },
              h(StatusCard, { home: snapshot.home, now, t }),
              h(NeedsCard, { home: snapshot.home, t }),
              h(ActivityCard, {
                t,
                activity: snapshot.activity,
                home: snapshot.home,
                now,
                onNote: (text) => store2.sendNote(text),
                canDeliver: !!(store2.clientSessions || snapshot.activity && snapshot.activity.notes && snapshot.activity.notes.mode === "inject")
              }),
              h(LogCard, { home: snapshot.home, t }),
              h("p", { className: "fh-foot" }, t("saved.at", { time: snapshot.lastSavedAt ? formatLogTime(snapshot.lastSavedAt) : t("saved.never") }))
            )
          )
        );
        return h(
          "div",
          { className: "fh-panel" },
          h("style", null, CSS3),
          h("div", { className: "fh-scroll" }, body)
        );
      }
      runtime2.CharacterNode = CharacterNode;
      const store = new HomeStore6();
      function readLocale(ctx) {
        try {
          const snapshot = ctx.locale.getLocale();
          return readLocaleId3(snapshot);
        } catch {
          return "zh";
        }
      }
      return {
        inject: ["slots"],
        apply(ctx) {
          localeRef6.value = readLocale(ctx);
          const translate = makeTranslate5(localeRef6.value);
          const localeSubscribe = (listener) => {
            try {
              return ctx.locale.subscribe(() => {
                localeRef6.value = readLocale(ctx);
                listener();
              });
            } catch {
              return () => {
              };
            }
          };
          const t = (key, params) => makeTranslate5(localeRef6.value)(key, params);
          runtime2.t = t;
          const remoteProbe = { direct: "not-tried", sessionService: "not-fired", inject: "not-fired" };
          try {
            window.__fhRemoteProbe = remoteProbe;
          } catch {
          }
          const injectService = (name, use) => {
            try {
              if (typeof ctx.inject === "function") ctx.inject([name], (inner) => use(inner));
              else use(ctx);
            } catch {
            }
          };
          injectService("sessions", (inner) => {
            try {
              store.clientSessions = inner.sessions || (typeof inner.get === "function" ? inner.get("sessions") : null) || store.clientSessions;
            } catch {
            }
          });
          const wireRemote = (remote) => {
            const api = remote && remote.session;
            if (!api || typeof api.openWorkspacePath !== "function") return;
            store.openRemote = async (absolutePath, reveal) => {
              try {
                const result = await api.openWorkspacePath(reveal ? { path: absolutePath, action: "reveal" } : { path: absolutePath });
                if (result && result.ok) return "ok";
                return result && (result.error || result.message) || "failed";
              } catch (error) {
                return error instanceof Error ? error.message : String(error);
              }
            };
          };
          try {
            const direct = ctx.remote;
            remoteProbe.direct = direct ? "ok" : "undefined";
            wireRemote(direct);
          } catch (error) {
            remoteProbe.direct = error instanceof Error ? error.message : String(error);
          }
          injectService("session", (inner) => {
            remoteProbe.sessionService = "fired";
            try {
              const api = inner.session;
              remoteProbe.sessionService = api && typeof api.openWorkspacePath === "function" ? "fired-with-openWorkspacePath" : "fired-without-openWorkspacePath";
              if (api && typeof api.openWorkspacePath === "function") wireRemote({ session: api });
            } catch (error) {
              remoteProbe.sessionService = error instanceof Error ? error.message : String(error);
            }
          });
          injectService("remote", (inner) => {
            remoteProbe.inject = "fired";
            try {
              const value = inner.remote || inner;
              remoteProbe.inject = value && value.session ? "fired-with-session" : "fired-without-session";
              wireRemote(value);
            } catch (error) {
              remoteProbe.inject = error instanceof Error ? error.message : String(error);
            }
          });
          try {
            ctx.effect(() => ctx.locale.register(NS3, "zh", ZH3), "dsh-fishhome: zh dictionary");
            ctx.effect(() => ctx.locale.register(NS3, "en", EN3), "dsh-fishhome: en dictionary");
          } catch {
          }
          ctx.effect(() => {
            store.start();
            return () => store.stop();
          }, "dsh-fishhome: life loop");
          if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
            const onHide = () => {
              if (document.visibilityState === "hidden") void store.flushSave();
            };
            window.addEventListener("pagehide", onHide);
            ctx.effect(() => () => window.removeEventListener("pagehide", onHide), "dsh-fishhome: pagehide");
          }
          if (typeof window !== "undefined") {
            try {
              window.__fhDebug = () => ({
                scene: sceneRef6.value && sceneRef6.value.id ? sceneRef6.value.id : null,
                furniture: (furnitureRef7.value || []).map((def) => def && def.id || "?"),
                herMap: store.home && store.home.world ? store.home.world.map : null,
                viewedMap: store.meta ? store.meta.map : null,
                mapPath: store.mapPath || null,
                token: store.sceneToken || 0,
                build: typeof BUILD_REV === "string" ? BUILD_REV : null,
                // 原生打开通道有没有接上（false = 只能复制路径）
                remoteWired: typeof store.openRemote === "function",
                // 排查「玩偶看不见 / 贴图不对」时看这几项
                behavior: store.home && store.home.character ? store.home.character.behaviorId : null,
                energy: store.home && store.home.character ? Math.round(store.home.character.energy) : null,
                herScene: store.home && store.home.world ? store.home.world.map : null,
                // 玩偶诊断：家具表里有没有、visibleWhen 算出来是显示还是隐藏
                whaleToy: (() => {
                  try {
                    const def = (furnitureRef7.value || []).find((item) => item && item.id === "whale_toy");
                    if (!def || !Array.isArray(def.parts) || !def.parts[0]) return "not-in-scene";
                    const part = def.parts[0];
                    return {
                      visible: partVisible2(part, store.home),
                      rect: part.sprite && part.sprite.rect,
                      z: part.z,
                      src: part.sprite && part.sprite.src,
                      behavior: store.home && store.home.character ? store.home.character.behaviorId : null
                    };
                  } catch (error) {
                    return String(error && error.message ? error.message : error);
                  }
                })(),
                remoteProbe: (() => {
                  try {
                    return window.__fhRemoteProbe || null;
                  } catch {
                    return null;
                  }
                })(),
                // 画面上真实出现的精灵：href + 它挂在哪个 fh-prop-* 下面
                drawn: (() => {
                  try {
                    if (typeof document === "undefined") return null;
                    return [...document.querySelectorAll("svg.fh-scene image")].map((img) => {
                      const host = img.closest('[class*="fh-prop"]');
                      return {
                        href: String(img.getAttribute("href") || "").split("/").pop(),
                        prop: host ? host.getAttribute("class") : null
                      };
                    });
                  } catch {
                    return null;
                  }
                })()
              });
            } catch {
            }
          }
          ctx.slots.inject("main", () => ctx.slots.inject("sidebar.panellist", () => {
            const stopMain = ctx.slots.register({
              name: "main",
              key: PANEL_ID3,
              inject: () => ({ store, translate: t, localeSubscribe })
            }, FishHomePanel);
            let stopIcon;
            try {
              stopIcon = ctx.slots.register({
                name: "sidebar.panellist",
                id: PANEL_ID3,
                order: 40,
                label: () => makeTranslate5(localeRef6.value)("panel.title"),
                locale: NS3
              }, SidebarIcon);
            } catch (error) {
              stopMain();
              throw error;
            }
            return () => {
              stopIcon();
              stopMain();
            };
          }));
        },
        __internals: {
          createHome: createHome3,
          normalizeHome: normalizeHome5,
          logText,
          normalizeActivity: normalizeActivity4,
          normalizeReplies: normalizeReplies4,
          matchReply: matchReply4,
          loadReplies: loadReplies3,
          setActivity: setActivity4,
          activityWeightMul: activityWeightMul3,
          furnitureItems: furnitureItems3,
          normalizeControls: normalizeControls2,
          localizeText: localizeText2,
          fillText: fillText4,
          stepHome: stepHome4,
          settleOffline: settleOffline4,
          BEHAVIORS: BEHAVIORS5,
          BEHAVIOR_BY_ID: BEHAVIOR_BY_ID4,
          applyEvents: applyEvents5,
          normalizeEvent: normalizeEvent3,
          behaviorWeight: behaviorWeight3,
          pushLog: pushLog5,
          pickBehavior: pickBehavior3,
          enterBehavior: enterBehavior4,
          timeSnapshot: timeSnapshot5,
          buildAnimationView: buildAnimationView4,
          formatSpan: (minutes) => formatSpan(makeTranslate5("zh"), minutes),
          makeTranslate: makeTranslate5,
          HomeStore: HomeStore6,
          loadCharacterActions: loadCharacterActions3,
          FishHomePanelView,
          EventForm,
          SettingsBar,
          ActivityCard,
          wrapBubbleText,
          EditorBar,
          WEIGHT_VOCAB: WEIGHT_VOCAB3,
          requestAccepted: requestAccepted4,
          pickSay: pickSay4,
          refusalText: refusalText4,
          applyScene: applyScene3,
          applyBackground: applyBackground3,
          applyFurniture: applyFurniture5,
          furnitureRef: furnitureRef7,
          DEFAULT_FURNITURE: DEFAULT_FURNITURE3,
          partVisible: partVisible2,
          partOffsetTransform: partOffsetTransform2,
          spriteTransform: spriteTransform2,
          SelectedBox: SelectedBox2,
          SceneSvg: SceneSvg2,
          resolveAnchor: resolveAnchor3,
          normalizeAnchor: normalizeAnchor2,
          roomLightOn: roomLightOn2,
          resolveDataPath: resolveDataPath3,
          project: project6,
          geom: geom8,
          gardenBody: gardenBody2,
          moonPhase: moonPhase4,
          weatherOf: weatherOf3,
          outdoorTempOf: outdoorTempOf3,
          outdoorComfortOf: outdoorComfortOf3,
          weatherCodeToId: weatherCodeToId3,
          currentWeather: currentWeather5,
          swingPhaseOf: swingPhaseOf4,
          blendIndoorTemp: blendIndoorTemp3,
          moonPhaseKey: moonPhaseKey3,
          constellationsForSeason: constellationsForSeason2,
          moonLitPath: moonLitPath4,
          bgRef: bgRef3,
          sceneRef: sceneRef6
        }
      };
    }
  });
})();
