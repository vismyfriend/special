<template>
  <section
    ref="widgetRef"
    class="notes-widget glass"
    :class="{
      collapsed: collapsed,
      dragging,
      resizing,
    }"
    :style="widgetStyle"
  >
    <!-- Заголовок / ручка перетаскивания -->
    <div
      class="notes-handle"
      @mousedown="onHandleDown"
      @touchstart="onHandleDown"
      :title="collapsed ? 'Развернуть заметки' : 'Перетащить'"
    >
      <button
        class="notes-toggle"
        type="button"
        @click.stop="toggleCollapsed"
        :title="collapsed ? 'Развернуть' : 'Свернуть'"
      >
        {{ collapsed ? '⌃' : '⌄' }}
      </button>

      <span class="notes-title">Заметки</span>

      <span v-if="!collapsed" class="notes-drag-dots">⋮⋮</span>
    </div>

    <!-- Тело -->
    <div v-show="!collapsed" class="notes-body">
      <textarea
        v-model="notes"
        class="notes-textarea"
        :style="{ fontSize: notesFontSize + 'px' }"
        placeholder="Заметки для учеников: вопросы, задания, предложения со словами…"
        @contextmenu.stop
      ></textarea>

      <div class="notes-footer">
        <span class="notes-hint">
          {{ saved ? 'Сохранено ✓' : 'Автосохранение…' }}
        </span>

        <div class="footer-right">
          <!-- Мини-слайдер размера шрифта заметок -->
          <div
            ref="fontSliderRef"
            class="font-slider"
            :title="`Размер шрифта заметок: ${notesFontSize}px`"
          >
            <div class="font-slider-track">
              <div
                class="font-slider-fill"
                :style="{ width: notesFontPercent + '%' }"
              ></div>
            </div>
            <button
              class="font-slider-thumb"
              :class="{ dragging: fontDragging }"
              :style="{ left: notesFontPercent + '%' }"
              type="button"
              @mousedown="onFontPointerDown"
              @touchstart="onFontPointerDown"
              @keydown.left.prevent="stepFont(-1)"
              @keydown.right.prevent="stepFont(1)"
            >
              <span class="thumb-value">{{ notesFontSize }}</span>
            </button>
          </div>

          <button class="notes-clear" @click="clearNotes" title="Очистить заметки">
            Очистить
          </button>
        </div>
      </div>

      <!-- 8 ручек ресайза + визуальный грип справа-сверху -->
      <template v-if="!collapsed">
        <div class="rz rz-n"  @mousedown="onResizeDown($event, 'n')"  @touchstart="onResizeDown($event, 'n')"></div>
        <div class="rz rz-s"  @mousedown="onResizeDown($event, 's')"  @touchstart="onResizeDown($event, 's')"></div>
        <div class="rz rz-e"  @mousedown="onResizeDown($event, 'e')"  @touchstart="onResizeDown($event, 'e')"></div>
        <div class="rz rz-w"  @mousedown="onResizeDown($event, 'w')"  @touchstart="onResizeDown($event, 'w')"></div>
        <div class="rz rz-ne" @mousedown="onResizeDown($event, 'ne')" @touchstart="onResizeDown($event, 'ne')">
          <span class="resize-grip"></span>
        </div>
        <div class="rz rz-nw" @mousedown="onResizeDown($event, 'nw')" @touchstart="onResizeDown($event, 'nw')"></div>
        <div class="rz rz-se" @mousedown="onResizeDown($event, 'se')" @touchstart="onResizeDown($event, 'se')"></div>
        <div class="rz rz-sw" @mousedown="onResizeDown($event, 'sw')" @touchstart="onResizeDown($event, 'sw')"></div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { dragNotes } from '../composables/dragNotes'

const props = defineProps({
  storageKey: { type: String, default: 'notesWidget' },
  modelValue: { type: String, default: '' },
  minWidth: { type: Number, default: 280 },
  maxWidth: { type: Number, default: 1200 },
  minHeight: { type: Number, default: 120 },
  maxHeight: { type: Number, default: 900 },
  defaultWidth: { type: Number, default: 420 },
  defaultHeight: { type: Number, default: 180 },
})

const emit = defineEmits(['update:modelValue', 'update:collapsed'])

/* ============================================================
 * КЛЮЧИ ХРАНЕНИЯ
 * ============================================================ */
const K = {
  text: () => `${props.storageKey}:notes`,
  collapsed: () => `${props.storageKey}:collapsed`,
  pos: () => `${props.storageKey}:pos`,
  size: () => `${props.storageKey}:size`,
  fontSize: () => `${props.storageKey}:fontSize`,
}

/* ============================================================
 * СОСТОЯНИЕ
 * ============================================================ */
const widgetRef = ref(null)

const notes = ref(props.modelValue || '')
const saved = ref(true)
let saveTimer = null

const collapsed = ref(true)

/* ---------- ШРИФТ ЗАМЕТОК ---------- */
const NOTES_FONT_MIN = 10
const NOTES_FONT_MAX = 40
const notesFontSize = ref(20)
const fontDragging = ref(false)
const fontSliderRef = ref(null)

const notesFontPercent = computed(() => {
  const range = NOTES_FONT_MAX - NOTES_FONT_MIN
  const clamped = Math.max(NOTES_FONT_MIN, Math.min(NOTES_FONT_MAX, notesFontSize.value))
  return ((clamped - NOTES_FONT_MIN) / range) * 100
})

const setFontFromClientX = (clientX) => {
  const track = fontSliderRef.value?.querySelector('.font-slider-track')
  if (!track) return
  const rect = track.getBoundingClientRect()
  if (!rect.width) return
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
  notesFontSize.value = Math.round(NOTES_FONT_MIN + ratio * (NOTES_FONT_MAX - NOTES_FONT_MIN))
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
  e.stopPropagation?.()
  fontDragging.value = true
  const cx = e.clientX ?? e.touches?.[0]?.clientX
  if (cx != null) setFontFromClientX(cx)
  window.addEventListener('mousemove', onFontMove)
  window.addEventListener('mouseup', stopFontDrag)
  window.addEventListener('touchmove', onFontMove, { passive: false })
  window.addEventListener('touchend', stopFontDrag)
}

const stepFont = (dir) => {
  notesFontSize.value = Math.max(
    NOTES_FONT_MIN,
    Math.min(NOTES_FONT_MAX, notesFontSize.value + dir)
  )
}

watch(notesFontSize, (v) => {
  try {
    localStorage.setItem(K.fontSize(), String(v))
  } catch (e) { /* ignore */ }
})

/* ---------- РАЗМЕР / ПОЗИЦИЯ ---------- */
const defaultPos = computed(() => {
  const w = window.innerWidth
  const h = window.innerHeight
  return {
    x: Math.max(20, Math.round(w / 2 - size.width / 2)),
    y: Math.max(20, h - size.height - 24),
  }
})

const size = reactive({
  width: props.defaultWidth,
  height: props.defaultHeight,
})

const posLoaded = ref(false)

/* ============================================================
 * DRAG
 * ============================================================ */
const { position, dragging, startDrag, setPosition } = dragNotes({
  onDragEnd: (p) => {
    persistPos(p.x, p.y)
  },
})

const onHandleDown = (e) => {
  if (collapsed.value) {
    // в свёрнутом виде — тап/клик по шапке разворачивает
    e.preventDefault?.()
    collapsed.value = false
    return
  }
  startDrag(e)
}

/* ============================================================
 * RESIZE
 * ============================================================ */
const resizing = ref(false)
let resizeStart = null

const clampSize = () => {
  size.width = Math.max(props.minWidth, Math.min(props.maxWidth, size.width))
  size.height = Math.max(props.minHeight, Math.min(props.maxHeight, size.height))
  const maxX = window.innerWidth - Math.min(80, size.width)
  const maxY = window.innerHeight - 40
  position.x = Math.max(0, Math.min(maxX, position.x))
  position.y = Math.max(0, Math.min(maxY, position.y))
}

const onResizeMove = (e) => {
  if (!resizing.value || !resizeStart) return
  const cx = e.clientX ?? e.touches?.[0]?.clientX
  const cy = e.clientY ?? e.touches?.[0]?.clientY
  if (cx == null || cy == null) return

  const dir = resizeStart.dir
  const dx = cx - resizeStart.x
  const dy = cy - resizeStart.y

  let newW = resizeStart.w
  let newH = resizeStart.h
  let newX = resizeStart.px
  let newY = resizeStart.py

  if (dir.includes('e')) newW = resizeStart.w + dx
  if (dir.includes('s')) newH = resizeStart.h + dy
  if (dir.includes('w')) {
    newW = resizeStart.w - dx
    newX = resizeStart.px + dx
  }
  if (dir.includes('n')) {
    newH = resizeStart.h - dy
    newY = resizeStart.py + dy
  }

  size.width = Math.max(props.minWidth, Math.min(props.maxWidth, newW))
  size.height = Math.max(props.minHeight, Math.min(props.maxHeight, newH))

  if (dir.includes('w')) {
    const deltaW = newW - size.width
    newX = resizeStart.px + deltaW
  }
  if (dir.includes('n')) {
    const deltaH = newH - size.height
    newY = resizeStart.py + deltaH
  }

  position.x = Math.max(0, Math.min(window.innerWidth - 80, newX))
  position.y = Math.max(0, Math.min(window.innerHeight - 40, newY))

  clampSize()
}

const stopResize = () => {
  if (!resizing.value) return
  resizing.value = false
  window.removeEventListener('mousemove', onResizeMove)
  window.removeEventListener('mouseup', stopResize)
  window.removeEventListener('touchmove', onResizeMove)
  window.removeEventListener('touchend', stopResize)
  persistSize()
  persistPos(position.x, position.y)
}

const onResizeDown = (e, dir) => {
  e.preventDefault?.()
  e.stopPropagation?.()
  resizing.value = true
  resizeStart = {
    x: e.clientX ?? e.touches?.[0]?.clientX ?? 0,
    y: e.clientY ?? e.touches?.[0]?.clientY ?? 0,
    w: size.width,
    h: size.height,
    px: position.x,
    py: position.y,
    dir,
  }
  window.addEventListener('mousemove', onResizeMove)
  window.addEventListener('mouseup', stopResize)
  window.addEventListener('touchmove', onResizeMove, { passive: false })
  window.addEventListener('touchend', stopResize)
}

/* ============================================================
 * STYLE
 * ============================================================ */
const widgetStyle = computed(() => {
  if (collapsed.value) {
    return {
      left: '50%',
      bottom: '12px',
      top: 'auto',
      transform: 'translateX(-50%)',
      width: 'auto',
      height: 'auto',
    }
  }
  return {
    left: position.x + 'px',
    top: position.y + 'px',
    bottom: 'auto',
    transform: 'none',
    width: size.width + 'px',
    height: size.height + 'px',
  }
})

/* ============================================================
 * СВЁРНУТОСТЬ
 * ============================================================ */
const toggleCollapsed = () => {
  collapsed.value = !collapsed.value
}

watch(collapsed, (v) => {
  emit('update:collapsed', v)
  try {
    localStorage.setItem(K.collapsed(), v ? '1' : '0')
  } catch (e) { /* ignore */ }
  if (!v) {
    setTimeout(clampSize, 0)
  }
})

/* ============================================================
 * ТЕКСТ + АВТОСОХРАНЕНИЕ
 * ============================================================ */
watch(notes, (v) => {
  saved.value = false
  emit('update:modelValue', v)
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(K.text(), v)
      saved.value = true
    } catch (e) { /* ignore */ }
  }, 400)
})

const clearNotes = () => {
  notes.value = ''
  try {
    localStorage.setItem(K.text(), '')
  } catch (e) { /* ignore */ }
  saved.value = true
}

/* ============================================================
 * PERSIST
 * ============================================================ */
const persistPos = (x, y) => {
  try {
    localStorage.setItem(K.pos(), JSON.stringify({ x, y }))
  } catch (e) { /* ignore */ }
}
const persistSize = () => {
  try {
    localStorage.setItem(K.size(), JSON.stringify({ w: size.width, h: size.height }))
  } catch (e) { /* ignore */ }
}

/* ============================================================
 * MOUNT / UNMOUNT
 * ============================================================ */
onMounted(() => {
  // Текст
  try {
    const savedText = localStorage.getItem(K.text())
    if (savedText !== null) notes.value = savedText
  } catch (e) { /* ignore */ }

  // Шрифт
  try {
    const savedFont = localStorage.getItem(K.fontSize())
    if (savedFont) {
      const n = parseInt(savedFont, 10)
      if (!Number.isNaN(n)) {
        notesFontSize.value = Math.max(NOTES_FONT_MIN, Math.min(NOTES_FONT_MAX, n))
      }
    }
  } catch (e) { /* ignore */ }

  // Свёрнутость
  try {
    const c = localStorage.getItem(K.collapsed())
    if (c === '1') collapsed.value = true
  } catch (e) { /* ignore */ }

  // Размер
  try {
    const raw = localStorage.getItem(K.size())
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed?.w) size.width = Math.max(props.minWidth, Math.min(props.maxWidth, parsed.w))
      if (parsed?.h) size.height = Math.max(props.minHeight, Math.min(props.maxHeight, parsed.h))
    }
  } catch (e) { /* ignore */ }

  // Позиция
  try {
    const raw = localStorage.getItem(K.pos())
    if (raw) {
      const parsed = JSON.parse(raw)
      if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
        setPosition(parsed.x, parsed.y)
        posLoaded.value = true
      }
    }
  } catch (e) { /* ignore */ }

  if (!posLoaded.value) {
    const d = defaultPos.value
    setPosition(d.x, d.y)
    posLoaded.value = true
  }

  clampSize()
})

onBeforeUnmount(() => {
  if (saveTimer) clearTimeout(saveTimer)
  try {
    localStorage.setItem(K.text(), notes.value)
    persistPos(position.x, position.y)
    persistSize()
  } catch (e) { /* ignore */ }
  window.removeEventListener('mousemove', onResizeMove)
  window.removeEventListener('mouseup', stopResize)
  window.removeEventListener('touchmove', onResizeMove)
  window.removeEventListener('touchend', stopResize)
  window.removeEventListener('mousemove', onFontMove)
  window.removeEventListener('mouseup', stopFontDrag)
  window.removeEventListener('touchmove', onFontMove)
  window.removeEventListener('touchend', stopFontDrag)
})
</script>

<style scoped>
/* ============================================================
 * GLASS + БАЗА
 * ============================================================ */
.notes-widget {
  position: fixed;
  z-index: 80;
  display: flex;
  flex-direction: column;
  background: var(--glass-bg, rgba(255, 255, 255, 0.62));
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.7));
  border-radius: 16px;
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  min-width: 400px;
  min-height: 50px;
  transition: box-shadow 0.2s ease;
  justify-content: center;
}

@media (prefers-color-scheme: dark) {
  .notes-widget {
    background: var(--glass-bg-dark, rgba(30, 30, 30, 0.6));
    border-color: var(--glass-border-dark, rgba(255, 255, 255, 0.12));
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.35);
  }
}

@supports not (backdrop-filter: blur(1px)) {
  .notes-widget {
    background: rgba(255, 255, 255, 0.95);
  }
  @media (prefers-color-scheme: dark) {
    .notes-widget {
      background: rgba(30, 30, 30, 0.95);
    }
  }
}

.notes-widget.dragging,
.notes-widget.resizing {
  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.18);
}

/* ============================================================
 * ЗАГОЛОВОК
 * ============================================================ */
.notes-handle {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  flex-shrink: 0;
}

@media (prefers-color-scheme: dark) {
  .notes-handle {
    border-bottom-color: rgba(255, 255, 255, 0.08);
  }
}

.notes-widget.dragging .notes-handle {
  cursor: grabbing;
}

.notes-widget.collapsed .notes-handle {
  border-bottom: none;
  cursor: default;
  justify-content: center;
}

.notes-toggle {
  width: 22px;
  height: 22px;
  border: none;
  background: transparent;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-muted, #6b6b70);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, color 0.15s;
  line-height: 1;
}

.notes-toggle:hover {
  background: rgba(76, 175, 80, 0.15);
  color: var(--accent, #4caf50);
}

.notes-title {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--text-muted, #6b6b70);
  flex: 1;
}

.notes-widget.collapsed .notes-title {
  flex: 0 0 auto;
  padding: 0 6px;
}

.notes-drag-dots {
  font-size: 12px;
  color: var(--text-muted, #6b6b70);
  opacity: 0.6;
  letter-spacing: -2px;
}

/* ============================================================
 * ТЕЛО
 * ============================================================ */
.notes-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  padding: 8px 10px 8px;
  gap: 6px;
  position: relative;
}

.notes-textarea {
  flex: 1;
  width: 100%;
  min-height: 60px;
  resize: none;
  padding: 10px 12px;
  /* font-size задаётся inline через :style */
  line-height: 1.1;
  letter-spacing: -0.9px;
  font-family: inherit;
  color: var(--text-main, #1c1c1e);
  background: rgba(255, 255, 255, 0.55);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 10px;
  outline: none;
  transition: border-color 0.2s, background 0.2s;

  /* Кастомный скролл */
  scrollbar-width: thin;
  scrollbar-color: rgba(76, 175, 80, 0.5) transparent;
}

.notes-textarea::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.notes-textarea::-webkit-scrollbar-track {
  background: transparent;
}
.notes-textarea::-webkit-scrollbar-thumb {
  background: rgba(76, 175, 80, 0.4);
  border-radius: 8px;
  transition: background 0.2s;
}
.notes-textarea::-webkit-scrollbar-thumb:hover {
  background: rgba(76, 175, 80, 0.7);
}

@media (prefers-color-scheme: dark) {
  .notes-textarea {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.1);
    scrollbar-color: rgba(129, 199, 132, 0.5) transparent;
  }
  .notes-textarea::-webkit-scrollbar-thumb {
    background: rgba(129, 199, 132, 0.4);
  }
}

.notes-textarea:focus {
  border-color: var(--accent, #4caf50);
  background: rgba(255, 255, 255, 0.85);
}

@media (prefers-color-scheme: dark) {
  .notes-textarea:focus {
    background: rgba(255, 255, 255, 0.1);
  }
}

.notes-textarea::placeholder {
  color: var(--text-muted, #6b6b70);
  opacity: 0.7;
}

.notes-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 2px;
  flex-shrink: 0;
}

.notes-hint {
  font-size: 11px;
  color: var(--text-muted, #6b6b70);
  opacity: 0.8;
  flex-shrink: 0;
}

.footer-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.notes-clear {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  cursor: pointer;
  color: var(--text-muted, #6b6b70);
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
 * МИНИ-СЛАЙДЕР ШРИФТА
 * ============================================================ */
.font-slider {
  position: relative;
  display: flex;
  align-items: center;
  width: 110px;
  height: 26px;
  user-select: none;
  -webkit-user-select: none;
  flex-shrink: 0;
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
  .font-slider-track {
    background: rgba(255, 255, 255, 0.2);
  }
}

.font-slider-fill {
  height: 100%;
  background: var(--accent, #4caf50);
  border-radius: 3px;
  transition: width 0.05s linear;
}

.font-slider-thumb {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  min-width: 32px;
  height: 22px;
  padding: 0 5px;
  border: 1.5px solid var(--accent, #4caf50);
  background: rgba(255, 255, 255, 0.95);
  border-radius: 9px;
  cursor: grab;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
  color: var(--accent, #4caf50);
  font-variant-numeric: tabular-nums;
  transition: transform 0.1s ease, background 0.2s, box-shadow 0.2s;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

@media (prefers-color-scheme: dark) {
  .font-slider-thumb {
    background: rgba(30, 30, 30, 0.95);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
  }
}

.font-slider-thumb:hover {
  background: rgba(76, 175, 80, 0.12);
}

.font-slider-thumb.dragging {
  cursor: grabbing;
  transform: translate(-50%, -50%) scale(1.05);
}

.thumb-value {
  line-height: 1;
  pointer-events: none;
}

/* ============================================================
 * 8 РУЧЕК РЕСАЙЗА
 * ============================================================ */
.rz {
  position: absolute;
  z-index: 2;
}

.rz-n  { top: -3px; left: 8px; right: 8px; height: 6px; cursor: ns-resize; }
.rz-s  { bottom: -3px; left: 8px; right: 8px; height: 6px; cursor: ns-resize; }
.rz-e  { right: -3px; top: 8px; bottom: 8px; width: 6px; cursor: ew-resize; }
.rz-w  { left: -3px; top: 8px; bottom: 8px; width: 6px; cursor: ew-resize; }

.rz-ne { top: -3px; right: -3px; width: 14px; height: 14px; cursor: nesw-resize; }
.rz-nw { top: -3px; left: -3px; width: 14px; height: 14px; cursor: nwse-resize; }
.rz-se { bottom: -3px; right: -3px; width: 14px; height: 14px; cursor: nwse-resize; }
.rz-sw { bottom: -3px; left: -3px; width: 14px; height: 14px; cursor: nesw-resize; }

.resize-grip {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 10px;
  height: 10px;
  border-top: 2px solid var(--accent, #4caf50);
  border-right: 2px solid var(--accent, #4caf50);
  border-top-right-radius: 3px;
  opacity: 0.7;
  pointer-events: none;
}

.notes-widget.dragging .rz,
.notes-widget.dragging .resize-grip {
  pointer-events: none;
}
</style>
