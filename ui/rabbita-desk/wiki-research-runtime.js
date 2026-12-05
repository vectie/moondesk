// General-Purpose 6-Stage Research Mind-Clarifier & Adversarial Critic Workbench.
// Designed to clean up a researcher's thinking from raw ideas to bounded conclusions:
// - Every stage has concise, editable fields that drive a live SVG diagram in real time.
// - No fake regex "6/6 PASS" scorecards: shows honest structural completeness (what you've
//   actually articulated vs. what is still blank/untested) and dispatches your structured
//   thinking directly to MoonDesk's AI chat for brutal, adversarial peer-review critique.

const STORAGE_KEY = 'moondesk.research_mind_canvas.v3'

const STAGES = [
  { id: 1, short: '1. 张力', title: 'Stage 1 · 真实张力 (Expected vs. Reality)', prompt: '不要写背景趋势，只写“常识预期”和“反常现实”的尖锐冲突。' },
  { id: 2, short: '2. 边界', title: 'Stage 2 · 边界与排除项 (Scope & Exclusions)', prompt: '好研究靠“砍掉什么”来变锋利：写清核心分析单位和明确不研究什么。' },
  { id: 3, short: '3. 机制', title: 'Stage 3 · 因果机制与对手 (Mechanism & Rivals)', prompt: '画出 X → M → Y 的主路径，并逼自己写下最可能推翻你的竞争性解释。' },
  { id: 4, short: '4. 测量', title: 'Stage 4 · 非同源独立测量 (Non-Tautology)', prompt: '如果 X 和 Y 来自同一张问卷或同一种主观判断，整个研究就是循环论证。' },
  { id: 5, short: '5. 证伪', title: 'Stage 5 · 可证伪性与可行性 (Falsifier & Data)', prompt: '写不出“什么结果会推翻它”的假设，不是科学假设；拿不到数据的设计只是空想。' },
  { id: 6, short: '6. 失效区', title: 'Stage 6 · 有界贡献与失效区 (Where It Fails)', prompt: '诚实标出你的结论在什么条件下成立、在什么条件下一定会失效。' },
]

const EMPTY_CANVAS = {
  viewMode: 'single', // 'single' | 'overview'
  activeStage: 1,
  // Stage 1
  expected: '',
  reality: '',
  gapLabel: '',
  // Stage 2
  coreUnit: '',
  contextBound: '',
  outOfScope: '',
  coreRq: '',
  // Stage 3
  driverX: '',
  mechanismM: '',
  outcomeY: '',
  rival1: '',
  rival2: '',
  // Stage 4
  xSource: '',
  separation: '',
  ySource: '',
  // Stage 5
  claim: '',
  falsifier: '',
  feasibility: '',
  // Stage 6
  holdsWhen: '',
  failsWhen: '',
  overEngWhen: '',
  baselineWhen: '',
}

const EXAMPLE_CANVAS = {
  expected: '增加自动化工具投入，团队产出应线性增长',
  reality: '超过临界规模后，返工与协调成本暴涨，净产出不升反降',
  gapLabel: '非线性协调摩擦',
  coreUnit: '单人/小团队—任务闭环（按周追踪）',
  contextBound: '高复杂度、需要持续交付的知识工作',
  outOfScope: '一次性玩具Demo、大企业科层政治、宏观融资',
  coreRq: '在什么机制条件下，高密度工具投入会从“提效”逆转为“过载”？',
  driverX: '自动化/并发投入密度',
  mechanismM: '结构化规约与闭环验证能力',
  outcomeY: '长期净交付质量与留存',
  rival1: '操盘者既有经验/能力差异（选择偏差）',
  rival2: '底层工具代际升级（外部冲击）',
  xSource: '客观过程日志与事前协议编码 (t₀)',
  separation: '物理数据源隔离 + 滞后 3 个月盲审',
  ySource: '独立外部交付记录、返工率与真实留存 (t₁)',
  claim: '只有在高规约能力下，提高并发密度才提升净产出；否则导致坍塌',
  falsifier: '若低规约组提高并发后仍持续线性提效且无拐点，则核心命题被证伪',
  feasibility: '已有 15 个真实项目周度日志，可在 12 周内补齐独立验收记录',
  holdsWhen: '高耦合复杂任务 × 高规约/验证能力',
  failsWhen: '高耦合复杂任务 × 低规约能力（失控坍塌）',
  overEngWhen: '低耦合简单任务 × 高规约（过度工程化）',
  baselineWhen: '低耦合简单任务 × 低规约（常规脚本即可）',
}

function readCanvas(workspaceId) {
  try {
    const all = JSON.parse(globalThis.localStorage?.getItem(STORAGE_KEY) || '{}')
    return { ...EMPTY_CANVAS, ...(all[workspaceId] || {}) }
  } catch {
    return { ...EMPTY_CANVAS }
  }
}

function writeCanvas(workspaceId, patch) {
  try {
    const all = JSON.parse(globalThis.localStorage?.getItem(STORAGE_KEY) || '{}')
    const next = { ...EMPTY_CANVAS, ...(all[workspaceId] || {}), ...patch }
    all[workspaceId] = next
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(all))
    return next
  } catch {
    return { ...EMPTY_CANVAS, ...patch }
  }
}

function el(tag, className, text = '') {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text) node.textContent = text
  return node
}

function esc(text, fallback = '（待填写）') {
  const s = String(text || '').trim() || fallback
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function clip(text, max = 18, fallback = '待填写') {
  const s = String(text || '').trim()
  if (!s) return fallback
  return s.length > max ? `${s.slice(0, max - 1)}…` : s
}

function stageCompleteness(state) {
  const filled = v => Boolean(String(v || '').trim())
  const map = {
    1: { done: filled(state.expected) && filled(state.reality), missing: [!filled(state.expected) && '常识预期', !filled(state.reality) && '反常现实'].filter(Boolean) },
    2: { done: filled(state.coreUnit) && filled(state.outOfScope), missing: [!filled(state.coreUnit) && '核心分析单位', !filled(state.outOfScope) && '显式排除项'].filter(Boolean) },
    3: { done: filled(state.driverX) && filled(state.mechanismM) && filled(state.outcomeY) && filled(state.rival1), missing: [!filled(state.driverX) && '驱动 X', !filled(state.mechanismM) && '机制 M', !filled(state.outcomeY) && '结果 Y', !filled(state.rival1) && '竞争性解释'].filter(Boolean) },
    4: { done: filled(state.xSource) && filled(state.separation) && filled(state.ySource), missing: [!filled(state.xSource) && 'X 数据源', !filled(state.separation) && '隔离屏障', !filled(state.ySource) && 'Y 数据源'].filter(Boolean) },
    5: { done: filled(state.claim) && filled(state.falsifier) && filled(state.feasibility), missing: [!filled(state.claim) && '核心主张', !filled(state.falsifier) && '显式证伪条件', !filled(state.feasibility) && '数据可行性'].filter(Boolean) },
    6: { done: filled(state.holdsWhen) && filled(state.failsWhen), missing: [!filled(state.holdsWhen) && '有效区间', !filled(state.failsWhen) && '失效边界'].filter(Boolean) },
  }
  const doneCount = Object.values(map).filter(item => item.done).length
  return { map, doneCount }
}

// --- Live SVG Renderers (100% driven by user's own text) ---

function svgStage1(state) {
  const exp = esc(clip(state.expected, 22, '未填：常识/基线预期'))
  const real = esc(clip(state.reality, 22, '未填：反常现实'))
  const gap = esc(clip(state.gapLabel, 14, '核心张力 Δ'))
  const hasBoth = Boolean(state.expected.trim() && state.reality.trim())
  return `
    <svg viewBox="0 0 460 175" style="width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;">
      <line x1="42" y1="145" x2="435" y2="145" stroke="#9E988E" />
      <line x1="42" y1="20" x2="42" y2="145" stroke="#9E988E" />
      <path d="M 48 135 L 405 34" fill="none" stroke="#8C9991" stroke-width="2" stroke-dasharray="5 4" />
      <path d="M 48 135 Q 195 48 270 84 T 405 132" fill="none" stroke="${hasBoth ? '#365A50' : '#C9C2B6'}" stroke-width="2.6" />
      <line x1="355" y1="48" x2="355" y2="122" stroke="#B84A39" stroke-width="2" />
      <circle cx="355" cy="48" r="4" fill="#8C9991" />
      <circle cx="355" cy="122" r="4.5" fill="#365A50" />
      <text x="54" y="34" font-size="10.5" fill="#5D5952">-- 预期：${exp}</text>
      <text x="54" y="50" font-size="10.5" font-weight="600" fill="${hasBoth ? '#365A50' : '#8C867C'}">― 现实：${real}</text>
      <rect x="275" y="74" width="146" height="22" rx="4" fill="#FDECE8" stroke="#B84A39" stroke-width="1" />
      <text x="348" y="89" text-anchor="middle" font-size="10" font-weight="600" fill="#B84A39">${gap}</text>
      <text x="240" y="164" text-anchor="middle" font-size="10" fill="#7A766E">投入 / 规模 / 进程 →</text>
    </svg>
  `
}

function svgStage2(state) {
  const core = esc(clip(state.coreUnit, 18, '核心分析单位？'))
  const ctx = esc(clip(state.contextBound, 24, '情境样本边界？'))
  const out = esc(clip(state.outOfScope, 26, '明确不研究什么（排除项）？'))
  const outOk = Boolean(state.outOfScope.trim())
  return `
    <svg viewBox="0 0 460 180" style="width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;">
      <ellipse cx="230" cy="92" rx="205" ry="78" fill="${outOk ? '#FDECE8' : '#F5F2EB'}" stroke="${outOk ? '#B84A39' : '#C9C2B6'}" stroke-width="1.6" stroke-dasharray="5 4" />
      <text x="230" y="31" text-anchor="middle" font-size="10" font-weight="600" fill="${outOk ? '#B84A39' : '#8C867C'}">排除：${out}</text>
      <ellipse cx="230" cy="100" rx="146" ry="54" fill="#F4F0E7" stroke="#8C9991" stroke-width="1.6" />
      <text x="230" y="64" text-anchor="middle" font-size="10" fill="#42544D">情境：${ctx}</text>
      <ellipse cx="230" cy="110" rx="90" ry="32" fill="#E7F0EC" stroke="#365A50" stroke-width="2" />
      <text x="230" y="114" text-anchor="middle" font-size="11" font-weight="600" fill="#252925">${core}</text>
    </svg>
  `
}

function svgStage3(state) {
  const x = esc(clip(state.driverX, 12, '驱动 X？'))
  const m = esc(clip(state.mechanismM, 12, '机制 M？'))
  const y = esc(clip(state.outcomeY, 12, '结果 Y？'))
  const r1 = esc(clip(state.rival1, 18, '未写竞争性解释！'))
  const r2 = state.rival2.trim() ? esc(clip(state.rival2, 18)) : ''
  const hasRival = Boolean(state.rival1.trim())
  return `
    <svg viewBox="0 0 460 180" style="width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;">
      <defs>
        <marker id="mc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#365A50" />
        </marker>
        <marker id="mc-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#B84A39" />
        </marker>
      </defs>
      <line x1="126" y1="54" x2="174" y2="54" stroke="#365A50" stroke-width="2" marker-end="url(#mc-arr)" />
      <line x1="286" y1="54" x2="334" y2="54" stroke="#365A50" stroke-width="2" marker-end="url(#mc-arr)" />
      <line x1="230" y1="122" x2="352" y2="80" stroke="#B84A39" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#mc-arr-r)" />

      <rect x="16" y="30" width="110" height="48" rx="8" fill="#EFECE4" stroke="#365A50" stroke-width="1.5" />
      <text x="71" y="50" text-anchor="middle" font-size="9.5" fill="#5D5952">驱动 X</text>
      <text x="71" y="66" text-anchor="middle" font-size="10.5" font-weight="600" fill="#252925">${x}</text>

      <rect x="176" y="30" width="110" height="48" rx="8" fill="#E7F0EC" stroke="#365A50" stroke-width="1.8" />
      <text x="231" y="50" text-anchor="middle" font-size="9.5" fill="#365A50">核心机制 M</text>
      <text x="231" y="66" text-anchor="middle" font-size="10.5" font-weight="600" fill="#252925">${m}</text>

      <rect x="336" y="30" width="110" height="48" rx="8" fill="#EFECE4" stroke="#365A50" stroke-width="1.8" />
      <text x="391" y="50" text-anchor="middle" font-size="9.5" fill="#5D5952">结果 Y</text>
      <text x="391" y="66" text-anchor="middle" font-size="10.5" font-weight="600" fill="#252925">${y}</text>

      <rect x="92" y="116" width="210" height="${r2 ? '50' : '38'}" rx="8" fill="${hasRival ? '#FDECE8' : '#FAF7F0'}" stroke="#B84A39" stroke-width="1.5" stroke-dasharray="4 3" />
      <text x="197" y="135" text-anchor="middle" font-size="10" font-weight="600" fill="#B84A39">竞争性解释：${r1}</text>
      ${r2 ? `<text x="197" y="153" text-anchor="middle" font-size="9.5" fill="#7F1D1D">+ ${r2}</text>` : ''}
    </svg>
  `
}

function svgStage4(state) {
  const xs = esc(clip(state.xSource, 16, '未填 X 来源'))
  const sep = esc(clip(state.separation, 16, '未填隔离方式！'))
  const ys = esc(clip(state.ySource, 16, '未填 Y 来源'))
  const sameSourceRisk =
    state.xSource.trim() &&
    state.ySource.trim() &&
    state.xSource.trim().toLowerCase() === state.ySource.trim().toLowerCase()
  const ok = Boolean(state.separation.trim()) && !sameSourceRisk
  return `
    <svg viewBox="0 0 460 150" style="width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;">
      <rect x="14" y="24" width="132" height="100" rx="8" fill="#E7F0EC" stroke="#365A50" stroke-width="1.5" />
      <text x="80" y="50" text-anchor="middle" font-size="10" font-weight="600" fill="#252925">X 测量来源 (t₀)</text>
      <text x="80" y="80" text-anchor="middle" font-size="10" fill="#365A50">${xs}</text>

      <rect x="164" y="30" width="132" height="88" rx="8" fill="${ok ? '#FAF7F0' : '#FDECE8'}" stroke="${ok ? '#365A50' : '#B84A39'}" stroke-width="1.6" stroke-dasharray="4 3" />
      <text x="230" y="58" text-anchor="middle" font-size="10" font-weight="600" fill="${ok ? '#365A50' : '#B84A39'}">${sameSourceRisk ? '⚠ 同源循环风险!' : '物理/时间隔离'}</text>
      <text x="230" y="84" text-anchor="middle" font-size="10" fill="#5D5952">${sep}</text>

      <rect x="314" y="24" width="132" height="100" rx="8" fill="#E7F0EC" stroke="#365A50" stroke-width="1.5" />
      <text x="380" y="50" text-anchor="middle" font-size="10" font-weight="600" fill="#252925">Y 测量来源 (t₁)</text>
      <text x="380" y="80" text-anchor="middle" font-size="10" fill="#365A50">${ys}</text>
    </svg>
  `
}

function svgStage5(state) {
  const claim = esc(clip(state.claim, 28, '核心可检验主张？'))
  const fals = esc(clip(state.falsifier, 28, '什么结果会直接推翻它？'))
  const feas = esc(clip(state.feasibility, 28, '真实数据从哪来、周期多久？'))
  const hasFals = Boolean(state.falsifier.trim())
  return `
    <svg viewBox="0 0 460 156" style="width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;">
      <rect x="16" y="14" width="428" height="36" rx="6" fill="#EFECE4" stroke="#C9C2B6" />
      <text x="28" y="36" font-size="10.5" fill="#252925"><tspan font-weight="600">主张：</tspan>${claim}</text>

      <rect x="16" y="60" width="428" height="36" rx="6" fill="${hasFals ? '#FDECE8' : '#FAF7F0'}" stroke="#B84A39" stroke-dasharray="${hasFals ? '' : '4 3'}" />
      <text x="28" y="82" font-size="10.5" fill="#B84A39"><tspan font-weight="600">证伪条件：</tspan>${fals}</text>

      <rect x="16" y="106" width="428" height="36" rx="6" fill="#E7F0EC" stroke="#365A50" />
      <text x="28" y="128" font-size="10.5" fill="#365A50"><tspan font-weight="600">数据可行性：</tspan>${feas}</text>
    </svg>
  `
}

function svgStage6(state) {
  const holds = esc(clip(state.holdsWhen, 16, '成立区（核心贡献）'))
  const fails = esc(clip(state.failsWhen, 16, '失效区（负向边界）'))
  const over = esc(clip(state.overEngWhen, 16, '边际递减区'))
  const base = esc(clip(state.baselineWhen, 16, '平庸基线区'))
  return `
    <svg viewBox="0 0 460 165" style="width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;">
      <rect x="24" y="16" width="200" height="62" rx="6" fill="#EFECE4" stroke="#C9C2B6" />
      <text x="124" y="42" text-anchor="middle" font-size="9.5" fill="#5D5952">边际溢出 / 过度设计</text>
      <text x="124" y="60" text-anchor="middle" font-size="10.5" font-weight="600" fill="#252925">${over}</text>

      <rect x="236" y="16" width="200" height="62" rx="6" fill="#E7F0EC" stroke="#365A50" stroke-width="1.8" />
      <text x="336" y="42" text-anchor="middle" font-size="9.5" fill="#365A50">✓ 核心成立区 (Sweet Spot)</text>
      <text x="336" y="60" text-anchor="middle" font-size="10.5" font-weight="600" fill="#252925">${holds}</text>

      <rect x="24" y="88" width="200" height="62" rx="6" fill="#F5F2EB" stroke="#C9C2B6" />
      <text x="124" y="114" text-anchor="middle" font-size="9.5" fill="#5D5952">平庸基线区</text>
      <text x="124" y="132" text-anchor="middle" font-size="10.5" font-weight="600" fill="#252925">${base}</text>

      <rect x="236" y="88" width="200" height="62" rx="6" fill="#FDECE8" stroke="#B84A39" stroke-width="1.6" />
      <text x="336" y="114" text-anchor="middle" font-size="9.5" fill="#B84A39">✗ 明确失效区 (Failure Bound)</text>
      <text x="336" y="132" text-anchor="middle" font-size="10.5" font-weight="600" fill="#B84A39">${fails}</text>
    </svg>
  `
}

const STAGE_SVGS = {
  1: svgStage1,
  2: svgStage2,
  3: svgStage3,
  4: svgStage4,
  5: svgStage5,
  6: svgStage6,
}

function buildAdversarialCriticPrompt(state, selectedDoc) {
  return `请作为一位极其严格的博士开题评审委员（不要客气，不要给安慰性好评），独立审查我下面梳理的 6 阶段研究思路${selectedDoc ? `（并对照当前打开的文档 \`${selectedDoc}\`）` : ''}：

1. **Stage 1 · 真实张力**：
   - 常识预期：${state.expected || '（未填）'}
   - 反常现实：${state.reality || '（未填）'}
   - 缺口命名：${state.gapLabel || '（未填）'}
2. **Stage 2 · 边界与排除项**：
   - 核心分析单位：${state.coreUnit || '（未填）'}
   - 情境边界：${state.contextBound || '（未填）'}
   - 显式排除项：${state.outOfScope || '（未填）'}
   - 核心研究问题：${state.coreRq || '（未填）'}
3. **Stage 3 · 因果机制与竞争性解释**：
   - 主路径：${state.driverX || '?'} → ${state.mechanismM || '?'} → ${state.outcomeY || '?'}
   - 竞争性解释：${[state.rival1, state.rival2].filter(Boolean).join('；') || '（未填）'}
4. **Stage 4 · 非同源独立测量**：
   - X 来源：${state.xSource || '（未填）'}
   - 隔离屏障：${state.separation || '（未填）'}
   - Y 来源：${state.ySource || '（未填）'}
5. **Stage 5 · 可证伪性与数据可行性**：
   - 核心主张：${state.claim || '（未填）'}
   - 证伪条件：${state.falsifier || '（未填）'}
   - 数据可行性：${state.feasibility || '（未填）'}
6. **Stage 6 · 适用与失效边界**：
   - 成立区：${state.holdsWhen || '（未填）'}
   - 失效区：${state.failsWhen || '（未填）'}

请直接回答这 5 个致命问题，并给出具体删减/修改建议：
1. 这是真学术张力，还是披着新名词的趋势描述？
2. 范围是不是太贪心（像把 2–3 篇论文硬塞成 1 篇）？最该砍掉哪一块？
3. X 和 Y 之间是否存在隐蔽的循环定义（Tautology）或同源偏差？
4. 哪个竞争性解释最可能一击打穿这个设计？
5. 数据获取在现实中是否真的可行？`
}

function buildCleanMarkdown(state) {
  return `# 研究思路梳理（6-Stage Mind Clarifier）

## 1. 真实张力（Expected vs. Reality）
- **常识预期**：${state.expected || '（待补充）'}
- **反常现实**：${state.reality || '（待补充）'}
- **核心缺口**：${state.gapLabel || '（待补充）'}

## 2. 边界与排除项（Scope & Exclusions）
- **核心分析单位**：${state.coreUnit || '（待补充）'}
- **情境边界**：${state.contextBound || '（待补充）'}
- **明确不研究（排除项）**：${state.outOfScope || '（待补充）'}
- **核心问题（RQ）**：${state.coreRq || '（待补充）'}

## 3. 因果机制与竞争性解释（Mechanism & Rivals）
- **驱动 X**：${state.driverX || '（待补充）'}
- **核心机制 M**：${state.mechanismM || '（待补充）'}
- **结果 Y**：${state.outcomeY || '（待补充）'}
- **竞争性解释**：${[state.rival1, state.rival2].filter(Boolean).join('；') || '（待补充）'}

## 4. 非同源独立测量（Non-Tautology）
- **X 数据源 (t₀)**：${state.xSource || '（待补充）'}
- **隔离屏障**：${state.separation || '（待补充）'}
- **Y 数据源 (t₁)**：${state.ySource || '（待补充）'}

## 5. 可证伪性与数据可行性（Falsifier & Feasibility）
- **核心主张**：${state.claim || '（待补充）'}
- **证伪条件（什么结果会推翻它）**：${state.falsifier || '（待补充）'}
- **数据获取可行性**：${state.feasibility || '（待补充）'}

## 6. 适用与失效边界（Where It Holds vs. Fails）
- **核心成立区**：${state.holdsWhen || '（待补充）'}
- **明确失效区**：${state.failsWhen || '（待补充）'}
- **边际递减区**：${state.overEngWhen || '（待补充）'}
- **平庸基线区**：${state.baselineWhen || '（待补充）'}
`
}

function makeField(label, key, value, placeholder, onChange, multiline = false) {
  const row = el('label', '')
  row.style.cssText = 'display:block;margin-bottom:8px;'
  const cap = el('div', '', label)
  cap.style.cssText = 'font-size:11.5px;font-weight:600;color:#3E423D;margin-bottom:3px;'
  const input = document.createElement(multiline ? 'textarea' : 'input')
  if (!multiline) input.type = 'text'
  else input.rows = 2
  input.name = `research_${key}`
  input.value = value || ''
  input.placeholder = placeholder
  input.style.cssText =
    'width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #D6D0C4;border-radius:6px;background:#FFFDF9;color:#252925;font-size:12px;font-family:inherit;'
  input.addEventListener('input', e => onChange(key, e.target.value))
  row.append(cap, input)
  return row
}

function renderStageFields(stageId, state, onChange) {
  const box = el('div', '')
  box.style.cssText = 'margin-top:10px;'
  if (stageId === 1) {
    box.append(
      makeField('常识/基线预期（大家以为会怎样？）', 'expected', state.expected, '例如：投入越多工具，团队产出应线性上升', onChange),
      makeField('反常现实（实际发生了什么冲突？）', 'reality', state.reality, '例如：超过某规模后返工暴增，净产出反而下滑', onChange),
      makeField('张力命名（一句话概括这个缺口）', 'gapLabel', state.gapLabel, '例如：非线性协调摩擦 Δ', onChange),
    )
  } else if (stageId === 2) {
    box.append(
      makeField('核心分析单位（你到底在研究谁/什么？）', 'coreUnit', state.coreUnit, '例如：单人—任务闭环（按周观测）', onChange),
      makeField('情境边界（在什么行业/条件下？）', 'contextBound', state.contextBound, '例如：高耦合持续交付的知识工作', onChange),
      makeField('显式排除项（明确砍掉、不研究什么？）', 'outOfScope', state.outOfScope, '例如：一次性Demo、多人科层政治、宏观融资', onChange),
      makeField('核心研究问题（一句话 RQ）', 'coreRq', state.coreRq, '例如：什么机制决定了高投入是提效还是坍塌？', onChange),
    )
  } else if (stageId === 3) {
    box.append(
      makeField('核心驱动 X（自变量）', 'driverX', state.driverX, '例如：并发投入密度', onChange),
      makeField('核心机制 M（为什么 X 会导致 Y？）', 'mechanismM', state.mechanismM, '例如：结构化规约与闭环验证能力', onChange),
      makeField('目标结果 Y（因变量）', 'outcomeY', state.outcomeY, '例如：长期净交付质量与留存', onChange),
      makeField('竞争性解释 1（最可能打穿你的替代解释）', 'rival1', state.rival1, '例如：操盘者既有经验/能力差异（选择偏差）', onChange),
      makeField('竞争性解释 2（可选）', 'rival2', state.rival2, '例如：底层工具代际升级', onChange),
    )
  } else if (stageId === 4) {
    box.append(
      makeField('X 的数据源（如何独立测量投入/能力？）', 'xSource', state.xSource, '例如：客观行为日志与事前协议编码 (t₀)', onChange),
      makeField('物理/时间隔离屏障（如何避免循环论证？）', 'separation', state.separation, '例如：独立数据源 + 滞后 3 个月 + 盲审', onChange),
      makeField('Y 的数据源（如何独立测量结果？）', 'ySource', state.ySource, '例如：外部商业交付记录、返工率、客户留存 (t₁)', onChange),
    )
  } else if (stageId === 5) {
    box.append(
      makeField('核心可检验主张（最硬的一句话）', 'claim', state.claim, '例如：仅在高规约组中，高并发才提升净产出', onChange),
      makeField('显式证伪条件（观测到什么结果就承认自己错了？）', 'falsifier', state.falsifier, '例如：若低规约组提高并发后仍无拐点地单调提效，则证伪', onChange, true),
      makeField('数据获取可行性（真实样本从哪来、多久能拿到？）', 'feasibility', state.feasibility, '例如：已有 15 个真实项目日志，12 周内可完成独立验收', onChange, true),
    )
  } else if (stageId === 6) {
    box.append(
      makeField('核心成立区（在什么条件下结论最硬？）', 'holdsWhen', state.holdsWhen, '例如：高耦合复杂任务 × 高规约能力', onChange),
      makeField('明确失效区（在什么条件下结论一定失效/反转？）', 'failsWhen', state.failsWhen, '例如：高耦合复杂任务 × 低规约能力（失控坍塌）', onChange),
      makeField('边际递减区（可选）', 'overEngWhen', state.overEngWhen, '例如：简单任务 × 高规约（过度工程化）', onChange),
      makeField('平庸基线区（可选）', 'baselineWhen', state.baselineWhen, '例如：简单任务 × 低规约（常规脚本即可）', onChange),
    )
  }
  return box
}

export function renderResearchTab(serverState, actions = {}) {
  const workspaceId = serverState?.workspace_id || 'workspace'
  const container = el('div', 'document-tool-content')
  container.dataset.testid = 'research-workbench'

  const draw = () => {
    const state = readCanvas(workspaceId)
    const { map: comp, doneCount } = stageCompleteness(state)
    const update = patch => {
      writeCanvas(workspaceId, patch)
      draw()
    }

    container.replaceChildren()

    // Header + Mode Switch + Real Actions
    const top = el('div', '')
    top.style.cssText = 'margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #E2DDD3;'
    const desc = el('p', '', '用 6 个结构化槽位把混乱想法收束成清晰研究：实时生成结构图，并一键交给 AI 评审委员挑刺。')
    desc.style.cssText = 'margin:0 0 8px;font-size:12px;color:#4F544E;line-height:1.45;'

    const bar = el('div', '')
    bar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;'

    const modeBtn = el('button', state.viewMode === 'overview' ? 'primary-button' : 'secondary-button', state.viewMode === 'overview' ? '返回单步编辑' : '6 阶段全景总览')
    modeBtn.type = 'button'
    modeBtn.dataset.testid = 'research-toggle-overview'
    modeBtn.addEventListener('click', () => update({ viewMode: state.viewMode === 'overview' ? 'single' : 'overview' }))

    const criticBtn = el('button', 'primary-button', '发给 AI 深度挑刺')
    criticBtn.type = 'button'
    criticBtn.dataset.testid = 'research-send-critic'
    const statusLine = el('span', 'status-line', '')
    criticBtn.addEventListener('click', () => {
      const prompt = buildAdversarialCriticPrompt(readCanvas(workspaceId), serverState?.selected_document || '')
      if (typeof actions.sendToChat === 'function') {
        actions.sendToChat(prompt)
        statusLine.textContent = '已发送至左侧 AI 对话进行严格审稿'
      } else {
        navigator.clipboard?.writeText(prompt)
        statusLine.textContent = '已复制审稿提示词'
      }
    })

    const exampleBtn = el('button', 'secondary-button', '填入通用示例')
    exampleBtn.type = 'button'
    exampleBtn.dataset.testid = 'research-load-example'
    exampleBtn.addEventListener('click', () => update({ ...EXAMPLE_CANVAS, activeStage: state.activeStage, viewMode: state.viewMode }))

    const clearBtn = el('button', 'secondary-button', '清空画布')
    clearBtn.type = 'button'
    clearBtn.addEventListener('click', () => update({ ...EMPTY_CANVAS, activeStage: state.activeStage, viewMode: state.viewMode }))

    const exportBtn = el('button', 'secondary-button', '导出 Markdown')
    exportBtn.type = 'button'
    exportBtn.addEventListener('click', () => {
      const md = buildCleanMarkdown(readCanvas(workspaceId))
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${workspaceId}-research-mind.md`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      statusLine.textContent = '已导出结构化 Markdown'
    })

    bar.append(modeBtn, criticBtn, exampleBtn, clearBtn, exportBtn)
    top.append(desc, bar)
    if (statusLine.textContent) top.append(statusLine)
    container.append(top)

    // Honest Completeness Strip (no fake PASS!)
    const strip = el('div', '')
    strip.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:6px;background:#EFECE4;margin-bottom:10px;font-size:11.5px;color:#3E423D;'
    strip.innerHTML = `
      <span>思路梳理进度：<strong>${doneCount} / 6</strong> 个阶段已写清核心要素</span>
      <span style="color:#7A766E;">（仅检查是否写清，好坏请点「发给 AI 深度挑刺」）</span>
    `
    container.append(strip)

    // Overview Mode: All 6 SVGs visible together!
    if (state.viewMode === 'overview') {
      const grid = el('div', '')
      grid.dataset.testid = 'research-overview-grid'
      grid.style.cssText = 'display:grid;grid-template-columns:1fr;gap:12px;'
      for (const s of STAGES) {
        const card = el('div', '')
        card.style.cssText = 'border:1px solid #DFD9CE;border-radius:8px;padding:10px;background:#FFFDF9;'
        const head = el('div', '')
        head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;'
        const t = el('strong', '', s.title)
        t.style.cssText = 'font-size:12.5px;color:#252925;'
        const editBtn = el('button', 'secondary-button', comp[s.id].done ? '已梳理 · 编辑' : `缺：${comp[s.id].missing.join('/')}`)
        editBtn.type = 'button'
        editBtn.style.cssText = 'padding:2px 8px;font-size:11px;'
        editBtn.addEventListener('click', () => update({ viewMode: 'single', activeStage: s.id }))
        head.append(t, editBtn)

        const viz = el('div', '')
        viz.innerHTML = STAGE_SVGS[s.id](state)
        card.append(head, viz)
        grid.append(card)
      }
      container.append(grid)
      return
    }

    // Single-Stage Interactive Mode
    const nav = el('div', '')
    nav.style.cssText = 'display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;'
    for (const s of STAGES) {
      const mark = comp[s.id].done ? ' ●' : ' ○'
      const btn = el('button', state.activeStage === s.id ? 'primary-button' : 'secondary-button', `${s.short}${mark}`)
      btn.type = 'button'
      btn.style.cssText = 'padding:4px 8px;font-size:11.5px;'
      btn.addEventListener('click', () => update({ activeStage: s.id }))
      nav.append(btn)
    }
    container.append(nav)

    const current = STAGES.find(s => s.id === state.activeStage) || STAGES[0]
    const head = el('div', '')
    head.style.cssText = 'margin-bottom:8px;'
    const title = el('h3', '', current.title)
    title.style.cssText = 'margin:0 0 3px;font-size:13.5px;color:#252925;'
    const hint = el('p', '', current.prompt)
    hint.style.cssText = 'margin:0;font-size:11.5px;color:#5D5952;'
    head.append(title, hint)
    container.append(head)

    // Live SVG container (updated in-place on keystroke without losing input focus!)
    const svgHost = el('div', '')
    svgHost.dataset.testid = `research-stage-${current.id}-svg`
    svgHost.innerHTML = STAGE_SVGS[current.id](state)
    container.append(svgHost)

    const onFieldChange = (key, val) => {
      const next = writeCanvas(workspaceId, { [key]: val })
      svgHost.innerHTML = STAGE_SVGS[current.id](next)
      const nextComp = stageCompleteness(next)
      strip.innerHTML = `
        <span>思路梳理进度：<strong>${nextComp.doneCount} / 6</strong> 个阶段已写清核心要素</span>
        <span style="color:#7A766E;">（仅检查是否写清，好坏请点「发给 AI 深度挑刺」）</span>
      `
    }

    container.append(renderStageFields(current.id, state, onFieldChange))
  }

  draw()
  return container
}
