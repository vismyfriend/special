// GameWorldCircle: отрисовка сцены на canvas.
// Никакой логики игры — только чтение состояния и рисование.

// ─── Настройки вида, которые удобно крутить руками ───
export const VIEW = {
  cellMax: 49,        // Максимальный размер клетки кроссворда, px (было 54)
  cellMin: 16,        // Минимальный размер клетки на маленьких экранах
  cellMaxNarrow: 40,   // потолок, когда canvas уже 420px
  narrowWidth: 420,
  drumBottomGap: 15,  // Отступ барабана от нижнего края, px
}

const PALETTE = {
  bgTop: '#0b1d3a',
  bgBottom: '#070d1a',
  cellBg: '#f8fafc',
  cellBorder: '#22c55e',
  cellSolved: '#16a34a',
  cellSolvedLight: '#34d399',
  letterBg: '#ffffff',
  letterText: '#0f172a',
  selected: '#22c55e',
  selectedText: '#ffffff',
  ring: 'rgba(255,255,255,0.10)',
  ringStroke: 'rgba(255,255,255,0.28)',
  trace: '#4ade80',
  hint: 'rgba(226,232,240,0.75)',
}

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v))
}

function roundRect(ctx, x, y, w, h, r) {
  const k = Math.min(r, w / 2, h / 2)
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

/**
 * Геометрия сцены. Считается на каждый resize/смену уровня.
 * Возвращает всё, что нужно и рендереру, и хит-тесту букв.
 */
export function computeLayout(width, height, level, letters = []) {
  const w = Math.max(1, width)
  const h = Math.max(1, height)
  const pad = 12

  const rows = level?.crossword?.rows || 1
  const cols = level?.crossword?.cols || 1

  const cellCap = w < VIEW.narrowWidth ? VIEW.cellMaxNarrow : VIEW.cellMax


  // Верхняя зона под кроссворд: не больше 56% высоты, но и ровно столько,
  // сколько нужно сетке — остальное отдаём барабану.
  const crossMax = h * 0.56
  const cell = Math.max(
    VIEW.cellMin,
    Math.floor(
      Math.min((w - pad * 2) / cols, (crossMax - pad * 2 - 10) / rows, cellCap)
    )
  )
  const gridW = cols * cell
  const gridH = rows * cell

  const crossH = Math.min(crossMax, gridH + pad * 2 + 16)

  // полоска под подсказку-перевод между сеткой и барабаном
  const hintH = Math.min(46, Math.max(30, (h - crossH) * 0.18))
  const drumTop = crossH + hintH
  // небольшой зазор, чтобы круг не наезжал на слово-подсказку
  const drumStart = drumTop + 12
  const drumH = h - drumTop
  const hintY = crossH + hintH / 2

  const offsetX = Math.round((w - gridW) / 2)
  const offsetY = Math.round(pad + (crossH - pad * 2 - gridH) / 2)

  // ─── барабан ───
  // низ круга не прилипает к краю: VIEW.drumBottomGap
  const drumSpace = Math.max(60, h - VIEW.drumBottomGap - drumStart)
  const cx = w / 2
  const cy = drumStart + drumSpace / 2

  const n = Math.max(1, letters.length)
  const step = (Math.PI * 2) / n

  // Круг с буквами обязан целиком влезть в canvas: и по высоте, и по ширине.
  // Иначе на телефоне барабан уезжает за нижний край.
  const half = Math.max(22, Math.min(drumSpace / 2, w / 2 - 6))

  let ringR = Math.max(16, Math.min(w * 0.36, half * 0.82))
  let letterR = clamp(Math.min((ringR * step) / 2 - 3, half - ringR), 8, 26)

  // если буквы заняли всё место — поджимаем само кольцо
  ringR = Math.max(14, Math.min(ringR, half - letterR))
  letterR = clamp(Math.min((ringR * step) / 2 - 3, half - ringR), 6, 26)

  const centers = letters.map((_, i) => {
    const angle = -Math.PI / 2 + step * i
    return {
      x: cx + Math.cos(angle) * ringR,
      y: cy + Math.sin(angle) * ringR,
    }
  })

  return {
    width: w,
    height: h,
    crossH,
    hintY,
    hintH,
    drumTop,
    drumH,
    cell,
    gridW,
    gridH,
    offsetX,
    offsetY,
    rows,
    cols,
    drum: { cx, cy, ringR, letterR, centers },
    hintButtons: null, // заполняет drawHint, читает обработчик ввода
    drumDiameter: (ringR + letterR + 10) * 2,
    letterR,
    centers,
  }
}

/** Клетки, которые уже открыты (принадлежат разгаданным словам). */
export function solvedCells(level) {
  const set = new Set()
  if (!level) return set
  level.crossword.placements.forEach((p, index) => {
    if (!level.solved.has(index)) return
    for (let i = 0; i < p.upper.length; i++) {
      const r = p.row + (p.dir === 'V' ? i : 0)
      const c = p.col + (p.dir === 'H' ? i : 0)
      set.add(`${r}:${c}`)
    }
  })
  return set
}

function drawBackground(ctx, layout, time) {
  const { width, height } = layout
  const g = ctx.createLinearGradient(0, 0, 0, height)
  g.addColorStop(0, PALETTE.bgTop)
  g.addColorStop(1, PALETTE.bgBottom)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, width, height)

  // мягкое пятно света за кроссвордом
  const glow = ctx.createRadialGradient(
    width / 2, layout.crossH * 0.45, 10,
    width / 2, layout.crossH * 0.45, Math.max(width, layout.crossH) * 0.75
  )
  glow.addColorStop(0, 'rgba(56,189,248,0.10)')
  glow.addColorStop(1, 'rgba(56,189,248,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)
}

/**
 * «Полупрозрачные» буквы: пока игрок ведёт линию и его набор совпадает
 * с началом слова-подсказки, показываем эти буквы в клетках.
 */
export function ghostFor(state, level) {
  if (!state.hintsOn) return null
  if (!level || !state.selection?.length) return null
  const idx = state.hintIndex
  if (idx == null || idx < 0 || level.solved.has(idx)) return null

  const p = level.crossword.placements[idx]
  if (!p) return null

  const word = state.selection.map((i) => state.letters[i] || '').join('')
  if (!word || word[0] !== p.upper[0]) return null

  // дальше буквы могут быть любыми — призрак не сбрасываем,
  // он исчезнет только когда игрок отпустит палец
  return { placement: p, word: word.slice(0, p.upper.length) }
}

function drawGhost(ctx, layout, ghost) {
  if (!ghost) return
  const { cell, offsetX, offsetY } = layout
  const radius = Math.max(4, Math.round(cell * 0.16))
  const { placement, word } = ghost

  for (let i = 0; i < word.length; i++) {
    const row = placement.row + (placement.dir === 'V' ? i : 0)
    const col = placement.col + (placement.dir === 'H' ? i : 0)
    const x = offsetX + col * cell
    const y = offsetY + row * cell

    ctx.save()
    ctx.fillStyle = 'rgba(34,197,94,0.18)'
    roundRect(ctx, x + 1, y + 1, cell - 2, cell - 2, radius)
    ctx.fill()
    ctx.restore()

    ctx.save()
    ctx.fillStyle = 'rgba(15,101,58,0.45)'
    ctx.font = `800 ${Math.round(cell * 0.56)}px "Helvetica Neue", system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(word[i], x + cell / 2, y + cell / 2 + cell * 0.03)
    ctx.restore()
  }
}

function drawCrossword(ctx, layout, level, solved, time) {
  if (!level) return
  const { cell, offsetX, offsetY } = layout
  const radius = Math.max(4, Math.round(cell * 0.16))

  for (const c of level.crossword.cells.values()) {
    const x = offsetX + c.col * cell
    const y = offsetY + c.row * cell
    const open = solved.has(`${c.row}:${c.col}`)

    ctx.save()
    if (open) {
      const g = ctx.createLinearGradient(x, y, x, y + cell)
      g.addColorStop(0, PALETTE.cellSolvedLight)
      g.addColorStop(1, PALETTE.cellSolved)
      ctx.fillStyle = g
    } else {
      ctx.fillStyle = PALETTE.cellBg
    }

    ctx.shadowColor = 'rgba(2,6,23,0.45)'
    ctx.shadowBlur = 10
    ctx.shadowOffsetY = 3
    roundRect(ctx, x + 1, y + 1, cell - 2, cell - 2, radius)
    ctx.fill()
    ctx.restore()

    ctx.save()
    ctx.strokeStyle = open ? 'rgba(255,255,255,0.55)' : PALETTE.cellBorder
    ctx.lineWidth = Math.max(1.5, cell * 0.05)
    roundRect(ctx, x + 1, y + 1, cell - 2, cell - 2, radius)
    ctx.stroke()
    ctx.restore()

    if (open) {
      ctx.save()
      ctx.fillStyle = '#ffffff'
      ctx.font = `800 ${Math.round(cell * 0.56)}px "Helvetica Neue", system-ui, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(c.letter, x + cell / 2, y + cell / 2 + cell * 0.03)
      ctx.restore()
    }
  }
}

function drawDrum(ctx, layout, letters, selection, pointer, time, dragging, alpha = 1) {
  const { cx, cy, ringR, letterR, centers } = layout.drum

  if (alpha <= 0.01) return
  ctx.save()
  ctx.globalAlpha = alpha

  // подложка барабана
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, ringR + letterR + 10, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(255,255,255,0.045)'
  ctx.fill()
  ctx.strokeStyle = PALETTE.ringStroke
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(cx, cy, ringR - letterR - 12, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'
  ctx.setLineDash([6, 8])
  ctx.stroke()
  ctx.restore()

  // линия выделения
  if (selection.length) {
    const pts = selection.map(i => centers[i]).filter(Boolean)
    ctx.save()
    ctx.strokeStyle = PALETTE.trace
    ctx.lineWidth = Math.max(5, letterR * 0.42)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.shadowColor = 'rgba(74,222,128,0.55)'
    ctx.shadowBlur = 14
    ctx.beginPath()
    ctx.moveTo(pts[0].x, pts[0].y)
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
    if (dragging && pointer) ctx.lineTo(pointer.x, pointer.y)
    ctx.stroke()
    ctx.restore()
  }

  // буквы
  letters.forEach((letter, i) => {
    const { x, y } = centers[i]
    const active = selection.includes(i)
    const r = letterR * (active ? 1.12 : 1)

    ctx.save()
    ctx.shadowColor = 'rgba(2,6,23,0.5)'
    ctx.shadowBlur = 12
    ctx.shadowOffsetY = 3
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = active ? PALETTE.selected : PALETTE.letterBg
    ctx.fill()
    ctx.restore()

    ctx.save()
    ctx.strokeStyle = active ? 'rgba(255,255,255,0.85)' : 'rgba(15,23,42,0.12)'
    ctx.lineWidth = active ? 3 : 1.5
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.stroke()
    ctx.restore()

    ctx.save()
    ctx.fillStyle = active ? PALETTE.selectedText : PALETTE.letterText
    ctx.font = `800 ${Math.round(r * 1.05)}px "Helvetica Neue", system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(letter, x, y + r * 0.04)
    ctx.restore()
  })

  ctx.restore()
}

function drawFlash(ctx, layout, state, time) {
  const flash = state.flash
  if (!flash) return
  const left = flash.until - Date.now()
  if (left <= 0) {
    state.flash = null
    return
  }
  const alpha = clamp(left / 450, 0, 1) * 0.18
  ctx.save()
  ctx.fillStyle =
    flash.type === 'solved'
      ? `rgba(34,197,94,${alpha})`
      : flash.type === 'bonus'
        ? `rgba(250,204,21,${alpha})`
        : `rgba(239,68,68,${alpha})`
  ctx.fillRect(0, 0, layout.width, layout.height)
  ctx.restore()
}

const ARROW_R = 15

function drawArrowButton(ctx, btn, dir) {
  ctx.save()
  ctx.beginPath()
  ctx.arc(btn.x, btn.y, btn.r, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(255,255,255,0.07)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  ctx.strokeStyle = '#e2e8f0'
  ctx.lineWidth = 2.5
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const k = dir < 0 ? -1 : 1
  ctx.beginPath()
  ctx.moveTo(btn.x - k * 3.5, btn.y - 5.5)
  ctx.lineTo(btn.x + k * 3.5, btn.y)
  ctx.lineTo(btn.x - k * 3.5, btn.y + 5.5)
  ctx.stroke()
  ctx.restore()
}

function drawHint(ctx, layout, state, level) {
  layout.hintButtons = null

  const { width, hintY } = layout

  // уровень пройден — подсказки больше нет
  if (!state.hint) {
    if (state.status === 'levelDone' || state.status === 'done') {
      ctx.save()
      ctx.fillStyle = '#4ade80'
      ctx.font = '700 17px "Helvetica Neue", system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('Уровень пройден!', width / 2, hintY)
      ctx.restore()
    }
    return
  }

  const openCount = level ? level.crossword.placements.length - level.solved.size : 0
  const showArrows = openCount > 1
  const arrowSpace = showArrows ? 2 * (ARROW_R * 2 + 8) : 0

  const text = state.hint.prompt
  const maxW = width - 36 - arrowSpace
  let fs = 17
  ctx.save()
  ctx.font = `700 ${fs}px "Helvetica Neue", system-ui, sans-serif`
  while (ctx.measureText(text).width > maxW - 30 && fs > 10) {
    fs--
    ctx.font = `700 ${fs}px "Helvetica Neue", system-ui, sans-serif`
  }

  const tw = ctx.measureText(text).width
  const pillW = Math.min(tw + 34, maxW)
  const pillH = Math.max(30, fs + 16)
  const x = (width - pillW) / 2
  const y = hintY - pillH / 2

  ctx.fillStyle = 'rgba(255,255,255,0.08)'
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'
  ctx.lineWidth = 1.5
  roundRect(ctx, x, y, pillW, pillH, pillH / 2)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#e2e8f0'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, width / 2, hintY + 1)
  ctx.restore()

  if (showArrows) {
    const prev = { x: x - ARROW_R - 8, y: hintY, r: ARROW_R }
    const next = { x: x + pillW + ARROW_R + 8, y: hintY, r: ARROW_R }
    drawArrowButton(ctx, prev, -1)
    drawArrowButton(ctx, next, 1)
    layout.hintButtons = { prev, next }
  }
}

/** Длительность анимации «мозг + прогресс» перед следующим уровнем. */
export const LEVEL_ANIM_MS = 2000

function easeOutBack(p) {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2)
}

/**
 * Финальная анимация уровня: мозг растёт от уровня к уровню,
 * вокруг него — кольцо из сегментов по числу уровней.
 */
function drawLevelComplete(ctx, layout, state, elapsed) {
  const total = Math.max(1, state.levels.length)
  const idx = Math.min(state.levelIndex, total - 1)
  const { cx, cy } = layout.drum

  // мозг растёт: на первом уровне ~0.42 диаметра круга, на последнем — как круг
  const grow = total > 1 ? idx / (total - 1) : 1
  const wanted = layout.drumDiameter * (0.42 + 0.58 * grow)

  // кольцо вместе с подписями должно влезть в canvas
  const maxRing = Math.min(layout.width / 2 - 14, (layout.height - 78) / 2)
  const ringR = Math.max(40, Math.min(wanted / 2 + 18, maxRing))

  // если мозг большой — поднимаем центр, чтобы кольцо не обрезалось снизу
  const animCy = clamp(cy, ringR + 12, layout.height - ringR - 64)
  const animCx = cx

  const brainSize = Math.max(20, (ringR - 15) * 2)
  const appear = clamp((elapsed - 60) / 420, 0, 1)
  const size = brainSize * Math.max(0.001, easeOutBack(appear))

  // затемнение под анимацией
  ctx.save()
  ctx.fillStyle = 'rgba(4,10,20,0.55)'
  ctx.fillRect(0, 0, layout.width, layout.height)
  ctx.restore()

  // свечение
  ctx.save()
  const glow = ctx.createRadialGradient(animCx, animCy, 4, animCx, animCy, brainSize * 0.72)
  glow.addColorStop(0, 'rgba(74,222,128,0.32)')
  glow.addColorStop(1, 'rgba(74,222,128,0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(animCx, animCy, brainSize * 0.72, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // сам мозг
  ctx.save()
  ctx.font = `${Math.round(size)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('🧠', animCx, animCy - size * 0.02)
  ctx.restore()

  // кольцо-прогресс: сегмент на каждый уровень
  const seg = (Math.PI * 2) / total
  const gap = Math.min(0.26, seg * 0.22)
  const fillP = clamp((elapsed - 220) / 1100, 0, 1)

  for (let i = 0; i < total; i++) {
    const a0 = -Math.PI / 2 + i * seg + gap / 2
    const a1 = -Math.PI / 2 + (i + 1) * seg - gap / 2

    ctx.save()
    ctx.lineCap = 'round'
    ctx.lineWidth = 8
    ctx.strokeStyle = 'rgba(255,255,255,0.13)'
    ctx.beginPath()
    ctx.arc(animCx, animCy, ringR, a0, a1)
    ctx.stroke()

    let endA = a0
    if (i < idx) endA = a1
    else if (i === idx) endA = a0 + (a1 - a0) * fillP

    if (endA > a0 + 0.001) {
      ctx.strokeStyle = '#22c55e'
      ctx.shadowColor = 'rgba(74,222,128,0.55)'
      ctx.shadowBlur = 12
      ctx.beginPath()
      ctx.arc(animCx, animCy, ringR, a0, endA)
      ctx.stroke()
    }
    ctx.restore()
  }

  // подписи под кольцом
  const labelY = Math.min(animCy + ringR + 30, layout.height - 28)
  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#e2e8f0'
  ctx.font = '700 16px "Helvetica Neue", system-ui, sans-serif'
  ctx.fillText(`Уровень ${idx + 1} из ${total}`, animCx, labelY)
  ctx.fillStyle = 'rgba(148,163,184,0.95)'
  ctx.font = '600 13px "Helvetica Neue", system-ui, sans-serif'
  ctx.fillText(
    idx + 1 >= total ? 'Игра окончена' : 'Следующий уровень…',
    animCx,
    labelY + 20
  )
  ctx.restore()
}

/**
 * Полная отрисовка кадра.
 * @param {CanvasRenderingContext2D} ctx
 * @param {{ layout, state, level, pointer, dragging, confetti }} scene
 */
export function drawScene(ctx, scene) {
  const { layout, state, level, pointer, dragging, confetti } = scene
  const time = performance.now() / 1000

  const done = state.status === 'levelDone' || state.status === 'done'
  const elapsed = done && state.levelDoneAt ? Date.now() - state.levelDoneAt : 0
  const drumAlpha = done ? clamp(1 - elapsed / 220, 0, 1) : 1

  ctx.clearRect(0, 0, layout.width, layout.height)
  drawBackground(ctx, layout, time)

  const ghost = done ? null : ghostFor(state, level)

  if (done) {
    // сетка плавно уходит на второй план, освобождая место мозгу
    const fade = clamp(1 - elapsed / 420, 0.35, 1)
    ctx.save()
    ctx.globalAlpha = fade
    drawCrossword(ctx, layout, level, solvedCells(level), time)
    ctx.restore()
  } else {
    drawCrossword(ctx, layout, level, solvedCells(level), time)
    drawGhost(ctx, layout, ghost)
  }

  if (!done) {
    drawDrum(ctx, layout, state.letters, state.selection, pointer, time, dragging, 1)
    drawHint(ctx, layout, state, level)
  } else {
    if (drumAlpha > 0) {
      drawDrum(ctx, layout, state.letters, state.selection, pointer, time, dragging, drumAlpha)
    }
    drawLevelComplete(ctx, layout, state, elapsed)
  }

  drawFlash(ctx, layout, state, time)
  if (confetti) confetti.draw(ctx)
}
