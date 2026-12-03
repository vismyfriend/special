// src/composables/useSpecialFPSMeter.js
//
// Замер частоты кадров для любой игры проекта.
//
//   import { useSpecialFPSMeter } from 'src/composables/useSpecialFPSMeter'
//   const { fps, frameMs, worstMs, longFrames, start, stop, reset } = useSpecialFPSMeter()
//
// Меряет через requestAnimationFrame: разница между кадрами — это и есть
// реальная стоимость кадра. Ничего не рисует, поэтому подходит и для canvas-игр,
// и для обычных Vue-страниц.
//
// Внутри — скользящее окно (по умолчанию 1 секунда) и публикация значений
// 4 раза в секунду, чтобы не дёргать реактивность на каждом кадре.

import { ref, getCurrentInstance, onBeforeUnmount, onMounted } from 'vue'

export function useSpecialFPSMeter({
  windowMs = 1000, // окно усреднения
  updateEvery = 250, // как часто обновлять ref'ы
  autoStart = true,
} = {}) {
  const fps = ref(0) // средний FPS в окне
  const frameMs = ref(0) // средняя стоимость кадра, мс
  const worstMs = ref(0) // самый долгий кадр в окне
  const minFps = ref(0) // худший FPS в окне
  const maxFps = ref(0) // лучший FPS в окне
  const longFrames = ref(0) // кадров дольше 33 мс (ниже 30 fps) за всё время
  const veryLongFrames = ref(0) // кадров дольше 50 мс (совсем провалы)
  const totalFrames = ref(0) // всего кадров
  const running = ref(false)
  const tick = ref(0) // тикает при каждом обновлении — удобно для computed

  let rafId = 0
  let lastTs = 0
  let lastPublish = 0
  let startedAt = 0
  let samples = [] // [{ t, dt }]

  const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now())

  function publish() {
    if (!samples.length) return
    let sum = 0
    let worst = 0
    let best = Infinity

    for (const s of samples) {
      sum += s.dt
      if (s.dt > worst) worst = s.dt
      if (s.dt < best) best = s.dt
    }

    const avg = sum / samples.length
    fps.value = Math.round(1000 / avg)
    frameMs.value = Math.round(avg * 10) / 10
    worstMs.value = Math.round(worst * 10) / 10
    minFps.value = Math.round(1000 / worst)
    maxFps.value = Math.round(1000 / best)
    tick.value++
  }

  function loop(ts) {
    if (!running.value) return
    rafId = requestAnimationFrame(loop)

    if (!lastTs) {
      lastTs = ts
      return
    }

    const dt = ts - lastTs
    lastTs = ts

    // защита от гигантских пауз (вкладку свернули, окно тащили мышью)
    if (dt > 0 && dt < 2000) {
      samples.push({ t: ts, dt })
      totalFrames.value++
      if (dt > 33.4) longFrames.value++
      if (dt > 50) veryLongFrames.value++
    }

    const cutoff = ts - windowMs
    while (samples.length && samples[0].t < cutoff) samples.shift()

    if (ts - lastPublish >= updateEvery) {
      lastPublish = ts
      publish()
    }
  }

  function start() {
    if (running.value) return
    running.value = true
    lastTs = 0
    lastPublish = 0
    startedAt = now()
    rafId = requestAnimationFrame(loop)
  }

  function stop() {
    running.value = false
    if (rafId) cancelAnimationFrame(rafId)
    rafId = 0
    lastTs = 0
  }

  function toggle() {
    running.value ? stop() : start()
  }

  function reset() {
    samples = []
    longFrames.value = 0
    veryLongFrames.value = 0
    totalFrames.value = 0
    fps.value = 0
    frameMs.value = 0
    worstMs.value = 0
    minFps.value = 0
    maxFps.value = 0
    startedAt = now()
    tick.value++
  }

  // вкладку свернули — не считаем паузу за «тормоза»
  function onVisibility() {
    if (typeof document === 'undefined') return
    if (document.hidden) {
      samples = []
      lastTs = 0
    }
  }

  // Автожизненный цикл, если composable вызван внутри компонента
  if (getCurrentInstance()) {
    onMounted(() => {
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', onVisibility)
      }
      if (autoStart) start()
    })
    onBeforeUnmount(() => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisibility)
      }
      stop()
    })
  }

  return {
    // значения
    fps,
    frameMs,
    worstMs,
    minFps,
    maxFps,
    longFrames,
    veryLongFrames,
    totalFrames,
    running,
    tick,
    // управление
    start,
    stop,
    toggle,
    reset,
  }
}
