<template>
  <div class="rigc">
    <div class="rigc__stage">
      <div ref="stage" class="rigc__canvas" />
      <div class="rigc__stage-tag">Rig · Special Agents</div>
    </div>

    <div class="rigc__menu">
      <div class="rigc__menu-inner">
        <header class="rigc__brand">
          <span>CHARACTER CREATOR</span>
        </header>

        <div class="rigc__tools">
          <button type="button" :disabled="!canUndo" title="Отменить" @click="undo">↶</button>
          <button type="button" :disabled="!canRedo" title="Повторить" @click="redo">↷</button>
          <button type="button" title="Случайно всё" @click="randomizeAll">🎲</button>
          <button type="button" title="Сбросить" @click="resetAll">⟳</button>
          <button type="button" title="JSON в буфер" @click="copyJson">JSON</button>
        </div>

        <button type="button" class="rigc__rig" @click="startRig">
          <span class="rigc__rig-icon">◆</span>
          <span><b>Rig</b><small>скелет и части тела</small></span>
        </button>

        <div class="rigc__rows" ref="rowsEl">
          <div v-for="row in partRows" :key="row.key" class="rigc__row">
            <div class="rigc__arrows">
              <button type="button" @click="cycle(row, -1)">‹</button>
              <button type="button" @click="cycle(row, 1)">›</button>
            </div>
            <div class="rigc__title">
              <span>{{ row.label }}</span>
              <small>{{ rowCount(row) }}</small>
            </div>
            <div class="rigc__side">
              <button type="button" title="Случайно" @click="randomRow(row)">⚄</button>
              <button type="button" title="Снять" @click="clearRow(row)">×</button>
            </div>
          </div>

          <div class="rigc__divider">Аксессуары</div>

          <div v-for="row in accessoryRows" :key="row.key" class="rigc__row">
            <div class="rigc__arrows">
              <button type="button" @click="cycle(row, -1)">‹</button>
              <button type="button" @click="cycle(row, 1)">›</button>
            </div>
            <div class="rigc__title">
              <span>{{ row.label }}</span>
              <small>{{ rowCount(row) }}</small>
            </div>
            <div class="rigc__side">
              <button type="button" title="Случайно" @click="randomRow(row)">⚄</button>
              <button type="button" title="Снять" @click="clearRow(row)">×</button>
            </div>
          </div>
        </div>

        <div class="rigc__colors">
          <span class="rigc__colors-title">Цвета</span>
          <label v-for="c in colorFields" :key="c.key" class="rigc__color">
            <input type="color" :value="config.colors[c.key]" @input="setColor(c.key, $event.target.value)" @change="pushState" />
            <span>{{ c.label }}</span>
          </label>
        </div>

        <div class="rigc__tune">
          <div class="rigc__tune-head">
            <b>Точная настройка</b>
            <small>положение · поворот · размер</small>
          </div>
          <select :value="tuneValue" @change="onTuneSelect">
            <option value="">— выберите объект —</option>
            <option v-for="o in tuneOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
          </select>
          <div v-if="tuneValue" class="rigc__sliders">
            <label v-for="s in posFields" :key="s.key">
              <span>{{ s.label }}</span>
              <input type="range" :min="s.min" :max="s.max" :step="s.step" :value="tuneGet(s.key)" @input="tuneSet(s.key, $event.target.value)" @change="pushState" />
              <em>{{ Number(tuneGet(s.key)).toFixed(2) }}</em>
            </label>
            <label v-for="s in rotFields" :key="s.key">
              <span>{{ s.label }}</span>
              <input type="range" :min="-180" :max="180" step="2" :value="tuneGet(s.key)" @input="tuneSet(s.key, $event.target.value)" @change="pushState" />
              <em>{{ Math.round(Number(tuneGet(s.key))) }}°</em>
            </label>
            <label>
              <span>Размер</span>
              <input type="range" min="0.2" max="3" step="0.01" :value="tuneGet('scale')" @input="tuneSet('scale', $event.target.value)" @change="pushState" />
              <em>{{ Number(tuneGet('scale')).toFixed(2) }}</em>
            </label>
            <button type="button" class="rigc__reset-tune" @click="resetTune">Сбросить положение</button>
          </div>
        </div>

        <footer class="rigc__foot">
          <button type="button" @click="resetAll">Сброс</button>
          <button type="button" class="rigc__save" @click="save">{{ saved ? 'Сохранено ✓' : 'Сохранить персонажа' }}</button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  mountRigAvatar, RIG_DEFAULT, RIG_PARTS, RIG_PART_ORDER, RIG_ACCESSORY_ROWS,
} from './rig-3d.js'

const STORAGE_KEY = 'm3d:rig-avatar'

const stage = ref(null)
const rowsEl = ref(null)
const saved = ref(false)
let engine = null
let saveTimer = 0

const clone = (v) => JSON.parse(JSON.stringify(v))

function normalize(raw) {
  const base = clone(RIG_DEFAULT)
  const value = raw && typeof raw === 'object' ? raw : {}
  return {
    parts: { ...base.parts, ...(value.parts || {}) },
    accessories: { ...base.accessories, ...(value.accessories || {}) },
    transforms: { ...(value.transforms || {}) },
    colors: { ...base.colors, ...(value.colors || {}) },
  }
}

const config = ref(normalize(null))

const partRows = RIG_PART_ORDER.map(([key, label]) => ({ key, label, type: 'parts', list: RIG_PARTS[key] }))
const accessoryRows = RIG_ACCESSORY_ROWS.map(([key, label, list]) => ({ key, label, type: 'accessories', list }))

const colorFields = [
  { key: 'skin', label: 'Кожа' }, { key: 'secondary', label: 'Второй' }, { key: 'dark', label: 'Тень' },
  { key: 'accent', label: 'Акцент' }, { key: 'eye', label: 'Глаза' },
]
const posFields = [
  { key: 'x', label: 'X', min: -1, max: 1, step: 0.01 },
  { key: 'y', label: 'Y', min: -1, max: 1, step: 0.01 },
  { key: 'z', label: 'Z', min: -1, max: 1, step: 0.01 },
]
const rotFields = [
  { key: 'rx', label: 'Наклон X' }, { key: 'ry', label: 'Поворот Y' }, { key: 'rz', label: 'Наклон Z' },
]

const currentId = (row) => config.value[row.type][row.key]

function rowCount(row) {
  const index = row.list.findIndex((v) => v.id === currentId(row))
  return `${index < 0 ? 0 : index + 1}/${row.list.length}`
}

function setRow(row, id) {
  if (currentId(row) === id) return
  config.value[row.type][row.key] = id
  if (row.key === 'eyes' && id === 'none') config.value.parts.pupils = 'none'
  commit()
}

function cycle(row, dir) {
  const index = row.list.findIndex((v) => v.id === currentId(row))
  const next = (index + dir + row.list.length) % row.list.length
  setRow(row, row.list[next].id)
}

function clearRow(row) {
  const none = row.list.find((v) => v.id === 'none')
  if (none) setRow(row, 'none')
}

function randomRow(row) {
  const index = Math.floor(Math.random() * row.list.length)
  setRow(row, row.list[index].id)
}

const history = ref([])
const historyIndex = ref(-1)

function pushState() {
  const snapshot = clone(config.value)
  const cut = history.value.slice(0, historyIndex.value + 1)
  cut.push(snapshot)
  history.value = cut.slice(-80)
  historyIndex.value = history.value.length - 1
}

function syncTune() {
  if (!tuneTarget.value) return
  const { type, key } = tuneTarget.value
  const id = config.value[type]?.[key]
  if (!id || id === 'none') {
    tuneValue.value = ''
    tuneTarget.value = null
  } else {
    tuneValue.value = `${type}|${key}|${id}`
  }
}

function commit() {
  pushState()
  engine?.setConfig(config.value)
  syncTune()
}

const tuneValue = ref('')
const tuneTarget = ref(null)

const tuneOptions = computed(() => {
  const options = []
  for (const [key, label] of RIG_PART_ORDER) {
    for (const v of RIG_PARTS[key]) {
      if (v.id !== 'none') options.push({ value: `parts|${key}|${v.id}`, label: `Часть · ${label} — ${v.label}` })
    }
  }
  for (const [key, label, list] of RIG_ACCESSORY_ROWS) {
    for (const v of list) {
      if (v.id !== 'none') options.push({ value: `accessories|${key}|${v.id}`, label: `Аксессуар · ${label} — ${v.label}` })
    }
  }
  return options
})

function onTuneSelect(event) {
  const value = event.target.value
  tuneValue.value = value
  if (!value) { tuneTarget.value = null; return }
  const [type, key, id] = value.split('|')
  tuneTarget.value = { type, key, id }
  config.value[type][key] = id
  if (key === 'eyes' && id === 'none') config.value.parts.pupils = 'none'
  commit()
}

function tuneObject() {
  if (!tuneTarget.value) return null
  const key = tuneTarget.value.key
  if (!config.value.transforms[key]) config.value.transforms[key] = {}
  return config.value.transforms[key]
}

function tuneGet(prop) {
  const t = tuneObject() || {}
  if (prop === 'scale') return t.scale ?? 1
  if (prop === 'rx' || prop === 'ry' || prop === 'rz') return Math.round(((t[prop] || 0) * 180) / Math.PI)
  return t[prop] || 0
}

function tuneSet(prop, value) {
  const t = tuneObject()
  if (!t) return
  const num = Number(value)
  if (prop === 'scale') t.scale = num
  else if (prop === 'rx' || prop === 'ry' || prop === 'rz') t[prop] = (num * Math.PI) / 180
  else t[prop] = num
  engine?.setConfig(config.value)
}

function resetTune() {
  if (!tuneTarget.value) return
  delete config.value.transforms[tuneTarget.value.key]
  commit()
}

function setColor(key, value) {
  config.value.colors[key] = value
  engine?.setConfig(config.value)
}

function randomizeAll() {
  for (const row of [...partRows, ...accessoryRows]) {
    config.value[row.type][row.key] = row.list[Math.floor(Math.random() * row.list.length)].id
  }
  commit()
}

function resetAll() {
  config.value = normalize(RIG_DEFAULT)
  commit()
}

function startRig() {
  config.value = normalize(RIG_DEFAULT)
  commit()
  nextTick(() => rowsEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
}

function undo() {
  if (historyIndex.value <= 0) return
  historyIndex.value -= 1
  config.value = clone(history.value[historyIndex.value])
  engine?.setConfig(config.value)
  syncTune()
}

function redo() {
  if (historyIndex.value >= history.value.length - 1) return
  historyIndex.value += 1
  config.value = clone(history.value[historyIndex.value])
  engine?.setConfig(config.value)
  syncTune()
}

const canUndo = computed(() => historyIndex.value > 0)
const canRedo = computed(() => historyIndex.value < history.value.length - 1)

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config.value)) } catch (e) { /* ignore */ }
  saved.value = true
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => { saved.value = false }, 1600)
}

async function copyJson() {
  try { await navigator.clipboard.writeText(JSON.stringify(config.value, null, 2)) } catch (e) { /* ignore */ }
}

onMounted(() => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (raw) config.value = normalize(raw)
  } catch (e) { /* ignore */ }
  engine = mountRigAvatar(stage.value, { config: config.value, size: 520 })
  pushState()
})

onBeforeUnmount(() => {
  clearTimeout(saveTimer)
  engine?.destroy()
  engine = null
})
</script>

<style scoped>
.rigc {
  display: grid;
  grid-template-columns: minmax(320px, 1fr) minmax(360px, 420px);
  gap: 24px;
  align-items: stretch;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Roboto, sans-serif;
}

.rigc__stage {
  position: relative;
  min-height: 640px;
  border-radius: 26px;
  overflow: hidden;
  background:
    linear-gradient(180deg, #cfe7f7 0%, #e8f3fb 54%, #cdd6d6 54%, #bfc8c7 100%);
  display: grid;
  place-items: center;
}

.rigc__canvas { display: grid; place-items: center; }
.rigc__stage-tag {
  position: absolute;
  left: 18px;
  bottom: 14px;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(35, 45, 55, 0.55);
}

.rigc__menu { perspective: 1500px; min-width: 0; }

.rigc__menu-inner {
  height: 100%;
  max-height: 760px;
  overflow-y: auto;
  padding: 16px 16px 14px;
  border-radius: 26px;
  border: 2px solid rgba(157, 232, 255, 0.55);
  background: linear-gradient(180deg, #0f1830 0%, #0b1428 100%);
  color: #e8f4ff;
  box-shadow: 0 30px 70px -35px rgba(0, 0, 0, 0.8), 0 0 26px rgba(90, 200, 255, 0.14);
  transform: rotateY(-7deg) rotateX(1.5deg);
  transform-origin: 50% 50%;
}

.rigc__brand {
  text-align: center;
  font-size: 20px;
  font-weight: 900;
  letter-spacing: 0.04em;
  color: #7ee7ff;
  text-shadow: 0 0 18px rgba(80, 210, 255, 0.55);
  padding: 2px 0 10px;
}

.rigc__tools { display: flex; gap: 6px; justify-content: center; margin-bottom: 10px; }
.rigc__tools button,
.rigc__row button,
.rigc__rig,
.rigc__foot button,
.rigc__reset-tune {
  font: inherit;
  color: #dff4ff;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(150, 225, 255, 0.22);
  border-radius: 8px;
  cursor: pointer;
}
.rigc__tools button { min-width: 38px; height: 32px; font-size: 16px; }
.rigc__tools button:disabled { opacity: 0.35; cursor: default; }

.rigc__rig {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  margin-bottom: 10px;
  text-align: left;
  background: linear-gradient(90deg, rgba(86, 213, 255, 0.16), rgba(86, 213, 255, 0.04));
  border-color: rgba(120, 225, 255, 0.4);
}
.rigc__rig-icon { font-size: 18px; color: #7ee7ff; }
.rigc__rig b { display: block; font-size: 15px; letter-spacing: 0.04em; }
.rigc__rig small { display: block; font-size: 10px; color: #9bb5cc; }

.rigc__rows { display: flex; flex-direction: column; gap: 4px; }
.rigc__row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 8px;
  padding: 3px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}
.rigc__arrows { display: flex; gap: 4px; }
.rigc__arrows button { width: 30px; height: 28px; font-size: 18px; background: rgba(45, 165, 110, 0.55); border-color: rgba(120, 255, 190, 0.3); color: #eafff2; }
.rigc__arrows button:last-child { background: rgba(40, 110, 200, 0.55); border-color: rgba(140, 200, 255, 0.35); color: #eff8ff; }
.rigc__title { text-align: center; min-width: 0; }
.rigc__title span { display: block; font-size: 12px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rigc__title small { display: block; font-size: 9px; color: #7f9bb5; }
.rigc__side { display: flex; gap: 4px; }
.rigc__side button { width: 26px; height: 26px; font-size: 14px; padding: 0; }

.rigc__divider {
  margin: 8px 0 4px;
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #7ee7ff;
}
.rigc__colors {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  margin: 10px 0 8px;
  padding: 8px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}
.rigc__colors-title { font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: #7ee7ff; }
.rigc__color { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 9px; color: #9bb5cc; }
.rigc__color input { width: 28px; height: 22px; padding: 0; border: 1px solid rgba(255,255,255,.2); border-radius: 5px; background: transparent; cursor: pointer; }

.rigc__tune { padding-top: 6px; }
.rigc__tune-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px; }
.rigc__tune-head b { font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; color: #e8f4ff; }
.rigc__tune-head small { font-size: 9px; color: #7f9bb5; }
.rigc__tune select { width: 100%; height: 28px; margin-bottom: 6px; }
.rigc__sliders { display: flex; flex-direction: column; gap: 3px; }
.rigc__sliders label { display: grid; grid-template-columns: 76px 1fr 44px; gap: 6px; align-items: center; font-size: 10px; color: #b7cbdf; }
.rigc__sliders em { font-style: normal; text-align: right; color: #7ee7ff; font-size: 9px; }
.rigc__reset-tune { align-self: flex-start; margin-top: 5px; padding: 4px 8px; font-size: 10px; }

.rigc__foot { display: flex; gap: 8px; margin-top: 12px; position: sticky; bottom: 0; background: #0b1428; padding-top: 8px; }
.rigc__foot button { flex: 1; height: 36px; font-weight: 700; }
.rigc__save { background: rgba(40, 150, 100, 0.7) !important; border-color: rgba(120, 255, 190, 0.5) !important; }

.rigc select { background: #0d1930; color: #e8f4ff; border: 1px solid rgba(150, 225, 255, 0.25); border-radius: 7px; padding: 2px 5px; font: inherit; }
.rigc input[type='range'] { width: 100%; accent-color: #56d5ff; }

@media (max-width: 1080px) {
  .rigc { grid-template-columns: 1fr; }
  .rigc__menu-inner { transform: none; max-height: none; }
  .rigc__stage { min-height: 480px; }
}
</style>
