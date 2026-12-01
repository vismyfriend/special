// src/components/specialEngine/CanvasEngine.js
import { Keyboard } from './Keyboard'

export class CanvasEngine {
  constructor(canvas, { debug = false } = {}) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.dpr = window.devicePixelRatio || 1
    this.debug = debug

    // ─── СЛОИ ───
    this.layers = {
      background: [],
      game: [],
      ui: [],
      overlay: [],
    }
    this.layerOrder = ['background', 'game', 'ui', 'overlay']

    this.pointer = { x: 0, y: 0, down: false, id: null }
    this.keyboard = new Keyboard()

    this.running = false
    this.paused = false
    this.lastTime = 0
    this.time = 0
    this.width = 0
    this.height = 0

    this.shake = { intensity: 0, duration: 0, elapsed: 0, layers: ['game'] }

    this._resize()
    this._bindPointer()
    this._onResize = () => this._resize()
    window.addEventListener('resize', this._onResize)
  }

  // ─── Слои ───
  add(obj, layer = 'game') {
    if (!this.layers[layer]) throw new Error(`Unknown layer: ${layer}`)
    obj._layer = layer
    this.layers[layer].push(obj)
    return obj
  }

  remove(obj) {
    const layer = obj._layer || 'game'
    const arr = this.layers[layer]
    const i = arr.indexOf(obj)
    if (i >= 0) arr.splice(i, 1)
  }

  clear(layer = null) {
    if (layer) this.layers[layer].length = 0
    else for (const k of this.layerOrder) this.layers[k].length = 0
  }

  // Совместимость со старым кодом (connectLine использует engine.objects)
  get objects() {
    return this.layers.game
  }

  shakeScreen(intensity = 8, duration = 300, layers = ['game']) {
    this.shake = { intensity, duration, elapsed: 0, layers }
  }

  // ─── Resize ───
  _resize() {
    const rect = this.canvas.getBoundingClientRect()
    this.width = rect.width
    this.height = rect.height
    this.canvas.width = Math.round(rect.width * this.dpr)
    this.canvas.height = Math.round(rect.height * this.dpr)
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    this.onResize?.(this.width, this.height)
  }

  // ─── Pointer ───
  _localFromEvent(e) {
    const rect = this.canvas.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  _bindPointer() {
    const c = this.canvas
    c.addEventListener('pointerdown', (e) => {
      const { x, y } = this._localFromEvent(e)
      this.pointer.down = true
      this.pointer.id = e.pointerId
      this.pointer.x = x
      this.pointer.y = y
      try { c.setPointerCapture(e.pointerId) } catch (_) {}
      this.onPointerDown?.(this.pointer)
    })

    c.addEventListener('pointermove', (e) => {
      if (!this.pointer.down) return
      const { x, y } = this._localFromEvent(e)
      this.pointer.x = x
      this.pointer.y = y
      this.onPointerMove?.(this.pointer)
    })

    const end = (e) => {
      if (!this.pointer.down) return
      const { x, y } = this._localFromEvent(e)
      this.pointer.down = false
      this.pointer.x = x
      this.pointer.y = y
      this.onPointerUp?.(this.pointer)
      this.pointer.id = null
    }
    c.addEventListener('pointerup', end)
    c.addEventListener('pointercancel', end)
    this._onWindowEnd = end
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
  }

  // ─── Цикл ───
  start() {
    if (this.running) return
    this.running = true
    this.lastTime = performance.now()
    const loop = (now) => {
      if (!this.running) return
      const rawDt = (now - this.lastTime) / 1000
      const dt = Math.min(rawDt, 0.05)
      this.lastTime = now
      this.time += dt

      // shake update
      if (this.shake.duration > 0) {
        this.shake.elapsed += dt * 1000
        if (this.shake.elapsed >= this.shake.duration) {
          this.shake.duration = 0
          this.shake.elapsed = 0
        }
      }

      if (!this.paused) {
        this.onUpdate?.(dt, this.time)
        for (const k of this.layerOrder) {
          for (const o of this.layers[k]) o.update?.(dt, this.time)
        }
      }

      this.render()
      requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  }

  stop() { this.running = false }
  pause() { this.paused = true }
  resume() { this.paused = false; this.lastTime = performance.now() }

  // ─── Render ───
  render() {
    const { ctx, width, height } = this
    ctx.clearRect(0, 0, width, height)

    if (!this.pointer.down) {
      const gameLayer = this.layers.game
      for (let i = gameLayer.length - 1; i >= 0; i--) {
        if (gameLayer[i].isTemporary) gameLayer.splice(i, 1)
      }
    }

    const shakeActive = this.shake.duration > 0
    const p = shakeActive ? this.shake.elapsed / this.shake.duration : 0
    const fade = shakeActive ? 1 - p : 0
    const ox = shakeActive ? (Math.random() * 2 - 1) * this.shake.intensity * fade : 0
    const oy = shakeActive ? (Math.random() * 2 - 1) * this.shake.intensity * fade : 0

    // Определяем, какие слои трясти
    const shakeLayers = shakeActive ? new Set(this.shake.layers) : new Set()

    for (const k of this.layerOrder) {
      const arr = this.layers[k]
      if (arr.length === 0) continue
      arr.sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0))

      const applyShake = shakeLayers.has(k)
      if (applyShake) {
        ctx.save()
        ctx.translate(ox, oy)
      }

      for (const obj of arr) {
        if (obj.visible === false) continue
        obj.draw(ctx, this.time)
      }

      if (applyShake) ctx.restore()
    }
  }

  loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = src
    })
  }

  destroy() {
    this.stop()
    window.removeEventListener('resize', this._onResize)
    window.removeEventListener('pointerup', this._onWindowEnd)
    window.removeEventListener('pointercancel', this._onWindowEnd)
    this.keyboard.destroy()
  }
}
