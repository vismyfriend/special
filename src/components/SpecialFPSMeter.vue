<!--
  src/components/SpecialFPSMeter.vue

  Маленькая кнопка с FPS в правом верхнем углу. Клик — компактная панель
  с подробностями: стоимость кадра, провалы, окружение, размер canvas.

  Использование в любой игре:

    <SpecialFPSMeter :target="canvasRef" :extra="{ 'Слов': 4 }" />

  props:
    target   — HTMLElement (например canvas), покажет его фактический размер
    extra    — объект { 'Метка': 'значение' } для своих показателей
    title    — заголовок панели
    hidden   — целиком скрыть
    position — top-right (по умолчанию) | top-left | bottom-right | bottom-left
-->
<template>
  <div v-if="!hidden" class="sfm" :class="`sfm--${position}`" :style="posStyle">
    <button
      class="sfm__badge"
      :class="`sfm__badge--${status}`"
      :title="open ? 'Скрыть статистику' : 'Показать статистику'"
      @click="open = !open"
    >
      <span class="sfm__dot" />
      <span class="sfm__value">{{ fps || '—' }}</span>
      <span class="sfm__unit">fps</span>
    </button>

    <div v-if="open" class="sfm__panel">
      <header class="sfm__head">
        <span class="sfm__title">{{ title }}</span>
        <button class="sfm__close" title="Закрыть" @click="open = false">×</button>
      </header>

      <div class="sfm__chart" :title="`История FPS, последние ${history.length} замеров`">
        <span
          v-for="(v, i) in history"
          :key="i"
          class="sfm__bar"
          :class="barClass(v)"
          :style="{ height: barHeight(v) }"
        />
      </div>

      <dl class="sfm__list">
        <div v-for="row in rows" :key="row.label" class="sfm__row">
          <dt>{{ row.label }}</dt>
          <dd :class="row.tone ? `sfm__val--${row.tone}` : null">{{ row.value }}</dd>
        </div>
      </dl>

      <footer class="sfm__foot">
        <button class="sfm__reset" @click="reset">Сброс</button>
        <button class="sfm__reset" @click="toggle">{{ running ? 'Пауза' : 'Старт' }}</button>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useSpecialFPSMeter } from 'src/composables/useSpecialFPSMeter'

const props = defineProps({
  target: { type: Object, default: null },
  extra: { type: Object, default: () => ({}) },
  title: { type: String, default: 'Производительность' },
  hidden: { type: Boolean, default: false },
  position: { type: String, default: 'top-right' },
  /** отступ от края экрана, px (удобно сдвинуть под шапку сайта) */
  offsetTop: { type: Number, default: 10 },
  historySize: { type: Number, default: 40 },
})

const {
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
  toggle,
  reset: resetMeter,
} = useSpecialFPSMeter()

const open = ref(false)
const history = ref([])

const posStyle = computed(() => {
  const [vertical, horizontal] = props.position.split('-')
  return {
    [vertical]: `${props.offsetTop}px`,
    [horizontal]: '10px',
  }
})

// история для спарклайна: один столбик на каждое обновление метра
watch(tick, () => {
  history.value.push(fps.value)
  if (history.value.length > props.historySize) history.value.shift()
})

const status = computed(() => {
  if (!fps.value) return 'idle'
  if (fps.value < 30) return 'bad'
  if (fps.value < 50) return 'warn'
  return 'good'
})

const maxBar = computed(() => Math.max(60, ...history.value))

function barHeight(v) {
  const h = Math.max(2, Math.round((v / maxBar.value) * 100))
  return `${h}%`
}

function barClass(v) {
  if (!v) return 'sfm__bar--idle'
  if (v < 30) return 'sfm__bar--bad'
  if (v < 50) return 'sfm__bar--warn'
  return 'sfm__bar--good'
}

function reset() {
  resetMeter()
  history.value = []
}

const rows = computed(() => {
  tick.value // пересчитываем 4 раза в секунду

  const list = [
    { label: 'Кадр', value: `${frameMs.value} мс` },
    {
      label: 'Худший кадр',
      value: `${worstMs.value} мс`,
      tone: worstMs.value > 50 ? 'bad' : worstMs.value > 33 ? 'warn' : null,
    },
    { label: 'Мин / макс FPS', value: `${minFps.value} / ${maxFps.value}` },
    {
      label: 'Долгих кадров (>33 мс)',
      value: longFrames.value,
      tone: longFrames.value ? 'warn' : null,
    },
    {
      label: 'Провалов (>50 мс)',
      value: veryLongFrames.value,
      tone: veryLongFrames.value ? 'bad' : null,
    },
    { label: 'Всего кадров', value: totalFrames.value },
  ]

  if (props.target) {
    list.push({
      label: 'Canvas',
      value: `${props.target.clientWidth}×${props.target.clientHeight}`,
    })
  }

  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio : 1
  list.push({ label: 'DPR', value: Number(dpr).toFixed(2) })

  if (typeof window !== 'undefined') {
    list.push({ label: 'Экран', value: `${window.innerWidth}×${window.innerHeight}` })
  }

  const ua = typeof navigator !== 'undefined' ? navigator : null
  if (ua?.hardwareConcurrency) list.push({ label: 'Ядер CPU', value: ua.hardwareConcurrency })
  if (ua?.deviceMemory) list.push({ label: 'Память устройства', value: `${ua.deviceMemory} ГБ` })

  const heap = typeof performance !== 'undefined' ? performance.memory?.usedJSHeapSize : null
  if (heap) list.push({ label: 'JS heap', value: `${Math.round(heap / 1048576)} МБ` })

  for (const [label, value] of Object.entries(props.extra)) {
    list.push({ label, value })
  }

  return list
})
</script>

<style scoped>
.sfm {
  position: fixed;
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: 'Helvetica Neue', system-ui, -apple-system, sans-serif;
  user-select: none;
}

.sfm--top-right { top: 10px; right: 10px; align-items: flex-end; }
.sfm--top-left { top: 10px; left: 10px; align-items: flex-start; }
.sfm--bottom-right { bottom: 10px; right: 10px; align-items: flex-end; }
.sfm--bottom-left { bottom: 10px; left: 10px; align-items: flex-start; }

/* ─── кнопка ─── */
.sfm__badge {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 5px 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  background: rgba(9, 15, 26, 0.78);
  color: #e2e8f0;
  cursor: pointer;
  font-size: 12px;
  line-height: 1;
  backdrop-filter: none;
  transition: background 0.15s;
}

.sfm__badge:hover { background: rgba(9, 15, 26, 0.92); }

.sfm__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #64748b;
  align-self: center;
}

.sfm__badge--good .sfm__dot { background: #4ade80; }
.sfm__badge--warn .sfm__dot { background: #facc15; }
.sfm__badge--bad .sfm__dot { background: #f87171; }

.sfm__value {
  font-weight: 800;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.sfm__badge--good .sfm__value { color: #86efac; }
.sfm__badge--warn .sfm__value { color: #fde047; }
.sfm__badge--bad .sfm__value { color: #fca5a5; }

.sfm__unit {
  font-size: 10px;
  letter-spacing: 0.04em;
  color: #94a3b8;
  text-transform: uppercase;
}

/* ─── панель ─── */
.sfm__panel {
  width: 252px;
  padding: 10px 12px 10px;
  border-radius: 14px;
  background: rgba(8, 13, 23, 0.97);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
  color: #cbd5e1;
  font-size: 11px;
}

.sfm__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.sfm__title {
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #94a3b8;
}

.sfm__close {
  border: 0;
  background: transparent;
  color: #94a3b8;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
}

.sfm__close:hover { color: #e2e8f0; }

/* ─── спарклайн ─── */
.sfm__chart {
  display: flex;
  align-items: flex-end;
  gap: 1px;
  height: 34px;
  margin-bottom: 8px;
  padding: 4px 5px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
}

.sfm__bar {
  flex: 1;
  min-width: 1px;
  border-radius: 1px;
  background: #475569;
}

.sfm__bar--good { background: #4ade80; }
.sfm__bar--warn { background: #facc15; }
.sfm__bar--bad { background: #f87171; }
.sfm__bar--idle { background: #334155; }

/* ─── строки ─── */
.sfm__list { margin: 0; }

.sfm__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding: 2px 0;
}

.sfm__row dt {
  color: #94a3b8;
  font-size: 11px;
}

.sfm__row dd {
  margin: 0;
  font-weight: 700;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: #e2e8f0;
  text-align: right;
  white-space: nowrap;
}

.sfm__val--warn { color: #fde047; }
.sfm__val--bad { color: #fca5a5; }

.sfm__foot {
  display: flex;
  gap: 6px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.sfm__reset {
  flex: 1;
  padding: 5px 8px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  color: #cbd5e1;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.sfm__reset:hover { background: rgba(255, 255, 255, 0.12); }
</style>
