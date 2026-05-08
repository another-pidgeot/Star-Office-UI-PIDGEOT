// Zustand 状态管理
import { create } from 'zustand'
import type { AgentState, GuestAgent } from './api'
import { fetchStatus, fetchAgents, fetchSoul } from './api'

interface GameStore {
  // 主 Agent 状态
  agentState: AgentState
  soulContent: string
  loading: boolean

  // 访客列表
  guests: GuestAgent[]

  // 弹窗
  showAgentPopup: boolean

  // 语言
  lang: 'zh' | 'en' | 'ja'
  setLang: (l: 'zh' | 'en' | 'ja') => void

  // 操作
  refreshAgentState: () => Promise<void>
  refreshSoul: () => Promise<void>
  refreshGuests: () => Promise<void>
  openAgentPopup: () => void
  closeAgentPopup: () => void
}

export const useGameStore = create<GameStore>((set, get) => ({
  agentState: { state: 'idle', detail: '', progress: 0, updated_at: '' },
  soulContent: '',
  loading: true,
  guests: [],
  showAgentPopup: false,
  lang: 'zh',

  setLang: (lang) => set({ lang }),

  refreshAgentState: async () => {
    try {
      const s = await fetchStatus()
      set({ agentState: s, loading: false })
    } catch (e) {
      console.error('[store] fetchStatus error', e)
    }
  },

  refreshSoul: async () => {
    try {
      const data = await fetchSoul()
      if (data.ok && data.content) {
        set({ soulContent: data.content })
      }
    } catch (e) {
      console.error('[store] fetchSoul error', e)
    }
  },

  refreshGuests: async () => {
    try {
      const data = await fetchAgents()
      if (data.ok && data.agents) {
        set({ guests: data.agents })
      }
    } catch (e) {
      console.error('[store] fetchAgents error', e)
    }
  },

  openAgentPopup: () => {
    get().refreshSoul()
    set({ showAgentPopup: true })
  },

  closeAgentPopup: () => set({ showAgentPopup: false }),
}))
