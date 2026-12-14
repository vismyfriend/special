<template>
  <div
    class="lyrics-container"
    :class="{ 'has-notes': !notesCollapsed, 'header-is-collapsed': headerCollapsed }"
    :style="{ '--lyrics-font-size': fontSize + 'px' }"
  >
    <!-- Sticky-хедер -->
    <header
      class="lyrics-header glass"
      :class="{ collapsed: headerCollapsed }"
      @click="onHeaderClick"
    >
      <template v-if="!headerCollapsed">
        <div class="header-title">
          <button
            class="song-nav-btn"
            title="Предыдущая песня"
            @click="prevSong"
          >‹</button>

          <div
            ref="pickerRef"
            class="song-picker"
            :class="{ open: pickerOpen }"
            role="button"
            tabindex="0"
            aria-haspopup="listbox"
            :aria-expanded="pickerOpen"
            aria-label="Выбрать песню"
            @click.stop="toggleSongPicker"
            @keydown.enter.prevent="toggleSongPicker"
            @keydown.space.prevent="toggleSongPicker"
          >
            <div class="title-text">
              <h1>{{ songData?.title || 'Songs & Lyrics' }}</h1>
              <p v-if="songData?.author" class="author">{{ songData.author }}▾</p>
            </div>
            <span class="picker-caret" aria-hidden="true"></span>

            <Transition name="picker">
              <div v-if="pickerOpen" class="song-picker-menu" role="listbox">
                <button
                  v-for="song in sortedSongs"
                  :key="song.key"
                  class="song-picker-item"
                  :class="{ active: song.key === missionName }"
                  role="option"
                  :aria-selected="song.key === missionName"
                  @click.stop="selectSong(song.key)"
                >
                  <span class="picker-item-title">{{ song.title }}</span>
                  <span v-if="song.author" class="picker-item-author">{{ song.author }}</span>
                </button>
              </div>
            </Transition>
          </div>

          <button
            class="song-nav-btn"
            title="Следующая песня"
            @click="nextSong"
          >›</button>
        </div>
        <div class="controls">
          <!-- Кнопка рандомного блюра -->
          <button   v-if="visibilityMode !== 2"
                    class="icon-btn" title="Случайно заблюрить до 10 слов" @click="randomBlur">
            👁️
          </button>

          <!-- Кнопка переключения видимости языков -->
          <button class="icon-btn" :title="visibilityTitle" @click="cycleVisibility">
            🌐<span class="lang-indicator">{{ visibilityLabel }}</span>
          </button>

          <!-- Toggle -->
          <button class="toggle-btn" @click="splitMode = !splitMode">
            <span class="toggle-icon">{{ splitMode ? '📖' : '📜' }}</span>
            <span class="toggle-text">{{ splitMode ? 'По частям' : 'Весь текст' }}</span>
          </button>

          <!-- Навигация -->
          <div v-if="splitMode" class="verse-nav">
            <button class="nav-btn" :disabled="currentVerse <= 0" @click="prevVerse">‹</button>
            <span class="verse-counter">
              {{ currentVerse + 1 }} / {{ verses.length }}
            </span>
            <button class="nav-btn" :disabled="currentVerse >= verses.length - 1" @click="nextVerse">›</button>
          </div>

          <!-- ===== Встроенный слайдер шрифта ===== -->
          <div ref="fontSliderRef" class="font-slider" :title="`Размер шрифта: ${fontSize}px`">
            <div class="font-slider-track">
              <div class="font-slider-fill" :style="{ width: fontPercent + '%' }"></div>
            </div>
            <button
              class="font-slider-thumb"
              :class="{ dragging: fontDragging }"
              :style="{ left: fontPercent + '%' }"
              type="button"
              @mousedown="onFontPointerDown"
              @touchstart="onFontPointerDown"
              @keydown.left.prevent="stepFont(-1)"
              @keydown.right.prevent="stepFont(1)"
            >
              <span class="thumb-value">{{ fontSize }}</span>
            </button>
          </div>
        </div>
      </template>
    </header>

    <!-- Аудиоплеер / YouTube -->
    <div v-if="useYoutube || hasAudio" class="audio-wrap glass">
      <audio
        v-if="hasAudio && !useYoutube"
        :key="missionName"
        ref="audioEl"
        :src="songData.audio"
        preload="metadata"
        @timeupdate="onTimeUpdate"
        @loadedmetadata="onLoadedMeta"
        @play="isPlaying = true"
        @pause="isPlaying = false"
        @ended="isPlaying = false"
        @contextmenu.prevent
      ></audio>

      <div class="player">
        <!-- Переключение аудио → видео (только если есть и то, и другое) -->
        <button
          v-if="canSwitchToVideo && !forceVideo"
          class="player-btn small"
          title="Переключить на видео"
          @click="switchToVideo"
        >
          📸
        </button>

        <!-- Кнопка размеров (только когда видео активно) -->
        <button
          v-if="useYoutube"
          class="player-btn small yt-size-btn"
          :title="'Размер видео: ' + ytSize.label"
          @click="cycleYtSize"
        >
          {{ ytSize.icon }}
        </button>

        <button class="player-btn play" @click="togglePlay">
          <span v-if="isPlaying">⏸</span>
          <span v-else>▶</span>
        </button>
        <button class="player-btn small" @click="rewind(-5)" title="-5 сек">⏪</button>
        <button class="player-btn small" @click="rewind(5)" title="+5 сек">⏩</button>
        <span class="time">{{ formatTime(currentTime) }}</span>
        <div class="progress" @click="seekFromEvent">
          <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
          <div class="progress-thumb" :style="{ left: progressPercent + '%' }"></div>
        </div>
        <button class="player-btn speed" @click="cycleSpeed" :title="'Скорость: ' + playbackRate + 'x'">
          {{ speedLabel }}
        </button>

        <input class="volume" type="range" min="0" max="1" step="0.01" v-model.number="volume" />
        <button class="player-btn small" @click="toggleMute" :title="muted ? 'Включить звук' : 'Выключить звук'">
          {{ muted || volume === 0 ? '🔇' : (volume < 0.5 ? '🔉' : '🔊') }}
        </button>
      </div>
    </div>

    <!-- YouTube: отдельный блок в левом нижнем углу -->
    <div
      v-if="useYoutube"
      class="yt-floating"
      :style="{ width: ytSize.w + 'px', height: ytSize.h + 'px' }"
    >
      <div ref="ytHostRef" class="yt-host"></div>
    </div>

    <!-- Контент -->
    <main class="lyrics-body">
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

      <footer class="reactions">
        <button class="reaction-btn" @click="addReaction('like')">
          <span class="emoji">👍</span><span class="count">{{ reactions.like }}</span>
        </button>
        <button class="reaction-btn" @click="addReaction('dislike')">
          <span class="emoji">👎</span><span class="count">{{ reactions.dislike }}</span>
        </button>
        <button class="reaction-btn" @click="addReaction('fire')">
          <span class="emoji">🔥</span><span class="count">{{ reactions.fire }}</span>
        </button>
        <button class="reaction-btn study-btn" title="Перейти к упражнению" @click="goToExercises">
          <span class="emoji">📚</span>
        </button>
      </footer>
    </main>

    <!-- ВИДЖЕТ ЗАМЕТОК -->
    <NotesWidget
      :storage-key="notesKey"
      @update:collapsed="(v) => (notesCollapsed = v)"
    />
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SongsAndLyricsData from '../dataForGames/SongsAndLyricsData'
import NotesWidget from './NotesWidget.vue'

const route = useRoute()
const router = useRouter()

const missionName = computed(() => route.params.missionName)

const songData = computed(() => {
  if (SongsAndLyricsData[missionName.value]) return SongsAndLyricsData[missionName.value]
  return Object.values(SongsAndLyricsData)[0] || null
})

const songKeys = computed(() => Object.keys(SongsAndLyricsData))

const currentSongIndex = computed(() =>
  songKeys.value.indexOf(missionName.value)
)

const nextSong = () => {
  if (!songKeys.value.length) return
  const i = currentSongIndex.value
  const next = i < 0 ? 0 : (i + 1) % songKeys.value.length
  goToSong(songKeys.value[next])
}

const prevSong = () => {
  if (!songKeys.value.length) return
  const i = currentSongIndex.value
  const prev = i < 0
    ? songKeys.value.length - 1
    : (i - 1 + songKeys.value.length) % songKeys.value.length
  goToSong(songKeys.value[prev])
}

const goToSong = (key) => {
  if (!key || key === missionName.value) return
  router.push({ name: route.name, params: { ...route.params, missionName: key } })
}

/* ============================================================
 * ХЕДЕР: СВОРАЧИВАНИЕ
 * ============================================================ */
const headerCollapsed = ref(false)

const onHeaderClick = (e) => {
  if (e.target.closest('button, input, a, textarea, .font-slider')) return
  headerCollapsed.value = !headerCollapsed.value
}

let lastScrollY = 0
let scrollTicking = false
const SCROLL_THRESHOLD = 80 // ~2 щелчка колесика

const onScroll = (e) => {
  if (scrollTicking) return
  scrollTicking = true
  requestAnimationFrame(() => {
    const target = e.target
    let y = 0
    if (target === document || target === document.documentElement || target === window) {
      y = window.scrollY || document.documentElement.scrollTop || 0
    } else if (target && typeof target.scrollTop === 'number') {
      y = target.scrollTop
    } else {
      const scroller = document.querySelector('.lyrics-container') || document.documentElement
      y = scroller.scrollTop || window.scrollY || 0
    }

    const diff = y - lastScrollY

    if (Math.abs(diff) >= SCROLL_THRESHOLD) {
      if (diff > 0 && !headerCollapsed.value) {
        headerCollapsed.value = true
      } else if (diff < 0 && headerCollapsed.value) {
        headerCollapsed.value = false
      }
      lastScrollY = y
    }

    scrollTicking = false
  })
}
/* ============================================================
 * ВЫБОР ПЕСНИ
 * ============================================================ */
const pickerOpen = ref(false)
const pickerRef = ref(null)

const sortedSongs = computed(() =>
  songKeys.value
    .map((key) => ({
      key,
      title: SongsAndLyricsData[key]?.title || key,
      author: SongsAndLyricsData[key]?.author || '',
    }))
    .sort((a, b) => a.title.localeCompare(b.title, 'ru', { sensitivity: 'base' }))
)

const toggleSongPicker = () => { pickerOpen.value = !pickerOpen.value }

const selectSong = (key) => {
  pickerOpen.value = false
  goToSong(key)
}

const onDocumentPointerDown = (e) => {
  if (!pickerOpen.value) return
  if (pickerRef.value && !pickerRef.value.contains(e.target)) {
    pickerOpen.value = false
  }
}

// хедер свернулся прокруткой — меню прячем
watch(headerCollapsed, (v) => { if (v) pickerOpen.value = false })
/* ============================================================
 * МЕДИА: AUDIO / YOUTUBE
 * ============================================================ */
const hasAudio = computed(() => !!songData.value?.audio)

const youtubeVideoId = computed(() => {
  const url = songData.value?.youtubeUrl
  if (!url) return null
  // Поддерживает: watch?v=, youtu.be/, shorts/
  const m = url.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/)
  return m ? m[1] : null
})

const hasYoutube = computed(() => !hasAudio.value && !!youtubeVideoId.value)

const forceVideo = ref(false)
const canSwitchToVideo = computed(() => hasAudio.value && !!youtubeVideoId.value)
const useYoutube = computed(() => hasYoutube.value || (forceVideo.value && canSwitchToVideo.value))

// Размер YouTube-блока: 0 = 9:16, 1 = 1:1, 2 = 16:9
const ytSizeMode = ref(0)
const YT_SIZES = [
  { w: 210, h: 373, label: '9:16', icon: '📱' },
  { w: 210, h: 210, label: '1:1',  icon: '🍿' },
  { w: 373, h: 210, label: '16:9', icon: '💻' },
]
const ytSize = computed(() => YT_SIZES[ytSizeMode.value])
const cycleYtSize = () => {
  ytSizeMode.value = (ytSizeMode.value + 1) % YT_SIZES.length
}
watch(ytSize, (s) => {
  if (ytPlayer?.setSize) ytPlayer.setSize(s.w, s.h)
})
let ytPlayer = null
const ytHostRef = ref(null)
const ytReady = ref(false)
let ytApiPromise = null

const loadYoutubeApi = () => {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (ytApiPromise) return ytApiPromise

  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prev === 'function') prev()
      window.onYouTubeIframeAPIReady = null
      resolve(window.YT)
    }
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(tag)
    }
  })
  return ytApiPromise
}

// destroy() сносит iframe вместе с контейнером — пересоздаём его вручную
const destroyYtPlayer = () => {
  if (ytPlayer) {
    try { ytPlayer.destroy() } catch (e) { /* ignore */ }
    ytPlayer = null
  }
  ytReady.value = false
  if (ytHostRef.value) ytHostRef.value.innerHTML = ''
}

const createYtPlayer = async () => {
  const videoId = youtubeVideoId.value
  if (!videoId || !useYoutube.value) return

  const YT = await loadYoutubeApi()
  // пока грузилось API, песня или режим могли смениться
  if (!YT?.Player || !useYoutube.value || videoId !== youtubeVideoId.value) return
  if (!ytHostRef.value) return

  destroyYtPlayer()

  const mount = document.createElement('div')
  mount.id = 'yt-player-mount'
  mount.style.width = '100%'
  mount.style.height = '100%'
  ytHostRef.value.appendChild(mount)

  ytPlayer = new YT.Player(mount, {
    videoId,
    width: ytSize.value.w,
    height: ytSize.value.h,
    origin: window.location.origin,
    playerVars: { controls: 0, playsinline: 1, enablejsapi: 1 },
    events: {
      onReady: () => { ytReady.value = true },
      onStateChange: (e) => {
        if (e.data === 1) isPlaying.value = true
        else if (e.data === 2 || e.data === 0) isPlaying.value = false
      },
      onAutoplayBlocked: () => { isPlaying.value = false },
    },
  })
}

const switchToVideo = () => {
  if (!canSwitchToVideo.value) return
  const el = audioEl.value
  if (el) {
    el.pause()
    try { el.currentTime = 0 } catch (e) { /* ignore */ }
  }
  isPlaying.value = false
  currentTime.value = 0
  duration.value = 0
  forceVideo.value = true
  nextTick(() => {
    createYtPlayer()
    startYtTimer()
  })
}

/* ============================================================
 * ШРИФТ + ВСТРОЕННЫЙ СЛАЙДЕР
 * ============================================================ */
const FONT_MIN = 15
const FONT_MAX = 70

const fontSize = ref(30)
const fontDragging = ref(false)
const fontSliderRef = ref(null)

const fontPercent = computed(() => {
  const range = FONT_MAX - FONT_MIN
  const clamped = Math.max(FONT_MIN, Math.min(FONT_MAX, fontSize.value))
  return ((clamped - FONT_MIN) / range) * 100
})

const setFontFromClientX = (clientX) => {
  const track = fontSliderRef.value?.querySelector('.font-slider-track')
  if (!track) return
  const rect = track.getBoundingClientRect()
  if (!rect.width) return
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
  fontSize.value = Math.round(FONT_MIN + ratio * (FONT_MAX - FONT_MIN))
}

const onFontMove = (e) => {
  if (!fontDragging.value) return
  const cx = e.clientX ?? e.touches?.[0]?.clientX
  if (cx != null) setFontFromClientX(cx)
}

const stopFontDrag = () => {
  if (!fontDragging.value) return
  fontDragging.value = false
  window.removeEventListener('mousemove', onFontMove)
  window.removeEventListener('mouseup', stopFontDrag)
  window.removeEventListener('touchmove', onFontMove)
  window.removeEventListener('touchend', stopFontDrag)
}

const onFontPointerDown = (e) => {
  e.preventDefault()
  fontDragging.value = true
  const cx = e.clientX ?? e.touches?.[0]?.clientX
  if (cx != null) setFontFromClientX(cx)
  window.addEventListener('mousemove', onFontMove)
  window.addEventListener('mouseup', stopFontDrag)
  window.addEventListener('touchmove', onFontMove, { passive: false })
  window.addEventListener('touchend', stopFontDrag)
}

const stepFont = (dir) => {
  fontSize.value = Math.max(FONT_MIN, Math.min(FONT_MAX, fontSize.value + dir))
}

watch(fontSize, (v) => {
  localStorage.setItem('lyricsFontSize', String(v))
})

/* ============================================================
 * РЕЖИМ / ЯЗЫКИ
 * ============================================================ */
const splitMode = ref(false)
const currentVerse = ref(0)

const visibilityMode = ref(0)   // 0 = оба, 1 = только RU, 2 = только EN
const showEn = computed(() => visibilityMode.value !== 1)
const showRu = computed(() => visibilityMode.value !== 2)
const visibilityTitle = computed(() => [
  'Показаны оба языка. Нажмите — только английский',
  'Показан только английский. Нажмите — только русский',
  'Показан только русский. Нажмите — оба языка',
][visibilityMode.value])
const visibilityLabel = computed(() => ['EN+RU', 'RU', 'EN'][visibilityMode.value])

const cycleVisibility = () => {
  visibilityMode.value = (visibilityMode.value + 1) % 3
  localStorage.setItem('lyricsVisibility', String(visibilityMode.value))
}

const rowClass = computed(() => {
  if (showEn.value && showRu.value) return ''
  if (showEn.value) return 'single-col en-only'
  if (showRu.value) return 'single-col ru-only'
  return 'single-col'
})

/* ============================================================
 * КУПЛЕТЫ / ТОКЕНИЗАЦИЯ
 * ============================================================ */
const verses = computed(() => {
  const raw = songData.value
  if (!raw) return []
  return Array.isArray(raw.verses) ? raw.verses : []
})

const tokenize = (str) => {
  if (!str) return []
  return str.split(/(\s+)/).filter((s) => s.length > 0)
}

/* ============================================================
 * БЛЮР
 * ============================================================ */
const blurState = reactive({})
const randomBlurActive = ref(false)
const blurKey = (v, l, lang, w) => `${v}_${l}_${lang}_${w}`
const isBlurred = (v, l, lang, w) => !!blurState[blurKey(v, l, lang, w)]

const toggleBlur = (v, l, lang, w) => {
  const key = blurKey(v, l, lang, w)
  if (blurState[key]) delete blurState[key]
  else blurState[key] = 'manual'
}

const randomBlur = () => {
  if (randomBlurActive.value) {
    for (const key of Object.keys(blurState)) {
      if (blurState[key] === 'random') delete blurState[key]
    }
    randomBlurActive.value = false
    return
  }

  for (const key of Object.keys(blurState)) {
    if (blurState[key] === 'random') delete blurState[key]
  }

  const all = verses.value
  if (!all.length) return

  const flatLines = []
  all.forEach((verse, vIdx) => {
    verse.lines.forEach((line, lIdx) => {
      const words = tokenize(line.en)
        .map((word, wIdx) => ({
          wIdx,
          clean: word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''),
        }))
        .filter((w) => w.clean.length >= 2)
      flatLines.push({ verseIdx: vIdx, lineIdx: lIdx, words })
    })
  })
  if (flatLines.length < 3) return

  const candidates = []
  for (let i = 2; i < flatLines.length; i++) {
    if (flatLines[i].words.length > 0) candidates.push(i)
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

  randomBlurActive.value = true
}

/* ============================================================
 * НАВИГАЦИЯ
 * ============================================================ */
const prevVerse = () => { if (currentVerse.value > 0) currentVerse.value-- }
const nextVerse = () => { if (currentVerse.value < verses.value.length - 1) currentVerse.value++ }

/* ============================================================
 * АУДИО / YOUTUBE
 * ============================================================ */
const audioEl = ref(null)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const volume = ref(0.7)
const muted = ref(false)
const playbackRate = ref(1)

const speedLabel = computed(() => {
  const map = {
    1: '🏎️ x1',
    0.9: '🐌 x0.9',
    0.8: '🐼 x0.8',
  }
  return map[playbackRate.value] || `x${playbackRate.value}`
})

const progressPercent = computed(() => duration.value ? (currentTime.value / duration.value) * 100 : 0)

const formatTime = (sec) => {
  if (!sec || Number.isNaN(sec) || !Number.isFinite(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s < 10 ? '0' + s : s}`
}

const togglePlay = async () => {
  if (useYoutube.value && ytPlayer?.playVideo) {
    const state = ytPlayer.getPlayerState?.()
    if (state === 1) ytPlayer.pauseVideo()
    else ytPlayer.playVideo()
    return
  }
  const el = audioEl.value
  if (!el) return
  if (el.paused) {
    try { await el.play() } catch (e) { /* ignore */ }
  } else {
    el.pause()
  }
}
const rewind = (s) => {
  if (useYoutube.value && ytPlayer?.seekTo) {
    const t = Math.max(0, ytPlayer.getCurrentTime() + s)
    ytPlayer.seekTo(t, true)
    return
  }
  const el = audioEl.value
  if (!el) return
  el.currentTime = Math.max(0, Math.min(el.duration || 0, el.currentTime + s))
}

const seekFromEvent = (e) => {
  if (useYoutube.value && ytPlayer?.getDuration) {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    ytPlayer.seekTo(ratio * ytPlayer.getDuration(), true)
    return
  }
  const el = audioEl.value
  if (!el || !el.duration) return
  const rect = e.currentTarget.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
  el.currentTime = ratio * el.duration
}

const onTimeUpdate = () => { if (audioEl.value) currentTime.value = audioEl.value.currentTime }
const onLoadedMeta = () => {
  if (!audioEl.value) return
  duration.value = audioEl.value.duration || 0
  audioEl.value.volume = muted.value ? 0 : volume.value
  audioEl.value.playbackRate = playbackRate.value
}

const toggleMute = () => {
  if (useYoutube.value && ytPlayer?.mute) {
    if (muted.value) { ytPlayer.unMute(); muted.value = false }
    else { ytPlayer.mute(); muted.value = true }
    return
  }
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

const SPEEDS = [1, 0.9, 0.8]
const cycleSpeed = () => {
  const idx = SPEEDS.indexOf(playbackRate.value)
  const next = SPEEDS[(idx + 1) % SPEEDS.length]
  playbackRate.value = next
  if (useYoutube.value && ytPlayer?.setPlaybackRate) {
    ytPlayer.setPlaybackRate(next)
  } else if (audioEl.value) {
    audioEl.value.playbackRate = next
  }
  localStorage.setItem('lyricsPlaybackRate', String(next))
}

watch(volume, (v) => {
  if (useYoutube.value && ytPlayer?.setVolume) {
    ytPlayer.setVolume(muted.value ? 0 : Math.round(v * 100))
    if (v > 0 && muted.value) muted.value = false
    return
  }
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
    const p = JSON.parse(raw)
    reactions.like = p.like || 0
    reactions.dislike = p.dislike || 0
    reactions.fire = p.fire || 0
  } catch (e) { /* ignore */ }
}
const saveReactions = () => {
  try { localStorage.setItem(reactionsStorageKey.value, JSON.stringify(reactions)) } catch (e) { /* ignore */ }
}
const addReaction = (type) => {
  if (reactions[type] === undefined) return
  reactions[type]++
  saveReactions()
}

/* ============================================================
 * ЗАМЕТКИ — только ключ, сам виджет всё делает
 * ============================================================ */
const notesCollapsed = ref(true)
const notesKey = computed(() => `lyricsNotes:${missionName.value}`)

/* ============================================================
 * LIFECYCLE
 * ============================================================ */
const onKeydown = (e) => {
  if (e.key === 'Escape' && pickerOpen.value) {
    pickerOpen.value = false
    return
  }
  if (!splitMode.value) return
  const tag = (e.target?.tagName || '').toLowerCase()
  if (tag === 'textarea' || tag === 'input') return
  if (e.key === 'ArrowRight') nextVerse()
  if (e.key === 'ArrowLeft') prevVerse()
}

let ytTimer = null

const startYtTimer = () => {
  clearInterval(ytTimer)
  ytTimer = setInterval(() => {
    if (!useYoutube.value || !ytPlayer?.getCurrentTime) return
    currentTime.value = ytPlayer.getCurrentTime()
    duration.value = ytPlayer.getDuration()
  }, 300)
}

onMounted(() => {
  const savedFont = localStorage.getItem('lyricsFontSize')
  if (savedFont) {
    const n = parseInt(savedFont, 10)
    if (!Number.isNaN(n)) fontSize.value = Math.max(FONT_MIN, Math.min(FONT_MAX, n))
  }

  const savedRate = localStorage.getItem('lyricsPlaybackRate')
  if (savedRate) {
    const n = parseFloat(savedRate)
    if (SPEEDS.includes(n)) playbackRate.value = n
  }

  loadReactions()

  // Инициализация lastScrollY для реального скроллера
  const candidates = [
    document.querySelector('.lyrics-container'),
    document.scrollingElement,
    document.documentElement,
    document.body,
  ].filter(Boolean)
  lastScrollY = Math.max(
    ...candidates.map(el => el.scrollTop || 0),
    window.scrollY || 0
  )

  // capture: true — ловим scroll от любого вложенного контейнера
  document.addEventListener('scroll', onScroll, { passive: true, capture: true })
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onDocumentPointerDown)

  if (useYoutube.value) createYtPlayer()
  startYtTimer()
})

watch(missionName, async () => {
  pickerOpen.value = false
  // новый трек — снова с первого куплета
  currentVerse.value = 0

  // блюр был привязан к позициям строк — на новом тексте он невалиден
  for (const key of Object.keys(blurState)) delete blurState[key]
  randomBlurActive.value = false

  // гасим старый плеер, иначе isPlaying остаётся true и play() не срабатывает
  const el = audioEl.value
  if (el) {
    el.pause()
    try { el.currentTime = 0 } catch (e) { /* ignore */ }
  }
  isPlaying.value = false
  currentTime.value = 0
  duration.value = 0
  forceVideo.value = false

  destroyYtPlayer()
  await nextTick()

  if (useYoutube.value) await createYtPlayer()
  startYtTimer()
})


const goToExercises = () => {
  if (!missionName.value) return
  router.push(`/see-all-sets-of-words/${missionName.value}/find-pairs-easy`)
}

onBeforeUnmount(() => {
  clearInterval(ytTimer)
  document.removeEventListener('scroll', onScroll, { capture: true })
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  if (audioEl.value) audioEl.value.pause()
  destroyYtPlayer()
})
</script>

<style scoped>
/* ============================================================
 * БАЗА / ПЕРЕМЕННЫЕ
 * ============================================================ */
.lyrics-container {
  --lyrics-font-size: 18px;
  --glass-bg: rgb(255, 255, 255);
  --glass-border: rgba(255, 255, 255, 0.7);
  --glass-bg-dark: rgba(30, 30, 30, 0.6);
  --glass-border-dark: rgba(255, 255, 255, 0.12);
  --text-main: #1c1c1e;
  --text-muted: #6b6b70;
  --accent: #4caf50;
  --hover-bg: rgba(153, 60, 239, 0.73);
  --row-hover: rgba(31, 209, 241, 0.77);

  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 20px 240px;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'Helvetica Neue', sans-serif;
  color: var(--text-main);
  min-height: 100vh;
  background: linear-gradient(135deg, #eef2f5 0%, #e6ecef 100%);
}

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
  .glass { background: rgba(255, 255, 255, 0.94); }
  @media (prefers-color-scheme: dark) { .glass { background: rgba(30, 30, 30, 0.94); } }
}

/* ============================================================
 * ХЕДЕР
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
  cursor: pointer;
  min-height: 48px;
  transition: padding 0.25s ease, min-height 0.25s ease, background 0.2s ease, box-shadow 0.2s ease;
}

.lyrics-header.collapsed {
  padding: 0 16px;
  min-height: 10px;
  height: 10px;
  cursor: pointer;
  border-radius: 8px;
  overflow: hidden;
}

.lyrics-header.collapsed:hover {
  background: rgba(76, 175, 80, 0.18);
  box-shadow: 0 0 0 1px var(--accent), 0 2px 8px rgba(76, 175, 80, 0.25);
}

.header-title h1 { font-size: 20px; font-weight: 700; margin: 0; letter-spacing: -0.3px; }
.author { font-size: 13px; color: var(--text-muted); margin: 2px 0 0; }
.controls { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

.header-title {
  display: flex;
  align-items: center;
  gap: 8px;
}
/* ============================================================
 * ВЫБОР ПЕСНИ
 * ============================================================ */
.header-title { position: relative; }

.song-picker {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 10px;
  cursor: pointer;
  outline: none;
  transition: background 0.2s;
}
.song-picker:hover,
.song-picker.open { background: rgba(0, 0, 0, 0.05); }
@media (prefers-color-scheme: dark) {
  .song-picker:hover,
  .song-picker.open { background: rgba(255, 255, 255, 0.06); }
}
.song-picker:focus-visible { box-shadow: 0 0 0 2px var(--accent); }

.picker-caret {
  flex-shrink: 0;
  font-size: 11px;
  color: var(--text-muted);
  transition: transform 0.2s ease;
}
.song-picker.open .picker-caret { transform: rotate(180deg); }

.song-picker-menu {
  position: absolute;
  top: calc(100% + 12px);

  width: min(340px, calc(100vw - 32px));
  max-height: min(60vh, 380px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 6px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 14px;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
  z-index: 70;
  text-align: left;
}
@media (prefers-color-scheme: dark) {
  .song-picker-menu {
    background: rgb(30 30 30);
    border-color: var(--glass-border-dark);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  }
}
.song-picker-menu::-webkit-scrollbar { width: 6px; }
.song-picker-menu::-webkit-scrollbar-thumb {
  background: rgba(128, 128, 128, 0.35);
  border-radius: 6px;
}

.song-picker-item {
  display: flex;

  gap: 2px;
  width: 100%;
  padding: 8px 10px;
  border: none;
  background: transparent;
  border-radius: 9px;
  cursor: pointer;
  text-align: left;
  color: var(--text-main);
  font-family: inherit;
  transition: background 0.15s;
}
.song-picker-item:hover { background: var(--hover-bg); }
.song-picker-item.active { background: rgba(76, 175, 80, 0.12); }
.song-picker-item.active .picker-item-title { color: var(--accent); font-weight: 700; }
.picker-item-title { font-size: 13px; font-weight: 600; line-height: 1.25; }
.picker-item-author { font-size: 11px; color: var(--text-muted); line-height: 1.2; }

.picker-enter-active,
.picker-leave-active { transition: opacity 0.16s ease, transform 0.16s ease; }
.picker-enter-from,
.picker-leave-to { opacity: 0; transform: translateY(-6px) scale(0.98); }

.title-text {
  display: flex;
  flex-direction: column;
  text-align: center;
  min-width: 0;
}

.title-text h1 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 60vw;
}

.author {
  font-size: 13px;
  color: var(--text-muted);
  margin: 2px 0 0;
}

.song-nav-btn {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  border-radius: 8px;
  cursor: pointer;
  font-size: 20px;
  font-weight: 600;
  color: var(--text-muted);
  opacity: 0.45;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s, background 0.2s, transform 0.15s;
  line-height: 1;
}

.song-nav-btn:hover {
  opacity: 1;
  background: var(--hover-bg);
  color: var(--accent);
}

.song-nav-btn:active {
  transform: scale(0.9);
}

/* ============================================================
 * ВСТРОЕННЫЙ СЛАЙДЕР ШРИФТА
 * ============================================================ */
.font-slider {
  position: relative;
  display: flex;
  align-items: center;
  width: 130px;
  height: 34px;
  user-select: none;
  -webkit-user-select: none;
  margin-right: 14px;
}
.font-slider-track {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 3px;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.15);
  border-radius: 3px;
  overflow: hidden;
}
@media (prefers-color-scheme: dark) {
  .font-slider-track { background: rgba(255, 255, 255, 0.2); }
}
.font-slider-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 3px;
  transition: width 0.05s linear;
}
.font-slider-thumb {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  min-width: 34px;
  height: 24px;
  padding: 0 6px;
  border: 1.5px solid var(--accent);
  background: rgba(255, 255, 255, 0.95);
  border-radius: 10px;
  cursor: grab;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
  transition: transform 0.1s ease, background 0.2s, box-shadow 0.2s;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}
@media (prefers-color-scheme: dark) {
  .font-slider-thumb { background: rgba(30, 30, 30, 0.95); box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4); }
}
.font-slider-thumb:hover { background: rgba(76, 175, 80, 0.12); }
.font-slider-thumb.dragging { cursor: grabbing; transform: translate(-50%, -50%) scale(1.05); }
.thumb-value { line-height: 1; pointer-events: none; }

/* ============================================================
 * КНОПКИ
 * ============================================================ */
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
  .icon-btn { background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.1); }
}
.icon-btn:hover { background: var(--hover-bg); transform: scale(1.05); }
.icon-btn:active { transform: scale(0.95); }
.lang-indicator { font-size: 11px; font-weight: 800; letter-spacing: 0.3px; color: var(--accent); line-height: 1; }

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
  .toggle-btn { background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.1); }
}
.toggle-btn:hover { background: var(--hover-bg); }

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
  .verse-nav { background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.1); }
}
.nav-btn {
  width: 30px; height: 30px; border: none; background: transparent; border-radius: 8px;
  cursor: pointer; font-size: 18px; color: var(--text-main);
  display: flex; align-items: center; justify-content: center;
}
.nav-btn:hover:not(:disabled) { background: var(--hover-bg); }
.nav-btn:disabled { opacity: 0.3; cursor: default; }
.verse-counter {
  font-size: 12px; font-weight: 600; color: var(--text-muted);
  min-width: 90px; text-align: center;
}

/* ============================================================
 * АУДИОПЛЕЕР / YOUTUBE
 * ============================================================ */
.audio-wrap {
  position: sticky;
  top: var(--audio-top, 82px);
  z-index: 40;
  padding: 10px 14px;
  margin-bottom: 18px;
  transition: top 0.25s ease;
}

.header-is-collapsed .audio-wrap {
  --audio-top: 26px;
}
.audio-wrap audio { display: none; }
.yt-host {
  width: 100%;
  height: 100%;
}
.yt-floating {
  position: fixed;
  left: 16px;
  bottom: 16px;
  z-index: 60;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
}
.yt-floating :deep(iframe) {
  display: block;
  width: 100% !important;
  height: 100% !important;
  border: none;
}
.player { display: flex; align-items: center; gap: 8px; width: 100%; }
.player-btn {
  flex-shrink: 0; border: none; background: transparent; border-radius: 10px;
  cursor: pointer; color: var(--text-main);
  display: flex; align-items: center; justify-content: center;
  transition: background 0.15s, transform 0.1s;
}
.player-btn:hover { background: var(--hover-bg); }
.player-btn:active { transform: scale(0.92); }
.player-btn.play {
  width: 38px; height: 38px; font-size: 16px;
  background: var(--accent); color: #fff; border-radius: 50%;
}
.player-btn.play:hover { background: #45a049; }
.player-btn.small { width: 30px; height: 30px; font-size: 13px; }
.player-btn.speed {
  min-width: 38px; height: 26px; padding: 0 6px;
  font-size: 11px; font-weight: 800; letter-spacing: 0.3px;
  color: var(--accent); border: 1px solid var(--accent);
  background: rgba(76, 175, 80, 0.08);
}
.player-btn.speed:hover { background: rgba(76, 175, 80, 0.18); }
.time {
  font-size: 12px; font-variant-numeric: tabular-nums;
  color: var(--text-muted); min-width: 38px; text-align: center;
}
.progress {
  position: relative; flex: 1; min-width: 60px; height: 6px;
  background: rgba(0, 0, 0, 0.12); border-radius: 10px;
  cursor: pointer; overflow: visible;
}
@media (prefers-color-scheme: dark) { .progress { background: rgba(255, 255, 255, 0.15); } }
.progress-fill {
  position: absolute; left: 0; top: 0; height: 100%;
  background: var(--accent); border-radius: 10px;
  transition: width 0.1s linear;
}
.progress-thumb {
  position: absolute; top: 50%;
  width: 14px; height: 14px;
  background: #fff; border: 2px solid var(--accent); border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: left 0.1s linear;
}
.volume {
  width: 70px; height: 4px; -webkit-appearance: none; appearance: none;
  background: rgba(0, 0, 0, 0.15); border-radius: 10px; outline: none; flex-shrink: 0;
}
@media (prefers-color-scheme: dark) { .volume { background: rgba(255, 255, 255, 0.2); } }
.volume::-webkit-slider-thumb {
  -webkit-appearance: none; width: 12px; height: 12px;
  background: var(--accent); border-radius: 50%; cursor: pointer; border: none;
}
.volume::-moz-range-thumb {
  width: 12px; height: 12px;
  background: var(--accent); border-radius: 50%; cursor: pointer; border: none;
}

/* ============================================================
 * КОНТЕНТ
 * ============================================================ */
.lyrics-body { display: flex; flex-direction: column; gap: 2px; }
.verse-block {
  display: flex; flex-direction: column; gap: 1px;
  border-radius: 14px; padding: 1px 4px;
}
.verse-label {
  font-size: 10px; font-weight: 700; letter-spacing: 0.5px;
  text-transform: uppercase; color: var(--accent);
  padding: 4px 12px 6px; opacity: 0.85; text-align: center;
}
.line-row {
  display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
  padding: 1px 12px; border-radius: 10px;
  transition: background 0.18s ease; align-items: center;
}
.line-row:hover { background: var(--row-hover); }
.line-row.single-col { grid-template-columns: 1fr; }
.line-row.single-col.en-only .cell.en { font-weight: 500; }
.line-row.single-col.ru-only .cell.ru { font-size: calc(var(--lyrics-font-size) * 0.85); }
.cell {
  font-size: var(--lyrics-font-size);
  line-height: calc(var(--lyrics-font-size) * 0.95);
  word-break: break-word; min-width: 0; text-align: center;
  letter-spacing: -0.9px;
}
.cell.en { color: var(--text-main); font-weight: 500; }
.cell.ru {
  color: var(--text-muted); font-style: italic;
  font-size: calc(var(--lyrics-font-size) * 0.7);
}
@media (prefers-color-scheme: dark) { .cell.ru { color: #b8b8bd; } }

.word {
  cursor: pointer; border-radius: 4px;
  transition: background 0.15s ease, filter 0.25s ease;
  display: inline;
}
.word:hover { background: var(--hover-bg); }
.space { pointer-events: none; }
.word.blurred {
  filter: blur(5px); background: rgba(76, 175, 80, 0.08);
  transition: filter 0.35s ease;
}
.word.blurred:hover { filter: blur(4px); }

/* ============================================================
 * РЕАКЦИИ
 * ============================================================ */
.reactions {
  display: flex; justify-content: center; gap: 14px;
  margin-top: 30px; padding: 20px 0 10px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}
@media (prefers-color-scheme: dark) { .reactions { border-top-color: rgba(255, 255, 255, 0.08); } }
.reaction-btn {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 18px; font-size: 18px; cursor: pointer;
  background: rgba(0, 0, 0, 0.05); border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 12px; transition: background 0.2s, transform 0.1s; color: var(--text-main);
}
@media (prefers-color-scheme: dark) {
  .reaction-btn { background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.1); }
}
.reaction-btn:hover { background: var(--hover-bg); }
.reaction-btn:active { transform: scale(0.95); }
.reaction-btn .emoji { font-size: 20px; }
.reaction-btn .count {
  font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums;
  min-width: 18px; text-align: center;
}

/* ============================================================
 * АДАПТИВ
 * ============================================================ */
@media (max-width: 720px) {
  .line-row { grid-template-columns: 1fr; gap: 2px; padding: 8px 12px; }
  .cell.ru { font-size: calc(var(--lyrics-font-size) * 0.7); }
  .lyrics-header { flex-direction: column; align-items: flex-start; }
  .controls { width: 100%; justify-content: space-between; }
  .volume { display: none; }
  .audio-wrap { top: var(--audio-top, 120px); }
  .header-is-collapsed .audio-wrap { --audio-top: 26px; }
}
@media (max-width: 480px) {
  .lyrics-container { padding: 16px 12px 240px; }
  .lyrics-container:not(.has-notes) { padding-bottom: 120px; }
  .header-title h1 { font-size: 18px; }
  .toggle-text { display: none; }
  .audio-wrap { top: var(--audio-top, 132px); }
  .header-is-collapsed .audio-wrap { --audio-top: 26px; }
  .time { min-width: 32px; font-size: 11px; }
  .reaction-btn { padding: 8px 12px; }
}
</style>
