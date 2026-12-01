// src/components/SpecialAirPlane/templates/AirplaneTemplate.js
import { BaseTemplate } from './BaseTemplate'

export class AirplaneTemplate extends BaseTemplate {
  static id = 'airplane'
  static name = 'Самолёт'
  static icon = '✈️'

  getPlayerStart() { return { x: 90, y: this.h / 2 } }
  getPlayerBounds() {
    return {
      minX: 60, maxX: 120,
      minY: 60, maxY: this.h - 60,
    }
  }
  getHitRadius() { return 40 }

  drawBackground(ctx, t) {
    const { w, h } = this
    const g = ctx.createLinearGradient(0, 0, w, 0)
    g.addColorStop(0, '#0b1224')
    g.addColorStop(1, '#1e3a8a')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)

    // Звёзды, летят справа налево
    for (let i = 0; i < 100; i++) {
      const seed = (i * 137.5) % w
      const x = (seed - t * 50 + w * 10) % w
      const y = (i * 73.3) % h
      ctx.fillStyle = `rgba(255,255,255,${0.2 + (i % 5) * 0.15})`
      ctx.fillRect(x, y, 2, 2)
    }
  }

  drawPlayer(ctx, p, t) {
    // Самолёт, вид сбоку, летит вверх
    ctx.save()

    // Сопло (огонь)
    const flameSize = 6 + Math.sin(t * 20) * 3
    ctx.fillStyle = 'rgba(255,140,0,0.6)'
    ctx.beginPath()
    ctx.ellipse(0, 22, flameSize, flameSize * 0.6, 0, 0, Math.PI * 2)
    ctx.fill()

    // Крылья
    ctx.fillStyle = '#dc2626'
    ctx.beginPath()
    ctx.moveTo(-20, 8)
    ctx.lineTo(20, 8)
    ctx.lineTo(0, -4)
    ctx.closePath()
    ctx.fill()

    // Корпус
    ctx.fillStyle = '#fbbf24'
    ctx.beginPath()
    ctx.moveTo(0, -22)
    ctx.quadraticCurveTo(10, -6, 8, 22)
    ctx.lineTo(-8, 22)
    ctx.quadraticCurveTo(-10, -6, 0, -22)
    ctx.closePath()
    ctx.fill()

    // Кабина
    ctx.fillStyle = '#1e40af'
    ctx.beginPath()
    ctx.arc(0, -8, 5, 0, Math.PI * 2)
    ctx.fill()

    ctx.restore()
  }

  drawAnswer(ctx, a, t) {
    const padding = 20
    const fontSize = 22
    ctx.font = `bold ${fontSize}px system-ui`

    const textW = ctx.measureText(a.text).width
    const w = textW + padding * 2
    const h = 50

    // «Облако»
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
    ctx.beginPath()
    ctx.roundRect(-w/2, -h/2, w, h, h/2)
    ctx.fill()

    ctx.strokeStyle = 'rgba(255,255,255,0.6)'
    ctx.lineWidth = 1
    ctx.stroke()

    ctx.fillStyle = '#0f172a'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(a.text, 0, 0)
  }
}
