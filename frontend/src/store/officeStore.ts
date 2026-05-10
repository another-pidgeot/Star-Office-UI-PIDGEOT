import { create } from 'zustand'
import { LAYOUT } from '../data/layout'
import { STATES, AGENT_COLORS, NAME_TAG_COLORS, AREA_POSITIONS } from '../data/constants'

// === Server-fetched types ===

export interface Agent {
  agentId: string
  name: string
  isMain: boolean
  state: string
  detail: string
  area: string
  authStatus: string
  updated_at: string
  last_completed?: string
  lastPushAt?: string
}

export interface GameStatus {
  state: string
  detail: string
}

// === Store ===

interface OfficeStore {
  // Server state
  status: GameStatus
  agents: Agent[]

  // UI state
  openAgentId: string | null

  // Phaser bridge
  currentState: string
  pendingState: string | null

  // Actions
  setStatus: (s: GameStatus) => void
  setAgents: (agents: Agent[]) => void
  openAgentPopup: (id: string | null) => void
  setCurrentState: (s: string) => void
  setPendingState: (s: string | null) => void
  normalizeState: (s: string) => string
}

export const useOfficeStore = create<OfficeStore>((set, get) => {
  // === Bridge: talk to vanilla game.js ===
  // game.js pushes data into window.ReactBridge; React polls here
  let cachedStatus = ''
  let cachedAgents = ''

  setInterval(() => {
    const raw = (window as Window & { ReactBridge?: { status: GameStatus; agents: Agent[] } | null }).ReactBridge
    if (!raw) return
    const s = JSON.stringify(raw.status)
    const a = JSON.stringify(raw.agents)
    if (s !== cachedStatus || a !== cachedAgents) {
      cachedStatus = s
      cachedAgents = a
      set({ status: raw.status, agents: raw.agents })
    }
    ;(window as Window & { ReactBridge?: unknown }).ReactBridge = null
  }, 500)

  return {
    status: { state: 'idle', detail: '' },
    agents: [],
    openAgentId: null,
    currentState: 'idle',
    pendingState: null,

    setStatus: (s) => set({ status: s }),
    setAgents: (agents) => set({ agents }),
    openAgentPopup: (id) => set({ openAgentId: id }),

    setCurrentState: (s) => set({ currentState: s }),
    setPendingState: (s) => set({ pendingState: s }),

    normalizeState: (s) => {
      if (!s) return 'idle'
      if (s === 'working') return 'writing'
      if (s === 'run' || s === 'running') return 'executing'
      if (s === 'sync') return 'syncing'
      if (s === 'research') return 'researching'
      return s
    },
  }
})

// === Utility helpers (pure, no side effects) ===

export function getStateInfo(stateKey: string) {
  return STATES[stateKey as keyof typeof STATES] ?? STATES.idle
}

export function getAreaPosition(area: string, slotIndex: number) {
  const positions = AREA_POSITIONS[area as keyof typeof AREA_POSITIONS] ?? AREA_POSITIONS.breakroom
  return positions[slotIndex % positions.length]
}

export function getAgentColor(agentId: string): number {
  return AGENT_COLORS[agentId] ?? AGENT_COLORS.default
}

export function getNameTagColor(authStatus: string): number {
  return NAME_TAG_COLORS[authStatus as keyof typeof NAME_TAG_COLORS] ?? NAME_TAG_COLORS.default
}

export function agentAreaSlots(agents: Agent[]) {
  const slots: Record<string, number> = { breakroom: 0, writing: 0, error: 0 }
  return agents.map((a) => {
    const area = a.area || 'breakroom'
    const idx = slots[area] ?? 0
    slots[area] = (slots[area] ?? 0) + 1
    return idx
  })
}