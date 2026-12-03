// GameWorldCircle: генератор кроссворда.
//
// Чистый модуль без зависимостей от Vue и canvas — можно тестировать в node.
// Задача: из N слов собрать связную сетку пересечений и вернуть её в виде
// клеток с координатами, чтобы рендерер просто рисовал прямоугольники.
//
// Координаты локальные (могут быть отрицательными) — наружу отдаём
// уже нормализованные: минимальный row/col = 0.

const DIRS = {
  H: { dr: 0, dc: 1 },
  V: { dr: 1, dc: 0 },
}

const key = (r, c) => `${r}:${c}`

// Латиница и кириллица, которые в обычных шрифтах выглядят одинаково.
// Нужны, чтобы «O» (латинская) и «О» (русская) не считались разными буквами.
const CYR_TO_LAT = {
  'А': 'A', 'В': 'B', 'С': 'C', 'Е': 'E', 'Н': 'H', 'К': 'K',
  'М': 'M', 'О': 'O', 'Р': 'P', 'Т': 'T', 'Х': 'X',
}
const LAT_TO_CYR = {
  A: 'А', B: 'В', C: 'С', E: 'Е', H: 'Н', K: 'К',
  M: 'М', O: 'О', P: 'Р', T: 'Т', X: 'Х',
}

/**
 * Приводит похожие буквы к одному алфавиту.
 * @param {string} word — уже в верхнем регистре
 * @param {'latin'|'cyrillic'|'any'} alphabet
 */
export function foldHomoglyphs(word, alphabet = 'any') {
  const map = alphabet === 'latin' ? CYR_TO_LAT : alphabet === 'cyrillic' ? LAT_TO_CYR : null
  if (!map) return word
  let out = ''
  for (const ch of word) out += map[ch] || ch
  return out
}

/**
 * ' right now ' → 'RIGHTNOW'; оставляем латиницу и кириллицу.
 * alphabet — к какому алфавиту привести похожие буквы.
 */
export function normalizeWord(word, alphabet = 'any') {
  const upper = String(word || '')
    .toUpperCase()
    .replace(/[^A-ZА-ЯЁ]/g, '')
  return foldHomoglyphs(upper, alphabet)
}

function shuffle(arr, random = Math.random) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Можно ли поставить слово так, чтобы оно не ломало уже стоящие.
 * Проверяем: границы спереди/сзади, совпадение букв в пересечениях и
 * отсутствие «случайных» соседей сбоку (иначе получаются склеенные слова).
 */
function canPlace(grid, word, row, col, dir) {
  const { dr, dc } = DIRS[dir]
  const len = word.length

  if (grid.has(key(row - dr, col - dc))) return false
  if (grid.has(key(row + dr * len, col + dc * len))) return false

  let intersections = 0
  for (let i = 0; i < len; i++) {
    const r = row + dr * i
    const c = col + dc * i
    const exists = grid.get(key(r, c))

    if (exists) {
      if (exists !== word[i]) return false
      intersections++
      continue
    }

    // боковые соседи: для горизонтали — сверху/снизу, для вертикали — слева/справа
    const sr = dir === 'H' ? 1 : 0
    const sc = dir === 'H' ? 0 : 1
    if (grid.has(key(r - sr, c - sc))) return false
    if (grid.has(key(r + sr, c + sc))) return false
  }

  return intersections > 0 ? intersections : 0
}

function measure(placed) {
  let minR = Infinity
  let maxR = -Infinity
  let minC = Infinity
  let maxC = -Infinity
  for (const p of placed) {
    const endR = p.row + (p.dir === 'V' ? p.word.length - 1 : 0)
    const endC = p.col + (p.dir === 'H' ? p.word.length - 1 : 0)
    minR = Math.min(minR, p.row)
    maxR = Math.max(maxR, endR)
    minC = Math.min(minC, p.col)
    maxC = Math.max(maxC, endC)
  }
  return { minR, maxR, minC, maxC, rows: maxR - minR + 1, cols: maxC - minC + 1 }
}

/**
 * @param {string[]} inputWords
 * @param {{ random?: () => number }} [options]
 * @returns {{
 *   words: Array<{ text: string, upper: string, placement: object }>,
 *   placements: Array<{ word: string, upper: string, row: number, col: number, dir: 'H'|'V', isolated: boolean }>,
 *   cells: Map<string, { row: number, col: number, letter: string, owners: Array<{ index: number, pos: number }> }>,
 *   rows: number, cols: number,
 *   unplaced: string[]
 * }}
 */
export function buildCrossword(inputWords = [], { random = Math.random } = {}) {
  const seen = new Set()
  const words = []
  for (const raw of inputWords) {
    const text = String(raw || '').trim()
    const upper = normalizeWord(text)
    if (upper.length < 2 || upper.length > 16) continue
    if (seen.has(upper)) continue
    seen.add(upper)
    words.push({ text, upper })
  }

  if (!words.length) {
    return { words: [], placements: [], cells: new Map(), rows: 0, cols: 0, unplaced: [] }
  }

  // Первое слово — самое длинное: от него удобнее цепляться.
  const sorted = [...words].sort((a, b) => b.upper.length - a.upper.length)

  const grid = new Map() // 'r:c' → буква
  const placements = []
  const unplaced = []

  const apply = (item, row, col, dir, isolated = false) => {
    const { dr, dc } = DIRS[dir]
    const added = []
    for (let i = 0; i < item.upper.length; i++) {
      const k = key(row + dr * i, col + dc * i)
      if (!grid.has(k)) added.push(k)
      grid.set(k, item.upper[i])
    }
    const placement = {
      word: item.text,
      upper: item.upper,
      row,
      col,
      dir,
      isolated,
      added,
    }
    placements.push(placement)
    return placement
  }

  // Откат последнего слова (нужно для перебора вариантов).
  const undo = () => {
    const p = placements.pop()
    if (!p) return
    for (const k of p.added) grid.delete(k)
  }

  // Все варианты постановки слова в текущую сетку, лучшие — первыми.
  const candidatesFor = (item) => {
    const candidates = []

    for (const placed of placements) {
      for (let i = 0; i < placed.upper.length; i++) {
        const pc = placed.upper[i]
        const pr = placed.row + (placed.dir === 'V' ? i : 0)
        const pcol = placed.col + (placed.dir === 'H' ? i : 0)

        for (const dir of ['H', 'V']) {
          if (dir === placed.dir) continue // пересечение только поперёк

          for (let j = 0; j < item.upper.length; j++) {
            if (item.upper[j] !== pc) continue
            const { dr, dc } = DIRS[dir]
            const row = pr - dr * j
            const col = pcol - dc * j
            const inter = canPlace(grid, item.upper, row, col, dir)
            if (!inter) continue

            const probe = [...placements, { word: item.text, upper: item.upper, row, col, dir }]
            const box = measure(probe)
            // компактная сетка лучше: штрафуем за площадь
            const area = box.rows * box.cols
            const score = inter * 40 - area + random() * 3
            candidates.push({ row, col, dir, score })
          }
        }
      }
    }

    candidates.sort((a, b) => b.score - a.score)
    return candidates
  }

  // ─── перебор с откатом ───
  // Порядок: каждый раз берём слово, у которого меньше всего вариантов
  // (MRV). Если зашли в тупик — откатываемся и пробуем другой вариант.
  // Бюджет шагов страхует от взрыва на неудачных наборах.
  const BUDGET = 4000
  let visits = 0

  const solve = (rest) => {
    if (!rest.length) return true
    if (++visits > BUDGET) return false

    let pickIndex = -1
    let pickCands = null

    for (let i = 0; i < rest.length; i++) {
      const candidates = candidatesFor(rest[i])
      if (!candidates.length) return false // это слово некуда ставить
      if (!pickCands || candidates.length < pickCands.length) {
        pickCands = candidates
        pickIndex = i
      }
    }

    const item = rest[pickIndex]
    const tail = rest.filter((_, i) => i !== pickIndex)

    for (const c of pickCands) {
      apply(item, c.row, c.col, c.dir)
      if (solve(tail)) return true
      undo()
    }

    return false
  }

  // Первое слово — самое длинное, по центру: от него удобнее цепляться.
  const first = sorted[0]
  apply(first, 0, 0, 'H')

  const solvedAll = solve(sorted.slice(1))

  if (!solvedAll) {
    // Набор слов не складывается в связную сетку. Собираем лучший вариант
    // жадно, а остальные ставим отдельными строками ниже (помечаем isolated).
    placements.length = 0
    grid.clear()
    visits = 0
    apply(first, 0, 0, 'H')

    const rest = sorted.slice(1)
    let guard = 0

    while (rest.length && guard++ < 200) {
      let best = null
      let bestIndex = -1

      for (let i = 0; i < rest.length; i++) {
        const candidates = candidatesFor(rest[i])
        if (candidates.length && (!best || candidates.length > best.length)) {
          best = candidates
          bestIndex = i
        }
      }

      if (!best) break
      const item = rest.splice(bestIndex, 1)[0]
      apply(item, best[0].row, best[0].col, best[0].dir)
    }

    for (const item of rest) {
      const box = measure(placements)
      apply(item, box.maxR + 2, box.minC, 'H', true)
      unplaced.push(item.text)
    }
  }

  // ─── нормализация координат ───
  const box = measure(placements)
  const shiftR = -box.minR
  const shiftC = -box.minC
  for (const p of placements) {
    p.row += shiftR
    p.col += shiftC
  }

  const cells = new Map()
  placements.forEach((p, index) => {
    for (let i = 0; i < p.upper.length; i++) {
      const row = p.row + (p.dir === 'V' ? i : 0)
      const col = p.col + (p.dir === 'H' ? i : 0)
      const k = key(row, col)
      let cell = cells.get(k)
      if (!cell) {
        cell = { row, col, letter: p.upper[i], owners: [] }
        cells.set(k, cell)
      }
      cell.owners.push({ index, pos: i })
    }
  })

  return {
    words,
    placements,
    cells,
    rows: box.rows,
    cols: box.cols,
    unplaced,
  }
}

/**
 * Сколько клеток в слове уже открыто (для подсказок/прогресса).
 * solvedWords — Set индексов размещённых слов.
 */
export function letterAt(crossword, row, col) {
  return crossword.cells.get(key(row, col))?.letter || ''
}

export { key as cellKey, shuffle }
