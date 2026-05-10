import Phaser from 'phaser'
import { LAYOUT } from '../data/layout'
import {
  STATES,
  BUBBLE_TEXTS,
  AGENT_COLORS,
  NAME_TAG_COLORS,
  AREA_POSITIONS,
  FETCH_INTERVAL,
  BUBBLE_INTERVAL,
  CAT_BUBBLE_INTERVAL,
  TYPEWRITER_DELAY,
  AGENTS_FETCH_INTERVAL,
} from '../data/constants'

let gameInstance: Phaser.Game | null = null

function checkWebPSupport(): Promise<boolean> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    if (canvas.getContext && canvas.getContext('2d')) {
      resolve(canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0)
    } else {
      resolve(false)
    }
  })
}

function getExt(pngFile: string, forcePng: boolean, supportsWebP: boolean): string {
  if (pngFile === 'star-working-spritesheet.png') return '.png'
  if (forcePng) return '.png'
  return supportsWebP ? '.webp' : '.png'
}

export function createGame(parent: string): Phaser.Game {
  if (gameInstance) return gameInstance

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: LAYOUT.game.width,
    height: LAYOUT.game.height,
    parent,
    pixelArt: true,
    physics: {
      default: 'arcade',
      arcade: { gravity: { x: 0, y: 0 }, debug: false },
    },
    scene: { preload: () => {}, create: () => {}, update: () => {} },
    // @ts-ignore - incomplete scene stubs for bridge layer
  }

  gameInstance = new Phaser.Game(config)
  return gameInstance
}

export function destroyGame() {
  if (gameInstance) {
    gameInstance.destroy(true)
    gameInstance = null
  }
}

export function getGame(): Phaser.Game | null {
  return gameInstance
}