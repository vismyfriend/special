<template>
  <div class="airplane-game">
    <p v-if="instructions" class="instructions">{{ instructions }}</p>

    <div class="template-bar">
      <button
        v-for="t in templates"
        :key="t.id"
        :class="{ active: currentTemplate === t.id }"
        @click="switchTemplate(t.id)"
      >
        <span class="tpl-icon">{{ t.icon }}</span>
        <span class="tpl-name">{{ t.name }}</span>
      </button>
      <span class="source-badge" :title="`Источник: ${wordSource}`">
        📚 {{ wordSource }} ({{ wordsCount }})
      </span>
    </div>

    <div class="canvas-wrap">
      <canvas ref="canvasRef" class="game-canvas"></canvas>

      <div v-if="loadingWords" class="overlay-loading">
        <p>Загружаем слова…</p>
      </div>

      <div v-if="!loadingWords && wordsCount === 0" class="overlay-error">
        <p>Не удалось загрузить слова</p>
        <p class="hint">Проверь missionName в URL или настройки набора</p>
        <button @click="restart">Попробовать снова</button>
      </div>

      <div v-if="gameOver" class="game-over">
        <h2>Игра окончена</h2>
        <p>Правильных: <b>{{ score }}</b> из {{ totalQuestions }}</p>
        <button @click="restart">Играть снова</button>
      </div>
    </div>

    <div class="control-panel">
      <div class="stats">
        <span>♥ {{ lives }}</span>
        <span>✓ {{ score }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useRoute } from 'vue-router'
import { CanvasEngine } from '../specialEngine/CanvasEngine'
import { useSpecialAirPlane, TEMPLATE_LIST } from './useSpecialAirPlane'
import { whatGameDataToUse } from 'src/composables/whatGameDataToUse'

const props = defineProps({
  missionName: { type: String, default: null },
  askLang:     { type: String, default: 'eng' },
  answerLang:  { type: String, default: 'ru'  },
})

const route = useRoute()

const instructions = computed(() => {
  return `Найди перевод: ${props.askLang === 'eng' ? 'английское → русский' : 'русский → английский'}`
})

// ─── missionName из всех источников ───
const resolvedMissionName = computed(() => {
  return (
    props.missionName ||
    route.params.missionName ||
    route.query.missionName ||
    route.params.level ||
    null
  )
})

// ─── ЕДИНЫЙ ИСТОЧНИК ДАННЫХ ───
// Метод в whatGameDataToUse называется loadWords (не getWordsByMission!)
const { loadWords } = whatGameDataToUse()

const words = ref([])
const wordSource = ref('')
const wordsCount = computed(() => words.value.length)
const loadingWords = ref(true)

async function fetchWords() {
  loadingWords.value = true
  const name = resolvedMissionName.value
  console.log('[airplane] resolvedMissionName =', name)

  try {
    let data = null

    if (name) {
      data = await loadWords(name)
      console.log('[airplane] loadWords("' + name + '") →', data)
    }

    if (data && data.length > 0) {
      words.value = data
      wordSource.value = `mission:${name}`
    } else {
      // Fallback — свой дефолтный набор
      console.warn('[airplane] Empty for mission:', name, '— using fallback')
      const fallback = await loadWords('testQuicklyData')
      console.log('[airplane] fallback →', fallback)
      words.value = fallback || []
      wordSource.value = 'fallback'
    }
  } catch (e) {
    console.error('[airplane] loadWords failed:', e)
    try {
      const fallback = await loadWords('testQuicklyData')
      words.value = fallback || []
      wordSource.value = 'fallback'
    } catch (e2) {
      console.error('[airplane] fallback failed too:', e2)
      words.value = []
    }
  }

  console.log('[airplane] final words count:', words.value.length)
  loadingWords.value = false
}

// ─── Игра ───
const canvasRef = ref(null)
const templates = TEMPLATE_LIST
const currentTemplate = ref('road')

const score = ref(0)
const lives = ref(10)
const gameOver = ref(false)
const totalQuestions = ref(0)

let engine = null
let logic = null
let hudSyncTimer = null

async function startGame(templateId = 'road') {
  if (!canvasRef.value || engine) return

  await fetchWords()
  if (!words.value.length) {
    console.error('[airplane] No words to play with — aborting')
    return
  }

  engine = new CanvasEngine(canvasRef.value)
  logic = useSpecialAirPlane(engine, {
    words,
    templateId,
    speed: 5,
    lives: 10,
    askLang: props.askLang,
    answerLang: props.answerLang,
  })
  logic.setup()

  engine.add({ zIndex: 0,   draw: (ctx, t) => logic.drawBackgroundLayer(ctx, t) }, 'background')
  engine.add({ zIndex: 50,  draw: (ctx, t) => logic.drawPlayerLayer(ctx, t) }, 'game')
  engine.add({ zIndex: 100, draw: (ctx, t) => logic.drawHUD(ctx, t) }, 'ui')

  engine.start()

  hudSyncTimer = setInterval(() => {
    if (!logic) return
    score.value          = logic.score.value
    lives.value          = logic.lives.value
    gameOver.value       = logic.gameOver.value
    totalQuestions.value = logic.totalQuestions.value
  }, 100)
}

function switchTemplate(id) {
  if (!logic) return
  logic.setTemplate(id)
  currentTemplate.value = id
}

async function restart() {
  stopGame()
  gameOver.value = false
  score.value = 0
  lives.value = 10
  words.value = []
  await startGame(currentTemplate.value)
}

function stopGame() {
  if (hudSyncTimer) {
    clearInterval(hudSyncTimer)
    hudSyncTimer = null
  }
  engine?.destroy()
  engine = null
  logic = null
}

onMounted(() => { startGame(currentTemplate.value) })
onBeforeUnmount(() => { stopGame() })
</script>

<style scoped>
.airplane-game {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 25px;
}

.instructions { color: #555; margin: 0 0 12px; }

.template-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  align-items: center;
  flex-wrap: wrap;
}
.template-bar button {
  padding: 8px 16px;
  border: 2px solid transparent;
  border-radius: 10px;
  background: #f1f5f9;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
  color: #475569;
}
.template-bar button:hover { background: #e2e8f0; }
.template-bar button.active {
  border-color: #3b82f6;
  background: #dbeafe;
  color: #1d4ed8;
}
.tpl-icon { margin-right: 6px; }

.source-badge {
  margin-left: auto;
  font-size: 12px;
  color: #64748b;
  background: #f1f5f9;
  padding: 4px 10px;
  border-radius: 8px;
}

.canvas-wrap {
  position: relative;
  width: 100%;
  height: 520px;
}
.game-canvas {
  width: 100%;
  height: 100%;
  display: block;
  background: #111;
  border-radius: 16px;
  touch-action: none;
  cursor: pointer;
}

.overlay-loading,
.overlay-error,
.game-over {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border-radius: 16px;
  text-align: center;
  padding: 20px;
}
.overlay-error .hint { color: #94a3b8; font-size: 13px; }
.overlay-error button,
.game-over button {
  margin-top: 12px;
  padding: 10px 24px;
  border: none;
  border-radius: 10px;
  background: #3b82f6;
  color: white;
  font-weight: 600;
  cursor: pointer;
}
.game-over button:hover,
.overlay-error button:hover { background: #2563eb; }

.game-over h2 { margin: 0 0 8px; }
.game-over p  { margin: 0 0 16px; }

.control-panel {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 16px;
  padding: 8px 12px;
  background: #f1f5f9;
  border-radius: 14px;
}
.stats {
  display: flex;
  gap: 16px;
  font-weight: 600;
  color: #334155;
}

@media (max-width: 600px) {
  .airplane-game { margin: 16px auto; padding: 12px; }
  .canvas-wrap { height: 70vh; }
  .template-bar button { padding: 6px 10px; font-size: 12px; }
  .source-badge { display: none; }
}
</style>
