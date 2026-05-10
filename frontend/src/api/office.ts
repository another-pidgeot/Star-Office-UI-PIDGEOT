// API layer - talks to Flask backend at /api/* (proxied by Vite)
import type { Agent, GameStatus } from '../store/officeStore'

const BASE = '/api'

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json() as Promise<T>
}

async function post(path: string, body: object): Promise<void> {
  await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

export const api = {
  /** GET /api/status → { state, detail } */
  getStatus: () => get<GameStatus>('/status'),

  /** GET /api/agents → Agent[] */
  getAgents: () => get<Agent[]>('/agents'),

  /** POST /api/set_state { state, detail } */
  setState: (state: string, detail?: string) =>
    post('/set_state', { state, detail }),

  /** GET /api/yesterday-memo → { success, date, memo } */
  getMemo: () => get<{ success: boolean; date?: string; memo?: string }>('/yesterday-memo'),

  /** GET /api/soul → { ... } */
  getSoul: () => get<Record<string, unknown>>('/soul'),
}