# AGENTS.md · 给 AI 助手的操作索引

> 本文件写给**另一个 LLM / 编码助手**：你要在这个仓库里改东西时，先看这里，再按链接跳到细节。
> 人类读者请看 [README.md](README.md)；数据结构规范在 [docs/SCHEMA.md](docs/SCHEMA.md)。

---

## 0. 三十秒认识这个项目

**dsh-fishhome** 是一个 DeepSeek Harness（DSH）桌面端插件：在侧边栏里放一间 2.5D 等距小屋，屋里住着一只虚拟伙伴「大肥鱼」，行为跟着现实时间推进，状态存档在本地文件，房间/家具/事件全部是 `data/` 下的 JSON。

- **技术栈**：Host 半是 Node.js ESM 模块（`index.js`，提供 HTTP 路由）；Client 半是 React（通过 `window.__ModuleLoader__` 动态加载的单文件 `client.js`，由 `src/*.js` 拼接生成）。
- **没有构建工具链**：没有 npm 依赖、没有打包器。`node build.mjs` 就是构建。
- **没有网络**：全部离线，素材是本地 PNG。

### 目录速查

| 路径 | 是什么 | 改完要做什么 |
| --- | --- | --- |
| `index.js` | **Host**：路由、存档读写、静态资源发布 | **重启 Harness** |
| `src/*.js` | **Client 源码**（17 个片段，见 §3） | `node build.mjs` 后刷新面板 |
| `client.js` | **生成物**，浏览器加载的就是它 | ❌ 永远不要直接编辑 |
| `data/maps/<map>/` | 场景定义**出厂模板**（用户实际读写的是 `<DSH_HOME>/fishhome/data` 里的副本） | 刷新面板（编辑器里保存也行） |
| `packs/<pack>/` | 角色包：`pet.json` + `actions/` + PNG 素材 | 刷新面板 |
| `docs/` | `SCHEMA.md`（数据规范）、`STYLE.md`（美术规范） | — |
| `tools/check.mjs` | 零依赖自检 | 改完**必须**跑 |
| `test/*.test.js` | 四套自测（`test/ui/` 是界面测试拆出来的五段 + `ui-harness.js`） | 改完**必须**跑 |

---

## 1. 安装 / 启用（照着做就行）

插件有两种装法，**装完都要重启 Harness**（Host 半只在启动时注册路由）。

### 方式 A：作为 bundle 安装（给最终用户）

1. 用 DSH 的插件管理把本包装进当前 profile（包名 `dsh-fishhome`，`package.json` 里 `dsh.bundle.patch` 指向 `cordis.patch.yml`）。
2. 确认插件的 `client.js` 存在（仓库里已提交；若是从源码拿的，先 `node build.mjs`）。
3. 重启 Harness → 侧边栏出现「家园」入口。

### 方式 B：本地开发链接（改代码时用）

1. 把仓库链接进 profile：
   `%USERPROFILE%\.dsh\profiles\<profile>\node_modules\dsh-fishhome` → 本仓库目录（Windows 用 junction）。
2. 在 profile 的 `cordis.patch.yml` 里启用（同 id 覆盖默认值）：

```yaml
- insert:
    - id: fishhome
      name: dsh-fishhome
      config:
        characterName: 大肥鱼
        tickSeconds: 15
```

3. 重启 Harness。之后改 `src/` → `node build.mjs` → 刷新面板；改 `index.js` → 要再重启。

### 配置项（`cordis.patch.yml` 的 `config`）

| 字段 | 默认 | 说明 |
| --- | --- | --- |
| `characterName` | `大肥鱼` | 角色默认名（运行时可在面板「设置」里改） |
| `tickSeconds` | `15` | 模拟时钟推进间隔（秒） |
| `packDir` | 仓库内 `packs/bigfish-adult` | 角色包目录 |
| `saveDir` | `%USERPROFILE%\.dsh\fishhome\saves` | 存档目录 |
| `dataDir` | `%USERPROFILE%\.dsh\fishhome\data` | 场景数据目录：首次启动从包内 `data/` 复制种子，之后读写都在这里（升级不覆盖用户改动） |
| `dataSync` | `auto` | `auto` = 升级后把包内新增/改动的文件同步过来（用户改过的文件不动）；`off` = 只在空目录时复制一次 |
| `shotDir` | `test/shots` | 房间截图目录（面板右上「截图」写入；已 gitignore，只用于本地对比调试） |
| `map` | `bedroom` | 首次进入的房间 id |

### 装完自检

| 现象 | 先查什么 |
| --- | --- |
| 面板白屏 / 报错 | `client.js` 是否存在且比 `src/` 新（`node tools/check.mjs` 会说） |
| 侧边栏没有入口 | profile 的 `cordis.patch.yml` 是否启用了 `fishhome`；是否重启过 |
| 面板出来了但房间空 | 角色包 `packDir` 是否正确；`GET /fishhome/api/meta` 的 `packReady` |
| 图片全是占位块 | 素材文件名 / `rect` 是否对（`node tools/check.mjs` 会报缺图） |

---

## 2. 常用命令（照着抄）

```bash
# 构建（改了 src/ 之后必跑；不跑的话面板还是旧的）
node build.mjs

# 自检：构建是否最新 / 片段是否漏登记 / 文案是否缺失 / 有没有死代码 / 数据引用是否对得上
node tools/check.mjs

# 代理渲染（不开面板、不用浏览器）：布局体检 + 绘制清单
node tools/preview.mjs           # 全部房间，报告缺图/越界/遮挡
node tools/preview.mjs --check   # CI 模式：有硬错误退出码 1
python tools/preview.py          # 把绘制清单画成 test/shots/preview-<map>.png

# 四套测试
node test/model.test.js    # 纯模型：时间、需求、调度、离线结算、动画帧换算
node test/ui.test.js       # 界面测试入口（依次 import test/ui/ 下的五个部分）
node test/host.test.js     # Host 路由：存档、静态资源、路径穿越防护、打开配置文件
node test/mount.test.js    # 挂载冒烟：面板能渲染、不无限重渲染
```

> 如果 `node` 不在 PATH 里，用本机 Node 的完整路径调用同样的命令即可。

**改动完成后必须全部通过**：`node build.mjs` → `node tools/check.mjs` → 四个测试。

推送到 GitHub 后，`.github/workflows/ci.yml` 会在 Ubuntu + Node 20 上再跑一遍（构建 → 生成物一致性 → 自检 → 四套测试），所以本地四件套过了 CI 基本也能过。

---

## 3. Client 片段与构建顺序

`build.mjs` 里的 `ORDER` 决定拼接顺序（顺序有意义：常量要先于使用）。

```
env.js          常量
locale.js       中英文字典 + makeTranslate
model.js        纯模型（不碰 DOM/React，可直接在 Node 里测）
store-save.js   存档适配 + 角色包载入
store.js        HomeStore 核心（状态 / 订阅 / 启动）
store-scene.js  场景切换          ┐
store-edit.js   布局编辑与写回     ├ 都作为 mixin 挂到 HomeStore.prototype
store-view.js   动画视图/时钟/行为 ┘
scene-data.js   场景/背景/家具数据加载
scene-geom.js   等距几何
scene-art.js    内置画法 preset
scene-light.js  窗光 / 屏幕光 / 时段色
scene-parts.js  家具绘制：锚点、可见性、变形、精灵、排序
scene-render.js SceneSvg 合成入口
ui.js           面板 React 组件
styles.js       样式
index.js        插件入口（返回 inject/apply）
```

**关键约束**：所有片段拼进**同一个函数作用域**，彼此不用 import/export，直接引用名字。因此：

- 新增片段必须同时改 `build.mjs` 的 `ORDER`，否则会被静默丢弃（`tools/check.mjs` 会拦住）。
- 不要在不同片段里重名（拼起来就是重复声明，直接语法错误）。

---

## 4. 三条铁律

1. **不要手改 `client.js`**。它由 `src/` 生成；改了会被下一次 `node build.mjs` 覆盖。
2. **Host（`index.js`）改动需要重启 Harness**；Client / 数据改动只需刷新面板。
3. **改完先跑 `node tools/check.mjs`**。它会检查你那句 `t('some.key')` 到底有没有文案、数据引用有没有断。

---

## 5. 常见任务的配方

### 5.1 改角色名字 / 房间名 / 自称

- 运行时：面板「设置」里改，存进存档。
- 默认值：`index.js` 的 `normalizeConfig()` 与 `cordis.patch.yml` 的 `config`。
- 文案里的占位符：`{name}`（角色名）、`{self}`（自称）、`{user}`（她怎么叫你），由 `model.js` 的 `fillText()` 替换。

### 5.2 加一件家具

1. 素材 PNG 放进 `packs/bigfish-adult/`。
2. 新建 `data/maps/<map>/furniture/<id>.json`：

```jsonc
{
  "id": "my_thing",
  "name": { "zh": "我的东西" },
  "type": "furniture",
  "parts": [
    { "id": "body", "z": 74, "sprite": { "src": "my-thing.png", "rect": [x, y, w, h] } }
  ],
  "click": { "type": "toggle", "key": "myThingOn" }   // 或 { "type": "event", "id": "read" } / { "type": "scene", "id": "living" }（切房间）
}
```

3. 把 `id` 加进 `data/maps/<map>/scene.json` 的 `furniture` 数组。
4. `node tools/check.mjs` 会验证图片文件存在、`rect` 合法、事件/动作引用有效。

细节字段（`skew` / `flipX` / `rotate` / `surface` / `attach` / `repeat` / `animations`（内含锚点）/ `screenGlow`）见 [docs/SCHEMA.md §3.4](docs/SCHEMA.md)。

### 5.3 加一个行为（事件）

1. 新建 `data/maps/<map>/events/<id>.json`（字段：`spot` / `anim` / `duration` / `onTick` / `cooldown` / `weight` / `say` / `log` / `anchor`）。
2. 把 `id` 加进 `scene.json` 的 `events`。

3. **必须补文案**，否则界面上会显示原始键名：
   - `src/locale.js` 里加 `behavior.<id>`、`flavor.<id>`
   - 如果事件的 `log` 是自定义码，再加 `log.<code>`
4. `node tools/check.mjs` 会检查这三件事。

**落脚点优先用「家具锚点」而不是静态 `spot`**：在地板上的家具（望远镜、椅子、床头这类）自己在 `animations` 里声明一个锚点：

```jsonc
// furniture/telescope.json
"animations": [
  { "id": "use", "position": { "x": 0.02, "y": 0.98 }, "pivot": [-78, 0], "facing": "front", "renderLayer": "front" }
]
```

```jsonc
// events/stargaze.json
{ "spot": "center", "anchor": "telescope:use" }   // spot 只当家具缺失时的兜底
```

好处：锚点位置 = `部件 rect × position` 再走一遍**绘制用的同一套变换**（`skew` / `flipX` / `rotate` / `offset`）`+ pivot`，**家具一移动/缩放/歪斜，她的站位自动跟着走**，不需要再改 `scene.spots`。

- `position` 是 0~1 的比例；想再偏移用 `pivot`（画布像素）。
- 一件家具里想让她落在**某个具体部件**上（比如桌子里的椅子），加 `"part": "chair"`，否则默认取第一个有 sprite 的部件。
- 墙上的家具（窗、挂画）底边不在 y=地面，不适合做落脚锚点，继续用 `spot`。

### 5.4 改灯光

| 想改什么 | 写在哪 |
| --- | --- |
| 窗户光斑 | `scene.json` → `light.sources[]`（`at` 是占墙比例，`spread` / `reach` / `alpha` / `wallGlow`） |
| 电视/显示器屏幕光 | **家具自己身上** → `screenGlow`（`prop` / `behavior` / `screen` 四比例 / `width` / `reach` / `alpha` / `offset`） |
| 窗帘挡光 | `scene.json` → `curtainLight: { blue, white }` |
| 房间灯何时亮 | 默认按天黑自动、睡觉熄灭（卧室/客厅都是）；要改成开关控制才写 `scene.json` → `roomLight: { mode: "prop", prop: "xxx" }` |
| 一次性关掉全部氛围特效 | `scene.json` → `"effects": false` |

**窗帘杆**：`win-rod.png` 两头是球头，剪掉球头得到可无缝循环的 `win-rod-mid.png`（环扣周期 33px，切 3 个周期 = 99px），数据里用「球头 + 中段 repeat + 镜像球头」三件套横跨整条窗（`flipX` 做右端）。

**窗框素材**：客厅落地窗分**左中右三段**（各 137px，总 411px）——`win-panel.png` 是普通细门扇（透明玻璃），中间那段是 `win-door.png`（W-01 双开推拉门：剪掉灰色玻璃只留蓝色骨架，天空能透出来）。三段 rect 首尾相接；天空用横版全景 `win-sky-wide-*.png`——**整体拉伸，不要平铺**：背景里有太阳/月亮，镜像平铺会变成「多个太阳」（踩过）。关帘时两片帘子必须在中间合拢盖住整条窗——**注意素材里帘身左右有留白**（蓝帘 15/14px、白纱 7/6px，顶部还有杆子），按 rect 宽度对齐会露出 30px 的缝；要按帘身占比反推 rect 宽度（现在两片各画到 241/242 宽、在 x≈935 处交叠）。想把窗户拉更长：改 `count`、同步改天空 rect 宽度、帘子宽度和 `scene.light.sources` 的 spread/reach。

**睡觉回卧室**：床只在卧室，`store-view.js` 的 `syncSleepRoom()` 会在她 `sleep`/`nap` 时把 `home.world.map` 拉回 `SLEEP_ROOM`（`env.js`，默认 `bedroom`），醒来再回到你正在看的房间；两条日志 `goBedroom` / `backHere`。

**坑**：发光件必须画在**光源层**（`layer: "light"` 或代码里推入 `lightParts`），否则会被家具精灵本身盖住。

### 5.5 加一个场景（地图）

1. 建 `data/maps/<id>/`，至少要有 `scene.json` + `background.json`。
2. 把 `<id>` 加进 `data/maps/index.json` 的地图清单。
3. `scene.json` 关键字段：`room`（`cols`/`rows`/`wallHeight`/`canvas`/`projection`/`camera`）、`spots`、`spawn`、`furniture`、`events`、`controls`。

**整图场景（花园）**：花园不是「家具拼出来」的，而是四季各一张整图。做法是把它做成一件家具 `garden_scene`，每个季节一个部件，靠 `visibleWhen.season` 切换：

```jsonc
"parts": [
  { "id": "spring", "z": -1000, "sprite": { "src": "garden-spring.png", "rect": [0, 0, 1200, 677] },
    "visibleWhen": { "season": ["spring"] } },
  { "id": "winter-snow", "visibleWhen": { "season": ["winter"], "state": { "gardenSnow": true } } }
]
```

- `visibleWhen.season` 支持字符串或数组，和 `home.world.season` 比对（`partVisible()` 里实现）
- 四季图**按底边对齐**（每张 `rect.y = 画布高 - 图高`），否则房子的位置会在换季时跳
- 整图铺满画布时房间的等距网格只用来算 `spots`（她站哪儿），不再用于铺地板
- 换季图有细微差异（树/花），别去逐像素对齐，底边对齐就够了

**花园的天空**：`furniture/garden_sky.json` 三个预设件 —— `garden_sky`（整块天空，按时段取 `#fh-sky-*` 渐变）、`garden_sun`、`garden_moon`（`layer: "light"`，画在夜色之上）。日月位置由 `gardenBody(kind, nowMs, band)` 按真实时间算弧线，`band` 是顶部留出的天空带高度（现在 108px，四季图缩到 84% 让出来的）。
月亮圆缺由 `moonPhase(nowMs)` 算：朔望月 29.530588853 天，基准新月 `Date.UTC(2000,0,6,18,14)`；亮面用 `moonLitPath()` 采样成闭合多边形（**别用 SVG 圆弧 sweep 标志**，月牙/凸月特别容易画反）。新月不画多边形、满月直接画圆，否则会留 1px 亮边。

### 5.6 换角色素材 / 切片

- 角色包 `pet.json` 的 `assets` 声明图纸尺寸，`actions/*.json` 里每帧用 `rect` 从图纸裁一格。
- 动画可带 `bubble`（独立气泡素材）、帧级 `squash`（压高度 px）、`groupSize`（组内循环）、`randomStart` / `hold`。
- 切图注意：棋盘格底要用**边界洪水填充**清掉；按**连通块质心**归格；**底部对齐**。踩过的坑是「上边有脚、下边不完整」。

---

## 6. 调试入口

| 想知道 | 怎么做 |
| --- | --- |
| 当前状态/存档在哪 | 面板「设置」→ 配置文件列表，能直接打开 |
| 某个家具的 JSON | 面板「编辑」→ 选中家具 → 「打开 json」 |
| 某个事件的 JSON | 面板「编辑」→ 事件 → 「打开 json」 |
| Host 返回了什么 | `GET /fishhome/api/meta`（含 `packDir` / `dataDir` / `saveDir` / `mapPath`） |
| 存档在哪 | 默认 `%USERPROFILE%\.dsh\fishhome\saves\state.json`，可用 config `saveDir` 覆盖 |
| **代理渲染（会话里也能跑）** | `node tools/preview.mjs` → 报告缺图/越界/遮挡；`python tools/preview.py` → `test/shots/preview-<map>.png`（**支持 skew/rotate/flip**：变换串直接取客户端 `spriteTransform()` 的结果）。它读的是**仓库 `data/`**，要看用户目录实际效果加 `--data %USERPROFILE%\.dsh\fishhome\data` |
| **房间截图** | 面板右上「截图」按钮 → `test/shots/<房间>-<时间戳>.png`，左上角叠了时间/季节/行为/三维数值/包版本/构建号，方便改动前后对比 |

### Host 路由

```
GET    /fishhome/api/meta          插件元信息（角色包、各目录、mapPath）
GET    /fishhome/api/maps          可用地图列表
GET    /fishhome/api/pack-files    角色包里的图片清单（编辑器换图下拉用）
GET    /fishhome/api/activity      DSH 会话活动快照（运行时聚合，不落盘）
POST   /fishhome/api/note          小屋便条：{ text }（预览或注入当前会话）
GET    /fishhome/api/state         读存档        POST 写存档        DELETE 删存档
POST   /fishhome/api/open          用系统程序打开配置文件 { kind: file|folder|reveal, path }
GET    /fishhome/pack/<file>       角色包静态资源（ETag + 304）
GET    /fishhome/data/<path>       场景定义（GET / POST 写 / DELETE），只能 .json
```

---

### DSH 会话是怎么接进来的

Host 半（`index.js` 的 `apply`）订阅这些 **emit 模式**事件，聚合成内存里的活动快照：

```
api-session/added | removed | status(running) | error | activity
agent/status | agent/error | agent/inbox/inserted
tools/result | subagent/start | workflow/start
```

`GET /fishhome/api/activity` 返回 `{ running, sessions, counters:{messages,tools,errors,workflows,subagents}, recent[] }`。
Client 每次 tick（5 秒）拉一次，然后：

| 会话状态 | 家园里的反应 |
| --- | --- |
| 有会话在跑 | `activityWeightMul()` 把 work 权重 ×(1.8+0.9×运行数)，idle ×0.4、sleep ×0.18；她自己去书桌前 |
| 0 → 有会话 | 日志 `log.sessionStart`；若她正闲着/睡着，切到 `work` |
| 有会话 → 0 | 日志 `log.sessionEnd`、心情 +4；她正在 work 就切 `stretch` |
| 出错数增加 | 日志 `log.sessionError`、心情 -5 |

### 小屋便条（L3）：把话送进当前会话

面板「会话」卡下面的输入框 → `POST /fishhome/api/note`。

**她先在屋里回一句**：`data/replies.json` 是回复表（关键词 → 台词 + 可选行为），发便条时立刻走 `matchReply()` 在头顶气泡里回你，跟有没有会话、`noteMode` 是什么无关。回复带 `behavior`（比如「累了」→ `nap`）且她正闲着时会顺势切过去。

| `noteMode` | 行为 |
| --- | --- |
**发进会话时带 `【家园】` 前缀**（`src/env.js` 的 `NOTE_MARK`）：模型看到就知道这是小屋便条。配套技能在 `skills/fishhome-note/SKILL.md`，装到 `<projectRoot>/.dsh/skills/` 或 `<dshHome>/skills/` 后会被 `dsh-skill-filesystem` 自动发现（有 watch，不用重启），指示模型「简短回一两句、别调工具」。

**Client 侧还有一条正式通道**：`ctx.get('sessions')` → `sessions.using(id)` → `session.prompt([{type:'text',text}], 'queue')`。这就是聊天输入框同款路径——消息会**真的出现在对话里**，并且空闲会话会被唤起跑一轮（LLM 会回）。插件优先走这条；拿不到 `sessions` 服务时退回 Host 的便条队列。

| `preview`（默认） | 只在她头顶的气泡里说 + 写日志 `log.noteQueued`，不进会话 |
| `inject` | 额外把她的话作为**一条用户消息**送进当前正在跑的会话 |

**回话也会回到屋里**：便条发进会话后，Host 在 `session/event` 里等这个会话的第一条 `assistant/message`（`notes.awaiting` 记录在等谁），把文本放进 `notes.lastReply`；面板轮询到就在她头顶气泡里念出来并记 `log.agentReply`——所以「递便条 → 会话里回 → 她念给你听」是一个闭环。

**目标会话可以在设置里指定**：`POST /fishhome/api/note-target { sessionId }`（空字符串 = 自动）。手动指定优先于自动，指定的会话被关掉时自动清空。

**会话标题**：`SessionSummary` 里没有标题字段，所以标题靠两条路取：`session/event` 的第一条 `user/message`，或者用 `session/created` 存下的 Session 引用调 `deriveMessages()` 回溯（插件启动前就发过消息的会话也能补上）。压平换行、截 24 字、只写一次；实在拿不到就退回短 id。

**版本号自查**：`/api/meta` 带 `hostRev`（`index.js` 的短哈希），client.js 里注入 `BUILD_REV`（src 的短哈希），设置面板底部会显示 `Host xxxx · 界面 yyyy`。改了 `index.js` 没重启、或改了 src 没刷新，看这行就知道哪边是旧的。

**自动时目标会话是唯一的**：Host 记录「最近一次开始运行/有新消息的会话」（`api-session/status(running)`、`agent/status`、`api-session/activity`），便条只会注入到这个会话的 `agent/pre-step`；别的 agent 进步骤时便把条留在队列里。目标超过 10 分钟没动静视为失效，只预览不注入。

注入走的是文档化水位 `agent/pre-step`（waterfall）：**先 `await next()` 拿到决策**，只在 `decision.kind === 'enter'` 时往 `messages` 里 push，绝不改写原有内容；任何异常都退回原决策。
消息形状照抄 `agent/inbox/inserted` 里最近一条真实 `UserMessage`（模板），没有模板就只预览。队列上限 5 条、每条 ≤200 字。

**不要**订阅 waterfall 事件（`approval/request`、`tools/pre-execute` 等）却不调用 `next()`，会卡住原有流程。

## 7. 踩过的坑（改之前先读）

1. **`filter().sort()` 结果必须赋回去**——曾经 `items.sort(...)` 丢弃返回值，导致 z 排序完全没生效。
2. **z 排序是全局的**：角色固定 `CHARACTER_Z = 100`；家具 `z` 75～95 之间会盖住角色（用来做「坐在沙发后面」）。
3. **锚点 ≠ spot**：事件同时有 `spot`（地板格兜底）和 `anchor: "家具id:动画id"`（精确落点）。锚点写在**家具的 `animations` 列表**里，不是 `interactionAnchors` 对象。
4. **`pivot` 属于每个动画条目**，不是家具全局。
5. **`t('key')` 没有对应字典项时会原样显示键名**——新增行为/控件/开关日志必须同时加文案（中英都要）。
6. **开关类日志码**由代码拼出来（`livingLampOn` / `curtainBlueClosedOff`），渲染规则是「动词 + prop 名词」，闭标志位（`*Closed`）语义要反过来。
7. **`rect` 是画布绝对坐标**（例如客厅画布 1800×987），不是相对家具的偏移。
8. **精灵跨格**：切片时若把相邻格的内容带进来，会出现「旁边的精灵侵入本格」。
9. **性能**：不要给压在动画 SVG 上的浮层加 `backdrop-filter`（曾导致渲染进程 OOM）；场景层已加 `contain: paint`。
10. **拼接作用域里漏定义的函数只会在运行时炸，而且会被 `catch {}` 吞掉**：`applyActivity` 调了 `activitySignature()` 但函数体没写进去，`refreshActivity` 的 `catch {}` 把它当网络错误静默吃掉了——结果「有会话在跑」的权重整整失效了几小时，表现是「连续第二次工作她不回书桌」。现在 `test/ui.test.js` 直接调 `applyActivity`，漏定义会立刻测挂。
11. **`_source/` 与 `_archive/` 不进仓库**：原始大图和归档素材在 `.gitignore` 里。
12. **测试里的时间要用本地时间构造**：`new Date('2026-11-02T02:00:00+08:00')` 在 UTC 的 CI 上会变成「傍晚」，night/noon 断言直接翻转。用 `new Date(2026, 10, 2, 2, 0, 0)`（本地 2 点），本地和 CI 都成立。验证命令：`$env:TZ='UTC'; node test/model.test.js`。
13. **CI 说「生成物必须和 src 一致」但本地一致**：多半是工作区里混了 CRLF（`git ls-files --eol` 能看出来）。`build.mjs` / `tools/check.mjs` 现在都会把行尾归一成 LF，正常不会再犯。
14. **切场景是异步的，晚到的响应会把旧房间写回来**：`loadScene()` 现在带 `sceneToken` 守卫，只认最后一次加载；而且**先读完再整体落地**（scene/background/家具/事件一次换），不然会停在「卧室的场景 + 客厅的家具」这种半新半旧状态。回归测试在 `test/model.test.js`（搜「切房间」）。
15. **React 会在扁平列表里复用旧节点**：家具是 `[{key:'bedid:part'}, …]` 的扁平数组，客厅 12 件 → 卧室 10 件时 diff 可能把上一帧的 `living_window` 组留下（数据干净、DOM 脏，表现为「切回卧室后客厅落地窗还在，切页面才消失」）。现在 `<RoomStage>`/`<SceneSvg>` 用 `key = 场景 id + sceneToken` 强制重挂载。排查这类问题用控制台 `__fhDebug()`：`furniture`（数据）和 `drawn`（DOM 里真实渲染的精灵）对不上就说明是残留。
16. **这个环境里 spawn 出来的 GUI 进程起不来**：`explorer.exe <目录>` 退出码 1（本机还见过 0xC0000142），`cmd /c start` 也只是"进程起来了但什么都没发生"。所以「打开目录」不要指望裸 spawn，插件现在的做法是：优先原生通道，拿不到就把绝对路径复制到剪贴板（设置面板每行都有「复制路径」）。
17. **面板切走就卸载了，别指望在旁边偷偷渲染**：`main` 是 keyed slot，同一时间只挂当前面板；所以在会话界面里没有房间 DOM，真实截图无法后台生成。布局类问题（遮挡/越界/缺图）改用 `tools/preview.mjs` 的代理渲染检查，它不需要浏览器，也能进 CI。
18. **SVG 变换矩阵和 PIL 的系数顺序不一样**：SVG `matrix(a,b,c,d,e,f)` 是 `x' = a x + c y + e`，而 PIL `AFFINE` 要的是 `x_in = a x + b y + c`（顺序是 a,b,c,d,e,f 但含义换了位），所以代理渲染里要 `(ia, ic, ie, ib, id_, if_)` 换位传入；另外 `skewY` 的系数在 **b 位**（`y' = tan·x + y`），写成 c 位就变成 skewX、图会被拉成条纹。踩过一次。
19. **改老文件前先确认编码**：`.gitignore` 早期是 GBK，用 `readFileSync(file, 'utf8')` 读进来再写回，会把中文注释变成一堆 `U+FFFD`（`EF BF BD`）——Fork 的 diff 里就是一片乱码。现在全部统一成 UTF-8（LF）。新增/改写脚本一律按 UTF-8 写；要改来源不明的文件，先 `TextDecoder('utf-8', { fatal: true })` 试解码，失败就换 GBK 并整份重写，别“就地修补”。
20. **处理素材只改 alpha，不要重新量化**：清背景时如果顺手 `quantize(colors=96)` 重建调色板，孤立的单色像素会被就近映射——曾经把绿植的叶子刷成紫灰色（`kit-run.png`）。正确做法：`convert('RGBA')` → 把要删的像素设成 `(0,0,0,0)` → `save(optimize=True)`，RGB 一个都不动；写完用脚本比对「非目标像素必须和原图逐字节相同」再收工。
21. **锚点必须跟着 `skew` 一起算**：`resolveAnchor()` 早期只拿 `rect` 算比例点，忽略 `sprite.skew` / `flipX` / `rotate` / `offset`，于是家具一设畸变（比如书桌 `skew: -0.1`），角色就站偏了（表现为「她不在椅面上」）。现在统一走 `anchorPointOnPart()`，和 `spriteTransform()` 的变换一一对应；新增锚点相关代码别再自己拿 rect 乘比例。
22. **带棋盘格底的素材别用「亮度阈值 + 洪水」抠**：望远镜脚架是细白管，亮度跟棋盘格浅格几乎一样，按阈值洪水会把管子掏空、却把三角里**被围住**的棋盘格留下来（正好反了）。可用的两段式：
   ① 高斯模糊 σ≈2 后算梯度当屏障，从边界洪水 → 得到物体轮廓（细管的深色描边能挡住洪水）；
   ② 对「物体内部」再用**局部密度**判棋盘格：11×11 窗口里深格像素数 ≥22 就算棋盘格（白管内部几乎没有深格），删掉。
   最后再清一次 <12px 的孤立小点。验证方式：把结果合成到洋红底上看，镂空处必须是透明、管子必须实心。
23. **客户端插件要用 `ctx.remote` 得两件事都做**：① `package.json` 的 `dsh.client.inject` 里加上提供它的包（`@deepseek-ai/dsh-api-session-controller`，DSH 自己的 `dsh-client-ui-file-actions` 就是这么写的）；② 代码里等它挂载再取。本项目实测：清单注入后 `ctx.inject(['remote'])` 会触发，但拿到的对象里没有 `session`，所以原生打开通道在这个版本上仍然不通——判断依据看控制台 `__fhDebug().remoteProbe`。

---

24. **事件按房间拆成了独立 id**：`play` → `play_bedroom` / `play_living`，公共字段放 `data/maps/_templates/<name>.json`，事件里写 `template` 引用（Host 的 `/api/events` 负责合并）。**代码里绝不能再写 `behaviorId === 'sleep'` 这种判断**，一律 `String(id).startsWith('sleep')`——踩过 6 次（权重、灯光、收工、UI 睡眠态…）。`check.mjs` 现在会扫 `src/*.js` 里写死的旧 id 直接报错。
25. **行为与房间必须一致**：她有 `world.map`（所在房间）和 `behaviorId`（带房间后缀）两个状态。任何“因为她饿了/困了就把她搬到别的房间”的逻辑，搬完必须把行为也换成目标房间那份（`sleep_living` → `sleep_bedroom`），否则锚点按旧房间解析 → 人直接消失。已加三层：`pickBehavior` 只挑当前房间的事件、`syncSleepRoom` 搬完换行为、`syncBehaviorRoom` 每 tick 兜底校正。
26. **目标宿主是多份同名事件时，后加载的会覆盖前一个**：Host 的 `/api/events` 现在会跳过「`<id>_<map>` 后缀和所在目录不一致」的文件并在响应里返回 `skipped`；`check.mjs` 也有同样的目录检查。曾因为 `bedroom/events/idle_living.json` 这类错放副本，让她在客厅却用卧室的 `spot: window` 发呆。
27. **`clampCharacter(character)` 需要同时传 `home`**：它的迁移分支要读 `home.world.map`。只在函数体里引用自由变量 `home` 会直接 ReferenceError，而且**只在老存档走到那条分支时才炸**（表现为整个人不渲染、存档时间不再更新）。这类“函数体引用了调用方没传的变量”只有运行时才暴露，改签名时一定要把 4 个调用点一起改。
28. **局部变量千万别叫 `h`**：整个插件共享作用域，`h` 是创建 SVG 元素的超脚本函数；某个 preset 里写 `const h = rect[3] - ...` 会把它遮蔽，之后所有 `h('g', ...)` 都变成「调用数字」→ 报错 `h is not a function`，面板整个白掉。`node --check` 查不出来，只能靠命名习惯（用 `gh` / `hh`）。
29. **锚点比例允许超出 0~1**：`anchorPointOnPart()` 早期用 `clampNumber(fx, 0, 1)`，导致“想让她站到家具外面一点”永远做不到（参数到 0.99 就顶住）。现在不再夹取，`x: 1.06` / `y: -0.1` 都按字面生效——家具坐标系只是参考系，不是边界。
30. **离线结算（>1 小时）走「区间排程」**：先占睡眠区间（区间里第一段夜间 → 次日 6:30 后）、再占吃饭（+15 分钟），剩下的空档里按 20~45 分钟塞最多 3 条日常活动，**互不重叠**。日志只显示开始时间，但条目里存 `end`（在线切行为时由 `enterBehavior` 回填），排查“行为持续多久/有没有空档”时直接算 `end - at`。离线补的 `meal` / `alarm` 强制写入（绕过节流和去重），否则历史里会“吃了饭却没记录”。
31. **事件可以只写 `furniture` 自动取锚点**：`{ "furniture": "bed" }` 等价于 `anchor: "bed:default"`；显式 `anchor` 优先。`check.mjs` 会校验 `furniture` 必须出现在该场景的 `scene.furniture` 里（曾把 `read_bedroom` 绑到 `bookshelf`，而卧室根本没有这件家具）。
32. **家具部件里引用事件的地方要带房间条件**：鲸鱼玩具的 `visibleWhen: { characterEventNot: ["play"] }` 在事件拆 id 后靠前缀匹配能命中，但她**在别的房间玩**时也会被隐藏。正确写法是 `any: [{ characterEventNot: ["play"] }, { characterEvent: ["play"], room: ["其他房间"] }]`——`partVisible()` 已支持 `when.room`。
33. **夜间亮度由「吸顶灯」决定，不是台灯**：`roomLightOn()` 判断她在睡觉就直接关灯（`id.startsWith('sleep')`），环境光 `--fh-ambient-alpha` 随之变浓。只关 `deskLamp/bedLamp/livingLamp` 是不够的。另外 `syncLights` 睡觉会关灯、**白天醒来不会开灯**（自然光够），只有夜里醒来才恢复；电视在她不看/不在客厅时自动关。
34. **截图默认写到数据目录**：`<dataDir>/shots`（仓库目录在某些环境会被沙箱虚拟化，写了外部看不到）。提示里显示完整路径，另可用 `GET /fishhome/api/shots/<file>` 直接读图。面板里看不到构建号是正常的——`client xxx · host xxx` 只画在截图 PNG 上，另外「设置」底部也有一份。

35. **切不规则素材图集：连通块 → 邻近合并 → 宽块再拆**。一张图里云/石头/姿势尺寸各不相同，按 2×2 或等分格切一定会带进邻居。可复用流程：① alpha 掩码降采样 2 倍做 BFS 连通块（整图逐像素太慢）；② 相距 < 26px 的块合并（云旁的小云团、石头上的草）；③ 合并后宽度 > 320px 的块，在块内部找「整列透明 ≥6px」的缝隙再切开；④ 裁剪时用该连通块的掩码把其它块的像素涂成全透明，再取 bbox——只按 bbox 裁会把斜着摆放的相邻物件一角带进来（表现为场景里出现孤零零的小三角，被子那次就是）。
36. **房间几何参数的来源与联动**：room.cols/rows 决定地板长宽比（12×12 是正方形，观感“太方正”；11×14 更深、14×11 更宽），room.wallHeight 决定墙高（卧室贴图按 280 调，压到 260 会显矮），characterScale 是全局角色缩放（卧室 1、花园 0.6）。**改 cols/rows/wallHeight 必须重新投影全部家具**：家具存的是绝对像素，用 project(fx,fy) 的反函数把每件家具的「底边中心」换算回地板坐标，再用新几何投影回去；否则床会飘、墙会歪。同理，动 characterScale 或换床/沙发贴图后，锚点 position 都要重算。

37. **多季节/多状态素材的对齐方法（花园四季那类）**：三步走，别靠肉眼。① **选基准**：挑“家具位置最贴合”的那张当基准（本项目是冬季积雪版），不要用多张均值或最新生成的那张；② **统一安装**：等比缩放到高 676、居中裁到宽 1200、**底边对齐**，`rect` 统一 `[0, 224, 1200, 676]`（保证 `y+h=900`，地面线不漂）；③ **验收用归一化树顶**：画布 1200×676 下，右树顶 ≈0.161H（几张之间差 ≤1%H 才算同机位）、左树顶 0~0.02H、房屋墙面高 ≈0.75H。检测方法：alpha>150 取每列最上像素，左侧 30% / 右侧 20% 分别求树顶，除以画布高。偏差 >3%H 就别硬塞——先按底边锚点等比缩放补偿，补偿后边缘会裁掉，超过 5% 建议重新出图。另：黑底/白底素材不能直接当透明图，用 8 连通泛洪去底，再迭代清掉与透明区相邻的孤立黑岛，树冠内部被围住的黑块需按区域单独清。
38. **事件 id 改为房间内唯一 + 组合键**：事件的 `id` 不再带房间后缀（`sleep_bedroom` → 各目录下都叫 `sleep`），行为类型由显式 `base` 字段表示，运行时键是 `${room}:${id}`（`behaviorKey()`），取事件统一用 `behaviorByKey(key, room)` / `defaultBehavior(room)`。`BEHAVIOR_BY_ID` 只存组合键（无房间的测试/默认事件保留纯 id 别名）；存档里的 `behaviorId` 也存组合键，`clampCharacter` 负责把老 id（`sleep` / `sleep_bedroom`）迁移过来。事件编辑/写回（`updateEvent` / `saveEvents`）必须按 `event.map` 分房间，否则同名事件会互相覆盖。注意 `kind` 字段已被占用（autonomous / request），表示行为类型要用 `base`。`

39. **旧存档检查/升级工具**：`tools/migrate-save.mjs [state.json] [--check|--dry-run]`。旧格式的判定：① `version < 2`；② `character.behaviorId` 不是组合键 `room:id`（如 `sleep`、`sleep_bedroom`）；③ `cooldowns` 里还有 `_bedroom/_living/_garden` 后缀的键；④ `lastEventId` 带后缀或房间前缀。`--check` 只检查（退出码 2 = 需要升级，0 = 最新），`--dry-run` 打印改动，默认写盘前自动备份为 `state.json.bak-<时间戳>`。升级内容：behaviorId 规范成 `room:id`、cooldown 键去后缀（同名取较晚的时间）、version 写 2。**什么时候跑**：每次改动事件 id / base 字段 / 房间拆分规则，或发布新版给老用户前。运行时 `clampCharacter` 也会迁移 behaviorId，但**不会清理 cooldowns 的旧键**，所以升级历史存档仍要用这个工具。默认存档路径：`$FISHHOME_SAVE` → `<home>/.dsh/fishhome/saves/state.json`。

40. **构建改为 esbuild（阶段 1）**：`build.mjs` 用 esbuild 打包，`src/env.js`、`src/locale.js`、`src/styles.js` 已经是真正的 ESM（`export`），阶段 2 已把 `model.js`、`model-offline.js` 也转成 ESM（入口自动解构导出名，共 5 个 ESM 模块 + 13 个拼接片段）；跨模块可变状态（`swingState`、`runtimeState.offlineSettling`）放在导出对象里，不导出可变 `let`。月相/星座辅助从 scene-parts 移到 model。依赖：`esbuild`（devDependency），Windows 本地需要平台包 `@esbuild/win32-x64`（放在 optionalDependencies）。**本地装依赖**用 DSH 内置 pnpm：`<runtime>\node\bin\node.exe` + `<runtime>\pnpm\bin\pnpm.mjs install --prefer-offline`（PowerShell 里直接 `pnpm` 不在 PATH）。CI 已加 `npm install --no-audit --no-fund` 步骤（Linux 需要 `@esbuild/linux-x64` 由 esbuild 可选依赖自动装）。**在 DSH 沙箱里跑 `node build.mjs` 会因 spawn EPERM 失败**——用会话审批的 danger-full-access，或在普通终端跑。`tools/check.mjs` 的一致性检查改为「按源码算 BUILD_REV 再和 client.js 对比」（不再逐行拼装比对）。阶段 3 已转换 scene-geom / scene-data / store-save / store / store-scene / store-edit / store-view（共 12 个 ESM 模块 + 1 个 runtime 桥）。**模块里用到工厂作用域的 h/t 时，走 `src/runtime.js`（`import { runtime } from './runtime.js'`，用 `runtime.h(...)`、`runtime.t(...)`）**；入口在 factory 顶部 `const h = ...` 后、模块解构后绑定 `runtime.h = h`，旧 index.js 在定义 `t` 后绑 `runtime.t = t`。模块转换时要小心：导出只能加在顶层；嵌套在函数里的 `const` 不能加 `export`；`export let` 被别的模块赋值会报错，跨模块可变状态请用导出对象（例如 swingState / runtimeState）。阶段 4 已转换 scene-art / scene-light / scene-parts / scene-render（共 17 个 ESM 模块）。跨模块的工厂作用域符号走 runtime 桥：除了 h/t 还加了 useState/useEffect 与 CharacterNode（scene-render 用 runtime.CharacterNode，ui.js 末尾赋 runtime.CharacterNode = CharacterNode）。阶段 5 已转换 ui.js 与 index.js：现在 **0 个拼接片段、19 个 ESM 模块**。index.js 导出 `plugin`（原工厂 `return {...}`），构建入口在 factory 末尾 `return plugin`。ui.js 的 `h`/`t` 用模块级包装函数转发 `runtime.h`/`runtime.t`；React 组件/hooks 统一走 `runtime` 桥（入口绑定 React/useState/useEffect/useRef/useMemo/BUILD_REV）。`BUILD_REV` 在 client.js 里被 esbuild 改名成 `BUILD_REV2`，所以 build.mjs 在产物开头写 `// build-rev: xxxxxxxx` 注释，check.mjs 读它比对。

41. **事件 id 整理结果**：去掉 `living/events/sleep.json`、`work.json` 这类 room 指向卧室的跨房间副本——它们和 bedroom 的同名事件在组合键 `bedroom:sleep` / `bedroom:work` 上会互相覆盖；`base` 字段在 id 去后缀后与 id 完全相同，已从全部事件里删除（`behaviorKind()` 会回退为 `id`，再加旧后缀剥离兜底）。现在 30 个事件、房间内唯一、`room` 字段恒等于所在目录，运行时键 `${room}:${id}` 不再有碰撞。以后新增事件：id 在房间内唯一即可，不需要 base；不要把别的房间的事件复制到另一个目录（`/api/events` 会按目录合并，重复 key 后者覆盖前者）。

## 8. 提交前检查清单

**提交粒度**：不要每改一步就 `git commit`。把一组「一个功能 / 一个修复」的改动攒齐、自检和四套测试都通过之后，再提交**一次**；或者干脆把改动留在工作区，交给用户在 Fork 里自己提交。诊断脚本、临时文件、逐轮试错都不要进提交历史。

```
[ ] node build.mjs          生成物已更新
[ ] node tools/check.mjs    自检通过（文案 / 死代码 / 数据引用）
[ ] 四套测试通过
[ ] 没有手改 client.js
[ ] 新增的 PNG 都在 packs/<pack>/ 下，且被某个 json 引用
[ ] 新增的文案中英都有
```

## 9. 参考文档

- [README.md](README.md) —— 面向人类：安装、玩法、功能清单
- [docs/SCHEMA.md](docs/SCHEMA.md) —— 数据规范：场景 / 背景 / 家具 / 事件 / 条件与权重 / z 轴
- [docs/EXTENDING.md](docs/EXTENDING.md) —— 扩展指南：怎么加互动、怎么把占位的花园做完、素材生成流水线
- [docs/STYLE.md](docs/STYLE.md) —— 美术规范：等距比例、光源方向、配色
- [TODO.md](TODO.md) —— 暂定搁置的待办（含回来时从哪下手）
