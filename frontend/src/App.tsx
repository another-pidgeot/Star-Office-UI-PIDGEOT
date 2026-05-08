import { useEffect } from 'react'
import PhaserGame from './game/PhaserGame'
import AgentPopup from './components/AgentPopup'
import { useGameStore } from './store'

export default function App() {
  const { refreshAgentState, refreshGuests } = useGameStore()

  useEffect(() => {
    // 初始化轮询
    refreshAgentState()
    refreshGuests()
    const id = setInterval(() => {
      refreshAgentState()
      refreshGuests()
    }, 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="app-root">
      <PhaserGame />
      <AgentPopup />
    </div>
  )
}
