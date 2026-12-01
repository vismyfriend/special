// src/components/SpecialAirPlane/useSpecialAirPlane.js
import { ref, shallowRef } from 'vue'
import { AnswerMarker } from './objects/AnswerMarker'
import { Particle } from './objects/Particle'
import { buildQuestion, shuffle } from './airplaneData'
import { AirplaneTemplate } from './templates/AirplaneTemplate'
import { CarTemplate } from './templates/CarTemplate'

const TEMPLATES = {
  airplane: AirplaneTemplate,
  car: CarTemplate,
}

export const TEMPLATE_LIST = [
  { id: 'car',      name: 'Машинка', icon: '🚗' },
  { id: 'airplane', name: 'Самолёт', icon: '✈️' },
]

export function useSpecialAirPlane(engine, options = {}) {
  const verbsRef = options.verbs
  const initialTemplateId = options.templateId || 'car'
  const initialSpeed = options.speed ?? 5
  const initialLives = options.lives ?? 10

  const templateId = ref(initialTemplateId)
  const score = ref(0)
  const lives = ref(initialLives)
  const speed = ref(initialSpeed)
  const gameOver = ref(false)
  const currentQuestion = shallowRef(null)
  const totalQuestions = ref(0)
  const finishedQuestions = ref(0)

  const player = { x: 0, y: 0 }
  let template = null
  let answerObjects = []
  let questionQueue = []
  let gameVerbs = []

  function setup() {
    gameVerbs = verbsRef?.value || []
    if (!gameVerbs.length) {
      console.warn('[airplane] No verbs provided')
      return
    }
    totalQuestions.value = gameVerbs.length
    finishedQuestions.value = 0
    questionQueue = shuffle(gameVerbs)

    template = new TEMPLATES[templateId.value]({
      width: engine.width,
      height: engine.height,
    })
    const start = template.getPlayerStart()
    player.x = start.x
    player.y = start.y

    engine.onUpdate = onUpdate
    engine.onResize = onResize
    nextQuestion()
  }

  function onResize(w, h) {
    template?.onResize?.(w, h)
  }

  function nextQuestion() {
    // Чистим ВСЕ старые ответы
    for (const a of answerObjects) engine.remove(a)
    answerObjects = []

    if (questionQueue.length === 0) return end()

    const verb = questionQueue.shift()
    const q = buildQuestion(verb, gameVerbs)
    currentQuestion.value = q

    const descriptors = template.createAnswers(q.options, q.answer)
    for (const d of descriptors) {
      const m = new AnswerMarker({ ...d, template })
      m._speed = speed.value
      engine.add(m, 'game')
      answerObjects.push(m)
    }
  }

  function onUpdate(dt, time) {
    if (gameOver.value) return

    template?.update?.(dt, speed.value)

    // ─── Ввод: ↑ ↓ по Y ───
    let dir = engine.keyboard.axis('arrowup', 'arrowdown')
      || engine.keyboard.axis('w', 's')

    // pointer: если палец на экране и левее половины — управляем Y
    if (engine.pointer.down) {
      const dy = engine.pointer.y - player.y
      dir = Math.sign(dy) * Math.min(1, Math.abs(dy) / 40)
    }

    player.y += dir * 400 * (speed.value / 5) * dt
    const b = template.getPlayerBounds()
    player.y = Math.max(b.minY, Math.min(b.maxY, player.y))
    // x фиксирован в полосе (не двигаем)
    player.x = Math.max(b.minX, Math.min(b.maxX, player.x))

    // ─── Коллизии ───
    const r = template.getHitRadius()
    for (const a of answerObjects) {
      if (a.hit) continue
      if (Math.hypot(player.x - a.x, player.y - a.y) < r) {
        a.hit = true
        handleHit(a)
        return
      }
    }

    // ─── Улетевшие за левый край ───
    for (let i = answerObjects.length - 1; i >= 0; i--) {
      const a = answerObjects[i]
      if (a.x < -200 || a.y > engine.height + 100 || a.y < -100) {
        engine.remove(a)
        answerObjects.splice(i, 1)
      }
    }

    // ─── Мёртвые частицы ───
    const g = engine.layers.game
    for (let i = g.length - 1; i >= 0; i--) {
      if (g[i] instanceof Particle && g[i].life <= 0) g.splice(i, 1)
    }
  }

  function handleHit(a) {
    // ⚠️ Убираем объект СРАЗУ, вне зависимости от правильности
    engine.remove(a)
    const idx = answerObjects.indexOf(a)
    if (idx >= 0) answerObjects.splice(idx, 1)

    if (a.correct) {
      score.value++
      finishedQuestions.value++
      spawnBurst(a.x, a.y, '#4ade80')
      engine.shakeScreen(3, 120)
      nextQuestion()          // ← новый вопрос, всё старое чистится
    } else {
      lives.value--
      spawnBurst(a.x, a.y, '#ef4444')
      engine.shakeScreen(12, 350)
      // ❗ НЕ вызываем nextQuestion — игрок продолжает тот же вопрос
      if (lives.value <= 0) end()
    }
  }

  function spawnBurst(x, y, color) {
    for (let i = 0; i < 20; i++) {
      engine.add(new Particle({ x, y, color }), 'game')
    }
  }

  function end() {
    if (gameOver.value) return
    gameOver.value = true
    engine.pause()
  }

  function setTemplate(id) {
    if (!TEMPLATES[id]) return
    for (const a of answerObjects) engine.remove(a)
    answerObjects = []

    template = new TEMPLATES[id]({
      width: engine.width,
      height: engine.height,
    })
    templateId.value = id
    const start = template.getPlayerStart()
    player.x = start.x
    player.y = start.y

    if (currentQuestion.value) {
      const ds = template.createAnswers(
        currentQuestion.value.options,
        currentQuestion.value.answer,
      )
      for (const d of ds) {
        const m = new AnswerMarker({ ...d, template })
        m._speed = speed.value
        engine.add(m, 'game')
        answerObjects.push(m)
      }
    }
  }

  function drawPlayerLayer(ctx, time) {
    if (!template) return
    ctx.save()
    ctx.translate(player.x, player.y)
    template.drawPlayer(ctx, player, time)
    ctx.restore()
  }

  function drawBackgroundLayer(ctx, time) {
    if (template) template.drawBackground(ctx, time)
  }

  function drawHUD(ctx, time) {
    if (currentQuestion.value) {
      // Вопрос — сверху по центру
      ctx.fillStyle = 'rgba(0,0,0,0.55)'
      ctx.fillRect(engine.width / 2 - 200, 10, 400, 60)
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 36px system-ui'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(currentQuestion.value.prompt, engine.width / 2, 40)
    }

    ctx.fillStyle = '#fff'
    ctx.font = 'bold 20px system-ui'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(`♥ ${lives.value}`, 220, 30)
    ctx.textAlign = 'right'
    ctx.fillText(`✓ ${score.value}`, engine.width - 20, 30)
  }

  return {
    setup,
    setTemplate,
    drawPlayerLayer,
    drawBackgroundLayer,
    drawHUD,
    templateId,
    score,
    lives,
    speed,
    gameOver,
    currentQuestion,
    totalQuestions,
    finishedQuestions,
  }
}
