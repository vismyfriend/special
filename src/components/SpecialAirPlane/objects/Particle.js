// src/components/SpecialAirPlane/objects/Particle.js
export class Particle {
  constructor({ x, y, color }) {
    const angle = Math.random() * Math.PI * 2
    const speed = 80 + Math.random() * 200
    this.x = x
    this.y = y
    this.vx = Math.cos(angle) * speed
    this.vy = Math.sin(angle) * speed
    this.color = color
    this.life = 0.6
    this.maxLife = 0.6
    this.size = 2 + Math.random() * 3
    this.zIndex = 10
  }

  update(dt) {
    this.x += this.vx * dt
    this.y += this.vy * dt
    this.vy += 200 * dt
    this.life -= dt
  }

  draw(ctx) {
    ctx.globalAlpha = Math.max(0, this.life / this.maxLife)
    ctx.fillStyle = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
  }
}
