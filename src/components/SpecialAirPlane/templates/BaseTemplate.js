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

  // ─── Игрок слева, вертикальное движение ───
  getPlayerStart() {
    return { x: 80, y: this.h / 2 }
  }

  getPlayerBounds() {
    return {
      minX: 60, maxX: 120,          // узкая полоса слева
      minY: 60, maxY: this.h - 60,  // по всей высоте
    }
  }

  // ─── Ответы летят справа налево ───
  getAnswerVelocity(speed) {
    return { vx: -80 * (speed / 5), vy: 0 }
  }

  getHitRadius() { return 40 }

  update(dt, speed) {}

  drawBackground(ctx, t) {}
  drawPlayer(ctx, player, t) {}
  drawAnswer(ctx, answer, t) {}

  /**
   * Создаёт «описания» ответов.
   * Позиция появления — справа за экраном, разные Y.
   */
  createAnswers(answers, correctText) {
    const n = answers.length
    const spacingY = (this.h - 160) / (n + 1)   // между облаками
    return answers.map((text, i) => ({
      x: this.w + 100,                          // за правым краем
      y: 80 + spacingY * (i + 1) + (i % 2 === 0 ? -20 : 20),
      text,
      correct: text === correctText,
    }))
  }
}
