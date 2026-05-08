import Phaser from 'phaser'
import { OfficeScene } from './OfficeScene'

export const GAME_WIDTH = 1280
export const GAME_HEIGHT = 720

export const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: undefined, // 用 ref 挂载，不依赖 DOM id
  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: { gravity: { y: 0 }, debug: false },
  },
  scene: OfficeScene,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
}
