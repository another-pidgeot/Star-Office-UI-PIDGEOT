import React from 'react'
import { useOfficeStore, Agent } from '../store/officeStore'
import { getNameTagColor, getStateInfo } from '../store/officeStore'

interface AgentPopupProps {
  agent: Agent
  onClose: () => void
}

export function AgentPopup({ agent, onClose }: AgentPopupProps) {
  const stateInfo = getStateInfo(agent.state)
  const dotColor = agent.authStatus === 'approved' ? '#22c55e'
    : agent.authStatus === 'pending' ? '#f59e0b'
    : agent.authStatus === 'rejected' ? '#ef4444'
    : '#64748b'

  return (
    <div className="agent-popup-overlay" onClick={onClose}>
      <div className="agent-popup" onClick={(e) => e.stopPropagation()}>
        <div className="agent-popup-header">
          <span className="agent-popup-name">{agent.name}</span>
          <span className="agent-popup-state">[{stateInfo.name}]</span>
          <button className="agent-popup-close" onClick={onClose}>×</button>
        </div>

        <div className="agent-popup-body">
          <div className="agent-popup-row">
            <span className="agent-popup-label">状态</span>
            <span className="agent-popup-dot" style={{ background: dotColor }} />
            <span>{agent.authStatus}</span>
          </div>
          {agent.detail && (
            <div className="agent-popup-row">
              <span className="agent-popup-label">详情</span>
              <span>{agent.detail}</span>
            </div>
          )}
          {agent.last_completed && (
            <div className="agent-popup-row">
              <span className="agent-popup-label">最近完成</span>
              <span>{agent.last_completed}</span>
            </div>
          )}
          {agent.lastPushAt && (
            <div className="agent-popup-row">
              <span className="agent-popup-label">上次推送</span>
              <span>{new Date(agent.lastPushAt).toLocaleTimeString('zh-CN')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

interface AgentListProps {
  agents: Agent[]
  onSelectAgent: (id: string) => void
}

export function AgentList({ agents, onSelectAgent }: AgentListProps) {
  if (agents.length === 0) return null

  return (
    <div className="agent-list">
      {agents.map((agent) => {
        const dotColor = agent.authStatus === 'approved' ? '#22c55e'
          : agent.authStatus === 'pending' ? '#f59e0b'
          : agent.authStatus === 'rejected' ? '#ef4444'
          : '#64748b'

        return (
          <button
            key={agent.agentId}
            className="agent-list-item"
            onClick={() => onSelectAgent(agent.agentId)}
          >
            <span className="agent-list-dot" style={{ background: dotColor }} />
            <span className="agent-list-name">{agent.name}</span>
            <span className="agent-list-state">{getStateInfo(agent.state).name}</span>
          </button>
        )
      })}
    </div>
  )
}