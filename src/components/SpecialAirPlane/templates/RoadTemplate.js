// src/components/SpecialAirPlane/templates/RoadTemplate.js
//
// Игровое поле «дорога» в стиле Wordwall:
// тёмный баннер с заданием, металлический отбойник, асфальт с текстурой,
// машинка с фарами и полупрозрачные плашки ответов.
//
// API совпадает с BaseTemplate, поэтому шаблон подключается как остальные:
//   getPlayerStart / getPlayerBounds / getHitRadius / getAnswerVelocity
//   update / drawBackground / drawPlayer / drawAnswer / createAnswers

import { BaseTemplate } from './BaseTemplate'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

/** Скруглённый прямоугольник (свой, чтобы не зависеть от roundRect) */
function roundRect(ctx, x, y, w, h, r) {
  const k = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)
  ctx.beginPath()
  ctx.moveTo(x + k, y)
  ctx.lineTo(x + w - k, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + k)
  ctx.lineTo(x + w, y + h - k)
  ctx.quadraticCurveTo(x + w, y + h, x + w - k, y + h)
  ctx.lineTo(x + k, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - k)
  ctx.lineTo(x, y + k)
  ctx.quadraticCurveTo(x, y, x + k, y)
  ctx.closePath()
}

const LANES = 4

export class RoadTemplate extends BaseTemplate {
  static id = 'road'
  static name = 'Дорога'
  static icon = '🛣️'

  constructor(opts) {
    super(opts)
    this.distance = 0
    this.wheelSpin = 0
    this.time = 0
    this._noise = null
  }

  onResize(w, h) {
    super.onResize(w, h)
    this._noise = null
  }

  // ─── Геометрия поля ───
  layout() {
    const bannerH = clamp(Math.round(this.h * 0.12), 52, 92)
    const railH = clamp(Math.round(this.h * 0.08), 32, 54)
    return {
      bannerH,
      railTop: bannerH,
      railH,
      roadTop: bannerH + railH,
    }
  }

  // ─── Игрок ───
  getPlayerStart() {
    return { x: this.w * 0.14, y: this.h * 0.6 }
  }

  getPlayerBounds() {
    const { roadTop } = this.layout()
    return {
      minX: this.w * 0.14,
      maxX: this.w * 0.14,
      minY: roadTop + clamp(this.h * 0.1, 48, 64),
      maxY: this.h - clamp(this.h * 0.1, 48, 64),
    }
  }

  getHitRadius() {
    return clamp(this.h * 0.105, 44, 64)
  }

  getAnswerVelocity(speed) {
    return { vx: -260 * (speed / 5), vy: 0 }
  }

  // ─── Анимация ───
  update(dt, speed) {
    const k = speed / 5
    this.time += dt
    this.distance += 260 * k * dt
    this.wheelSpin += dt * 9 * k
  }

  // ─── Фон ───
  drawBackground(ctx, t) {
    const { bannerH, railTop, railH, roadTop } = this.layout()
    const { w, h } = this

    ctx.fillStyle = '#9aa393'
    ctx.fillRect(0, 0, w, h)

    this._drawRoad(ctx, roadTop, h)
    this._drawRail(ctx, railTop, railH)
    this._drawBanner(ctx, bannerH)
    this._drawVignette(ctx, w, h, roadTop)
  }

  _drawRoad(ctx, roadTop, h) {
    const { w } = this
    const rh = h - roadTop

    // асфальт
    const g = ctx.createLinearGradient(0, roadTop, 0, h)
    g.addColorStop(0, '#aeb6a5')
    g.addColorStop(0.4, '#a2ab99')
    g.addColorStop(1, '#949e8c')
    ctx.fillStyle = g
    ctx.fillRect(0, roadTop, w, rh)

    // мягкий свет слева сверху
    const lg = ctx.createRadialGradient(w * 0.2, roadTop + rh * 0.08, 20, w * 0.2, roadTop + rh * 0.08, Math.max(w, rh) * 0.85)
    lg.addColorStop(0, 'rgba(255,255,255,0.16)')
    lg.addColorStop(0.5, 'rgba(255,255,255,0.05)')
    lg.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = lg
    ctx.fillRect(0, roadTop, w, rh)

    // текстура
    const pattern = this._noisePattern(ctx)
    if (pattern) {
      const off = this.distance % 220
      ctx.save()
      ctx.globalAlpha = 0.6
      ctx.translate(-off, 0)
      ctx.fillStyle = pattern
      ctx.fillRect(off, roadTop, w + off, rh)
      ctx.restore()
    }

    // полосы разметки
    const laneH = rh / LANES
    const lw = clamp(this.h * 0.013, 5, 9)
    const dash = clamp(this.h * 0.11, 46, 96)

    ctx.save()
    ctx.lineCap = 'round'
    ctx.strokeStyle = 'rgba(255,255,255,0.74)'
    ctx.shadowColor = 'rgba(255,255,255,0.35)'
    ctx.shadowBlur = 6
    ctx.lineWidth = lw
    ctx.setLineDash([dash, dash * 0.95])
    ctx.lineDashOffset = this.distance
    for (let i = 1; i < LANES; i++) {
      const y = roadTop + laneH * i
      ctx.beginPath()
      ctx.moveTo(-20, y)
      ctx.lineTo(w + 20, y)
      ctx.stroke()
    }
    ctx.restore()

    // крайние линии
    ctx.save()
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'
    ctx.lineWidth = clamp(this.h * 0.007, 2, 5)
    for (const y of [roadTop + 5, h - 5]) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    ctx.restore()

    // потёртости от шин
    ctx.save()
    ctx.globalAlpha = 0.09
    ctx.fillStyle = '#2b332a'
    for (let i = 0; i < LANES; i++) {
      const cy = roadTop + laneH * (i + 0.5)
      ctx.fillRect(0, cy - laneH * 0.17, w, laneH * 0.045)
      ctx.fillRect(0, cy + laneH * 0.12, w, laneH * 0.045)
    }
    ctx.restore()

    // тень под отбойником
    const sg = ctx.createLinearGradient(0, roadTop, 0, roadTop + rh * 0.12)
    sg.addColorStop(0, 'rgba(26,32,24,0.34)')
    sg.addColorStop(1, 'rgba(26,32,24,0)')
    ctx.fillStyle = sg
    ctx.fillRect(0, roadTop, w, rh * 0.12)

    // узкая обочина снизу — рамка кадра
    ctx.fillStyle = 'rgba(70,78,66,0.28)'
    ctx.fillRect(0, h - 6, w, 6)
  }

  _drawRail(ctx, railTop, railH) {
    const { w } = this

    // бетонное основание
    const bg = ctx.createLinearGradient(0, railTop, 0, railTop + railH)
    bg.addColorStop(0, '#d6dcd3')
    bg.addColorStop(1, '#a8b2a8')
    ctx.fillStyle = bg
    ctx.fillRect(0, railTop, w, railH)

    // стойки
    const postStep = 132
    ctx.save()
    ctx.fillStyle = 'rgba(64,74,66,0.30)'
    for (let x = -(this.distance % postStep); x < w + postStep; x += postStep) {
      ctx.fillRect(x, railTop + railH * 0.5, 8, railH * 0.5)
    }
    ctx.restore()

    // металлическая балка
    const beamY = railTop + railH * 0.24
    const beamH = railH * 0.38
    const mg = ctx.createLinearGradient(0, beamY, 0, beamY + beamH)
    mg.addColorStop(0, '#f6f8f4')
    mg.addColorStop(0.32, '#dfe6df')
    mg.addColorStop(0.6, '#b0bab2')
    mg.addColorStop(1, '#848f88')
    ctx.fillStyle = mg
    ctx.fillRect(0, beamY, w, beamH)

    // верхний блик и нижняя тень
    ctx.fillStyle = 'rgba(255,255,255,0.9)'
    ctx.fillRect(0, beamY + 1, w, 2)
    ctx.fillStyle = 'rgba(38,46,40,0.42)'
    ctx.fillRect(0, beamY + beamH - 2, w, 2)

    // болты
    ctx.save()
    const boltStep = 66
    for (let x = -(this.distance % boltStep); x < w + boltStep; x += boltStep) {
      ctx.fillStyle = 'rgba(116,128,118,0.5)'
      ctx.beginPath()
      ctx.arc(x + 10, beamY + beamH * 0.5, Math.max(1.6, railH * 0.055), 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()

    // зазор под балкой
    ctx.fillStyle = 'rgba(58,66,58,0.18)'
    ctx.fillRect(0, beamY + beamH, w, 3)
  }

  _drawBanner(ctx, bannerH) {
    const { w } = this
    const g = ctx.createLinearGradient(0, 0, 0, bannerH)
    g.addColorStop(0, '#0a3138')
    g.addColorStop(0.55, '#11474e')
    g.addColorStop(1, '#0c383f')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, bannerH)

    const hl = ctx.createLinearGradient(0, 0, 0, bannerH * 0.75)
    hl.addColorStop(0, 'rgba(126,224,229,0.16)')
    hl.addColorStop(1, 'rgba(126,224,229,0)')
    ctx.fillStyle = hl
    ctx.fillRect(0, 0, w, bannerH * 0.75)

    ctx.fillStyle = 'rgba(158,238,243,0.32)'
    ctx.fillRect(0, bannerH - 2, w, 2)

    const sh = ctx.createLinearGradient(0, bannerH, 0, bannerH + 16)
    sh.addColorStop(0, 'rgba(0,0,0,0.3)')
    sh.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = sh
    ctx.fillRect(0, bannerH, w, 16)
  }

  _drawVignette(ctx, w, h, top) {
    const vg = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.3, w * 0.5, h * 0.5, Math.max(w, h) * 0.75)
    vg.addColorStop(0, 'rgba(0,0,0,0)')
    vg.addColorStop(1, 'rgba(10,16,12,0.26)')
    ctx.fillStyle = vg
    ctx.fillRect(0, top, w, h - top)
  }

  /** Один раз генерируем тайл шума и переиспользуем как pattern */
  _noisePattern(ctx) {
    if (!this._noise) {
      const size = 220
      const c = document.createElement('canvas')
      c.width = size
      c.height = size
      const g = c.getContext('2d')
      const img = g.createImageData(size, size)
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 100 + Math.random() * 100
        img.data[i] = v
        img.data[i + 1] = v
        img.data[i + 2] = v
        img.data[i + 3] = 32
      }
      g.putImageData(img, 0, 0)
      this._noise = c
    }
    return ctx.createPattern(this._noise, 'repeat')
  }

  // ─── Машинка ───
  drawPlayer(ctx, player, t) {
    const s = clamp(this.h / 560, 0.9, 1.5)
    const bob = Math.sin(this.time * 7) * 1.1 * s

    ctx.save()
    ctx.translate(0, bob)

    const W = 118 * s
    const H = 50 * s
    const bx = -W / 2
    const by = -H * 0.2

    // тень
    ctx.fillStyle = 'rgba(24,30,22,0.28)'
    ctx.beginPath()
    ctx.ellipse(4 * s, by + H * 0.88, W * 0.5, 9 * s, 0, 0, Math.PI * 2)
    ctx.fill()

    // колёса
    const wheelR = 12 * s
    const wheelY = by + H * 0.72
    for (const wx of [bx + W * 0.19, bx + W * 0.8]) {
      ctx.save()
      ctx.translate(wx, wheelY)
      ctx.fillStyle = '#191c1a'
      ctx.beginPath()
      ctx.arc(0, 0, wheelR, 0, Math.PI * 2)
      ctx.fill()
      ctx.rotate(this.wheelSpin)
      ctx.fillStyle = '#cbd4cd'
      ctx.beginPath()
      ctx.arc(0, 0, wheelR * 0.44, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#8b948e'
      ctx.lineWidth = 1.6 * s
      for (let i = 0; i < 3; i++) {
        const a = (Math.PI / 3) * i
        ctx.beginPath()
        ctx.moveTo(Math.cos(a) * wheelR * 0.44, Math.sin(a) * wheelR * 0.44)
        ctx.lineTo(-Math.cos(a) * wheelR * 0.44, -Math.sin(a) * wheelR * 0.44)
        ctx.stroke()
      }
      ctx.restore()
    }

    // мягкое свечение фар
    const glow = ctx.createRadialGradient(W * 0.5, 0, 4 * s, W * 0.5 + 70 * s, 0, 150 * s)
    glow.addColorStop(0, 'rgba(255,246,198,0.20)')
    glow.addColorStop(0.5, 'rgba(255,246,198,0.07)')
    glow.addColorStop(1, 'rgba(255,246,198,0)')
    ctx.save()
    ctx.translate(0, W * 0.0)
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.ellipse(W * 0.5 + 60 * s, 0, 130 * s, 40 * s, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // кузов
    const body = ctx.createLinearGradient(0, by, 0, by + H * 0.78)
    body.addColorStop(0, '#ff8168')
    body.addColorStop(0.48, '#ec4b34')
    body.addColorStop(1, '#ad2317')
    ctx.fillStyle = body
    roundRect(ctx, bx, by, W, H * 0.74, 12 * s)
    ctx.fill()

    // крыша
    const roof = ctx.createLinearGradient(0, by - H * 0.44, 0, by + H * 0.22)
    roof.addColorStop(0, '#f7604a')
    roof.addColorStop(1, '#bb291d')
    ctx.fillStyle = roof
    roundRect(ctx, bx + W * 0.17, by - H * 0.44, W * 0.44, H * 0.52, 10 * s)
    ctx.fill()

    // стёкла
    const glass = ctx.createLinearGradient(0, by - H * 0.38, 0, by + H * 0.06)
    glass.addColorStop(0, '#dcf1fb')
    glass.addColorStop(1, '#86b9d6')
    ctx.fillStyle = glass
    roundRect(ctx, bx + W * 0.21, by - H * 0.38, W * 0.17, H * 0.41, 5 * s)
    ctx.fill()
    roundRect(ctx, bx + W * 0.42, by - H * 0.38, W * 0.15, H * 0.41, 5 * s)
    ctx.fill()

    // блик на кузове
    ctx.fillStyle = 'rgba(255,255,255,0.26)'
    roundRect(ctx, bx + W * 0.05, by + H * 0.09, W * 0.5, 4 * s, 2 * s)
    ctx.fill()

    // фара и стоп-сигнал
    ctx.fillStyle = '#fff6c8'
    roundRect(ctx, bx + W - 8 * s, by + H * 0.16, 7 * s, H * 0.17, 3.5 * s)
    ctx.fill()
    ctx.fillStyle = '#ff3b30'
    roundRect(ctx, bx + 2 * s, by + H * 0.18, 5 * s, H * 0.15, 2.5 * s)
    ctx.fill()

    ctx.restore()
  }

  // ─── Плашка ответа ───
  drawAnswer(ctx, a, t) {
    const s = clamp(this.h / 560, 0.9, 1.35)
    const fs = clamp(this.h * 0.042, 18, 32)

    ctx.save()
    ctx.font = `800 ${fs}px "Helvetica Neue", system-ui, -apple-system, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    const tw = ctx.measureText(a.text).width
    const padX = 26 * s
    const hgt = 56 * s
    const wdt = Math.min(tw + padX * 2, this.w * 0.6)
    const pulse = 1 + Math.sin(this.time * 2.2 + a.y * 0.02) * 0.012

    ctx.scale(pulse, pulse)

    // мягкая тень
    ctx.save()
    ctx.shadowColor = 'rgba(18,26,16,0.45)'
    ctx.shadowBlur = 18 * s
    ctx.shadowOffsetY = 6 * s
    ctx.fillStyle = 'rgba(28,40,30,0.66)'
    roundRect(ctx, -wdt / 2, -hgt / 2, wdt, hgt, 13 * s)
    ctx.fill()
    ctx.restore()

    // верхний блик
    const chip = ctx.createLinearGradient(0, -hgt / 2, 0, hgt / 2)
    chip.addColorStop(0, 'rgba(255,255,255,0.16)')
    chip.addColorStop(0.5, 'rgba(255,255,255,0.03)')
    chip.addColorStop(1, 'rgba(0,0,0,0.10)')
    ctx.fillStyle = chip
    roundRect(ctx, -wdt / 2, -hgt / 2, wdt, hgt, 13 * s)
    ctx.fill()

    // тонкая обводка
    ctx.strokeStyle = 'rgba(255,255,255,0.34)'
    ctx.lineWidth = 1.4 * s
    roundRect(ctx, -wdt / 2, -hgt / 2, wdt, hgt, 13 * s)
    ctx.stroke()

    // текст
    ctx.fillStyle = 'rgba(248,252,246,0.98)'
    ctx.fillText(a.text, 0, 1.5 * s)

    ctx.restore()
  }

  // ─── Раскладка ответов по полосам ───
  createAnswers(answers, correctText) {
    const { roadTop } = this.layout()
    const rh = this.h - roadTop
    const pad = 14
    const laneH = (rh - pad * 2) / LANES
    const n = Math.min(answers.length, LANES)
    const lanes = shuffleRange(LANES).slice(0, n)
    const gapX = Math.max(440, this.w * 0.34)

    return answers.map((text, i) => ({
      x: this.w + 150 + i * gapX,
      y: roadTop + pad + laneH * (lanes[i % LANES] + 0.5),
      text,
      correct: text === correctText,
    }))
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
