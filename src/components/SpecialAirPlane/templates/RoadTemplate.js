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

  // ─── Болид Ф-1 McLaren (Ландо Норрис, шлем Испания / Мадрид 2026) ───
  // drawPlayer(ctx, player, t) {
  //   const s = clamp(this.h / 560, 0.9, 1.5)
  //   const bob = Math.sin((this.time || t) * 35) * 0.45 * s
  //
  //   ctx.save()
  //   ctx.translate(0, bob)
  //
  //   const W = 176 * s
  //   const H = 32 * s
  //   const bx = -W / 2
  //   const by = 0
  //
  //   // 1. Плотная тень под днищем
  //   ctx.fillStyle = 'rgba(15, 18, 15, 0.38)'
  //   ctx.beginPath()
  //   ctx.ellipse(2 * s, by + H * 0.46, W * 0.5, 4.5 * s, 0, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // 2. Дальние колёса (для 3D-объёма)
  //   const wheelY = by + H * 0.14
  //   const rearX = bx + W * 0.17
  //   const frontX = bx + W * 0.77
  //   const wheelR = 11.5 * s
  //
  //   ctx.fillStyle = '#0c0e0d'
  //   ctx.beginPath()
  //   ctx.arc(rearX - 3.5 * s, wheelY - 2.5 * s, wheelR, 0, Math.PI * 2)
  //   ctx.arc(frontX - 3.5 * s, wheelY - 2 * s, wheelR * 0.95, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // 3. Многорычажная карбоновая подвеска
  //   ctx.strokeStyle = '#252827'
  //   ctx.lineWidth = 1.6 * s
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.23, by + H * 0.05)
  //   ctx.lineTo(rearX, wheelY)
  //   ctx.moveTo(bx + W * 0.24, by + H * 0.22)
  //   ctx.lineTo(rearX, wheelY)
  //   ctx.moveTo(bx + W * 0.71, by + H * 0.02)
  //   ctx.lineTo(frontX, wheelY)
  //   ctx.moveTo(bx + W * 0.73, by + H * 0.2)
  //   ctx.lineTo(frontX, wheelY)
  //   ctx.stroke()
  //
  //   // 4. Заднее антикрыло (фирменная папайя + карбон McLaren)
  //   ctx.fillStyle = '#1b1d1c'
  //   ctx.fillRect(bx + W * 0.09, by - H * 0.42, 3 * s, H * 0.5)
  //
  //   const rWingGrad = ctx.createLinearGradient(0, by - H * 0.68, 0, by - H * 0.1)
  //   rWingGrad.addColorStop(0, '#ff8700')
  //   rWingGrad.addColorStop(0.55, '#1b1d1c')
  //   rWingGrad.addColorStop(1, '#121413')
  //   ctx.fillStyle = rWingGrad
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.02, by - H * 0.68)
  //   ctx.lineTo(bx + W * 0.12, by - H * 0.64)
  //   ctx.lineTo(bx + W * 0.11, by - H * 0.15)
  //   ctx.lineTo(bx + W * 0.04, by - H * 0.15)
  //   ctx.closePath()
  //   ctx.fill()
  //   // Голубой акцент на торцевой пластине крыла
  //   ctx.fillStyle = '#00a8e8'
  //   ctx.fillRect(bx + W * 0.025, by - H * 0.66, 9 * s, 2 * s)
  //
  //   // 5. Основной монокок и нос в раскраске McLaren (Papaya Orange + Carbon)
  //   const bodyGrad = ctx.createLinearGradient(0, by - H * 0.5, 0, by + H * 0.35)
  //   bodyGrad.addColorStop(0, '#ffa333')
  //   bodyGrad.addColorStop(0.45, '#ff8000') // фирменный Papaya Orange
  //   bodyGrad.addColorStop(1, '#b85400')
  //
  //   ctx.fillStyle = bodyGrad
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.11, by + H * 0.15)
  //   ctx.lineTo(bx + W * 0.13, by - H * 0.22)
  //   ctx.lineTo(bx + W * 0.36, by - H * 0.46)
  //   ctx.lineTo(bx + W * 0.44, by - H * 0.46)
  //   ctx.lineTo(bx + W * 0.47, by - H * 0.16)
  //   ctx.lineTo(bx + W * 0.60, by - H * 0.16)
  //   ctx.lineTo(bx + W * 0.96, by + H * 0.18)
  //   ctx.lineTo(bx + W * 0.98, by + H * 0.28)
  //   ctx.lineTo(bx + W * 0.72, by + H * 0.30)
  //   ctx.lineTo(bx + W * 0.15, by + H * 0.30)
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Массивная чёрная карбоновая секция на кожухе двигателя (стиль McLaren)
  //   ctx.fillStyle = '#161817'
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.12, by - H * 0.18)
  //   ctx.lineTo(bx + W * 0.35, by - H * 0.44)
  //   ctx.lineTo(bx + W * 0.41, by - H * 0.12)
  //   ctx.lineTo(bx + W * 0.12, by + H * 0.12)
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Фирменная радужная вставка на верхнем воздухозаборнике (Android / McLaren)
  //   const rainbow = ctx.createLinearGradient(bx + W * 0.36, by - H * 0.44, bx + W * 0.44, by - H * 0.26)
  //   rainbow.addColorStop(0, '#ef4444')
  //   rainbow.addColorStop(0.33, '#facc15')
  //   rainbow.addColorStop(0.66, '#22c55e')
  //   rainbow.addColorStop(1, '#3b82f6')
  //   ctx.fillStyle = rainbow
  //   ctx.fillRect(bx + W * 0.365, by - H * 0.43, 6 * s, 4.5 * s)
  //
  //   // Неоново-жёлтая Т-камера Ландо Норриса
  //   ctx.fillStyle = '#d9f99d'
  //   ctx.fillRect(bx + W * 0.38, by - H * 0.56, 6 * s, 3.5 * s)
  //
  //   // 6. Боковой понтон (Papaya Orange с чёрным карбоновым вырезом и голубой полосой)
  //   const podGrad = ctx.createLinearGradient(0, by - H * 0.12, 0, by + H * 0.28)
  //   podGrad.addColorStop(0, '#ff9924')
  //   podGrad.addColorStop(0.6, '#ff7300')
  //   podGrad.addColorStop(1, '#9e4200')
  //
  //   ctx.fillStyle = podGrad
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.24, by + H * 0.24)
  //   ctx.quadraticCurveTo(bx + W * 0.42, by - H * 0.14, bx + W * 0.57, by - H * 0.10)
  //   ctx.lineTo(bx + W * 0.58, by + H * 0.24)
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Фирменный голубой акцент на борту понтона и номер 4
  //   ctx.fillStyle = '#00a8e8'
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.36, by + H * 0.04)
  //   ctx.lineTo(bx + W * 0.55, by - H * 0.02)
  //   ctx.lineTo(bx + W * 0.55, by + H * 0.06)
  //   ctx.lineTo(bx + W * 0.36, by + H * 0.12)
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Воздухозаборник понтона
  //   ctx.fillStyle = '#121413'
  //   ctx.beginPath()
  //   ctx.ellipse(bx + W * 0.565, by + H * 0.05, 2.5 * s, 6.5 * s, 0.15, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // Карбоновое днище и диффузор
  //   ctx.fillStyle = '#161817'
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.11, by + H * 0.18)
  //   ctx.lineTo(bx + W * 0.22, by + H * 0.29)
  //   ctx.lineTo(bx + W * 0.66, by + H * 0.29)
  //   ctx.lineTo(bx + W * 0.66, by + H * 0.34)
  //   ctx.lineTo(bx + W * 0.20, by + H * 0.34)
  //   ctx.lineTo(bx + W * 0.11, by + H * 0.24)
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Зеркало заднего вида (оранжевое)
  //   ctx.fillStyle = '#ff8000'
  //   roundRect(ctx, bx + W * 0.59, by - H * 0.22, 5 * s, 2.8 * s, 1 * s)
  //   ctx.fill()
  //
  //   // 7. Фирменный поп-арт шлем Ландо Норриса (Гран-при Испании / Мадрид) и Halo
  //   const hx = bx + W * 0.50
  //   const hy = by - H * 0.19
  //   const hr = 5.2 * s
  //
  //   ctx.save()
  //   // Обрезаем рисунок строго по контуру верхней полусферы шлема
  //   ctx.beginPath()
  //   ctx.arc(hx, hy, hr, Math.PI, 0)
  //   ctx.closePath()
  //   ctx.clip()
  //
  //   // Неоново-розовая макушка (как в мадридском поп-арт дизайне)
  //   ctx.fillStyle = '#ff2a85'
  //   ctx.fillRect(hx - hr, hy - hr, hr * 2, hr)
  //
  //   // Салатово-зелёный и синий поп-арт блоки сбоку
  //   ctx.fillStyle = '#39ff14'
  //   ctx.beginPath()
  //   ctx.arc(hx - hr * 0.35, hy - hr * 0.15, hr * 0.55, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   ctx.fillStyle = '#00a8e8'
  //   ctx.beginPath()
  //   ctx.arc(hx - hr * 0.7, hy - hr * 0.1, hr * 0.35, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // Жёлтая комикс-вспышка в центре
  //   ctx.fillStyle = '#ffe600'
  //   ctx.beginPath()
  //   ctx.arc(hx - hr * 0.15, hy - hr * 0.35, hr * 0.32, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   ctx.restore()
  //
  //   // Тонкая чёрная комикс-обводка шлема
  //   ctx.strokeStyle = '#111'
  //   ctx.lineWidth = 0.9 * s
  //   ctx.beginPath()
  //   ctx.arc(hx, hy, hr, Math.PI, 0)
  //   ctx.stroke()
  //
  //   // Золотисто-радужный зеркальный визор (фишка шлема Норриса)
  //   const visorGrad = ctx.createLinearGradient(hx, hy - hr * 0.55, hx + hr, hy - hr * 0.15)
  //   visorGrad.addColorStop(0, '#facc15')
  //   visorGrad.addColorStop(0.5, '#fb923c')
  //   visorGrad.addColorStop(1, '#ec4899')
  //   ctx.fillStyle = visorGrad
  //   ctx.fillRect(hx + 0.3 * s, hy - hr * 0.55, hr * 0.92, 2.6 * s)
  //
  //   // Карбоновая дуга безопасности Halo с оранжевым акцентом
  //   ctx.strokeStyle = '#1a1c1b'
  //   ctx.lineWidth = 2.1 * s
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.45, by - H * 0.15)
  //   ctx.quadraticCurveTo(bx + W * 0.53, by - H * 0.35, bx + W * 0.61, by - H * 0.13)
  //   ctx.stroke()
  //
  //   // 8. Переднее антикрыло (карбон + оранжевая кромка + голубой кончик)
  //   ctx.fillStyle = '#181a19'
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.85, by + H * 0.32)
  //   ctx.lineTo(bx + W * 0.99, by + H * 0.32)
  //   ctx.lineTo(bx + W * 0.96, by + H * 0.18)
  //   ctx.lineTo(bx + W * 0.87, by + H * 0.22)
  //   ctx.closePath()
  //   ctx.fill()
  //   ctx.fillStyle = '#ff8000'
  //   ctx.fillRect(bx + W * 0.87, by + H * 0.29, 13 * s, 2 * s)
  //
  //   // 9. Задний мигающий фонарь ERS
  //   const blink = Math.sin((this.time || t) * 16) > 0
  //   ctx.fillStyle = blink ? '#ff2a1f' : '#6e0d08'
  //   ctx.fillRect(bx + W * 0.095, by + H * 0.14, 2.5 * s, 5 * s)
  //
  //   // 10. Колёса с фирменными радужными колпаками McLaren (Google Chrome)
  //   const wheels = [
  //     { x: rearX, r: wheelR },
  //     { x: frontX, r: wheelR * 0.96 },
  //   ]
  //
  //   for (const wObj of wheels) {
  //     ctx.save()
  //     ctx.translate(wObj.x, wheelY)
  //
  //     // Шина
  //     ctx.fillStyle = '#161817'
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r, 0, Math.PI * 2)
  //     ctx.fill()
  //
  //     // Красная полоса Pirelli Soft
  //     ctx.strokeStyle = '#e10600'
  //     ctx.lineWidth = 1.2 * s
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r * 0.82, 0, Math.PI * 2)
  //     ctx.stroke()
  //
  //     // Фирменный четырёхцветный колпак McLaren (вращается!)
  //     ctx.rotate(this.wheelSpin || 0)
  //     const capR = wObj.r * 0.58
  //     const chromeColors = ['#ef4444', '#facc15', '#22c55e', '#3b82f6']
  //     for (let i = 0; i < 4; i++) {
  //       ctx.fillStyle = chromeColors[i]
  //       ctx.beginPath()
  //       ctx.moveTo(0, 0)
  //       ctx.arc(0, 0, capR, (Math.PI / 2) * i, (Math.PI / 2) * (i + 1))
  //       ctx.closePath()
  //       ctx.fill()
  //     }
  //
  //     // Тёмный ободок поверх цветных секторов, чтобы выглядело аккуратно и технологично
  //     ctx.strokeStyle = '#181a19'
  //     ctx.lineWidth = 1.5 * s
  //     ctx.beginPath()
  //     ctx.arc(0, 0, capR * 0.72, 0, Math.PI * 2)
  //     ctx.stroke()
  //
  //     // Оранжевая центральная гайка
  //     ctx.fillStyle = '#ff8000'
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r * 0.22, 0, Math.PI * 2)
  //     ctx.fill()
  //
  //     ctx.restore()
  //   }
  //
  //   ctx.restore()
  // }


  // ─── Бигфут / Monster Truck (вид сбоку) ───
  drawPlayer(ctx, player, t) {
    const s = clamp(this.h / 560, 0.9, 1.5)
    // Мягкое, амплитудное покачивание на длинноходной подвеске
    const bob = Math.sin((this.time || t) * 9) * 2.2 * s

    const W = 136 * s
    const H = 64 * s
    const bx = -W / 2
    const by = -H * 0.12

    const rearX = bx + W * 0.23
    const frontX = bx + W * 0.77
    const wheelY = by + H * 0.44
    const wheelR = 21 * s // огромные колёса!

    // 1. Тень под бигфутом (не прыгает вместе с кузовом, остаётся на асфальте)
    ctx.fillStyle = 'rgba(18, 22, 18, 0.34)'
    ctx.beginPath()
    ctx.ellipse(0, wheelY + wheelR + 1 * s, W * 0.48, 7 * s, 0, 0, Math.PI * 2)
    ctx.fill()

    // 2. Дальние колёса (слегка выглядывают с той стороны для 3D-объёма)
    ctx.fillStyle = '#0e100f'
    ctx.beginPath()
    ctx.arc(rearX - 5 * s, wheelY - 3 * s, wheelR * 0.96, 0, Math.PI * 2)
    ctx.arc(frontX - 5 * s, wheelY - 3 * s, wheelR * 0.96, 0, Math.PI * 2)
    ctx.fill()
// 3. Подрамник, трубчатая рама, мосты и амортизаторы (шасси)
    const frameY = by + H * 0.14 + bob // нижняя точка рамы (двигается вместе с кузовом)

    // Мощный центральный подрамник (соединяет раму с кузовом)
    ctx.fillStyle = '#181a19'
    roundRect(ctx, bx + W * 0.34, by + H * 0.05 + bob, W * 0.32, H * 0.14, 4 * s)
    ctx.fill()

    // Нижние продольные рычаги подвески (4-link) — идут от центров колёс прямо в подрамник
    ctx.strokeStyle = '#2d3130'
    ctx.lineWidth = 4 * s
    ctx.lineCap = 'round'
    ctx.beginPath()
    // Задний нижний рычаг
    ctx.moveTo(rearX, wheelY)
    ctx.lineTo(bx + W * 0.38, frameY)
    // Задний верхний рычаг (для реализма 4-рычажной подвески)
    ctx.moveTo(rearX, wheelY - 4 * s)
    ctx.lineTo(bx + W * 0.36, frameY - 5 * s)

    // Передний нижний рычаг
    ctx.moveTo(frontX, wheelY)
    ctx.lineTo(bx + W * 0.62, frameY)
    // Передний верхний рычаг
    ctx.moveTo(frontX, wheelY - 4 * s)
    ctx.lineTo(bx + W * 0.64, frameY - 5 * s)
    ctx.stroke()

    // Телескопические амортизаторы (стойки) — упираются прямо в арки/кузов
    // Внешняя чёрная труба (крепится к кузову)
    ctx.strokeStyle = '#181a19'
    ctx.lineWidth = 4.5 * s
    ctx.beginPath()
    ctx.moveTo(bx + W * 0.25, by + H * 0.04 + bob)
    ctx.lineTo(rearX + 2 * s, wheelY - 9 * s)
    ctx.moveTo(bx + W * 0.75, by + H * 0.04 + bob)
    ctx.lineTo(frontX - 2 * s, wheelY - 9 * s)
    ctx.stroke()

    // Ярко-красная пружина / шток амортизатора (идёт до центра моста)
    ctx.strokeStyle = '#ef4444'
    ctx.lineWidth = 2.8 * s
    ctx.beginPath()
    ctx.moveTo(rearX + 1 * s, wheelY - 2 * s)
    ctx.lineTo(bx + W * 0.25, by + H * 0.06 + bob)
    ctx.moveTo(frontX - 1 * s, wheelY - 2 * s)
    ctx.lineTo(bx + W * 0.75, by + H * 0.06 + bob)
    ctx.stroke()

    // 4. Кузов пикапа (начинаем блок с покачиванием на подвеске)
    ctx.save()
    ctx.translate(0, bob)

    // Мощный передний кенгурятник (бампер)
    ctx.strokeStyle = '#333836'
    ctx.lineWidth = 3.5 * s
    ctx.beginPath()
    ctx.moveTo(bx + W * 0.90, by + H * 0.12)
    ctx.lineTo(bx + W * 0.99, by + H * 0.12)
    ctx.lineTo(bx + W * 0.97, by - H * 0.06)
    ctx.lineTo(bx + W * 0.91, by - H * 0.06)
    ctx.stroke()

    // Задний силовой бампер
    ctx.fillStyle = '#222524'
    roundRect(ctx, bx + W * 0.02, by + H * 0.04, 8 * s, 9 * s, 2 * s)
    ctx.fill()

    // Дуга безопасности в кузове (Roll bar) и «люстра» прожекторов на крыше
    ctx.strokeStyle = '#1f2321'
    ctx.lineWidth = 3 * s
    ctx.beginPath()
    // Дуга в кузове пикапа
    ctx.moveTo(bx + W * 0.14, by - H * 0.12)
    ctx.lineTo(bx + W * 0.34, by - H * 0.46)
    ctx.lineTo(bx + W * 0.40, by - H * 0.46)
    ctx.lineTo(bx + W * 0.40, by - H * 0.12)
    ctx.stroke()

    // Прожекторы на крыше (4 фары)
    ctx.fillStyle = '#181a19'
    roundRect(ctx, bx + W * 0.54, by - H * 0.57, 10 * s, 6 * s, 2 * s)
    ctx.fill()
    ctx.fillStyle = '#fef08a'
    ctx.beginPath()
    ctx.arc(bx + W * 0.63, by - H * 0.54, 2.5 * s, 0, Math.PI * 2)
    ctx.fill()

    // Основной кузов пикапа (синий металлик с градиентом)
    const bodyGrad = ctx.createLinearGradient(0, by - H * 0.5, 0, by + H * 0.15)
    bodyGrad.addColorStop(0, '#38bdf8')
    bodyGrad.addColorStop(0.45, '#0284c7')
    bodyGrad.addColorStop(1, '#0c4a6e')

    ctx.fillStyle = bodyGrad
    ctx.beginPath()
    ctx.moveTo(bx + W * 0.05, by + H * 0.10)          // задний борт низ
    ctx.lineTo(bx + W * 0.06, by - H * 0.16)          // верх борта кузова
    ctx.lineTo(bx + W * 0.39, by - H * 0.16)          // стык кузова и кабины
    ctx.lineTo(bx + W * 0.43, by - H * 0.49)          // задняя стойка крыши
    ctx.lineTo(bx + W * 0.65, by - H * 0.49)          // крыша кабины
    ctx.lineTo(bx + W * 0.74, by - H * 0.18)          // лобовое стекло
    ctx.lineTo(bx + W * 0.94, by - H * 0.12)          // длинный мощный капот
    ctx.lineTo(bx + W * 0.95, by + H * 0.10)          // передняя решётка радиатора
    ctx.closePath()
    ctx.fill()

    // Воздухозаборник на капоте (Supercharger / Blower)
    ctx.fillStyle = '#cbd5e1'
    roundRect(ctx, bx + W * 0.78, by - H * 0.23, 10 * s, 5 * s, 1.5 * s)
    ctx.fill()
    ctx.fillStyle = '#ef4444'
    ctx.fillRect(bx + W * 0.86, by - H * 0.22, 2.5 * s, 3.5 * s)

    // Вырезанные колёсные арки с чёрными расширителями (фендерами)
    ctx.fillStyle = '#181a19'
    ctx.beginPath()
    ctx.arc(rearX, by + H * 0.12, 18 * s, Math.PI, 0)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(frontX, by + H * 0.12, 18 * s, Math.PI, 0)
    ctx.fill()

    // Боковое стекло кабины (тонированное, с градиентом)
    const glassGrad = ctx.createLinearGradient(0, by - H * 0.45, 0, by - H * 0.18)
    glassGrad.addColorStop(0, '#bae6fd')
    glassGrad.addColorStop(1, '#38bdf8')
    ctx.fillStyle = glassGrad
    ctx.beginPath()
    ctx.moveTo(bx + W * 0.46, by - H * 0.44)
    ctx.lineTo(bx + W * 0.63, by - H * 0.44)
    ctx.lineTo(bx + W * 0.70, by - H * 0.20)
    ctx.lineTo(bx + W * 0.45, by - H * 0.20)
    ctx.closePath()
    ctx.fill()

    // Декоративная полоса / молния по борту пикапа
    ctx.fillStyle = '#facc15'
    ctx.beginPath()
    ctx.moveTo(bx + W * 0.08, by - H * 0.05)
    ctx.lineTo(bx + W * 0.91, by - H * 0.03)
    ctx.lineTo(bx + W * 0.91, by + H * 0.01)
    ctx.lineTo(bx + W * 0.08, by - H * 0.01)
    ctx.closePath()
    ctx.fill()

    // Передняя фара и задний фонарь
    ctx.fillStyle = '#fef9c3'
    roundRect(ctx, bx + W * 0.92, by - H * 0.10, 4 * s, 6 * s, 1.5 * s)
    ctx.fill()
    ctx.fillStyle = '#ef4444'
    roundRect(ctx, bx + W * 0.05, by - H * 0.13, 3.5 * s, 7 * s, 1.5 * s)
    ctx.fill()

    ctx.restore() // Заканчиваем покачивание кузова (колёса едут ровно по земле!)

    // 5. Огромные тракторные колёса с грунтозацепами (вращаются)
    for (const wx of [rearX, frontX]) {
      ctx.save()
      ctx.translate(wx, wheelY)
      ctx.rotate(this.wheelSpin || 0)

      // Грунтозацепы (зубцы протектора по внешнему радиусу)
      ctx.fillStyle = '#141615'
      const lugs = 14
      for (let i = 0; i < lugs; i++) {
        const angle = (Math.PI * 2 / lugs) * i
        ctx.save()
        ctx.rotate(angle)
        roundRect(ctx, -2.2 * s, -wheelR - 2.2 * s, 4.4 * s, 4 * s, 1 * s)
        ctx.fill()
        ctx.restore()
      }

      // Основная шина
      ctx.fillStyle = '#1b1e1d'
      ctx.beginPath()
      ctx.arc(0, 0, wheelR, 0, Math.PI * 2)
      ctx.fill()

      // Боковина шины (рельефное кольцо)
      ctx.strokeStyle = '#2d3230'
      ctx.lineWidth = 2.5 * s
      ctx.beginPath()
      ctx.arc(0, 0, wheelR * 0.72, 0, Math.PI * 2)
      ctx.stroke()

      // Внедорожный диск с бедлоком (жёлтое кольцо по краю диска)
      ctx.fillStyle = '#334155'
      ctx.beginPath()
      ctx.arc(0, 0, wheelR * 0.45, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = '#facc15'
      ctx.lineWidth = 2 * s
      ctx.beginPath()
      ctx.arc(0, 0, wheelR * 0.45, 0, Math.PI * 2)
      ctx.stroke()

      // Мощная ступица и болты
      ctx.fillStyle = '#94a3b8'
      ctx.beginPath()
      ctx.arc(0, 0, wheelR * 0.18, 0, Math.PI * 2)
      ctx.fill()

      ctx.restore()
    }
  }

  // ─── Реалистичный болид Формулы-1 (вид сбоку) ───
  // drawPlayer(ctx, player, t) {
  //   const s = clamp(this.h / 560, 0.9, 1.5)
  //   // Мелкая высокочастотная вибрация мотора
  //   const bob = Math.sin((this.time || t) * 35) * 0.45 * s
  //
  //   ctx.save()
  //   ctx.translate(0, bob)
  //
  //   // Реалистичные вытянутые пропорции (соотношение ~5.5 к 1)
  //   const W = 176 * s
  //   const H = 32 * s
  //   const bx = -W / 2
  //   const by = 0
  //
  //   // 1. Плотная тень прямо под днищем (у Ф-1 минимальный дорожный просвет)
  //   ctx.fillStyle = 'rgba(15, 18, 15, 0.38)'
  //   ctx.beginPath()
  //   ctx.ellipse(2 * s, by + H * 0.46, W * 0.5, 4.5 * s, 0, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // 2. Дальние колёса (чуть смещены вглубь для объёма)
  //   const wheelY = by + H * 0.14
  //   const rearX = bx + W * 0.17
  //   const frontX = bx + W * 0.77
  //   const wheelR = 11.5 * s
  //
  //   ctx.fillStyle = '#0c0e0d'
  //   ctx.beginPath()
  //   ctx.arc(rearX - 3.5 * s, wheelY - 2.5 * s, wheelR, 0, Math.PI * 2)
  //   ctx.arc(frontX - 3.5 * s, wheelY - 2 * s, wheelR * 0.95, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // 3. Многорычажная карбоновая подвеска (тонкие линии)
  //   ctx.strokeStyle = '#252827'
  //   ctx.lineWidth = 1.6 * s
  //   ctx.beginPath()
  //   // Задняя
  //   ctx.moveTo(bx + W * 0.23, by + H * 0.05)
  //   ctx.lineTo(rearX, wheelY)
  //   ctx.moveTo(bx + W * 0.24, by + H * 0.22)
  //   ctx.lineTo(rearX, wheelY)
  //   // Передняя (двойные рычаги к длинному носу)
  //   ctx.moveTo(bx + W * 0.71, by + H * 0.02)
  //   ctx.lineTo(frontX, wheelY)
  //   ctx.moveTo(bx + W * 0.73, by + H * 0.2)
  //   ctx.lineTo(frontX, wheelY)
  //   ctx.stroke()
  //
  //   // 4. Заднее антикрыло (тонкое, высокое, с изгибом DRS)
  //   // Стойка крыла
  //   ctx.fillStyle = '#1b1d1c'
  //   ctx.fillRect(bx + W * 0.09, by - H * 0.42, 3 * s, H * 0.5)
  //   // Торцевая пластина (Endplate)
  //   const rWingGrad = ctx.createLinearGradient(0, by - H * 0.68, 0, by - H * 0.1)
  //   rWingGrad.addColorStop(0, '#2b2e2d')
  //   rWingGrad.addColorStop(1, '#141615')
  //   ctx.fillStyle = rWingGrad
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.02, by - H * 0.68)
  //   ctx.lineTo(bx + W * 0.12, by - H * 0.64)
  //   ctx.lineTo(bx + W * 0.11, by - H * 0.15)
  //   ctx.lineTo(bx + W * 0.04, by - H * 0.15)
  //   ctx.closePath()
  //   ctx.fill()
  //   // Тонкая красная полоска сверху крыла
  //   ctx.fillStyle = '#e10600'
  //   ctx.fillRect(bx + W * 0.025, by - H * 0.66, 9 * s, 2 * s)
  //
  //   // 5. Основной монокок, кожух двигателя с «акульим плавником» и длинный нос
  //   const bodyGrad = ctx.createLinearGradient(0, by - H * 0.5, 0, by + H * 0.35)
  //   bodyGrad.addColorStop(0, '#ff523b')
  //   bodyGrad.addColorStop(0.45, '#d91604')
  //   bodyGrad.addColorStop(1, '#7a0900')
  //
  //   ctx.fillStyle = bodyGrad
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.11, by + H * 0.15)          // выхлоп / хвост
  //   ctx.lineTo(bx + W * 0.13, by - H * 0.22)          // верхняя кромка плавника сзади
  //   ctx.lineTo(bx + W * 0.36, by - H * 0.46)          // верхний воздухозаборник (Airbox)
  //   ctx.lineTo(bx + W * 0.44, by - H * 0.46)          // передний край Airbox
  //   ctx.lineTo(bx + W * 0.47, by - H * 0.16)          // задняя стенка кокпита
  //   ctx.lineTo(bx + W * 0.60, by - H * 0.16)          // передняя часть кокпита
  //   ctx.lineTo(bx + W * 0.96, by + H * 0.18)          // очень длинный плавный нос
  //   ctx.lineTo(bx + W * 0.98, by + H * 0.28)          // кончик носового обтекателя
  //   ctx.lineTo(bx + W * 0.72, by + H * 0.30)          // нижняя плоскость носа
  //   ctx.lineTo(bx + W * 0.15, by + H * 0.30)          // днище
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Чёрный карбоновый вырез на кожухе двигателя (характерная ливрея современных Ф-1)
  //   ctx.fillStyle = '#181a19'
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.13, by - H * 0.20)
  //   ctx.lineTo(bx + W * 0.35, by - H * 0.44)
  //   ctx.lineTo(bx + W * 0.32, by - H * 0.12)
  //   ctx.lineTo(bx + W * 0.12, by + H * 0.05)
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Т-образная камера на верхнем воздухозаборнике (T-Cam)
  //   ctx.fillStyle = '#facc15'
  //   ctx.fillRect(bx + W * 0.38, by - H * 0.56, 6 * s, 3.5 * s)
  //
  //   // 6. Аэродинамический боковой понтон (Sidepod) с нисходящим профилем (Downwash)
  //   const podGrad = ctx.createLinearGradient(0, by - H * 0.12, 0, by + H * 0.28)
  //   podGrad.addColorStop(0, '#ff6d59')
  //   podGrad.addColorStop(0.55, '#c91202')
  //   podGrad.addColorStop(1, '#5e0600')
  //
  //   ctx.fillStyle = podGrad
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.24, by + H * 0.24)
  //   ctx.quadraticCurveTo(bx + W * 0.42, by - H * 0.14, bx + W * 0.57, by - H * 0.10)
  //   ctx.lineTo(bx + W * 0.58, by + H * 0.24)
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Тёмный воздухозаборник понтона (справа на понтоне)
  //   ctx.fillStyle = '#141615'
  //   ctx.beginPath()
  //   ctx.ellipse(bx + W * 0.565, by + H * 0.05, 2.5 * s, 6.5 * s, 0.15, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // Карбоновое днище с трубками Вентури и диффузором сзади
  //   ctx.fillStyle = '#161817'
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.11, by + H * 0.18) // задний диффузор приподнят
  //   ctx.lineTo(bx + W * 0.22, by + H * 0.29)
  //   ctx.lineTo(bx + W * 0.66, by + H * 0.29)
  //   ctx.lineTo(bx + W * 0.66, by + H * 0.34)
  //   ctx.lineTo(bx + W * 0.20, by + H * 0.34)
  //   ctx.lineTo(bx + W * 0.11, by + H * 0.24)
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Зеркало заднего вида на тонкой ножке
  //   ctx.fillStyle = '#e10600'
  //   roundRect(ctx, bx + W * 0.59, by - H * 0.22, 5 * s, 2.8 * s, 1 * s)
  //   ctx.fill()
  //
  //   // 7. Пилот и система Halo (максимально низкая посадка)
  //   // Шлем пилота (видна только верхняя половина, как в реальности)
  //   ctx.fillStyle = '#ffffff'
  //   ctx.beginPath()
  //   ctx.arc(bx + W * 0.50, by - H * 0.19, 4.8 * s, Math.PI, 0)
  //   ctx.fill()
  //   // Тёмный визор
  //   ctx.fillStyle = '#0f172a'
  //   ctx.fillRect(bx + W * 0.50, by - H * 0.24, 4.5 * s, 2.5 * s)
  //
  //   // Тонкая титановая дуга Halo
  //   ctx.strokeStyle = '#1e201f'
  //   ctx.lineWidth = 2 * s
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.45, by - H * 0.15)
  //   ctx.quadraticCurveTo(bx + W * 0.53, by - H * 0.35, bx + W * 0.61, by - H * 0.13)
  //   ctx.stroke()
  //
  //   // 8. Многоэлементное переднее антикрыло (выступает перед передним колесом)
  //   ctx.fillStyle = '#1c1e1d'
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.85, by + H * 0.32)
  //   ctx.lineTo(bx + W * 0.99, by + H * 0.32)
  //   ctx.lineTo(bx + W * 0.96, by + H * 0.18)
  //   ctx.lineTo(bx + W * 0.87, by + H * 0.22)
  //   ctx.closePath()
  //   ctx.fill()
  //   // Красная кромка переднего крыла
  //   ctx.fillStyle = '#e10600'
  //   ctx.fillRect(bx + W * 0.87, by + H * 0.29, 13 * s, 2 * s)
  //
  //   // 9. Мигающий задний фонарь ERS (на торце диффузора)
  //   const blink = Math.sin((this.time || t) * 16) > 0
  //   ctx.fillStyle = blink ? '#ff2a1f' : '#6e0d08'
  //   ctx.fillRect(bx + W * 0.095, by + H * 0.14, 2.5 * s, 5 * s)
  //
  //   // 10. Колёса (низкопрофильные 18-дюймовые шины Pirelli с колпаками)
  //   const wheels = [
  //     { x: rearX, r: wheelR },
  //     { x: frontX, r: wheelR * 0.96 },
  //   ]
  //
  //   for (const wObj of wheels) {
  //     ctx.save()
  //     ctx.translate(wObj.x, wheelY)
  //
  //     // Шина
  //     ctx.fillStyle = '#161817'
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r, 0, Math.PI * 2)
  //     ctx.fill()
  //
  //     // Тонкая красная полоса Pirelli P Zero Soft
  //     ctx.strokeStyle = '#e10600'
  //     ctx.lineWidth = 1.2 * s
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r * 0.82, 0, Math.PI * 2)
  //     ctx.stroke()
  //
  //     // Аэродинамический колпак 18" (современный регламент Ф-1)
  //     ctx.rotate(this.wheelSpin || 0)
  //     ctx.fillStyle = '#262928'
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r * 0.62, 0, Math.PI * 2)
  //     ctx.fill()
  //
  //     // Спицы/метки на колпаке, чтобы было видно вращение
  //     ctx.strokeStyle = '#525755'
  //     ctx.lineWidth = 1.2 * s
  //     for (let i = 0; i < 4; i++) {
  //       const a = (Math.PI / 2) * i
  //       ctx.beginPath()
  //       ctx.moveTo(Math.cos(a) * wObj.r * 0.25, Math.sin(a) * wObj.r * 0.25)
  //       ctx.lineTo(Math.cos(a) * wObj.r * 0.58, Math.sin(a) * wObj.r * 0.58)
  //       ctx.stroke()
  //     }
  //
  //     // Центральная гайка колеса (красная/синяя как в Ф-1)
  //     ctx.fillStyle = '#e10600'
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r * 0.18, 0, Math.PI * 2)
  //     ctx.fill()
  //
  //     ctx.restore()
  //   }
  //
  //   ctx.restore()
  // }

  //
  // // ─── Болид Формулы-1 (вид сбоку) ───
  // drawPlayer(ctx, player, t) {
  //   const s = clamp(this.h / 560, 0.9, 1.5)
  //   // Более быстрая и мелкая вибрация, как у спортивного мотора
  //   const bob = Math.sin((this.time || t) * 28) * 0.7 * s
  //
  //   ctx.save()
  //   ctx.translate(0, bob)
  //
  //   const W = 132 * s // болид чуть длиннее обычной машины
  //   const H = 44 * s
  //   const bx = -W / 2
  //   const by = -H * 0.15
  //
  //   // 1. Тень под болидом (плотная, так как клиренс очень низкий)
  //   ctx.fillStyle = 'rgba(20, 24, 20, 0.34)'
  //   ctx.beginPath()
  //   ctx.ellipse(2 * s, by + H * 0.86, W * 0.52, 7 * s, 0, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // 2. Дальние колёса (слегка выглядывают для эффекта 3D-объёма)
  //   const wheelY = by + H * 0.65
  //   ctx.fillStyle = '#0f1110'
  //   ctx.beginPath()
  //   ctx.arc(bx + W * 0.19 - 3 * s, wheelY - 3 * s, 13 * s, 0, Math.PI * 2)
  //   ctx.arc(bx + W * 0.81 - 3 * s, wheelY - 2 * s, 11.5 * s, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // 3. Рычаги подвески (тёмный карбон)
  //   ctx.strokeStyle = '#232625'
  //   ctx.lineWidth = 2.5 * s
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.25, by + H * 0.5)
  //   ctx.lineTo(bx + W * 0.19, wheelY)
  //   ctx.moveTo(bx + W * 0.72, by + H * 0.52)
  //   ctx.lineTo(bx + W * 0.81, wheelY)
  //   ctx.stroke()
  //
  //   // 4. Заднее антикрыло (слева)
  //   const wingGrad = ctx.createLinearGradient(0, by - H * 0.55, 0, by + H * 0.4)
  //   wingGrad.addColorStop(0, '#3a3f3d')
  //   wingGrad.addColorStop(1, '#181a19')
  //   ctx.fillStyle = wingGrad
  //   // Стойка крыла
  //   ctx.fillRect(bx + W * 0.08, by - H * 0.15, 5 * s, H * 0.55)
  //   // Торцевая пластина заднего крыла
  //   roundRect(ctx, bx + W * 0.01, by - H * 0.55, 16 * s, H * 0.45, 3 * s)
  //   ctx.fill()
  //   // Красный акцент на торцевой пластине
  //   ctx.fillStyle = '#ec4b34'
  //   roundRect(ctx, bx + W * 0.02, by - H * 0.5, 14 * s, 4 * s, 1.5 * s)
  //   ctx.fill()
  //
  //   // 5. Основной корпус (монокок, кожух двигателя, понтоны и низкий нос)
  //   const bodyGrad = ctx.createLinearGradient(0, by - H * 0.35, 0, by + H * 0.65)
  //   bodyGrad.addColorStop(0, '#ff7b63')
  //   bodyGrad.addColorStop(0.45, '#e63922')
  //   bodyGrad.addColorStop(1, '#991b0f')
  //
  //   ctx.fillStyle = bodyGrad
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.12, by + H * 0.38)          // низ хвоста
  //   ctx.lineTo(bx + W * 0.14, by + H * 0.05)          // задний свес
  //   ctx.lineTo(bx + W * 0.34, by - H * 0.36)          // верхний воздухозаборник (Airbox)
  //   ctx.lineTo(bx + W * 0.45, by - H * 0.36)          // передняя кромка воздухозаборника
  //   ctx.lineTo(bx + W * 0.48, by - H * 0.02)          // вырез кокпита
  //   ctx.lineTo(bx + W * 0.64, by - H * 0.04)          // передняя часть кокпита
  //   ctx.lineTo(bx + W * 0.94, by + H * 0.34)          // длинный покатый нос
  //   ctx.lineTo(bx + W * 0.96, by + H * 0.55)          // кончик носа
  //   ctx.lineTo(bx + W * 0.72, by + H * 0.62)          // низ носа
  //   ctx.lineTo(bx + W * 0.16, by + H * 0.62)          // днище
  //   ctx.closePath()
  //   ctx.fill()
  //
  //   // Карбоновое днище (сплиттер снизу по всей длине)
  //   ctx.fillStyle = '#1c1f1e'
  //   roundRect(ctx, bx + W * 0.13, by + H * 0.56, W * 0.66, 5 * s, 2 * s)
  //   ctx.fill()
  //
  //   // Объёмный боковой понтон (Sidepod)
  //   const podGrad = ctx.createLinearGradient(0, by + H * 0.05, 0, by + H * 0.56)
  //   podGrad.addColorStop(0, '#ff8d78')
  //   podGrad.addColorStop(0.5, '#d62d18')
  //   podGrad.addColorStop(1, '#7d140a')
  //   ctx.fillStyle = podGrad
  //   roundRect(ctx, bx + W * 0.28, by + H * 0.08, W * 0.34, H * 0.46, 8 * s)
  //   ctx.fill()
  //
  //   // Белая гоночная полоса и номер
  //   ctx.fillStyle = '#f8fafc'
  //   roundRect(ctx, bx + W * 0.34, by + H * 0.16, W * 0.22, H * 0.14, 3 * s)
  //   ctx.fill()
  //
  //   // Блик по верхней грани носа и кожуха
  //   ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
  //   ctx.lineWidth = 2 * s
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.65, by - H * 0.01)
  //   ctx.lineTo(bx + W * 0.92, by + H * 0.33)
  //   ctx.stroke()
  //
  //   // 6. Шлем пилота и система защиты Halo
  //   // Шлем
  //   ctx.fillStyle = '#facc15'
  //   ctx.beginPath()
  //   ctx.arc(bx + W * 0.52, by - H * 0.12, 6.5 * s, 0, Math.PI * 2)
  //   ctx.fill()
  //   // Визор шлема (смотрит вправо)
  //   ctx.fillStyle = '#0284c7'
  //   roundRect(ctx, bx + W * 0.53, by - H * 0.18, 5.5 * s, 4.5 * s, 2 * s)
  //   ctx.fill()
  //   // Дуга Halo поверх кокпита
  //   ctx.strokeStyle = '#1e2220'
  //   ctx.lineWidth = 2.6 * s
  //   ctx.beginPath()
  //   ctx.moveTo(bx + W * 0.46, by - H * 0.04)
  //   ctx.quadraticCurveTo(bx + W * 0.54, by - H * 0.32, bx + W * 0.63, by - H * 0.03)
  //   ctx.stroke()
  //
  //   // 7. Переднее антикрыло (справа)
  //   ctx.fillStyle = '#222624'
  //   roundRect(ctx, bx + W * 0.84, by + H * 0.45, 22 * s, 8 * s, 3 * s)
  //   ctx.fill()
  //   ctx.fillStyle = '#ec4b34'
  //   roundRect(ctx, bx + W * 0.86, by + H * 0.42, 16 * s, 3 * s, 1.5 * s)
  //   ctx.fill()
  //
  //   // 8. Задний дождевой фонарь (мигает, как в настоящей Ф-1)
  //   const blink = Math.sin((this.time || t) * 14) > 0
  //   ctx.fillStyle = blink ? '#ff2a1f' : '#801510'
  //   roundRect(ctx, bx + W * 0.09, by + H * 0.38, 4 * s, 7 * s, 1.5 * s)
  //   ctx.fill()
  //
  //   // 9. Передние и задние колёса (ближний план — заднее чуть крупнее)
  //   const wheels = [
  //     { x: bx + W * 0.19, r: 13.5 * s }, // заднее колесо
  //     { x: bx + W * 0.81, r: 12 * s },   // переднее колесо
  //   ]
  //
  //   for (const wObj of wheels) {
  //     ctx.save()
  //     ctx.translate(wObj.x, wheelY)
  //
  //     // Шина
  //     ctx.fillStyle = '#191c1a'
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r, 0, Math.PI * 2)
  //     ctx.fill()
  //
  //     // Красный ободок резины (Soft-состав шин Pirelli!)
  //     ctx.strokeStyle = '#e63922'
  //     ctx.lineWidth = 1.6 * s
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r * 0.76, 0, Math.PI * 2)
  //     ctx.stroke()
  //
  //     // Вращающийся диск (используем this.wheelSpin из вашего кода)
  //     ctx.rotate(this.wheelSpin || 0)
  //     ctx.fillStyle = '#cbd4cd'
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wObj.r * 0.46, 0, Math.PI * 2)
  //     ctx.fill()
  //
  //     ctx.strokeStyle = '#6f7872'
  //     ctx.lineWidth = 1.6 * s
  //     for (let i = 0; i < 3; i++) {
  //       const a = (Math.PI / 3) * i
  //       ctx.beginPath()
  //       ctx.moveTo(Math.cos(a) * wObj.r * 0.46, Math.sin(a) * wObj.r * 0.46)
  //       ctx.lineTo(-Math.cos(a) * wObj.r * 0.46, -Math.sin(a) * wObj.r * 0.46)
  //       ctx.stroke()
  //     }
  //     ctx.restore()
  //   }
  //
  //   ctx.restore()
  // }
  //
  // // ─── Машинка ───
  // drawPlayer(ctx, player, t) {
  //   const s = clamp(this.h / 560, 0.9, 1.5)
  //   const bob = Math.sin(this.time * 7) * 1.1 * s
  //
  //   ctx.save()
  //   ctx.translate(0, bob)
  //
  //   const W = 118 * s
  //   const H = 50 * s
  //   const bx = -W / 2
  //   const by = -H * 0.2
  //
  //   // тень
  //   ctx.fillStyle = 'rgba(24,30,22,0.28)'
  //   ctx.beginPath()
  //   ctx.ellipse(4 * s, by + H * 0.88, W * 0.5, 9 * s, 0, 0, Math.PI * 2)
  //   ctx.fill()
  //
  //   // колёса
  //   const wheelR = 12 * s
  //   const wheelY = by + H * 0.72
  //   for (const wx of [bx + W * 0.19, bx + W * 0.8]) {
  //     ctx.save()
  //     ctx.translate(wx, wheelY)
  //     ctx.fillStyle = '#191c1a'
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wheelR, 0, Math.PI * 2)
  //     ctx.fill()
  //     ctx.rotate(this.wheelSpin)
  //     ctx.fillStyle = '#cbd4cd'
  //     ctx.beginPath()
  //     ctx.arc(0, 0, wheelR * 0.44, 0, Math.PI * 2)
  //     ctx.fill()
  //     ctx.strokeStyle = '#8b948e'
  //     ctx.lineWidth = 1.6 * s
  //     for (let i = 0; i < 3; i++) {
  //       const a = (Math.PI / 3) * i
  //       ctx.beginPath()
  //       ctx.moveTo(Math.cos(a) * wheelR * 0.44, Math.sin(a) * wheelR * 0.44)
  //       ctx.lineTo(-Math.cos(a) * wheelR * 0.44, -Math.sin(a) * wheelR * 0.44)
  //       ctx.stroke()
  //     }
  //     ctx.restore()
  //   }
  //
  //   // мягкое свечение фар
  //   const glow = ctx.createRadialGradient(W * 0.5, 0, 4 * s, W * 0.5 + 70 * s, 0, 150 * s)
  //   glow.addColorStop(0, 'rgba(255,246,198,0.20)')
  //   glow.addColorStop(0.5, 'rgba(255,246,198,0.07)')
  //   glow.addColorStop(1, 'rgba(255,246,198,0)')
  //   ctx.save()
  //   ctx.translate(0, W * 0.0)
  //   ctx.fillStyle = glow
  //   ctx.beginPath()
  //   ctx.ellipse(W * 0.5 + 60 * s, 0, 130 * s, 40 * s, 0, 0, Math.PI * 2)
  //   ctx.fill()
  //   ctx.restore()
  //
  //   // кузов
  //   const body = ctx.createLinearGradient(0, by, 0, by + H * 0.78)
  //   body.addColorStop(0, '#ff8168')
  //   body.addColorStop(0.48, '#ec4b34')
  //   body.addColorStop(1, '#ad2317')
  //   ctx.fillStyle = body
  //   roundRect(ctx, bx, by, W, H * 0.74, 12 * s)
  //   ctx.fill()
  //
  //   // крыша
  //   const roof = ctx.createLinearGradient(0, by - H * 0.44, 0, by + H * 0.22)
  //   roof.addColorStop(0, '#f7604a')
  //   roof.addColorStop(1, '#bb291d')
  //   ctx.fillStyle = roof
  //   roundRect(ctx, bx + W * 0.17, by - H * 0.44, W * 0.44, H * 0.52, 10 * s)
  //   ctx.fill()
  //
  //   // стёкла
  //   const glass = ctx.createLinearGradient(0, by - H * 0.38, 0, by + H * 0.06)
  //   glass.addColorStop(0, '#dcf1fb')
  //   glass.addColorStop(1, '#86b9d6')
  //   ctx.fillStyle = glass
  //   roundRect(ctx, bx + W * 0.21, by - H * 0.38, W * 0.17, H * 0.41, 5 * s)
  //   ctx.fill()
  //   roundRect(ctx, bx + W * 0.42, by - H * 0.38, W * 0.15, H * 0.41, 5 * s)
  //   ctx.fill()
  //
  //   // блик на кузове
  //   ctx.fillStyle = 'rgba(255,255,255,0.26)'
  //   roundRect(ctx, bx + W * 0.05, by + H * 0.09, W * 0.5, 4 * s, 2 * s)
  //   ctx.fill()
  //
  //   // фара и стоп-сигнал
  //   ctx.fillStyle = '#fff6c8'
  //   roundRect(ctx, bx + W - 8 * s, by + H * 0.16, 7 * s, H * 0.17, 3.5 * s)
  //   ctx.fill()
  //   ctx.fillStyle = '#ff3b30'
  //   roundRect(ctx, bx + 2 * s, by + H * 0.18, 5 * s, H * 0.15, 2.5 * s)
  //   ctx.fill()
  //
  //   ctx.restore()
  // }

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
