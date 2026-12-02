// GameWorldCircle: игровое состояние.
// Чистая логика без Vue и canvas: её можно тестировать в node
// и переиспользовать в превью-странице и в Vue-компоненте.
//
// Режимы:
//   'ru-en' — подсказка по-русски, собираем английское слово (по умолчанию)
//   'en-ru' — подсказка по-английски, собираем русское слово (кнопка ↺)

import { buildCrossword, normalizeWord } from './crossword.js'
import { isKnownWord } from './dictionary.js'

export const DEFAULT_LEVEL_SIZES = [2, 3, 4, 4, 4]

export const MODES = {
  'ru-en': { prompt: 'ru', answer: 'eng', label: ' Переведи на английский' },
  'en-ru': { prompt: 'eng', answer: 'ru', label: 'Переведи на русский' },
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
 * Барабан на уровень: все буквы всех слов уровня.
 * Одинаковые буквы схлопываются до максимума по слову:
 * "letter" + "tea" → t×2, e×2, l, r, a (а не 4 t и 3 e).
 */
export function buildDrumForWords(words, random = Math.random) {
  const counts = new Map()

  for (const word of words) {
    const local = new Map()
    for (const ch of word) local.set(ch, (local.get(ch) || 0) + 1)
    for (const [ch, n] of local) {
      counts.set(ch, Math.max(counts.get(ch) || 0, n))
    }
  }

  const letters = []
  for (const [ch, n] of counts) {
    for (let i = 0; i < n; i++) letters.push(ch)
  }

  return shuffle(letters, random)
}

/**
 * Подбирает из пула такие `size` слов, чтобы кроссворд получился связным.
 * Несколько случайных попыток, лучшая — по «одиноким» словам и компактности.
 */
export function pickWordsForLevel(pool, size, { attempts = 40, random = Math.random } = {}) {
  const take = Math.min(size, pool.length)
  let best = null

  for (let attempt = 0; attempt < attempts; attempt++) {
    const subset = shuffle(pool, random).slice(0, take)
    const crossword = buildCrossword(subset.map(w => w.answer), { random })
    const isolated = crossword.unplaced.length
    const area = crossword.rows * crossword.cols
    const score = isolated * 1000 + area

    if (!best || score < best.score) {
      best = { score, subset, crossword }
    }
    if (isolated === 0 && attempt >= 3) break
  }

  return best
}

/** Одно слово в нужном языке: без пробелов, дефисов и цифр. */
function cleanAnswer(raw) {
  const value = String(raw || '').trim()
  if (!value) return ''
  if (!/^[a-zA-Zа-яА-ЯёЁ-]+$/.test(value)) return '' // фразы и пунктуацию не берём
  if (!/^[a-zA-Zа-яА-ЯёЁ]+$/.test(value)) return '' // дефисы тоже мимо
  const upper = normalizeWord(value)
  if (upper.length < 3 || upper.length > 12) return ''
  return upper
}

/**
 * @param {Object} options
 * @param {Array<{id?, eng, ru?, hint?}>} options.words — слова миссии
 * @param {'ru-en'|'en-ru'} [options.mode]
 * @param {number[]} [options.levelSizes] — [2, 3, 4, 4, 4]
 * @param {() => number} [options.random]
 */
export function createGameWorldGame({
  words = [],
  mode = 'ru-en',
  levelSizes = DEFAULT_LEVEL_SIZES,
  random = Math.random,
} = {}) {
  const config = MODES[mode] || MODES['ru-en']

  // ─── пул: только одиночные слова в языке-ответе ───
  const seen = new Set()
  const pool = []

  for (const w of words) {
    const answer = cleanAnswer(w?.[config.answer])
    if (!answer) continue
    if (seen.has(answer)) continue

    const prompt = String(w?.[config.prompt] || '').trim()
    if (!prompt) continue

    seen.add(answer)
    pool.push({
      id: w?.id,
      eng: w?.eng || '',
      ru: w?.ru || '',
      prompt,
      answer,
    })
  }

  const byAnswer = new Map(pool.map(w => [w.answer, w]))
  // мини-словарь для бонусных слов: все ответы набора
  const missionWords = new Set(pool.map(w => w.answer))

  const state = {
    mode,
    levels: [],
    levelIndex: 0,
    stars: 0,
    score: 0,
    selection: [],
    letters: [],
    hint: null, // { prompt, answer, length }
    status: 'idle', // idle | playing | levelDone | done
    lastResult: null,
    lastSolved: null, // { index, placement } — для конфетти в нужном месте
    levelDoneAt: 0, // когда закончился уровень (мс) — для анимации мозга
    flash: null,
  }

  // ─── уровни ───
  const buildLevels = () => {
    state.levels = []
    let left = [...pool]

    for (let i = 0; i < levelSizes.length && left.length; i++) {
      const picked = pickWordsForLevel(left, levelSizes[i], { random })
      if (!picked || !picked.subset.length) break

      const used = new Set(picked.subset.map(w => w.answer))
      left = left.filter(w => !used.has(w.answer))

      state.levels.push({
        index: i,
        words: picked.subset,
        crossword: picked.crossword,
        solved: new Set(), // индексы в crossword.placements
      })
    }
  }

  const level = () => state.levels[state.levelIndex] || null

  const unsolved = (lv) =>
    lv.crossword.placements
      .map((p, i) => ({ placement: p, index: i }))
      .filter(({ index }) => !lv.solved.has(index))

  const rebuildDrum = () => {
    const lv = level()
    if (!lv) {
      state.letters = []
      state.hint = null
      return
    }
    state.letters = buildDrumForWords(lv.crossword.placements.map(p => p.upper), random)
    state.selection = []
    refreshHint()
  }

  const refreshHint = () => {
    const lv = level()
    if (!lv) {
      state.hint = null
      return
    }
    const open = unsolved(lv)
    if (!open.length) {
      state.hint = null
      return
    }
    // подсказка — первое неразгаданное слово
    const item = byAnswer.get(open[0].placement.upper)
    state.hint = item
      ? { prompt: item.prompt, answer: item.answer, length: item.answer.length }
      : { prompt: open[0].placement.word, answer: open[0].placement.upper, length: open[0].placement.upper.length }
  }

  const resetProgress = () => {
    state.stars = 0
    state.score = 0
    state.lastResult = null
    state.lastSolved = null
    state.levelDoneAt = 0
    state.flash = null
    state.selection = []
  }

  // ─── публичный API ───
  const api = {
    get state() {
      return state
    },
    get mode() {
      return state.mode
    },
    get level() {
      return level()
    },
    get totalLevels() {
      return state.levels.length
    },
    get hint() {
      return state.hint
    },
    get totalWords() {
      return state.levels.reduce((sum, lv) => sum + lv.crossword.placements.length, 0)
    },
    get solvedWords() {
      return state.levels.reduce((sum, lv) => sum + lv.solved.size, 0)
    },
    get isLevelComplete() {
      const lv = level()
      return !!lv && lv.solved.size >= lv.crossword.placements.length
    },
    get isGameComplete() {
      return state.levelIndex >= state.levels.length - 1 && api.isLevelComplete
    },

    /** Начать заново: слова перемешиваются, в уровни попадут другие. */
    restart() {
      resetProgress()
      buildLevels()
      state.levelIndex = 0
      state.status = state.levels.length ? 'playing' : 'done'
      rebuildDrum()
    },

    start() {
      api.restart()
    },

    nextLevel() {
      if (state.levelIndex >= state.levels.length - 1) {
        state.status = 'done'
        state.hint = null
        return false
      }
      state.levelIndex++
      state.status = 'playing'
      state.lastResult = null
      state.lastSolved = null
      state.levelDoneAt = 0
      rebuildDrum()
      return true
    },

    /** Индекс буквы под курсором (или -1). */
    letterIndexAt(x, y, drum) {
      const centers = drum?.centers || []
      const radius = drum?.radius ?? drum?.letterR ?? 20
      for (let i = 0; i < centers.length; i++) {
        const dx = x - centers[i].x
        const dy = y - centers[i].y
        if (dx * dx + dy * dy <= radius * radius) return i
      }
      return -1
    },

    begin(index) {
      if (state.status !== 'playing' || index < 0) return
      state.selection = [index]
    },

    extend(index) {
      if (state.status !== 'playing' || index < 0) return
      if (!state.selection.length) return
      const last = state.selection[state.selection.length - 1]
      if (last === index) return
      if (state.selection.includes(index)) return
      state.selection.push(index)
    },

    resetSelection() {
      state.selection = []
    },

    get selectionWord() {
      return state.selection.map(i => state.letters[i] || '').join('')
    },

    /**
     * Отпустили указатель:
     * { type: 'solved'|'bonus'|'wrong'|'short', word, points }
     */
    release(now = Date.now()) {
      const lv = level()
      const word = api.selectionWord
      state.selection = []
      if (!lv || state.status !== 'playing') return { type: 'short', word }
      if (word.length < 2) return { type: 'short', word }

      const index = lv.crossword.placements.findIndex(
        (p, i) => p.upper === word && !lv.solved.has(i)
      )

      if (index >= 0) {
        lv.solved.add(index)
        const points = 10 + word.length
        state.score += points
        state.lastResult = { type: 'solved', word, points }
        state.lastSolved = { index, placement: lv.crossword.placements[index] }
        state.flash = { type: 'solved', until: now + 500 }
        refreshHint()
        if (api.isLevelComplete) {
          state.status = api.isGameComplete ? 'done' : 'levelDone'
          state.levelDoneAt = now
        }
        return state.lastResult
      }

      // нет в кроссворде, но слово существует — бонусная звезда
      const known = isKnownWord(word) || missionWords.has(word)
      if (word.length >= 3 && known) {
        state.stars++
        state.lastResult = { type: 'bonus', word, points: 1 }
        state.flash = { type: 'bonus', until: now + 700 }
        return state.lastResult
      }

      state.lastResult = { type: 'wrong', word, points: 0 }
      state.flash = { type: 'wrong', until: now + 450 }
      return state.lastResult
    },
  }

  buildLevels()
  state.status = state.levels.length ? 'playing' : 'done'
  rebuildDrum()

  return api
}
