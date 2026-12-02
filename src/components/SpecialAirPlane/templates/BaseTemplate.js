// src/components/SpecialAirPlane/templates/BaseTemplate.js
export class BaseTemplate {
  static id = 'base'
  static name = 'Базовый'
  static icon = ''

  constructor({ width, height }) {
    this.w = width
    this.h = height
  }

  onResize(w, h) { this.w = w; this.h = h }

  getPlayerStart() { return { x: 100, y: this.h / 2 } }
  getPlayerBounds() {
    return { minX: 80, maxX: 120, minY: 80, maxY: this.h - 80 }
  }
  getAnswerVelocity(speed) {
    return { vx: -80 * (speed / 5), vy: 0 }
  }
  getHitRadius() { return 40 }

  update(dt, speed) {}
  drawBackground(ctx, t) {}
  drawPlayer(ctx, player, t) {}
  drawAnswer(ctx, answer, t) {}

  createAnswers(answers, correctText) {
    const n = answers.length
    const spacingY = (this.h - 160) / (n + 1)
    return answers.map((text, i) => ({
      x: this.w + 120 + i * 300,
      y: 80 + spacingY * (i + 1),
      text,
      correct: text === correctText,
    }))
  }
}
