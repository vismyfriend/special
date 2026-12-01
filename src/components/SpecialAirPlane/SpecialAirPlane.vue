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
        📚 {{ wordSource }} ({{ verbsCount }})
      </span>
    </div>

    <div class="canvas-wrap">
      <canvas ref="canvasRef" class="game-canvas"></canvas>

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
import { ref, onMounted, onBeforeUnmount, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { CanvasEngine } from '../specialEngine/CanvasEngine'
import { useSpecialAirPlane, TEMPLATE_LIST } from './useSpecialAirPlane'
import { useWordSource } from './useWordSource'
import { parseWordsFromUrl } from './airplaneData'

const props = defineProps({
  words:   { type: Array,  default: null },
  sheetId: { type: String, default: null },
  url:     { type: String, default: null },
})

const route = useRoute()

// ─── Instructions (фикс warning) ───
const instructions = computed(() => {
  return 'Выбери правильную форму глагола и веди машинку/самолёт в нужное облако'
})

// ─── Слова ───
const wordOptions = computed(() => {
  const fromQuery = parseWordsFromUrl(route.query.words)
  return {
    words:   props.words   || fromQuery,
    sheetId: props.sheetId || route.query.sheetId,
    url:     props.url     || route.query.url,
  }
})

const { verbs, source, loading } = useWordSource(wordOptions.value)
const wordSource = computed(() => source.value)
const verbsCount = computed(() => verbs.value?.length || 0)

// ─── Игра ───
const canvasRef = ref(null)
const templates = TEMPLATE_LIST
const currentTemplate = ref('car')

const score = ref(0)
const lives = ref(10)
const gameOver = ref(false)
const totalQuestions = ref(0)

let engine = null
let logic = null
let hudSyncTimer = null

function startGame(templateId = 'car') {
  if (!canvasRef.value) return
  if (engine) return   // защита от двойного запуска

  engine = new CanvasEngine(canvasRef.value)
  logic = useSpecialAirPlane(engine, {
    verbs,
    templateId,
    speed: 5,
    lives: 10,
  })
  logic.setup()

  engine.add({
    zIndex: 0,
    draw: (ctx, time) => logic.drawBackgroundLayer(ctx, time),
  }, 'background')

  engine.add({
    zIndex: 50,
    draw: (ctx, time) => logic.drawPlayerLayer(ctx, time),
  }, 'game')

  engine.add({
    zIndex: 100,
    draw: (ctx, time) => logic.drawHUD(ctx, time),
  }, 'ui')

  engine.start()

  hudSyncTimer = setInterval(() => {
    if (!logic) return
    score.value = logic.score.value
    lives.value = logic.lives.value
    gameOver.value = logic.gameOver.value
    totalQuestions.value = logic.totalQuestions.value
  }, 100)
}

function switchTemplate(id) {
  if (!logic) return
  logic.setTemplate(id)
  currentTemplate.value = id
}

function restart() {
  stopGame()
  gameOver.value = false
  score.value = 0
  lives.value = 10
  startGame(currentTemplate.value)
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

onMounted(() => {
  // Просто стартуем: useWordSource уже заполнил verbs (fallback сразу)
  startGame(currentTemplate.value)
})

onBeforeUnmount(() => {
  stopGame()
})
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

.instructions {
  color: #555;
  margin: 0 0 12px;
}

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
}
.game-over h2 { margin: 0 0 8px; }
.game-over p { margin: 0 0 16px; }
.game-over button {
  padding: 10px 24px;
  border: none;
  border-radius: 10px;
  background: #3b82f6;
  color: white;
  font-weight: 600;
  cursor: pointer;
}
.game-over button:hover { background: #2563eb; }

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
