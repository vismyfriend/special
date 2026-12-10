<template>
  <div
    class="lyrics-container"
    :class="{ 'has-notes': !notesCollapsed }"
    :style="{ '--lyrics-font-size': fontSize + 'px' }"
  >
    <!-- Sticky-хедер -->
    <header class="lyrics-header glass">
      <div class="header-title">
        <h1>{{ songData?.title || 'Songs & Lyrics' }}</h1>
        <p v-if="songData?.author" class="author">{{ songData.author }}</p>
      </div>

      <div class="controls">
        <!-- Ползунок шрифта -->
        <div class="font-control">
          <span class="font-label">{{ fontSize }}px</span>
          <input
            type="range"
            v-model.number="fontSize"
            min="14"
            max="50"
            step="1"
          />
        </div>

        <!-- Кнопка рандомного блюра -->
        <button
          class="icon-btn"
          :title="'Случайно заблюрить до 10 слов'"
          @click="randomBlur"
        >
          👁️
        </button>

        <!-- Кнопка переключения видимости языков -->
        <button
          class="icon-btn"
          :title="visibilityTitle"
          @click="cycleVisibility"
        >
          🌐<span class="lang-indicator">{{ visibilityLabel }}</span>
        </button>

        <!-- Toggle: вся песня / по куплетам -->
        <button class="toggle-btn" @click="splitMode = !splitMode">
          <span class="toggle-icon">{{ splitMode ? '📜' : '📖' }}</span>
          <span class="toggle-text">{{ splitMode ? 'Вся песня' : 'По куплетам' }}</span>
        </button>

        <!-- Навигация по куплетам -->
        <div v-if="splitMode" class="verse-nav">
          <button class="nav-btn" :disabled="currentVerse <= 0" @click="prevVerse">‹</button>
          <span class="verse-counter">
            {{ currentVerse + 1 }} / {{ verses.length }}
            <template v-if="verses[currentVerse]?.label">
              · {{ verses[currentVerse].label }}
            </template>
          </span>
          <button class="nav-btn" :disabled="currentVerse >= verses.length - 1" @click="nextVerse">›</button>
        </div>
      </div>
    </header>

    <!-- Sticky кастомный аудиоплеер -->
    <div v-if="songData?.audio" class="audio-wrap glass">
      <audio
        ref="audioEl"
        preload="metadata"
        @timeupdate="onTimeUpdate"
        @loadedmetadata="onLoadedMeta"
        @play="isPlaying = true"
        @pause="isPlaying = false"
        @ended="isPlaying = false"
        @contextmenu.prevent
      >
        <source :src="songData.audio" type="audio/mp3" />
      </audio>

      <div class="player">
        <!-- Play/Pause -->
        <button class="player-btn play" @click="togglePlay">
          <span v-if="isPlaying">⏸</span>
          <span v-else>▶</span>
        </button>

        <!-- ±5 сек -->
        <button class="player-btn small" @click="rewind(-5)" title="-5 сек">⏪</button>
        <button class="player-btn small" @click="rewind(5)" title="+5 сек">⏩</button>

        <!-- Таймкод текущий -->
        <span class="time">{{ formatTime(currentTime) }}</span>

        <!-- Прогресс -->
        <div class="progress" @click="seekFromEvent">
          <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
          <div class="progress-thumb" :style="{ left: progressPercent + '%' }"></div>
        </div>

        <!-- Таймкод общий -->
        <span class="time">{{ formatTime(duration) }}</span>

        <!-- Скорость -->
        <button class="player-btn speed" @click="cycleSpeed" :title="'Скорость: ' + playbackRate + 'x'">
          {{ speedLabel }}
        </button>

        <!-- Громкость -->
        <button class="player-btn small" @click="toggleMute" :title="muted ? 'Включить звук' : 'Выключить звук'">
          {{ muted || volume === 0 ? '🔇' : (volume < 0.5 ? '🔉' : '🔊') }}
        </button>
        <input
          class="volume"
          type="range"
          min="0"
          max="1"
          step="0.01"
          v-model.number="volume"
        />
      </div>
    </div>

    <!-- Контент -->
    <main class="lyrics-body">
      <!-- Режим "вся песня" -->
      <template v-if="!splitMode">
        <div v-for="(verse, vIndex) in verses" :key="vIndex" class="verse-block">
          <div v-if="verse.label" class="verse-label">{{ verse.label }}</div>
          <div
            v-for="(line, lIndex) in verse.lines"
            :key="lIndex"
            class="line-row"
            :class="rowClass"
          >
            <div class="cell en" v-show="showEn">
              <span
                v-for="(word, wIndex) in tokenize(line.en)"
                :key="'en-' + wIndex"
                class="word"
                :class="{ blurred: isBlurred(vIndex, lIndex, 'en', wIndex) }"
                @click="toggleBlur(vIndex, lIndex, 'en', wIndex)"
              >{{ word }}<span class="space"> </span></span>
            </div>
            <div class="cell ru" v-show="showRu">
              <span
                v-for="(word, wIndex) in tokenize(line.ru)"
                :key="'ru-' + wIndex"
                class="word"
                :class="{ blurred: isBlurred(vIndex, lIndex, 'ru', wIndex) }"
                @click="toggleBlur(vIndex, lIndex, 'ru', wIndex)"
              >{{ word }}<span class="space"> </span></span>
            </div>
          </div>
        </div>
      </template>

      <!-- Режим "по куплетам" -->
      <template v-else>
        <div class="verse-block">
          <div v-if="verses[currentVerse]?.label" class="verse-label">
            {{ verses[currentVerse].label }}
          </div>
          <div
            v-for="(line, lIndex) in verses[currentVerse]?.lines || []"
            :key="lIndex"
            class="line-row"
            :class="rowClass"
          >
            <div class="cell en" v-show="showEn">
              <span
                v-for="(word, wIndex) in tokenize(line.en)"
                :key="'en-' + wIndex"
                class="word"
                :class="{ blurred: isBlurred(currentVerse, lIndex, 'en', wIndex) }"
                @click="toggleBlur(currentVerse, lIndex, 'en', wIndex)"
              >{{ word }}<span class="space"> </span></span>
            </div>
            <div class="cell ru" v-show="showRu">
              <span
                v-for="(word, wIndex) in tokenize(line.ru)"
                :key="'ru-' + wIndex"
                class="word"
                :class="{ blurred: isBlurred(currentVerse, lIndex, 'ru', wIndex) }"
                @click="toggleBlur(currentVerse, lIndex, 'ru', wIndex)"
              >{{ word }}<span class="space"> </span></span>
            </div>
          </div>
        </div>
      </template>

      <!-- Реакции внизу -->
      <footer class="reactions">
        <button class="reaction-btn" @click="addReaction('like')">
          <span class="emoji">👍</span>
          <span class="count">{{ reactions.like }}</span>
        </button>
        <button class="reaction-btn" @click="addReaction('dislike')">
          <span class="emoji">👎</span>
          <span class="count">{{ reactions.dislike }}</span>
        </button>
        <button class="reaction-btn" @click="addReaction('fire')">
          <span class="emoji">🔥</span>
          <span class="count">{{ reactions.fire }}</span>
        </button>
      </footer>
    </main>

    <!-- Плавающий блок заметок -->
    <section
      class="notes-section glass"
      :class="{ collapsed: notesCollapsed }"
    >
      <!-- Кнопка свернуть/развернуть -->
      <button
        class="notes-toggle"
        :title="notesCollapsed ? 'Развернуть заметки' : 'Свернуть заметки'"
        @click="notesCollapsed = !notesCollapsed"
      >
        {{ notesCollapsed ? '⌃' : '⌄' }}
      </button>

      <!-- Содержимое блока -->
      <div v-show="!notesCollapsed" class="notes-inner">
        <textarea
          v-model="notes"
          class="notes-textarea"
          placeholder="Заметки для учеников: вопросы, задания, предложения со словами…"
          rows="3"
        ></textarea>
        <div class="notes-footer">
          <span class="notes-hint">
            {{ notesSaved ? 'Сохранено ✓' : 'Автосохранение…' }}
          </span>
          <button class="notes-clear" @click="clearNotes" title="Очистить заметки">
            Очистить
          </button>
        </div>
      </div>

      <!-- Заголовок-«язычок» в свёрнутом виде -->
      <div v-if="notesCollapsed" class="notes-collapsed-label">
        Заметки
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import SongsAndLyricsData from '../dataForGames/SongsAndLyricsData'

const route = useRoute()
const missionName = computed(() => route.params.missionName)

const songData = computed(() => {
  if (SongsAndLyricsData[missionName.value]) {
    return SongsAndLyricsData[missionName.value]
  }
  return Object.values(SongsAndLyricsData)[0] || null
})

/* ============================================================
 * ШРИФТ
 * ============================================================ */
const fontSize = ref(18)

watch(fontSize, (v) => {
  localStorage.setItem('lyricsFontSize', String(v))
})

/* ============================================================
 * РЕЖИМ
 * ============================================================ */
const splitMode = ref(true)
const currentVerse = ref(0)

/* ============================================================
 * ВИДИМОСТЬ ЯЗЫКОВ
 * 0 = оба, 1 = только EN, 2 = только RU
 * ============================================================ */
const visibilityMode = ref(0)

const showEn = computed(() => visibilityMode.value !== 2)
const showRu = computed(() => visibilityMode.value !== 1)

const visibilityTitle = computed(() => {
  const map = [
    'Показаны оба языка. Нажмите — только английский',
    'Показан только английский. Нажмите — только русский',
    'Показан только русский. Нажмите — оба языка',
  ]
  return map[visibilityMode.value]
})

const visibilityLabel = computed(() => {
  return ['EN+RU', 'EN', 'RU'][visibilityMode.value]
})

const cycleVisibility = () => {
  visibilityMode.value = (visibilityMode.value + 1) % 3
  localStorage.setItem('lyricsVisibility', String(visibilityMode.value))
}

/* Класс для строки: один столбец, когда скрыт язык */
const rowClass = computed(() => {
  if (showEn.value && showRu.value) return ''
  if (showEn.value) return 'single-col en-only'
  if (showRu.value) return 'single-col ru-only'
  return 'single-col'
})

/* ============================================================
 * КУПЛЕТЫ
 * ============================================================ */
const verses = computed(() => {
  const raw = songData.value
  if (!raw) return []
  if (Array.isArray(raw.verses)) return raw.verses
  return []
})

/* ============================================================
 * ТОКЕНИЗАЦИЯ
 * ============================================================ */
const tokenize = (str) => {
  if (!str) return []
  return str.split(/(\s+)/).filter((s) => s.length > 0)
}

/* ============================================================
 * БЛЮР
 * ============================================================ */
const blurState = reactive({})

const blurKey = (v, l, lang, w) => `${v}_${l}_${lang}_${w}`
const isBlurred = (v, l, lang, w) => !!blurState[blurKey(v, l, lang, w)]

const toggleBlur = (v, l, lang, w) => {
  const key = blurKey(v, l, lang, w)
  if (blurState[key]) {
    delete blurState[key]
  } else {
    blurState[key] = 'manual'
  }
}

/* ============================================================
 * РАНДОМНЫЙ БЛЮР (кнопка 👁️)
 * ============================================================ */
const randomBlur = () => {
  for (const key of Object.keys(blurState)) {
    if (blurState[key] === 'random') delete blurState[key]
  }

  const all = verses.value
  if (!all.length) return

  const flatLines = []
  all.forEach((verse, vIdx) => {
    verse.lines.forEach((line, lIdx) => {
      const words = tokenize(line.en)
        .map((word, wIdx) => {
          const clean = word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
          return { wIdx, clean }
        })
        .filter((w) => w.clean.length >= 2)

      flatLines.push({ verseIdx: vIdx, lineIdx: lIdx, words })
    })
  })

  if (flatLines.length < 3) return

  const candidates = []
  for (let i = 2; i < flatLines.length; i++) {
    if (flatLines[i].words.length > 0) {
      candidates.push(i)
    }
  }
  if (!candidates.length) return

  const shuffle = (arr) => {
    const a = arr.slice()
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }

  const maxWords = 10
  const chosenLines = []
  const usedLines = new Set()

  for (const idx of shuffle(candidates)) {
    if (chosenLines.length >= maxWords) break
    if (usedLines.has(idx - 1) || usedLines.has(idx + 1) || usedLines.has(idx)) continue
    chosenLines.push(idx)
    usedLines.add(idx)
  }

  for (const lineIdx of chosenLines) {
    const line = flatLines[lineIdx]
    const word = line.words[Math.floor(Math.random() * line.words.length)]
    if (!word) continue
    blurState[blurKey(line.verseIdx, line.lineIdx, 'en', word.wIdx)] = 'random'
  }
}

/* ============================================================
 * НАВИГАЦИЯ
 * ============================================================ */
const prevVerse = () => {
  if (currentVerse.value > 0) currentVerse.value--
}
const nextVerse = () => {
  if (currentVerse.value < verses.value.length - 1) currentVerse.value++
}

/* ============================================================
 * КАСТОМНЫЙ АУДИОПЛЕЕР
 * ============================================================ */
const audioEl = ref(null)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const volume = ref(0.7)
const muted = ref(false)
const playbackRate = ref(1)

const speedLabel = computed(() => {
  return playbackRate.value === 1 ? 'x1' : `x${playbackRate.value}`
})

const progressPercent = computed(() => {
  if (!duration.value) return 0
  return (currentTime.value / duration.value) * 100
})

const formatTime = (sec) => {
  if (!sec || Number.isNaN(sec) || !Number.isFinite(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s < 10 ? '0' + s : s}`
}

const togglePlay = async () => {
  const el = audioEl.value
  if (!el) return
  if (isPlaying.value) {
    el.pause()
  } else {
    try {
      await el.play()
    } catch (e) {
      console.warn('Play blocked', e)
    }
  }
}

const rewind = (seconds) => {
  const el = audioEl.value
  if (!el) return
  el.currentTime = Math.max(0, Math.min(el.duration || 0, el.currentTime + seconds))
}

const onTimeUpdate = () => {
  if (!audioEl.value) return
  currentTime.value = audioEl.value.currentTime
}

const onLoadedMeta = () => {
  if (!audioEl.value) return
  duration.value = audioEl.value.duration || 0
  audioEl.value.volume = volume.value
  audioEl.value.playbackRate = playbackRate.value
}

const seekFromEvent = (e) => {
  const el = audioEl.value
  if (!el || !el.duration) return
  const rect = e.currentTarget.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
  el.currentTime = ratio * el.duration
}

const toggleMute = () => {
  const el = audioEl.value
  if (!el) return
  if (el.volume === 0 || muted.value) {
    muted.value = false
    el.volume = volume.value || 0.7
  } else {
    muted.value = true
    el.volume = 0
  }
}

/* Скорость: x1 → x0.9 → x0.8 → x1 */
const SPEEDS = [1, 0.9, 0.8]
const cycleSpeed = () => {
  const idx = SPEEDS.indexOf(playbackRate.value)
  const next = SPEEDS[(idx + 1) % SPEEDS.length]
  playbackRate.value = next
  if (audioEl.value) {
    audioEl.value.playbackRate = next
  }
  localStorage.setItem('lyricsPlaybackRate', String(next))
}

// Синхронизация громкости
watch(volume, (v) => {
  const el = audioEl.value
  if (!el) return
  el.volume = muted.value ? 0 : v
  if (v > 0 && muted.value) muted.value = false
})

/* ============================================================
 * РЕАКЦИИ
 * ============================================================ */
const reactions = reactive({ like: 0, dislike: 0, fire: 0 })

const reactionsStorageKey = computed(() => `lyricsReactions:${missionName.value}`)

const loadReactions = () => {
  try {
    const raw = localStorage.getItem(reactionsStorageKey.value)
    if (!raw) return
    const parsed = JSON.parse(raw)
    reactions.like = parsed.like || 0
    reactions.dislike = parsed.dislike || 0
    reactions.fire = parsed.fire || 0
  } catch (e) {
    /* ignore */
  }
}

const saveReactions = () => {
  try {
    localStorage.setItem(reactionsStorageKey.value, JSON.stringify(reactions))
  } catch (e) {
    /* ignore */
  }
}

const addReaction = (type) => {
  if (reactions[type] === undefined) return
  reactions[type]++
  saveReactions()
}

/* ============================================================
 * ЗАМЕТКИ
 * ============================================================ */
const notes = ref('')
const notesSaved = ref(true)
const notesCollapsed = ref(false)
let notesTimer = null

const notesStorageKey = computed(() => `lyricsNotes:${missionName.value}`)
const notesCollapsedKey = computed(() => `lyricsNotesCollapsed:${missionName.value}`)

const loadNotes = () => {
  try {
    notes.value = localStorage.getItem(notesStorageKey.value) || ''
    notesSaved.value = true
  } catch (e) {
    /* ignore */
  }
}

const saveNotes = () => {
  try {
    localStorage.setItem(notesStorageKey.value, notes.value)
    notesSaved.value = true
  } catch (e) {
    /* ignore */
  }
}

watch(notes, () => {
  notesSaved.value = false
  if (notesTimer) clearTimeout(notesTimer)
  notesTimer = setTimeout(() => {
    saveNotes()
  }, 400)
})

watch(notesCollapsed, (v) => {
  try {
    localStorage.setItem(notesCollapsedKey.value, v ? '1' : '0')
  } catch (e) {
    /* ignore */
  }
})

const clearNotes = () => {
  notes.value = ''
  saveNotes()
}

/* ============================================================
 * LIFECYCLE
 * ============================================================ */
const onKeydown = (e) => {
  if (!splitMode.value) return
  // не перехватываем стрелки, если фокус в textarea
  const tag = (e.target?.tagName || '').toLowerCase()
  if (tag === 'textarea' || tag === 'input') return

  if (e.key === 'ArrowRight') nextVerse()
  if (e.key === 'ArrowLeft') prevVerse()
}

onMounted(() => {
  // Шрифт
  const savedFont = localStorage.getItem('lyricsFontSize')
  if (savedFont) {
    const n = parseInt(savedFont, 10)
    if (!Number.isNaN(n)) fontSize.value = Math.min(50, Math.max(14, n))
  }

  // Видимость языков
  const savedVis = localStorage.getItem('lyricsVisibility')
  if (savedVis !== null) {
    const n = parseInt(savedVis, 10)
    if (n >= 0 && n <= 2) visibilityMode.value = n
  }

  // Скорость
  const savedRate = localStorage.getItem('lyricsPlaybackRate')
  if (savedRate) {
    const n = parseFloat(savedRate)
    if (SPEEDS.includes(n)) playbackRate.value = n
  }

  // Реакции
  loadReactions()

  // Заметки
  loadNotes()
  try {
    notesCollapsed.value = localStorage.getItem(notesCollapsedKey.value) === '1'
  } catch (e) {
    /* ignore */
  }

  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (notesTimer) clearTimeout(notesTimer)
  saveNotes()
  if (audioEl.value) audioEl.value.pause()
})
</script>

<style scoped>
/* ============================================================
 * БАЗА / ПЕРЕМЕННЫЕ
 * ============================================================ */
.lyrics-container {
  --lyrics-font-size: 18px;
  --glass-bg: rgba(255, 255, 255, 0.62);
  --glass-border: rgba(255, 255, 255, 0.7);
  --glass-bg-dark: rgba(30, 30, 30, 0.6);
  --glass-border-dark: rgba(255, 255, 255, 0.12);
  --text-main: #1c1c1e;
  --text-muted: #6b6b70;
  --accent: #4caf50;
  --hover-bg: rgba(76, 175, 80, 0.16);
  --row-hover: rgba(76, 175, 80, 0.10);

  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 20px 240px;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'Helvetica Neue', sans-serif;
  color: var(--text-main);
  min-height: 100vh;
  background: linear-gradient(135deg, #eef2f5 0%, #e6ecef 100%);
}

/* Меньше нижний отступ, когда заметки свёрнуты */
.lyrics-container:not(.has-notes) {
  padding-bottom: 120px;
}

@media (prefers-color-scheme: dark) {
  .lyrics-container {
    --text-main: #f2f2f7;
    --text-muted: #a1a1a6;
    background: linear-gradient(135deg, #1a1a1e 0%, #151518 100%);
  }
}

/* ============================================================
 * ЖИДКОЕ СТЕКЛО
 * ============================================================ */
.glass {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border-radius: 14px;
}

@media (prefers-color-scheme: dark) {
  .glass {
    background: var(--glass-bg-dark);
    border-color: var(--glass-border-dark);
  }
}

@supports not (backdrop-filter: blur(1px)) {
  .glass {
    background: rgba(255, 255, 255, 0.94);
  }
  @media (prefers-color-scheme: dark) {
    .glass {
      background: rgba(30, 30, 30, 0.94);
    }
  }
}

/* ============================================================
 * STICKY ХЕДЕР
 * ============================================================ */
.lyrics-header {
  position: sticky;
  top: 8px;
  z-index: 50;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 16px;
  margin-bottom: 10px;
}

.header-title h1 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.3px;
}

.author {
  font-size: 13px;
  color: var(--text-muted);
  margin: 2px 0 0;
}

.controls {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

/* Ползунок */
.font-control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.font-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  min-width: 38px;
  text-align: center;
}

.font-control input[type="range"] {
  width: 120px;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: rgba(0, 0, 0, 0.15);
  border-radius: 10px;
  outline: none;
}

@media (prefers-color-scheme: dark) {
  .font-control input[type="range"] {
    background: rgba(255, 255, 255, 0.2);
  }
}

.font-control input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  background: var(--accent);
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid #fff;
}

.font-control input[type="range"]::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: var(--accent);
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid #fff;
}

/* Иконочная кнопка */
.icon-btn {
  position: relative;
  min-width: 34px;
  height: 34px;
  padding: 0 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  font-size: 16px;
  cursor: pointer;
  background: rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 10px;
  transition: background 0.2s, transform 0.15s;
}

@media (prefers-color-scheme: dark) {
  .icon-btn {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.1);
  }
}

.icon-btn:hover {
  background: var(--hover-bg);
  transform: scale(1.05);
}

.icon-btn:active {
  transform: scale(0.95);
}

.lang-indicator {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.3px;
  color: var(--accent);
  line-height: 1;
}

/* Toggle */
.toggle-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main);
  background: rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 10px;
  transition: background 0.2s;
}

@media (prefers-color-scheme: dark) {
  .toggle-btn {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.1);
  }
}

.toggle-btn:hover {
  background: var(--hover-bg);
}

/* Навигация */
.verse-nav {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  background: rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 10px;
}

@media (prefers-color-scheme: dark) {
  .verse-nav {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.1);
  }
}

.nav-btn {
  width: 30px;
  height: 30px;
  border: none;
  background: transparent;
  border-radius: 8px;
  cursor: pointer;
  font-size: 18px;
  color: var(--text-main);
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-btn:hover:not(:disabled) {
  background: var(--hover-bg);
}

.nav-btn:disabled {
  opacity: 0.3;
  cursor: default;
}

.verse-counter {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  min-width: 90px;
  text-align: center;
}

/* ============================================================
 * STICKY КАСТОМНЫЙ АУДИОПЛЕЕР
 * ============================================================ */
.audio-wrap {
  position: sticky;
  top: 82px;
  z-index: 40;
  padding: 10px 14px;
  margin-bottom: 18px;
}

.audio-wrap audio {
  display: none;
}

.player {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.player-btn {
  flex-shrink: 0;
  border: none;
  background: transparent;
  border-radius: 10px;
  cursor: pointer;
  color: var(--text-main);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, transform 0.1s;
}

.player-btn:hover {
  background: var(--hover-bg);
}

.player-btn:active {
  transform: scale(0.92);
}

.player-btn.play {
  width: 38px;
  height: 38px;
  font-size: 16px;
  background: var(--accent);
  color: #fff;
  border-radius: 50%;
}

.player-btn.play:hover {
  background: #45a049;
}

.player-btn.small {
  width: 30px;
  height: 30px;
  font-size: 13px;
}

.player-btn.speed {
  min-width: 38px;
  height: 26px;
  padding: 0 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.3px;
  color: var(--accent);
  border: 1px solid var(--accent);
  background: rgba(76, 175, 80, 0.08);
}

.player-btn.speed:hover {
  background: rgba(76, 175, 80, 0.18);
}

.time {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--text-muted);
  min-width: 38px;
  text-align: center;
}

/* Прогресс-бар */
.progress {
  position: relative;
  flex: 1;
  min-width: 60px;
  height: 6px;
  background: rgba(0, 0, 0, 0.12);
  border-radius: 10px;
  cursor: pointer;
  overflow: visible;
}

@media (prefers-color-scheme: dark) {
  .progress {
    background: rgba(255, 255, 255, 0.15);
  }
}

.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: var(--accent);
  border-radius: 10px;
  transition: width 0.1s linear;
}

.progress-thumb {
  position: absolute;
  top: 50%;
  width: 14px;
  height: 14px;
  background: #fff;
  border: 2px solid var(--accent);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: left 0.1s linear;
}

/* Громкость */
.volume {
  width: 70px;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: rgba(0, 0, 0, 0.15);
  border-radius: 10px;
  outline: none;
  flex-shrink: 0;
}

@media (prefers-color-scheme: dark) {
  .volume {
    background: rgba(255, 255, 255, 0.2);
  }
}

.volume::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 12px;
  height: 12px;
  background: var(--accent);
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.volume::-moz-range-thumb {
  width: 12px;
  height: 12px;
  background: var(--accent);
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

/* ============================================================
 * КОНТЕНТ
 * ============================================================ */
.lyrics-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.verse-block {
  display: flex;
  flex-direction: column;
  gap: 1px;
  border-radius: 14px;
  padding: 1px 4px;
}

/* Лейбл куплета — фиксированный размер */
.verse-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--accent);
  padding: 0 12px 6px;
  opacity: 0.85;
  text-align: center;
}

/* Пара строк */
.line-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: 1px 12px;
  border-radius: 10px;
  transition: background 0.18s ease;
  align-items: center;
}

.line-row:hover {
  background: var(--row-hover);
}

/* Один столбец, когда скрыт один из языков */
.line-row.single-col {
  grid-template-columns: 1fr;
}

.line-row.single-col.en-only .cell.en {
  font-weight: 500;
}

.line-row.single-col.ru-only .cell.ru {
  font-size: calc(var(--lyrics-font-size) * 0.85);
}

.cell {
  font-size: var(--lyrics-font-size);
  line-height: 1.45;
  word-break: break-word;
  min-width: 0;
  text-align: center;
}

.cell.en {
  color: var(--text-main);
  font-weight: 500;
}

.cell.ru {
  color: var(--text-muted);
  font-style: italic;
  font-size: calc(var(--lyrics-font-size) * 0.7);
}

@media (prefers-color-scheme: dark) {
  .cell.ru {
    color: #b8b8bd;
  }
}

/* Слова / блюр */
.word {
  cursor: pointer;
  border-radius: 4px;
  padding: 0 1px;
  transition: background 0.15s ease, filter 0.25s ease;
  display: inline;
}

.word:hover {
  background: var(--hover-bg);
}

.space {
  pointer-events: none;
}

.word.blurred {
  filter: blur(5px);
  background: rgba(76, 175, 80, 0.08);
  transition: filter 0.35s ease;
}

.word.blurred:hover {
  filter: blur(4px);
}

/* ============================================================
 * РЕАКЦИИ
 * ============================================================ */
.reactions {
  display: flex;
  justify-content: center;
  gap: 14px;
  margin-top: 30px;
  padding: 20px 0 10px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}

@media (prefers-color-scheme: dark) {
  .reactions {
    border-top-color: rgba(255, 255, 255, 0.08);
  }
}

.reaction-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  font-size: 18px;
  cursor: pointer;
  background: rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  transition: background 0.2s, transform 0.1s;
  color: var(--text-main);
}

@media (prefers-color-scheme: dark) {
  .reaction-btn {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.1);
  }
}

.reaction-btn:hover {
  background: var(--hover-bg);
}

.reaction-btn:active {
  transform: scale(0.95);
}

.reaction-btn .emoji {
  font-size: 20px;
}

.reaction-btn .count {
  font-size: 14px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  min-width: 18px;
  text-align: center;
}

/* ============================================================
 * ПЛАВАЮЩИЙ БЛОК ЗАМЕТОК
 * ============================================================ */
.notes-section {
  position: fixed;
  left: 50%;
  bottom: 12px;
  transform: translateX(-50%);
  width: calc(100% - 32px);
  max-width: 1160px;
  z-index: 60;

  padding: 14px 16px 10px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 18px;
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.08);
  transition: padding 0.25s ease, transform 0.25s ease;
}

@media (prefers-color-scheme: dark) {
  .notes-section {
    background: var(--glass-bg-dark);
    border-color: var(--glass-border-dark);
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.35);
  }
}

@supports not (backdrop-filter: blur(1px)) {
  .notes-section {
    background: rgba(255, 255, 255, 0.95);
  }
  @media (prefers-color-scheme: dark) {
    .notes-section {
      background: rgba(30, 30, 30, 0.95);
    }
  }
}

/* Свёрнутое состояние */
.notes-section.collapsed {
  padding: 6px 16px;
  border-radius: 14px;
}

/* Кнопка-язычок по центру сверху */
.notes-toggle {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  width: 44px;
  height: 22px;
  border: 1px solid var(--glass-border);
  background: var(--glass-bg);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border-radius: 12px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, color 0.2s;
  line-height: 1;
}

@media (prefers-color-scheme: dark) {
  .notes-toggle {
    background: var(--glass-bg-dark);
    border-color: var(--glass-border-dark);
  }
}

.notes-toggle:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

/* В свёрнутом состоянии кнопка стоит в потоке, по центру */
.notes-section.collapsed .notes-toggle {
  position: static;
  transform: none;
  margin: 0 auto;
  width: 100%;
  height: 22px;
  background: transparent;
  border: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

/* Заголовок-«язычок» в свёрнутом виде */
.notes-collapsed-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--text-muted);
  text-align: center;
  padding: 2px 0 0;
  pointer-events: none;
}

.notes-inner {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.notes-textarea {
  width: 100%;
  min-height: 70px;
  max-height: 180px;
  resize: vertical;
  padding: 10px 12px;
  font-size: 15px;
  line-height: 1.4;
  font-family: inherit;
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.55);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  outline: none;
  transition: border-color 0.2s, background 0.2s;
}

@media (prefers-color-scheme: dark) {
  .notes-textarea {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.1);
  }
}

.notes-textarea:focus {
  border-color: var(--accent);
  background: rgba(255, 255, 255, 0.85);
}

@media (prefers-color-scheme: dark) {
  .notes-textarea:focus {
    background: rgba(255, 255, 255, 0.1);
  }
}

.notes-textarea::placeholder {
  color: var(--text-muted);
  opacity: 0.7;
}

.notes-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 2px;
}

.notes-hint {
  font-size: 11px;
  color: var(--text-muted);
  opacity: 0.8;
}

.notes-clear {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  cursor: pointer;
  color: var(--text-muted);
  background: transparent;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  transition: background 0.2s, color 0.2s;
}

@media (prefers-color-scheme: dark) {
  .notes-clear {
    border-color: rgba(255, 255, 255, 0.12);
  }
}

.notes-clear:hover {
  background: rgba(255, 59, 48, 0.1);
  color: #ff3b30;
  border-color: rgba(255, 59, 48, 0.3);
}

/* ============================================================
 * АДАПТИВ
 * ============================================================ */
@media (max-width: 720px) {
  .line-row {
    grid-template-columns: 1fr;
    gap: 2px;
    padding: 8px 12px;
  }

  .cell.ru {
    font-size: calc(var(--lyrics-font-size) * 0.9);
  }

  .lyrics-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .controls {
    width: 100%;
    justify-content: space-between;
  }

  .font-control input[type="range"] {
    width: 90px;
  }

  .audio-wrap {
    top: 120px;
  }

  .volume {
    display: none;
  }

  .notes-section {
    width: calc(100% - 20px);
    bottom: 8px;
    padding: 12px 12px 8px;
  }

  .notes-textarea {
    min-height: 60px;
  }
}

@media (max-width: 480px) {
  .lyrics-container {
    padding: 16px 12px 240px;
  }

  .lyrics-container:not(.has-notes) {
    padding-bottom: 120px;
  }

  .header-title h1 {
    font-size: 18px;
  }

  .toggle-text {
    display: none;
  }

  .font-control input[type="range"] {
    width: 70px;
  }

  .audio-wrap {
    top: 132px;
  }

  .time {
    min-width: 32px;
    font-size: 11px;
  }

  .reaction-btn {
    padding: 8px 12px;
  }

  .notes-toggle {
    width: 40px;
    height: 20px;
    font-size: 12px;
  }

  .notes-collapsed-label {
    font-size: 11px;
  }
}
</style>
