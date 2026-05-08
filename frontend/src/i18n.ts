// i18n - 国际化配置
// 三语支持：zh / en / ja

export type Lang = 'zh' | 'en' | 'ja'

export interface I18nState {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const LANGS: Lang[] = ['zh', 'en', 'ja']

export const i18n: Record<Lang, Record<string, string>> = {
  zh: {
    // States
    idle: '待命',
    writing: '整理文档',
    researching: '搜索信息',
    executing: '执行任务',
    syncing: '同步备份',
    error: '出错了',
    // Bubbles
    idleBubble: '休息一下~',
    writingBubble: '写写写！',
    researchingBubble: '找找找！',
    executingBubble: '干活中...',
    syncingBubble: '同步中...',
    errorBubble: '糟糕！出错了',
    // Controls
    idleBtn: '待命',
    writingBtn: '整理',
    syncingBtn: '同步',
    errorBtn: '报错',
    // Other
    showCoords: '坐标',
    hideCoords: '隐藏',
    guests: '访客',
    loading: '加载中...',
    agentInfo: 'Agent 信息',
    currentTask: '当前任务',
    lastCompleted: '上一个任务',
    soul: '性格描述',
    close: '✕',
  },
  en: {
    idle: 'Idle',
    writing: 'Writing',
    researching: 'Researching',
    executing: 'Executing',
    syncing: 'Syncing',
    error: 'Error',
    idleBubble: 'Taking a break~',
    writingBubble: 'Writing!',
    researchingBubble: 'Searching!',
    executingBubble: 'Working...',
    syncingBubble: 'Syncing...',
    errorBubble: 'Oops! Error',
    idleBtn: 'Idle',
    writingBtn: 'Write',
    syncingBtn: 'Sync',
    errorBtn: 'Error',
    showCoords: 'Coords',
    hideCoords: 'Hide',
    guests: 'Guests',
    loading: 'Loading...',
    agentInfo: 'Agent Info',
    currentTask: 'Current Task',
    lastCompleted: 'Last Completed',
    soul: 'Personality',
    close: '✕',
  },
  ja: {
    idle: '待機',
    writing: '書類作成',
    researching: '検索中',
    executing: '実行中',
    syncing: '同期中',
    error: 'エラー',
    idleBubble: '休憩しよう~',
    writingBubble: '書いてるよ！',
    researchingBubble: '探してる！',
    executingBubble: '工作中...',
    syncingBubble: '同期中...',
    errorBubble: 'エラー出た！',
    idleBtn: '待機',
    writingBtn: '書く',
    syncingBtn: '同期',
    errorBtn: 'エラー',
    showCoords: '座標',
    hideCoords: '隠す',
    guests: 'ゲスト',
    loading: '読み込み中...',
    agentInfo: 'エージェント情報',
    currentTask: '現在のタスク',
    lastCompleted: '前のタスク',
    soul: '性格',
    close: '✕',
  },
}

export function t(key: string, lang: Lang = 'zh'): string {
  return i18n[lang]?.[key] ?? key
}
