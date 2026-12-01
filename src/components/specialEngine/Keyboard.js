// src/components/specialEngine/Keyboard.js
export class Keyboard {
  constructor(target = window) {
    this.target = target
    this.keys = new Set()
    this._down = (e) => this.keys.add(e.key.toLowerCase())
    this._up   = (e) => this.keys.delete(e.key.toLowerCase())
    this._blur = () => this.keys.clear()
    target.addEventListener('keydown', this._down)
    target.addEventListener('keyup',   this._up)
    target.addEventListener('blur',    this._blur)
  }
  isDown(key) { return this.keys.has(key.toLowerCase()) }
  axis(neg, pos) {
    let v = 0
    if (this.isDown(neg)) v--
    if (this.isDown(pos)) v++
    return v
  }
  destroy() {
    this.target.removeEventListener('keydown', this._down)
    this.target.removeEventListener('keyup',   this._up)
    this.target.removeEventListener('blur',    this._blur)
  }
}
