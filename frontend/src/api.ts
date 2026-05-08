// API - 后端接口调用
// 所有与后端 /status, /agents, /soul 等交互集中在这里

export interface AgentState {
  state: string
  detail: string
  progress?: number
  updated_at: string
  officeName?: string
  last_completed?: {
    state: string
    detail: string
    completed_at: string
  }
}

export interface GuestAgent {
  agentId: string
  name: string
  state: string
  detail: string
  area: string
  authStatus: string
  updated_at: string
}

const BASE = '/api'

async function get<T>(path: string): Promise<T> {
  const r = await fetch(`${BASE}${path}`)
  if (!r.ok) throw new Error(`${path} → ${r.status} ${r.statusText}`)
  return r.json()
}

async function post<T>(path: string, body: object): Promise<T> {
  const r = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!r.ok) throw new Error(`${path} → ${r.status} ${r.statusText}`)
  return r.json()
}

// 主 Agent 状态
export const fetchStatus = () => get<AgentState>('/status')

export const setState = (state: string, detail?: string) =>
  post<{ status: string; msg?: string }>('/set_state', { state, detail })

// SOUL.md 内容
export const fetchSoul = () =>
  get<{ ok: boolean; content?: string; msg?: string }>('/soul')

// 访客 Agent 列表
export const fetchAgents = () =>
  get<{ ok: boolean; agents?: GuestAgent[] }>('/agents')

// 加入访客
export const joinAgent = (joinKey: string) =>
  post<{ ok: boolean; msg?: string; agent?: GuestAgent }>('/join', { joinKey })

// 批准访客
export const approveAgent = (agentId: string) =>
  post<{ ok: boolean; msg?: string }>('/approve', { agentId })

// 拒绝访客
export const rejectAgent = (agentId: string) =>
  post<{ ok: boolean; msg?: string }>('/reject', { agentId })
