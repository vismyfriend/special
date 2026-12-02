// src/components/SpecialAirPlane/useSpecialAirPlane.js
import { ref, shallowRef } from 'vue'
import { AnswerMarker } from './objects/AnswerMarker'
import { Particle } from './objects/Particle'
import { AirplaneTemplate } from './templates/AirplaneTemplate'
import { CarTemplate } from './templates/CarTemplate'
import { RoadTemplate } from './templates/RoadTemplate'

// ─── shuffle (единственная утилита, оставляем здесь) ───
function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const TEMPLATES = {
  airplane: AirplaneTemplate,
  car: CarTemplate,
  road: RoadTemplate,
}

export const TEMPLATE_LIST = [
  { id: 'road',     name: 'Дорога',  icon: '🛣️' },
  { id: 'car',      name: 'Машинка', icon: '🚗' },
  { id: 'airplane', name: 'Самолёт', icon: '✈️' },
]

/**
 * @param {CanvasEngine} engine
 * @param {Object} options
 * @param {Ref<Array<{id, eng, ru, hint, taskPicture}>>} options.words
 * @param {'road'|'car'|'airplane'} options.templateId
 * @param {number} options.speed
 * @param {number} options.lives
 * @param {'eng'|'ru'} options.askLang      — что показываем как вопрос
 * @param {'eng'|'ru'} options.answerLang   — что ищем среди вариантов
 */
export function useSpecialAirPlane(engine, options = {}) {
  const wordsRef = options.words
  const initialTemplateId = options.templateId || 'road'
  const initialSpeed = options.speed ?? 5
  const initialLives = options.lives ?? 10
  const askLang = options.askLang ?? 'eng'
  const answerLang = options.answerLang ?? 'ru'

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
  let gameWords = []

  // ─── Универсальный buildQuestion ───
  function buildQuestion(correct, all) {
    const prompt = correct[askLang]
    const answer = correct[answerLang]
    if (!prompt || !answer) return null

    const wrongPool = all
      .filter(w => w.id !== correct.id)
      .map(w => w[answerLang])
      .filter(v => v && v !== answer)

    const wrong = shuffle(wrongPool).slice(0, 3)
    let n = 1
    while (wrong.length < 3) {
      const fake = `${answer}${'•'.repeat(n++)}`
      if (!wrong.includes(fake)) wrong.push(fake)
    }

    return {
      prompt,
      answer,
      options: shuffle([answer, ...wrong]),
    }
  }

  function setup() {
    gameWords = wordsRef?.value || []
    if (!gameWords.length) {
      console.warn('[airplane] No words provided')
      return
    }
    totalQuestions.value = gameWords.length
    finishedQuestions.value = 0
    questionQueue = shuffle(gameWords)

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
    for (const a of answerObjects) engine.remove(a)
    answerObjects = []

    if (questionQueue.length === 0) return end()

    let word = null
    let q = null
    while (questionQueue.length > 0 && !q) {
      word = questionQueue.shift()
      q = buildQuestion(word, gameWords)
      if (!q) console.warn('[airplane] Skipping word (no fields):', word)
    }
    if (!q) return end()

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

    let dir = engine.keyboard.axis('arrowup', 'arrowdown')
      || engine.keyboard.axis('w', 's')

    if (engine.pointer.down) {
      const dy = engine.pointer.y - player.y
      dir = Math.sign(dy) * Math.min(1, Math.abs(dy) / 40)
    }

    player.y += dir * 400 * (speed.value / 5) * dt
    const b = template.getPlayerBounds()
    player.y = Math.max(b.minY, Math.min(b.maxY, player.y))

    const r = template.getHitRadius()
    for (let i = answerObjects.length - 1; i >= 0; i--) {
      const a = answerObjects[i]
      if (a.hit) continue
      if (Math.hypot(player.x - a.x, player.y - a.y) < r) {
        a.hit = true
        handleHit(a, i)
        return
      }
    }

    for (let i = answerObjects.length - 1; i >= 0; i--) {
      const a = answerObjects[i]
      if (a.x < -200 || a.y > engine.height + 100 || a.y < -100) {
        engine.remove(a)
        answerObjects.splice(i, 1)
      }
    }

    if (answerObjects.length === 0 && currentQuestion.value && !gameOver.value) {
      nextQuestion()
      return
    }

    const g = engine.layers.game
    for (let i = g.length - 1; i >= 0; i--) {
      if (g[i] instanceof Particle && g[i].life <= 0) g.splice(i, 1)
    }
  }

  function handleHit(a, index) {
    engine.remove(a)
    answerObjects.splice(index, 1)

    if (a.correct) {
      score.value++
      finishedQuestions.value++
      spawnBurst(a.x, a.y, '#4ade80', 24)
      engine.shakeScreen(3, 120)
      nextQuestion()
    } else {
      lives.value--
      spawnBurst(a.x, a.y, '#fb923c', 20)
      engine.shakeScreen(12, 350)
      if (lives.value <= 0) end()
    }
  }

  function spawnBurst(x, y, color, count = 20) {
    for (let i = 0; i < count; i++) {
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
    const bannerH = template?.layout?.().bannerH

    if (bannerH) {
      const cy = bannerH * 0.52
      if (currentQuestion.value) {
        ctx.save()
        ctx.fillStyle = '#ffffff'
        ctx.font = `700 ${Math.round(bannerH * 0.52)}px "Helvetica Neue", system-ui, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(currentQuestion.value.prompt, engine.width / 2, cy)
        ctx.restore()
      }
      ctx.save()
      ctx.fillStyle = 'rgba(255,255,255,0.92)'
      ctx.font = '600 18px "Helvetica Neue", system-ui, sans-serif'
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'left'
      ctx.fillText(`♥ ${lives.value}`, 22, cy)
      ctx.textAlign = 'right'
      ctx.fillText(`✓ ${score.value}`, engine.width - 22, cy)
      ctx.restore()
      return
    }

    if (currentQuestion.value) {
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
    ctx.fillText(`♥ ${lives.value}`, 20, 30)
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
