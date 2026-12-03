// GameWorldCircle: связка «состояние игры ↔ движок ↔ звук».
// Vue-компонент остаётся тонким: он только держит canvas и HUD.

import { reactive, shallowRef } from 'vue'
import { createGameWorldGame } from './game/state.js'
import { computeLayout, drawScene, LEVEL_ANIM_MS } from './game/renderer.js'
import { createConfetti } from './game/confetti.js'

/**
 * @param {import('../specialEngine/CanvasEngine').CanvasEngine} engine
 * @param {Object} options
 * @param {Array<{id, eng, ru, hint}>} options.words
 * @param {string|null} [options.audioSrc] — фоновая музыка (null → без звука)
 * @param {number} [options.volume]
 * @param {Object} [options.hud] — reactive-объект для шапки (его читает шаблон)
 * @param {'ru-en'|'en-ru'} [options.mode] — направление перевода
 */
export function useGameWorldCircle(engine, {
  words = [],
  audioSrc = null,
  volume = 0.35,
  hud = reactive({}),
  mode = 'ru-en',
} = {}) {
  const sourceWords = words
  let game = createGameWorldGame({ words: sourceWords, mode })
  const lastResult = shallowRef(null)

  let layout = computeLayout(engine.width, engine.height, game.level, game.state.letters)
  let dragging = false
  let audio = null
  let finishShown = false
  const confetti = createConfetti()

  // кадровый тик: конфетти + автопереход после анимации мозга
  engine.onUpdate = (dt) => tick(dt)

  // ─── звук ───
  function ensureAudio() {
    if (!audioSrc) return null
    if (!audio) {
      audio = new Audio(audioSrc)
      audio.loop = true
      audio.volume = volume
    }
    return audio
  }

  function playMusic() {
    const a = ensureAudio()
    if (!a) return
    a.play().catch(() => {
      // автоплей заблокирован — включится по следующему клику
    })
  }

  function stopMusic() {
    if (!audio) return
    audio.pause()
    audio.currentTime = 0
  }

  // ─── HUD ───
  function syncHud() {
    const s = game.state
    hud.level = s.levelIndex
    hud.totalLevels = game.totalLevels
    hud.stars = s.stars
    hud.score = s.score
    hud.mode = game.mode
    hud.hintsOn = game.hintsOn
    hud.penalty = game.pendingPenalty
    hud.solved = game.solvedWords
    hud.totalWords = game.totalWords
    hud.levelDone = s.status === 'levelDone'
    hud.finished = finishShown
  }

  // ─── конфетти ───
  function burstSolved() {
    const p = game.state.lastSolved?.placement
    if (!p) return
    const { cell, offsetX, offsetY } = layout
    const x = p.dir === 'H'
      ? offsetX + (p.col + p.upper.length / 2) * cell
      : offsetX + (p.col + 0.5) * cell
    const y = p.dir === 'H'
      ? offsetY + (p.row + 0.5) * cell
      : offsetY + (p.row + p.upper.length / 2) * cell
    confetti.burst(x, y, { count: 22, power: 340, life: 1.2 })
  }

  function burstLevel() {
    const { cx, cy } = layout.drum
    confetti.burst(cx, cy, { count: 70, power: 760, life: 1.9 })
  }

  // ─── кадровый тик ───
  function tick(dt = 0.016) {
    confetti.update(dt)

    const s = game.state
    if (!s.levelDoneAt) return
    if (Date.now() - s.levelDoneAt < LEVEL_ANIM_MS) return

    if (s.status === 'levelDone') {
      game.nextLevel()
      relayout()
      syncHud()
    } else if (s.status === 'done' && !finishShown) {
      finishShown = true
      hud.finished = true
    }
  }

  function relayout() {
    layout = computeLayout(engine.width, engine.height, game.level, game.state.letters)
  }

  // ─── жизненный цикл ───
  function start() {
    game.start()
    finishShown = false
    confetti.clear()
    hud.started = true
    relayout()
    syncHud()
    playMusic()
    engine.start()
  }

  function restart() {
    finishShown = false
    confetti.clear()
    game.restart()
    relayout()
    syncHud()
    engine.resume()
  }

  function nextLevel() {
    finishShown = false
    game.nextLevel()
    relayout()
    syncHud()
  }

  /**
   * Кнопка ⇄: заново и в обратную сторону.
   * ru-en → en-ru (переводим с английского на русский) и обратно.
   */
  function switchDirection() {
    const next = game.mode === 'ru-en' ? 'en-ru' : 'ru-en'
    const hintsWereOn = game.hintsOn
    game = createGameWorldGame({ words: sourceWords, mode: next })
    if (!hintsWereOn) game.toggleHints()
    game.start()
    finishShown = false
    confetti.clear()
    hud.started = true
    dragging = false
    lastResult.value = null
    relayout()
    syncHud()
    engine.resume()
  }

  function toggleHints() {
    game.toggleHints()
    syncHud()
  }

  function destroy() {
    stopMusic()
    confetti.clear()
    audio = null
  }

  // ─── ввод ───
  function onPointerDown(pt) {
    // стрелки ‹ › рядом с подсказкой
    const buttons = layout.hintButtons
    if (buttons) {
      for (const key of ['prev', 'next']) {
        const b = buttons[key]
        if (b && Math.hypot(pt.x - b.x, pt.y - b.y) <= b.r + 8) {
          if (key === 'prev') game.prevHint()
          else game.nextHint()
          syncHud()
          return
        }
      }
    }

    const i = game.letterIndexAt(pt.x, pt.y, layout.drum)
    if (i < 0) return
    dragging = true
    game.begin(i)
    syncHud()
  }

  function onPointerMove(pt) {
    if (!dragging) return
    const i = game.letterIndexAt(pt.x, pt.y, layout.drum)
    if (i >= 0) game.extend(i)
  }

  function onPointerUp() {
    if (!dragging) return
    dragging = false
    const result = game.release()
    lastResult.value = result

    if (result.type === 'solved') burstSolved()
    if (game.state.status !== 'playing') burstLevel()

    syncHud()
  }

  // ─── рендер ───
  function draw(ctx) {
    drawScene(ctx, {
      layout,
      state: game.state,
      level: game.level,
      pointer: engine.pointer,
      dragging,
      confetti,
    })
  }

  function onResize(w, h) {
    layout = computeLayout(w, h, game.level, game.state.letters)
  }

  return {
    // состояние
    get game() {
      return game
    },
    /** Текущая геометрия сцены (в т.ч. хитбоксы стрелок) — удобно для отладки. */
    get layout() {
      return layout
    },
    hud,
    lastResult,
    // методы
    start,
    restart,
    nextLevel,
    switchDirection,
    toggleHints,
    destroy,
    draw,
    onResize,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    syncHud,
  }
}
