// src/components/SpecialAirPlane/objects/AnswerMarker.js
export class AnswerMarker {
  constructor({ x, y, text, correct, template }) {
    this.x = x
    this.y = y
    this.text = text
    this.correct = correct
    this.template = template
    this.hit = false
    this.alpha = 0
    this.scale = 0
    this.zIndex = 5
  }

  update(dt, time) {
    this.alpha = Math.min(1, this.alpha + dt * 4)
    this.scale = Math.min(1, this.scale + dt * 4)
    if (this.hit) return

    const v = this.template.getAnswerVelocity(this._speed ?? 5)
    this.x += v.vx * dt
    this.y += v.vy * dt
  }

  draw(ctx, time) {
    ctx.save()
    ctx.globalAlpha = this.alpha
    ctx.translate(this.x, this.y)
    ctx.scale(this.scale, this.scale)
    this.template.drawAnswer(ctx, this, time)
    ctx.restore()
  }

  isOffscreen(w, h) {
    return this.y > h + 100 || this.y < -200 || this.x < -200 || this.x > w + 200
  }
}
