// Constants extracted from the original game.js + layout.js

export const STATES = {
  idle: { name: '待命', area: 'breakroom' },
  writing: { name: '整理文档', area: 'writing' },
  researching: { name: '搜索信息', area: 'researching' },
  executing: { name: '执行任务', area: 'writing' },
  syncing: { name: '同步备份', area: 'writing' },
  error: { name: '出错了', area: 'error' },
} as const

export type StateKey = keyof typeof STATES

export const BUBBLE_TEXTS: Record<string, string[]> = {
  idle: ['待命中：耳朵竖起来了', '我在这儿，随时可以开工', '先把桌面收拾干净再说', '呼——给大脑放个风'],
  writing: ['进入专注模式：勿扰', '先把关键路径跑通', '我来把复杂变简单', '把 bug 关进笼子里'],
  researching: ['我在挖证据链', '让我把信息熬成结论', '找到了：关键在这里', '先把变量控制住'],
  executing: ['执行中：不要眨眼', '把任务切成小块逐个击破', '开始跑 pipeline'],
  syncing: ['同步中：把今天锁进云里', '备份不是仪式，是安全感', '写入中…别断电'],
  error: ['警报响了：先别慌', '我闻到 bug 的味道了', '先复现，再谈修复'],
  cat: ['喵~', '咕噜咕噜…', '尾巴摇一摇', '晒太阳最开心', '有人来看我啦'],
}

export const AGENT_COLORS: Record<string, number> = {
  star: 0xffd700,
  npc1: 0x00aaff,
  agent_nika: 0xff69b4,
  default: 0x94a3b8,
}

export const NAME_TAG_COLORS: Record<string, number> = {
  approved: 0x22c55e,
  pending: 0xf59e0b,
  rejected: 0xef4444,
  offline: 0x64748b,
  default: 0x1f2937,
}

// Agent area slot positions (for multi-agent spacing)
export const AREA_POSITIONS = {
  breakroom: [
    { x: 620, y: 180 }, { x: 560, y: 220 }, { x: 680, y: 210 },
    { x: 540, y: 170 }, { x: 700, y: 240 }, { x: 600, y: 250 },
    { x: 650, y: 160 }, { x: 580, y: 200 },
  ],
  writing: [
    { x: 760, y: 320 }, { x: 830, y: 280 }, { x: 690, y: 350 },
    { x: 770, y: 260 }, { x: 850, y: 340 }, { x: 720, y: 300 },
    { x: 800, y: 370 }, { x: 750, y: 240 },
  ],
  error: [
    { x: 180, y: 260 }, { x: 120, y: 220 }, { x: 240, y: 230 },
    { x: 160, y: 200 }, { x: 220, y: 270 }, { x: 140, y: 250 },
    { x: 200, y: 210 }, { x: 260, y: 260 },
  ],
} as const

export const FETCH_INTERVAL = 2000
export const BLINK_INTERVAL = 2500
export const BUBBLE_INTERVAL = 8000
export const CAT_BUBBLE_INTERVAL = 18000
export const TYPEWRITER_DELAY = 50
export const AGENTS_FETCH_INTERVAL = 2500