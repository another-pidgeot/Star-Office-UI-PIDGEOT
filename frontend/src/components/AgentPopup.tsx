import { useGameStore } from '../store'
import { t } from '../i18n'

export default function AgentPopup() {
  const { showAgentPopup, closeAgentPopup, agentState, soulContent, lang } =
    useGameStore()

  if (!showAgentPopup) return null

  return (
    <div className="agent-popup-overlay" onClick={closeAgentPopup}>
      <div className="agent-popup" onClick={(e) => e.stopPropagation()}>
        <div className="agent-popup-header">
          <h2>{t('agentInfo', lang)}</h2>
          <button className="agent-popup-close" onClick={closeAgentPopup}>
            {t('close', lang)}
          </button>
        </div>

        {/* 当前状态 */}
        <div className="agent-popup-section">
          <h3>{t('currentTask', lang)}</h3>
          <span className="agent-popup-current-state">
            {t(agentState.state, lang) || agentState.state}
          </span>
          <p className="agent-popup-current-detail">
            {agentState.detail || '—'}
          </p>
        </div>

        {/* 上一个完成任务 */}
        {agentState.last_completed && (
          <div className="agent-popup-section">
            <h3>{t('lastCompleted', lang)}</h3>
            <p className="agent-popup-last">
              [{t(agentState.last_completed.state, lang) || agentState.last_completed.state}]{' '}
              {agentState.last_completed.detail}
            </p>
          </div>
        )}

        {/* SOUL.md */}
        <div className="agent-popup-section">
          <h3>{t('soul', lang)}</h3>
          <pre>{soulContent || '加载中...'}</pre>
        </div>
      </div>
    </div>
  )
}
