// src/components/SpecialAirPlane/templates/CarTemplate.js
import { BaseTemplate } from './BaseTemplate'

export class CarTemplate extends BaseTemplate {
  static id = 'car'
  static name = 'Машинка'
  static icon = '🚗'

  constructor(opts) {
    super(opts)
    this.roadOffset = 0
  }

  getPlayerStart() { return { x: 90, y: this.h / 2 } }
  getPlayerBounds() {
    return {
      minX: 70, maxX: 110,
      minY: 50, maxY: this.h - 50,
    }
  }
  getHitRadius() { return 50 }

  update(dt, speed) {
    // Разметка «едет» вверх, чтобы казалось, что машинка движется вперёд
    this.roadOffset = (this.roadOffset + 120 * (speed / 5) * dt) % 80
  }

  drawBackground(ctx, t) {
    const { w, h } = this
    const roadW = 200           // ширина вертикальной дороги слева

    // ─── Небо/фон справа ───
    const skyGrad = ctx.createLinearGradient(0, 0, w, 0)
    skyGrad.addColorStop(0, '#9ad0f0')
    skyGrad.addColorStop(1, '#c8e6f5')
    ctx.fillStyle = skyGrad
    ctx.fillRect(0, 0, w, h)

    // ─── Дорога ───
    const roadGrad = ctx.createLinearGradient(0, 0, roadW, 0)
    roadGrad.addColorStop(0, '#6f7f60')
    roadGrad.addColorStop(0.5, '#8a9a7b')
    roadGrad.addColorStop(1, '#6f7f60')
    ctx.fillStyle = roadGrad
    ctx.fillRect(0, 0, roadW, h)

    // ─── Разметка (пунктир по центру дороги, «едет» вверх) ───
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'
    ctx.lineWidth = 4
    ctx.setLineDash([40, 40])
    ctx.beginPath()
    ctx.moveTo(roadW / 2, 0)
    ctx.lineTo(roadW / 2, h)
    ctx.stroke()
    ctx.setLineDash([])

    // «Движение» разметки: сдвигаем верхний край
    // (визуальный эффект — просто мигание, но можно анимировать)
    ctx.save()
    ctx.globalAlpha = 0.15
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 2
    for (let y = this.roadOffset; y < h; y += 80) {
      ctx.beginPath()
      ctx.moveTo(roadW / 2 - 6, y)
      ctx.lineTo(roadW / 2 + 6, y)
      ctx.stroke()
    }
    ctx.restore()

    // ─── Отбойник слева (край экрана) ───
    ctx.fillStyle = '#d1d5db'
    ctx.fillRect(0, 0, 8, h)
    ctx.fillStyle = '#9ca3af'
    ctx.fillRect(0, 0, 8, 6)

    // ─── Отбойник справа (граница дороги / обочина) ───
    ctx.fillStyle = '#d1d5db'
    ctx.fillRect(roadW - 6, 0, 6, h)

    // ─── Деревья / трава справа ───
    for (let i = 0; i < 12; i++) {
      const y = (i * 90 + 40) % h
      const treeX = roadW + 40 + (i % 3) * 60
      // ствол
      ctx.fillStyle = '#5a3a1a'
      ctx.fillRect(treeX, y + 10, 4, 16)
      // крона
      ctx.fillStyle = i % 2 === 0 ? '#3d8b3d' : '#4fa64f'
      ctx.beginPath()
      ctx.arc(treeX + 2, y, 14 + (i % 3) * 4, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  drawPlayer(ctx, player, t) {
    // Машинка, вид сбоку, «едет» вверх
    const w = 50, h = 90

    // Тень
    ctx.fillStyle = 'rgba(0,0,0,0.25)'
    ctx.beginPath()
    ctx.ellipse(0, h/2 - 6, w/2 + 4, 8, 0, 0, Math.PI * 2)
    ctx.fill()

    // Кузов
    ctx.fillStyle = '#e74c3c'
    ctx.beginPath()
    ctx.roundRect(-w/2, -h/2, w, h, 10)
    ctx.fill()

    // Кабина (стекло)
    ctx.fillStyle = '#87CEEB'
    ctx.beginPath()
    ctx.roundRect(-w/2 + 8, -h/2 + 15, w - 16, 22, 5)
    ctx.fill()

    // Лобовое стекло спереди (вверху — машинка едет «вверх»)
    ctx.fillStyle = '#87CEEB'
    ctx.beginPath()
    ctx.roundRect(-w/2 + 8, -h/2 + 5, w - 16, 8, 3)
    ctx.fill()

    // Колёса — по бокам
    ctx.fillStyle = '#1a1a1a'
    ctx.fillRect(-w/2 - 4, -h/2 + 8, 6, 16)
    ctx.fillRect(w/2 - 2, -h/2 + 8, 6, 16)
    ctx.fillRect(-w/2 - 4, h/2 - 24, 6, 16)
    ctx.fillRect(w/2 - 2, h/2 - 24, 6, 16)

    // Фары спереди (верх)
    ctx.fillStyle = '#fef3c7'
    ctx.fillRect(-w/2 + 6, -h/2 + 2, 6, 3)
    ctx.fillRect(w/2 - 12, -h/2 + 2, 6, 3)
  }

  drawAnswer(ctx, a, t) {
    // Слово в «знаке» — горизонтальная плашка
    const padding = 20
    const fontSize = 22
    ctx.font = `bold ${fontSize}px system-ui`

    const textW = ctx.measureText(a.text).width
    const w = textW + padding * 2
    const h = 50

    // Фон
    ctx.fillStyle = 'rgba(255, 250, 235, 0.95)'
    ctx.beginPath()
    ctx.roundRect(-w/2, -h/2, w, h, 8)
    ctx.fill()

    // Обводка
    ctx.strokeStyle = 'rgba(180, 160, 120, 0.8)'
    ctx.lineWidth = 2
    ctx.stroke()

    // Текст
    ctx.fillStyle = '#2f3b2f'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(a.text, 0, 0)
  }
}
