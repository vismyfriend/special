// src/components/SpecialAirPlane/templates/CarTemplate.js
import { BaseTemplate } from './BaseTemplate'

const ROAD_TOP_RATIO = 0.28      // верхняя граница дороги (28% высоты)
const ROAD_BOTTOM_RATIO = 0.78   // нижняя граница дороги (78%)
const LANES = 5                   // 5 полос

export class CarTemplate extends BaseTemplate {
  static id = 'car'
  static name = 'Машинка'
  static icon = '🚗'

  constructor(opts) {
    super(opts)
    this.scrollOffset = 0
    this.treeOffset = 0
  }

  // ─── Игрок слева, едет вверх-вниз ───
  getPlayerStart() {
    return { x: 100, y: this.h / 2 }
  }
  getPlayerBounds() {
    const roadTop = this.h * ROAD_TOP_RATIO
    const roadBottom = this.h * ROAD_BOTTOM_RATIO
    return {
      minX: 80, maxX: 120,
      minY: roadTop + 40, maxY: roadBottom - 40,
    }
  }
  getHitRadius() { return 50 }

  update(dt, speed) {
    // Всё «едет» справа налево
    this.scrollOffset = (this.scrollOffset + 200 * (speed / 5) * dt) % 120
    this.treeOffset   = (this.treeOffset   + 80  * (speed / 5) * dt) % 160
  }

  drawBackground(ctx, t) {
    const { w, h } = this
    const roadTop    = h * ROAD_TOP_RATIO
    const roadBottom = h * ROAD_BOTTOM_RATIO
    const roadHeight = roadBottom - roadTop

    // ─── Трава сверху ───
    ctx.fillStyle = '#4fa64f'
    ctx.fillRect(0, 0, w, roadTop)

    // ─── Трава снизу ───
    ctx.fillStyle = '#4fa64f'
    ctx.fillRect(0, roadBottom, w, h - roadBottom)

    // ─── Дорога ───
    const roadGrad = ctx.createLinearGradient(0, roadTop, 0, roadBottom)
    roadGrad.addColorStop(0, '#8a9a7b')
    roadGrad.addColorStop(0.5, '#9aaa87')
    roadGrad.addColorStop(1, '#7a8a6b')
    ctx.fillStyle = roadGrad
    ctx.fillRect(0, roadTop, w, roadHeight)

    // ─── Разметка (пунктир между полосами, едет справа налево) ───
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'
    ctx.lineWidth = 4
    ctx.setLineDash([40, 80])
    ctx.lineDashOffset = -this.scrollOffset

    for (let i = 1; i < LANES; i++) {
      const y = roadTop + (roadHeight / LANES) * i
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    ctx.setLineDash([])
    ctx.lineDashOffset = 0

    // ─── Сплошные линии сверху и снизу дороги ───
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(0, roadTop + 2)
    ctx.lineTo(w, roadTop + 2)
    ctx.moveTo(0, roadBottom - 2)
    ctx.lineTo(w, roadBottom - 2)
    ctx.stroke()

    // ─── Деревья сверху ───
    this._drawTrees(ctx, 0, roadTop * 0.5, this.treeOffset, w, roadTop)
    // ─── Деревья снизу ───
    this._drawTrees(ctx, roadBottom, (h + roadBottom) / 2, this.treeOffset, w, h - roadBottom)
  }

  _drawTrees(ctx, yTop, yCenter, offset, w, areaH) {
    const step = 160
    const count = Math.ceil(w / step) + 2
    for (let i = -1; i < count; i++) {
      const x = i * step - (offset % step) + step / 2
      if (x < -80 || x > w + 80) continue
      // Ствол
      ctx.fillStyle = '#5a3a1a'
      ctx.fillRect(x - 3, yCenter - 4, 6, 18)
      // Крона
      ctx.fillStyle = (i % 2 === 0) ? '#3d8b3d' : '#4fa64f'
      ctx.beginPath()
      ctx.arc(x, yCenter - 14, 22 + (i % 3) * 6, 0, Math.PI * 2)
      ctx.fill()
      // Тень на кроне
      ctx.fillStyle = 'rgba(0,0,0,0.12)'
      ctx.beginPath()
      ctx.arc(x + 6, yCenter - 10, 16, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // drawPlayer(ctx, player, t) {
  //   // Машинка ВИД СБОКУ, кабина смотрит ВПРАВО, едет вверх
  //   // (на самом деле — «вперёд» = вправо, но игрок двигается по Y)
  //   const w = 70, h = 36
  //
  //   // Тень под машинкой
  //   ctx.fillStyle = 'rgba(0,0,0,0.25)'
  //   ctx.beginPath()
  //   ctx.ellipse(0, h / 2 + 6, w / 2 + 6, 6, 0, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // Кузов
  //   ctx.fillStyle = '#e74c3c'
  //   ctx.beginPath()
  //   ctx.roundRect(-w / 2, -h / 2, w, h, 8)
  //   ctx.fill()
  //
  //   // Кабина (стекло) — сзади (слева)
  //   ctx.fillStyle = '#87CEEB'
  //   ctx.beginPath()
  //   ctx.roundRect(-w / 2 + 12, -h / 2 + 4, 24, h - 12, 4)
  //   ctx.fill()
  //
  //   // Крыша
  //   ctx.fillStyle = '#c0392b'
  //   ctx.beginPath()
  //   ctx.roundRect(-w / 2 + 10, -h / 2 - 2, 28, 8, 4)
  //   ctx.fill()
  //
  //   // Лобовое стекло (спереди, справа)
  //   ctx.fillStyle = '#87CEEB'
  //   ctx.beginPath()
  //   ctx.roundRect(w / 2 - 22, -h / 2 + 4, 16, h - 12, 4)
  //   ctx.fill()
  //
  //   // Колёса
  //   ctx.fillStyle = '#1a1a1a'
  //   ctx.beginPath()
  //   ctx.arc(-w / 2 + 16, h / 2 - 2, 9, 0, Math.PI * 2)
  //   ctx.fill()
  //   ctx.beginPath()
  //   ctx.arc(w / 2 - 16, h / 2 - 2, 9, 0, Math.PI * 2)
  //   ctx.fill()
  //   // Диски
  //   ctx.fillStyle = '#bbb'
  //   ctx.beginPath()
  //   ctx.arc(-w / 2 + 16, h / 2 - 2, 4, 0, Math.PI * 2)
  //   ctx.fill()
  //   ctx.beginPath()
  //   ctx.arc(w / 2 - 16, h / 2 - 2, 4, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // Фары (спереди, справа)
  //   ctx.fillStyle = '#fef3c7'
  //   ctx.beginPath()
  //   ctx.arc(w / 2 - 2, -h / 2 + 8, 4, 0, Math.PI * 2)
  //   ctx.fill()
  //   ctx.beginPath()
  //   ctx.arc(w / 2 - 2, h / 2 - 8, 4, 0, Math.PI * 2)
  //   ctx.fill()
  // }

  drawPlayer(ctx, player, t) {
    // Болид Ф-1, ВИД СВЕРХУ, смотрит ВПРАВО (носом вправо, хвостом влево)
    const w = 86 // длиннее обычной машинки
    const h = 42 // ширина по колёсам

    // 1. Тень под болидом
    ctx.fillStyle = 'rgba(0,0,0,0.28)'
    ctx.beginPath()
    ctx.ellipse(-2, 4, w / 2 + 2, h / 2 - 2, 0, 0, Math.PI * 2)
    ctx.fill()

    // 2. Подвеска (рычаги к колёсам)
    ctx.strokeStyle = '#222'
    ctx.lineWidth = 3
    ctx.beginPath()
    // Задняя ось
    ctx.moveTo(-w / 2 + 16, -h / 2 + 4)
    ctx.lineTo(-w / 2 + 16, h / 2 - 4)
    // Передняя ось
    ctx.moveTo(w / 2 - 22, -h / 2 + 5)
    ctx.lineTo(w / 2 - 22, h / 2 - 5)
    ctx.stroke()

    // 3. Колёса (4 штуки, открытые, задние чуть шире)
    ctx.fillStyle = '#181818'
    // Заднее левое и правое
    ctx.beginPath()
    ctx.roundRect(-w / 2 + 8, -h / 2, 16, 9, 3)
    ctx.roundRect(-w / 2 + 8, h / 2 - 9, 16, 9, 3)
    // Переднее левое и правое
    ctx.roundRect(w / 2 - 29, -h / 2 + 2, 14, 8, 3)
    ctx.roundRect(w / 2 - 29, h / 2 - 10, 14, 8, 3)
    ctx.fill()

    // 4. Заднее антикрыло (слева)
    ctx.fillStyle = '#1e1e1e'
    ctx.beginPath()
    ctx.roundRect(-w / 2, -h / 2 + 4, 10, h - 8, 2)
    ctx.fill()
    // Торцевые пластины заднего крыла (красные)
    ctx.fillStyle = '#e10600'
    ctx.fillRect(-w / 2, -h / 2 + 3, 11, 2)
    ctx.fillRect(-w / 2, h / 2 - 5, 11, 2)

    // 5. Основной корпус (монокок + понтоны + узкий нос)
    ctx.fillStyle = '#e10600' // фирменный красный F1
    ctx.beginPath()
    ctx.moveTo(-w / 2 + 10, -7)              // хвост верх
    ctx.lineTo(-8, -13)                      // расширение понтона
    ctx.lineTo(12, -11)                      // начало сужения
    ctx.lineTo(w / 2 - 4, -3)                // кончик носа верх
    ctx.lineTo(w / 2 - 4, 3)                 // кончик носа низ
    ctx.lineTo(12, 11)
    ctx.lineTo(-8, 13)
    ctx.lineTo(-w / 2 + 10, 7)               // хвост низ
    ctx.closePath()
    ctx.fill()

    // Белая полоса/ливрея на корпусе
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(-4, -9)
    ctx.lineTo(8, -8)
    ctx.lineTo(8, 8)
    ctx.lineTo(-4, 9)
    ctx.closePath()
    ctx.fill()

    // 6. Переднее антикрыло (справа)
    ctx.fillStyle = '#1e1e1e'
    ctx.beginPath()
    ctx.roundRect(w / 2 - 11, -h / 2 + 3, 11, h - 6, 2)
    ctx.fill()
    // Красные кончики переднего крыла
    ctx.fillStyle = '#e10600'
    ctx.fillRect(w / 2 - 11, -h / 2 + 2, 10, 2)
    ctx.fillRect(w / 2 - 11, h / 2 - 4, 10, 2)

    // 7. Кокпит и шлем пилота
    ctx.fillStyle = '#111'
    ctx.beginPath()
    ctx.ellipse(-2, 0, 9, 5, 0, 0, Math.PI * 2)
    ctx.fill()

    // Шлем пилота (жёлтый, как у Сенны/Шумахера)
    ctx.fillStyle = '#facc15'
    ctx.beginPath()
    ctx.arc(0, 0, 4, 0, Math.PI * 2)
    ctx.fill()

    // Визор шлема
    ctx.fillStyle = '#0ea5e9'
    ctx.beginPath()
    ctx.arc(1.5, 0, 2.5, -0.8, 0.8)
    ctx.fill()

    // Дуга безопасности (Halo)
    ctx.strokeStyle = '#222'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(-1, 0, 6, -1.2, 1.2)
    ctx.stroke()
  }

  drawAnswer(ctx, a, t) {
    // «Плашка» с ответом, летит справа налево
    const padding = 24
    const fontSize = 22
    ctx.font = `bold ${fontSize}px system-ui`

    const textW = ctx.measureText(a.text).width
    const w = textW + padding * 2
    const h = 52

    // Фон
    ctx.fillStyle = 'rgba(255, 250, 235, 0.96)'
    ctx.beginPath()
    ctx.roundRect(-w / 2, -h / 2, w, h, 10)
    ctx.fill()

    // Обводка
    ctx.strokeStyle = 'rgba(180, 160, 120, 0.9)'
    ctx.lineWidth = 2
    ctx.stroke()

    // Тень снизу
    ctx.fillStyle = 'rgba(0,0,0,0.12)'
    ctx.beginPath()
    ctx.roundRect(-w / 2 + 2, h / 2 - 2, w, 6, 4)
    ctx.fill()

    // Текст
    ctx.fillStyle = '#2f3b2f'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(a.text, 0, 0)
  }

  /**
   * Создать 4 ответа на разных полосах (разные Y),
   * с разными дистанциями по X — чтобы игрок мог маневрировать.
   */
  createAnswers(answers, correctText) {
    const n = answers.length
    const roadTop = this.h * ROAD_TOP_RATIO
    const roadBottom = this.h * ROAD_BOTTOM_RATIO
    const roadHeight = roadBottom - roadTop
    const laneH = roadHeight / LANES

    // Выбираем n разных полос из LANES
    const lanes = shuffleRange(LANES).slice(0, n)
    // Стартовые x — за правым краем экрана, с разбросом,
    // чтобы не появлялись "стеной"
    const startX = this.w + 120
    const gapX = 220 + 80 * (5 / 5)   // минимум 220px между ответами по X

    return answers.map((text, i) => {
      const lane = lanes[i]
      const y = roadTop + laneH * (lane + 0.5)
      // каждый следующий — дальше от предыдущего по X (по времени появления)
      const x = startX + i * gapX
      return {
        x,
        y,
        text,
        correct: text === correctText,
      }
    })
  }
}

// утилита: [0..n-1] в случайном порядке
function shuffleRange(n) {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
