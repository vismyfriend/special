// src/components/SpecialAirPlane/templates/AirplaneTemplate.js
import { BaseTemplate } from './BaseTemplate'

const LANES = 5

export class AirplaneTemplate extends BaseTemplate {
  static id = 'airplane'
  static name = 'Самолёт'
  static icon = '✈️'

  constructor(opts) {
    super(opts)
    this.starOffset = 0
    this.cloudOffset = 0
  }

  getPlayerStart() { return { x: 100, y: this.h / 2 } }
  getPlayerBounds() {
    return {
      minX: 70, maxX: 130,
      minY: 80, maxY: this.h - 80,
    }
  }
  getHitRadius() { return 45 }

  update(dt, speed) {
    this.starOffset  = (this.starOffset  + 200 * (speed / 5) * dt) % 200
    this.cloudOffset = (this.cloudOffset + 60  * (speed / 5) * dt) % 400
  }

  drawBackground(ctx, t) {
    const { w, h } = this

    // ─── Небо ───
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#0b1224')
    g.addColorStop(0.5, '#1e3a8a')
    g.addColorStop(1, '#0b1224')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)

    // ─── Далёкие облака (медленно едут справа налево) ───
    ctx.fillStyle = 'rgba(255,255,255,0.06)'
    for (let i = 0; i < 6; i++) {
      const cx = ((i * 240 - this.cloudOffset + w * 2) % (w + 400)) - 200
      const cy = (i * 137) % h
      ctx.beginPath()
      ctx.ellipse(cx, cy, 80, 30, 0, 0, Math.PI * 2)
      ctx.fill()
    }

    // ─── Звёзды ───
    for (let i = 0; i < 100; i++) {
      const x = ((i * 137.5 - this.starOffset + w * 4) % (w + 100)) - 50
      const y = (i * 73.3) % h
      const alpha = 0.2 + (i % 5) * 0.15
      ctx.fillStyle = `rgba(255,255,255,${alpha})`
      ctx.fillRect(x, y, 2, 2)
    }
  }

  drawPlayer(ctx, p, t) {
    // Самолёт вид сбоку, летит вправо (но двигается по Y)
    const flame = 8 + Math.sin(t * 20) * 4

    // Сопло (огонь) слева
    ctx.fillStyle = 'rgba(255,140,0,0.7)'
    ctx.beginPath()
    ctx.ellipse(-38, 0, flame, flame * 0.5, 0, 0, Math.PI * 2)
    ctx.fill()

    // Крыло
    ctx.fillStyle = '#dc2626'
    ctx.beginPath()
    ctx.moveTo(-5, -4)
    ctx.lineTo(10, 18)
    ctx.lineTo(-10, 18)
    ctx.closePath()
    ctx.fill()

    // Корпус
    ctx.fillStyle = '#fbbf24'
    ctx.beginPath()
    ctx.moveTo(35, 0)
    ctx.quadraticCurveTo(20, -12, -30, -10)
    ctx.quadraticCurveTo(-38, 0, -30, 10)
    ctx.quadraticCurveTo(20, 12, 35, 0)
    ctx.closePath()
    ctx.fill()

    // Кабина
    ctx.fillStyle = '#1e40af'
    ctx.beginPath()
    ctx.arc(15, -2, 6, 0, Math.PI * 2)
    ctx.fill()

    // Хвост
    ctx.fillStyle = '#dc2626'
    ctx.beginPath()
    ctx.moveTo(-28, -10)
    ctx.lineTo(-40, -18)
    ctx.lineTo(-32, 0)
    ctx.closePath()
    ctx.fill()
  }

  drawAnswer(ctx, a, t) {
    const padding = 24
    const fontSize = 22
    ctx.font = `bold ${fontSize}px system-ui`

    const textW = ctx.measureText(a.text).width
    const w = textW + padding * 2
    const h = 52

    // Облако
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)'
    ctx.beginPath()
    ctx.roundRect(-w / 2, -h / 2, w, h, h / 2)
    ctx.fill()

    ctx.strokeStyle = 'rgba(200, 220, 255, 0.7)'
    ctx.lineWidth = 1
    ctx.stroke()

    ctx.fillStyle = '#0f172a'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(a.text, 0, 0)
  }

  createAnswers(answers, correctText) {
    const n = answers.length
    const topPad = 120
    const bottomPad = 120
    const usableH = this.h - topPad - bottomPad
    const laneH = usableH / LANES

    const lanes = shuffleRange(LANES).slice(0, n)
    const startX = this.w + 120
    const gapX = 220 + 80

    return answers.map((text, i) => {
      const lane = lanes[i]
      const y = topPad + laneH * (lane + 0.5)
      const x = startX + i * gapX
      return { x, y, text, correct: text === correctText }
    })
  }
}

function shuffleRange(n) {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
