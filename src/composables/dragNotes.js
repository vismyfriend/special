import { onBeforeUnmount, reactive, ref } from 'vue'

/**
 * Универсальное перетаскивание плавающего окна.
 * @param {Object} options
 * @param {Object} [options.initial] — { x, y } начальная позиция (px от левого-верхнего)
 * @param {Function} [options.onDragStart]
 * @param {Function} [options.onDragEnd]
 * @param {Function} [options.onDrag]
 */
export function dragNotes(options = {}) {
  const { initial = null, onDragStart = null, onDragEnd = null, onDrag = null } = options

  const position = reactive({ x: initial?.x ?? 0, y: initial?.y ?? 0 })
  const dragging = ref(false)

  let startPointer = { x: 0, y: 0 }
  let startPos = { x: 0, y: 0 }

  const clamp = () => {
    const maxX = window.innerWidth - 80
    const maxY = window.innerHeight - 40
    position.x = Math.max(0, Math.min(maxX, position.x))
    position.y = Math.max(0, Math.min(maxY, position.y))
  }

  const onPointerMove = (e) => {
    if (!dragging.value) return
    const cx = e.clientX ?? e.touches?.[0]?.clientX
    const cy = e.clientY ?? e.touches?.[0]?.clientY
    if (cx == null || cy == null) return
    position.x = startPos.x + (cx - startPointer.x)
    position.y = startPos.y + (cy - startPointer.y)
    clamp()
    if (onDrag) onDrag({ x: position.x, y: position.y })
  }

  const stopDrag = () => {
    if (!dragging.value) return
    dragging.value = false
    window.removeEventListener('mousemove', onPointerMove)
    window.removeEventListener('mouseup', stopDrag)
    window.removeEventListener('touchmove', onPointerMove)
    window.removeEventListener('touchend', stopDrag)
    if (onDragEnd) onDragEnd({ x: position.x, y: position.y })
  }

  const startDrag = (e) => {
    const tag = (e.target?.tagName || '').toLowerCase()
    if (['input', 'textarea', 'button', 'select', 'a'].includes(tag)) return
    e.preventDefault?.()
    dragging.value = true
    const cx = e.clientX ?? e.touches?.[0]?.clientX ?? 0
    const cy = e.clientY ?? e.touches?.[0]?.clientY ?? 0
    startPointer = { x: cx, y: cy }
    startPos = { x: position.x, y: position.y }
    if (onDragStart) onDragStart({ x: position.x, y: position.y })
    window.addEventListener('mousemove', onPointerMove)
    window.addEventListener('mouseup', stopDrag)
    window.addEventListener('touchmove', onPointerMove, { passive: false })
    window.addEventListener('touchend', stopDrag)
  }

  const resetPosition = () => {
    if (initial) {
      position.x = initial.x
      position.y = initial.y
    }
  }

  const setPosition = (x, y) => {
    position.x = x
    position.y = y
    clamp()
  }

  onBeforeUnmount(stopDrag)

  return { position, dragging, startDrag, resetPosition, setPosition }
}
