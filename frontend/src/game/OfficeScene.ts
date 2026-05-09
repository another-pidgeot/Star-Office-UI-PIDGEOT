import Phaser from 'phaser'
import { GAME_WIDTH, GAME_HEIGHT } from './PhaserConfig'

// WebP 检测（使用有效的小型 base64 WebP 图片）
function checkWebPSupport(): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => { resolve(true) }
    img.onerror = () => { resolve(false) }
    img.src = 'data:image/webp;base64,UklGRlYAAABXRUJQVlA4WAoAAAAQAAAAAAAAJQPucLD+AAFBAEGAgAAAAD+/Of///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
  })
}

// 扩展名选择（优先 WebP）
function getExt(base: string, ext: 'png' | 'webp' = 'webp'): string {
  if (ext === 'webp' || ext === 'png') {
    return '.' + ext
  }
  return '.png'
}

export class OfficeScene extends Phaser.Scene {
  starSprite!: Phaser.GameObjects.Sprite
  bubbleText!: Phaser.GameObjects.Text

  private pollTimer!: Phaser.Time.TimerEvent
  private guestTimer!: Phaser.Time.TimerEvent
  private currentState = 'idle'
  private supportsWebP = false

  constructor() {
    super({ key: 'OfficeScene' })
  }

  async preload() {
    this.supportsWebP = await checkWebPSupport()

    const ext = this.supportsWebP ? '.webp' : '.png'

    // 背景
    this.load.image('office_bg', `/static/office_bg_small${ext}?v=${Date.now()}`)

    // 主角待机 / 研究中
    this.load.spritesheet('star_idle', `/static/star-idle-spritesheet${getExt('star-idle-spritesheet.png', 'png')}`, {
      frameWidth: 128, frameHeight: 128,
    })
    this.load.spritesheet('star_researching', `/static/star-researching-spritesheet${getExt('star-researching-spritesheet.png', 'png')}`, {
      frameWidth: 128, frameHeight: 105,
    })

    // 家具
    this.load.image('sofa_idle', `/static/sofa-idle${getExt('sofa-idle.png', 'png')}`)
    this.load.spritesheet('sofa_busy', `/static/sofa-busy-spritesheet${getExt('sofa-busy-spritesheet.png', 'png')}`, {
      frameWidth: 256, frameHeight: 256,
    })
    this.load.spritesheet('plants', `/static/plants-spritesheet${getExt('plants-spritesheet.png', 'png')}`, {
      frameWidth: 160, frameHeight: 160,
    })
    this.load.spritesheet('posters', `/static/posters-spritesheet${getExt('posters-spritesheet.png', 'png')}`, {
      frameWidth: 160, frameHeight: 160,
    })
    this.load.spritesheet('coffee_machine', `/static/coffee-machine-spritesheet${getExt('coffee-machine-spritesheet.png', 'png')}`, {
      frameWidth: 230, frameHeight: 230,
    })
    this.load.spritesheet('serverroom', `/static/serverroom-spritesheet${getExt('serverroom-spritesheet.png', 'png')}`, {
      frameWidth: 180, frameHeight: 251,
    })
    this.load.spritesheet('error_bug', `/static/error-bug-spritesheet-grid${ext}`, {
      frameWidth: 180, frameHeight: 180,
    })
    this.load.spritesheet('cats', `/static/cats-spritesheet${ext}`, {
      frameWidth: 160, frameHeight: 160,
    })
    this.load.image('desk', `/static/desk${getExt('desk.png', 'png')}`)
    this.load.spritesheet('star_working', `/static/star-working-spritesheet-grid${ext}`, {
      frameWidth: 230, frameHeight: 144,
    })
    this.load.spritesheet('sync_anim', `/static/sync-animation-spritesheet-grid${ext}`, {
      frameWidth: 256, frameHeight: 256,
    })
    this.load.image('memo_bg', `/static/memo-bg${ext}`)
    this.load.image('desk_v2', '/static/desk-v2.png')
    this.load.spritesheet('flowers', `/static/flowers-spritesheet${ext}`, {
      frameWidth: 65, frameHeight: 65,
    })
  }

  create() {
    this.cameras.main.setBackgroundColor('#f5f0e8')

    // 背景
    this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'office_bg')

    // 沙发动画
    this.anims.create({
      key: 'sofa_busy',
      frames: this.anims.generateFrameNumbers('sofa_busy', { start: 0, end: 47 }),
      frameRate: 12,
      repeat: -1,
    })
    const sofa = this.add.sprite(200, 350, 'sofa_busy')
    sofa.play('sofa_busy')

    // Star 角色
    this.starSprite = this.add.sprite(720, 300, 'star_idle')
    this.starSprite.setDisplaySize(200, 200)
    this.starSprite.setInteractive()
    this.starSprite.on('pointerdown', () => {
      import('../store').then(({ useGameStore }) => {
        useGameStore.getState().openAgentPopup()
      })
    })

    // 气泡
    this.bubbleText = this.add.text(0, 0, '', {
      fontSize: '14px',
      color: '#5c3d1e',
      backgroundColor: 'rgba(255,251,235,0.9)',
      padding: { x: 8, y: 4 },
    })
    this.bubbleText.setDepth(100)

    // Star 待机动画
    this.anims.create({
      key: 'star_idle',
      frames: this.anims.generateFrameNumbers('star_idle', { start: 0, end: 29 }),
      frameRate: 12,
      repeat: -1,
    })
    this.starSprite.play('star_idle')

    // 轮询
    this.pollTimer = this.time.addEvent({
      delay: 3000,
      callback: this.pollAgentState,
      callbackScope: this,
      loop: true,
    })
    this.guestTimer = this.time.addEvent({
      delay: 5000,
      callback: this.pollGuests,
      callbackScope: this,
      loop: true,
    })

    this.pollAgentState()
  }

  private pollAgentState() {
    fetch('/api/status')
      .then((r) => r.json())
      .then((data) => {
        if (this.starSprite && this.tweens) {
          this.applyState(data.state || 'idle', data.detail || '')
        }
      })
      .catch(() => {})
  }

  private pollGuests() {
    // TODO
  }

  private applyState(state: string, detail: string) {
    if (state === this.currentState && !detail) return
    this.currentState = state

    if (!this.starSprite || !this.tweens) return

    // 区域映射
    const areas: Record<string, { x: number; y: number }> = {
      breakroom: { x: 200, y: 380 },
      writing: { x: 720, y: 300 },
      researching: { x: 200, y: 300 },
      error: { x: 720, y: 380 },
    }
    const area = areas[state] ?? areas.writing!

    this.tweens.add({
      targets: this.starSprite,
      x: area.x,
      y: area.y,
      duration: 800,
      ease: 'Sine.easeInOut',
    })

    // 动画 key 映射（state → spritesheet key）
    const animKeyMap: Record<string, string> = {
      idle: 'star_idle',
      writing: 'star_working',
      researching: 'star_researching',
      executing: 'star_working',
      syncing: 'sync_anim',
      error: 'error_bug',
    }
    const animKey = animKeyMap[state] ?? 'star_idle'
    this.starSprite.play(animKey, true)
  }

  update() {
    if (this.starSprite && this.bubbleText) {
      this.bubbleText.setPosition(
        this.starSprite.x - this.bubbleText.displayWidth / 2,
        this.starSprite.y - 140,
      )
    }
  }
}
