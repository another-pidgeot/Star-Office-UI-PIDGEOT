import React, { useEffect, useRef, useState } from 'react'
import { useOfficeStore } from './store/officeStore'
import { api } from './api/office'
import { AgentPopup, AgentList } from './components/AgentPopup'
import { getStateInfo } from './store/officeStore'
import './styles/main.css'

export default function App() {
  const { status, agents, openAgentId, setStatus, setAgents, openAgentPopup } = useOfficeStore()
  const [memo, setMemo] = useState<{ date: string; content: string } | null>(null)
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Start polling when component mounts
  useEffect(() => {
    async function poll() {
      try {
        const [s, a] = await Promise.all([api.getStatus(), api.getAgents()])
        setStatus(s as { state: string; detail: string })
        setAgents(a as Parameters<typeof setAgents>[0])
      } catch {
        // silently retry
      }
    }

    poll()
    pollRef.current = setInterval(poll, 2000)
    return () => {
      if (pollRef.current) clearInterval(pollRef.current)
    }
  }, [setStatus, setAgents])

  // Load memo
  useEffect(() => {
    api.getMemo().then((m) => {
      if (m.success && m.memo) setMemo({ date: m.date ?? '', content: m.memo })
    })
  }, [])

  const stateInfo = getStateInfo(status.state)

  const openAgent = agents.find((a) => a.agentId === openAgentId) ?? null

  return (
    <>
      {/* Top Status Bar */}
      <div className="status-bar">
        [{stateInfo.name}] {status.detail || '...'}
      </div>

      {/* Game + Side Panel */}
      <div className="game-wrapper">
        {/* Phaser game container — game.js will mount here */}
        <div id="game-container" />

        {/* Agent side panel */}
        <div className="side-panel">
          <div className="side-panel-title">在线 Agent</div>
          <AgentList agents={agents} onSelectAgent={openAgentPopup} />
        </div>
      </div>

      {/* Memo Panel */}
      <div className="memo-panel">
        <div className="memo-date">{memo?.date}</div>
        <div className="memo-content">
          {memo?.content
            ? memo.content.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)
            : <span className="memo-placeholder">暂无昨日日记</span>}
        </div>
      </div>

      {/* Agent popup */}
      {openAgent && (
        <AgentPopup agent={openAgent} onClose={() => openAgentPopup(null)} />
      )}
    </>
  )
}