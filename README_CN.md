<img align="right" src="assets/moondesk.svg" width="88" height="88" alt="MoonDesk" />

# MoonDesk

[English](README.md)

> **桌面操作端应用 · 本地单用户 Alpha 版本。** 关于能力真值规则、扩展包托管、已知限制与发布门禁，请先阅读 [产品契约](docs/PRODUCT_CONTRACT.md)。

MoonDesk 是面向 MoonSuite 的人类桌面操作端。它以接近 Finder 与 Codex 的工作台形态，帮助使用者浏览 MoonBook 工作区、查看 MoonFind 编排的工作图、审阅 MoonClaw 产出的制品并管理文件，免去频繁切回终端的操作。

全栈代码保持纯 MoonBit 路线：

- 领域模型、工作区契约、适配器与 Rabbita 界面均用 MoonBit 编写。
- Rabbita 承担桌面 Web 界面渲染。
- 本地 MoonBit 宿主进程响应文件与工作区 API。
- 默认 macOS 应用包由 Lepusa 托管原生 WebView，并以本地回环方式监管 MoonDesk 宿主进程。仓库内不含 Rust、Cargo、`src-tauri` 或 Tauri 运行时代码，`../tauri` 仅作桌面架构参考。

## 职责边界

MoonDesk 专注于桌面导航、工作区视图投影、审阅交互、扩展包托管、本地服务状态展示以及工作图编排界面。其余模块的职责明确独立：

| 模块 | 核心职责 |
| --- | --- |
| MoonBook | 持有持久化 Book 真值、MoonWiki 能力与负责收口审阅结果的 Bookkeeper 角色 |
| MoonFind | 负责发现流程与目标能力图意图，MoonDesk 仅呈现节点供选择与核查 |
| MoonFlow | 负责工作图校验、调度、执行、对账与重启恢复 |
| MoonGate | 负责解析精确能力、权限策略与声明上限 |
| MoonClaw | 唯一的智能体运行时，MoonCode 属于其下的角色配置，并非独立运行时 |
| MoonTown | 负责跨 Book 协调、常驻监控目标与可审阅的跨书综合 |
| MoonLib | 定义 MoonSuite 根目录、产品注册表、产品主目录与 Book 路径契约 |

具体行业工作流不属于 MoonDesk 核心。这类能力应封装为独立产品包，通过类型化操作与自有界面接入。MoonDesk 通过通用接口完成创建、配置、托管、检视与导出，不内置金融、媒体、机器人、空间计算或仿真领域的业务规则。

经过本地校验的 MoonFind 机器人参考图包含 63 个阶段与 43 个精确操作，横跨 11 个领域产品。MoonDesk 不会维护第二份产品清单，而是直接渲染已发布的工作图与兼容的 `moonflow.capability-catalog.v1` 目录。MoonMini 与 MoonStat 不在当前活跃工作图产品之列。对外发布、金融交易与实体机器人指令均需单独授权，不会因画布勾选而自动放行。

## 核心能力

当前本地 Alpha 版本包含纯 MoonBit 宿主与在线 Rabbita 桌面：

- **Desk 虚拟文件系统**：支持跨 Book 检索、收藏、已保存视图、路径标签、近期上下文、Markdown/HTML/JSON/图片预览、原始链接、限定范围的 Finder 定位以及 Inbox 笔记与导入暂存。
- **MoonTown 台账与守护进程**：涵盖请求台账、常驻监控创建、Town 消息、实时进度与审阅摘要、单次 tick 触发、周期日程视图、ICS 日历导出、结果统计以及守护进程与 LaunchAgent 启停控制。
- **MoonWiki / MoonCode 可切换工作台**：MoonWiki 将 MoonBook 持久知识投影为面向人的阅读与编辑视图，MoonCode 则基于 MoonClaw 会话接口支持面向当前 Book 的代码编写与对话。
- **MoonFind 工作图检视与组合**：逐项展示操作标识、输入输出 Schema、权限等级、声明上限、审阅要求、目录状态与健康证据，仅向 MoonFlow 提交依赖闭合的节点集合。清单中出现产品名称本身绝不会生成可执行节点。
- **可复用 PDF Evidence Watch 向导**：7 步向导自动生成 `research-book`，包含来源站点、巡检周期、通知规则、方法页、`pdf-watch`/`pdf-analysis` 技能、Schema、站点占位文件以及 MoonTown 常驻监控注册。
- **便携应用工具导出**：将 Book 携带的生成式小应用打包为 `portable/app-tool/` 目录并附带本地启动脚本，便于脱离 MoonDesk 独立运行。
- **本地表格与 JSON 审阅工具**：支持[参考表关联补全](docs/TABLE_LOOKUP.md)、[多表行合并](docs/TABLE_APPEND.md)、[重复键核查与按主键去重导出](docs/TABLE_DUPLICATES.md)、[筛选结果或分组摘要的 JSON/JSONL 导出](docs/TABLE_RECORD_EXPORT.md)、[宽表转长表](docs/LOCAL_TABLE_RESHAPE.md)，以及针对未保存草稿的[精确指针 JSON 值替换](docs/SOURCE_JSON_REPLACEMENT.md)、[JSON 记录数组排序预览](docs/JSON_ORDERING.md)与[嵌套 JSON 版本比对](docs/SOURCE_JSON_COMPARISON.md)。
- **Lepusa macOS 打包与发布**：内置 Lepusa 运行时与受监管的本地宿主进程，支持生成 DMG、发布清单、更新元数据以及可选的 Apple 签名与公证流程。

完整成熟度评估见 [当前状态](docs/STATUS.md)。面向外部用户的正式分发仍需补齐凭据签名公证、更新托管、洁净机器安装验证以及 24 小时稳定性实测。

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `cmd/` | CLI 入口，包含 `serve`、`desktop`、`bundle`、`release` 与 LaunchAgent 子命令 |
| `core/` | 领域模型、工作区契约、能力目录校验与通用状态逻辑 |
| `host/` | 纯 MoonBit 本地 HTTP 宿主服务与文件 API |
| `adapters/` | 面向 MoonBook、MoonTown、MoonFlow、MoonClaw 等外部服务的适配器 |
| `mooncode/` | MoonCode 工作区会话桥接与代码编辑支持 |
| `packapp/`、`packstudio/` | 产品包发现、同源托管与便携应用导出 |
| `desktop/`、`packaging/` | Lepusa 原生窗口宿主集成与 macOS 应用包构建 |
| `ui/rabbita-desk/` | Rabbita 前端源码、样式与 Vite 构建产物 |
| `schemas/` | 工作图、目录与服务描述文件的 Schema 定义 |
| `scripts/` | 预览发布、验收与辅助脚本 |
| `docs/` | 产品契约、架构设计、UI 规范与各子功能测试计划 |

## 快速开始

构建 Rabbita 前端界面：

```sh
npm --prefix ui/rabbita-desk run build
```

针对指定 MoonTown 工作区启动本地服务：

```sh
moon run cmd/main -- serve <workspace-root> --ui ui/rabbita-desk/dist --port 4199
```

浏览器开发模式默认访问地址：

```text
http://127.0.0.1:4199/
```

以桌面窗口模式启动：

```sh
moon run cmd/main -- desktop <workspace-root> --ui ui/rabbita-desk/dist --port 4199
```

### 在 Code 模式编译 LaTeX

在 macOS 上构建同级目录 `../moonstem` 下的 MoonStem 项目，并在启动 MoonDesk 前将 `MOONSTEM_BIN` 指向其可执行文件。MoonDesk 也会自动查找 `~/.local/bin/moonstem`。如需 Tectonic 引擎，请先安装或将 `MOONSTEM_TECTONIC` 设为绝对路径。需要搭配 macOS TeX Live 使用 XeLaTeX 以及 Biber 或 BibTeX 时，可配置 `MOONSTEM_TEXLIVE_ROOT`。

在 Code 视图打开当前 Book 的主 `.tex` 文件，保存修改后点击 **Build PDF** 即可预览并下载编译结果。编译出错且带有行号时，错误列表会显示在编辑器旁并直接跳转到对应源文件。

### LaunchAgent 与 macOS 应用打包

生成登录自启用的 LaunchAgent 模板：

```sh
moon run cmd/main -- launch-agent <workspace-root> --out dist/app.vectie.moondesk.plist --port 4199
```

安装、查询或卸载 LaunchAgent：

```sh
moon run cmd/main -- install-agent <workspace-root> --service town
moon run cmd/main -- agent-status --service town
moon run cmd/main -- uninstall-agent --service town
```

构建自包含的 Lepusa 原生 macOS 应用包：

```sh
moon run cmd/main -- bundle <workspace-root> --ui ui/rabbita-desk/dist --out dist --port 4199 --version 0.1.0 --channel local
```

生成发布产物与更新元数据（配置 Apple Keychain 凭据后可同时提交公证）：

```sh
moon run cmd/main -- release <workspace-root> --ui ui/rabbita-desk/dist --out dist --port 4199 --notary-profile <profile>
```

构建全新的未签名预览包（含便携清单、发布说明、排序校验和与只读验证）：

```sh
sh scripts/preview_release.sh \
  --version 0.1.0-preview.4 \
  --notes docs/releases/0.1.0-preview.4.md \
  --out /absolute/fresh/path/moondesk-0.1.0-preview.4
```

版本策略、产物契约与校验退出码详见 [发布流程](docs/RELEASE_PROCESS.md)。

## 可选外部服务配置

MoonDesk 无需同级源码仓库即可浏览与编辑工作区。启停或触发 MoonTown 守护进程属于可选项，需要在 `.moonsuite/products/moontown/service.json` 放置显式服务描述文件：

```json
{
  "kind": "moondesk-town-service.v1",
  "cwd": "/absolute/path/to/moontown-runtime",
  "daemon": {
    "command": "/usr/local/bin/moontown",
    "args": ["daemon", "run"]
  },
  "tick": {
    "command": "/usr/local/bin/moontown",
    "args": ["daemon", "tick"]
  }
}
```

缺少该文件时，守护进程启动、单次 tick 与 Town LaunchAgent 创建都会返回 `not-configured`，不会将工作区误判为 MoonTown 源码树。

MoonCode 同样可通过 `.moonsuite/products/moonclaw/service.json` 或环境变量 `MOONCLAW_ROOT` 启动 MoonClaw：

```json
{
  "kind": "moondesk-moonclaw-service.v1",
  "cwd": "/absolute/path/to/moonclaw-runtime",
  "daemon": {
    "command": "/usr/local/bin/moonclaw",
    "args": ["daemon", "--port", "0"]
  }
}
```

未配置该文件与环境变量时，MoonDesk 仍能读取运行中 MoonClaw 的 daemon-info 文件并显示状态，但不会主动扫描、编译或拉起同级目录或用户主目录下的 MoonClaw 源码。

## 验证命令

```sh
moon check
moon test
moon info
moon fmt
(cd ui/rabbita-desk && moon check --target js)
npm --prefix ui/rabbita-desk run build
```

## 相关文档

- [产品契约](docs/PRODUCT_CONTRACT.md)
- [文档导航](docs/README.md)
- [产品规划](docs/PLAN.md)
- [系统架构](docs/ARCHITECTURE.md)
- [界面设计](docs/UI_DESIGN.md)
- [MoonCode 工作区](docs/MOONCODE.md)
- [复用映射](docs/REUSE_MAP.md)
- [路线图](docs/ROADMAP.md)
- [当前状态](docs/STATUS.md)
- [发布流程](docs/RELEASE_PROCESS.md)
