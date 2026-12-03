<!--
  GameWorldCircle — «круговой кроссворд»: сетка слов сверху, барабан букв снизу.
  Данные — тип A: whatGameDataToUse().loadWords(missionName).

  Перенос в проект:
    src/components/GameWorldCircle/GameWorldCircle.vue
    src/components/GameWorldCircle/useGameWorldCircle.js
    src/components/GameWorldCircle/game/*.js
  Роут: см. README.md рядом.
-->
<template>
  <div class="gwc">
    <header class="gwc__hud">
      <span class="chip">Уровень {{ hud.level + 1 }} / {{ hud.totalLevels || 1 }}</span>
      <span class="chip chip--star">★ {{ hud.stars }}</span>
      <span class="chip chip--score">
        ✓ {{ hud.score }}<span v-if="hud.penalty" class="chip__penalty">−{{ hud.penalty }}</span>
      </span>
      <span class="gwc__grow" />
      <button
        class="icon-btn"
        :class="{ 'icon-btn--off': !hud.hintsOn }"
        :title="hud.hintsOn ? 'Подсказки включены' : 'Подсказки выключены'"
        @click="toggleHints"
      >💡</button>
      <button
        class="icon-btn"
        title="Начать заново в обратную сторону"
        @click="switchDirection"
      >⇄</button>
      <span v-if="wordSource" class="gwc__source" :title="wordSource">📚 {{ wordsCount }}</span>
    </header>

    <div class="gwc__stage">
      <canvas ref="canvasRef" class="gwc__canvas" />

      <div v-if="loading" class="gwc__overlay">
        <p>Загружаем слова…</p>
      </div>

      <div v-else-if="!wordsCount" class="gwc__overlay">
        <p>Не удалось загрузить слова</p>
        <p class="gwc__hint">Проверь missionName в URL</p>
        <button class="btn" @click="boot">Попробовать снова</button>
      </div>

      <div v-else-if="!hud.started" class="gwc__overlay">
        <h2>Круговой кроссворд</h2>
        <p class="gwc__hint">{{ modeLabel }}</p>
        <p class="gwc__hint">Соединяй буквы на круге и собирай слова</p>
        <button class="btn" @click="play">Играть</button>
      </div>

      <div v-else-if="hud.finished" class="gwc__overlay gwc__overlay--result">
        <h2>Игра окончена</h2>
        <p class="gwc__hint">Звёзд: {{ hud.stars }} · Очков: {{ hud.score }}</p>
        <button class="btn" @click="playAgain">Ещё раз</button>
      </div>
    </div>

    <!-- индикатор производительности: маленькая кнопка, клик — подробности -->
    <SpecialFPSMeter :target="canvasRef" :extra="fpsExtra" :offset-top="56" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { CanvasEngine } from '../specialEngine/CanvasEngine'
import { whatGameDataToUse } from 'src/composables/whatGameDataToUse'
import { useGameWorldCircle } from './useGameWorldCircle'
import SpecialFPSMeter from 'src/components/SpecialFPSMeter.vue'

// ─── музыка ───
// Положи mp3 в src/assets/audio/ и раскомментируй две строки ниже.
// import musicUrl from 'src/assets/audio/world-circle.mp3'
const MUSIC = null // ← замени на musicUrl
// Пока MUSIC === null, игра просто идёт без звука.

const props = defineProps({
  missionName: { type: String, default: null },
  audioSrc: { type: String, default: null },
  volume: { type: Number, default: 0.35 },
})

const route = useRoute()
const { loadWords } = whatGameDataToUse()

const canvasRef = ref(null)
const loading = ref(true)
const wordsCount = ref(0)
const wordSource = ref('')

// состояние шапки: его обновляет composable через syncHud()
const hud = reactive({
  started: false,
  level: 0,
  totalLevels: 0,
  stars: 0,
  score: 0,
  solved: 0,
  totalWords: 0,
  mode: 'ru-en',
  hintsOn: true,
  penalty: 0,
  levelDone: false,
  finished: false,
})

const fpsExtra = computed(() => ({
  'Уровень': `${hud.level + 1} / ${hud.totalLevels || 1}`,
  'Слова': `${hud.solved} / ${hud.totalWords}`,
  'Перевод': hud.mode === 'en-ru' ? 'англ → рус' : 'рус → англ',
}))

const modeLabel = computed(() =>
  hud.mode === 'en-ru' ? 'Английский → русский' : 'Русский → английский'
)

let engine = null
let logic = null
let resizeObs = null

const resolvedMissionName = computed(
  () => props.missionName || route.params.missionName || route.query.missionName || null
)

async function fetchWords() {
  const name = resolvedMissionName.value
  let data = name ? await loadWords(name) : []
  if (data?.length) {
    wordSource.value = `mission:${name}`
  } else {
    data = await loadWords('testQuicklyData')
    wordSource.value = 'fallback'
  }
  return data || []
}

function mountEngine(words) {
  engine = new CanvasEngine(canvasRef.value)

  logic = useGameWorldCircle(engine, {
    words,
    audioSrc: props.audioSrc || MUSIC,
    volume: props.volume,
    hud,
  })

  engine.onResize = (w, h) => logic.onResize(w, h)
  engine.onPointerDown = (pt) => logic.onPointerDown(pt)
  engine.onPointerMove = (pt) => logic.onPointerMove(pt)
  engine.onPointerUp = () => logic.onPointerUp()
  engine.add({ zIndex: 0, draw: (ctx) => logic.draw(ctx) }, 'game')

  // CanvasEngine сам следит только за window.resize.
  // Внутри планшета/рамки canvas может измениться без resize окна,
  // поэтому дополнительно слушаем размер самого элемента.
  if (typeof ResizeObserver !== 'undefined' && canvasRef.value) {
    resizeObs = new ResizeObserver(() => engine && engine._resize())
    resizeObs.observe(canvasRef.value)
  }

  logic.syncHud()
}

async function boot() {
  loading.value = true
  stopAll()

  const words = await fetchWords()
  wordsCount.value = words.length
  loading.value = false

  if (!words.length || !canvasRef.value) return
  mountEngine(words)
}

function play() {
  logic?.start()
}

function toggleHints() {
  logic?.toggleHints()
}

function switchDirection() {
  logic?.switchDirection()
}

function playAgain() {
  if (!logic) return
  logic.restart()
  hud.started = true
}

function stopAll() {
  resizeObs?.disconnect()
  resizeObs = null
  logic?.destroy()
  logic = null
  engine?.destroy()
  engine = null
}

onMounted(boot)
onBeforeUnmount(stopAll)
</script>

<style scoped>
.gwc {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  /* на телефоне игра не должна вылезать за экран */
  max-height: 100vh;
  max-height: 100dvh;
  background: #071021;
  color: #e2e8f0;
  font-family: 'Helvetica Neue', system-ui, -apple-system, sans-serif;
  overflow: hidden;
}

.gwc__hud {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.06);
  flex: 0 0 auto;
}

.chip {
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  font-size: 13px;
  font-weight: 700;
}

.chip--star { color: #facc15; }
.chip--score { color: #4ade80; }

.chip__penalty {
  margin-left: 6px;
  color: #f87171;
  font-weight: 700;
}

.gwc__grow { flex: 1; }

.gwc__source {
  font-size: 12px;
  color: #94a3b8;
}

.gwc__stage {
  position: relative;
  flex: 1;
  min-height: 0;
}

.gwc__canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: pointer;
}

.gwc__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 20px;
  text-align: center;
  background: rgba(4, 10, 20, 0.78);
  backdrop-filter: blur(2px);
}

.gwc__overlay--result {
  background: rgba(4, 10, 20, 0.55);
  backdrop-filter: none;
  justify-content: flex-end;
  padding-bottom: 22px;
}

.gwc__overlay h2 {
  margin: 0 0 4px;
  font-size: 22px;
}

.gwc__hint {
  margin: 0;
  font-size: 14px;
  color: #94a3b8;
}

.btn {
  margin-top: 10px;
  border: 0;
  border-radius: 12px;
  padding: 11px 26px;
  font-size: 15px;
  font-weight: 800;
  background: #22c55e;
  color: #04210f;
  cursor: pointer;
}

.btn:hover { background: #16a34a; }

.icon-btn {
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.12);
  color: #e2e8f0;
  font-size: 17px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
}

.icon-btn:hover { background: rgba(255, 255, 255, 0.2); }

.icon-btn--off {
  opacity: 0.45;
  filter: grayscale(1);
}
</style>
