import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { useGameStore } from '../store'

// 全局 Phaser 实例
let game: Phaser.Game | null = null

export default function PhaserGame() {
  const elRef = useRef<HTMLDivElement>(null)
  const { refreshAgentState, refreshGuests, agentState } = useGameStore()

  useEffect(() => {
    if (!elRef.current || game) return

    // 动态导入配置，触发 Phaser 初始化
    import('./PhaserConfig').then(({ config }) => {
      game = new Phaser.Game(config)

      // 加载完成后首次拉取
      game.events.once('ready', () => {
        refreshAgentState()
        refreshGuests()
      })
    })

    return () => {
      if (game) {
        game.destroy(true)
        game = null
      }
    }
  }, [])

  return (
    <div
      ref={elRef}
      style={{ width: '100%', height: '100%', imageRendering: 'pixelated' }}
    />
  )
}

// 对外暴露获取 game 实例（供其他组件调用）
export function getPhaserGame(): Phaser.Game | null {
  return game
}
