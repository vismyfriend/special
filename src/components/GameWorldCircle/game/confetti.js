// GameWorldCircle: конфетти.
// Маленькая система частиц: вспышка в точке, обновление по dt, отрисовка.
// Живёт отдельно от состояния игры — это чистая «визуалка».

const COLORS = ['#22c55e', '#4ade80', '#facc15', '#38bdf8', '#f472b6', '#fb923c', '#a78bfa']

const rand = (a, b) => a + Math.random() * (b - a)

export function createConfetti() {
  const items = []

  /**
   * @param {number} x
   * @param {number} y
   * @param {Object} [opts]
   */
  function burst(x, y, {
    count = 34,
    power = 460,
    gravity = 900,
    life = 1.5,
    colors = COLORS,
  } = {}) {
    for (let i = 0; i < count; i++) {
      const angle = rand(-Math.PI * 0.92, -Math.PI * 0.08) // вверх и в стороны
      const speed = rand(power * 0.35, power)
      items.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rot: rand(0, Math.PI * 2),
        rotSpeed: rand(-9, 9),
        w: rand(4, 9),
        h: rand(7, 14),
        color: colors[Math.floor(Math.random() * colors.length)],
        life: life * rand(0.75, 1.15),
        maxLife: life,
        gravity,
        round: Math.random() < 0.25,
      })
    }
  }

  function update(dt) {
    for (let i = items.length - 1; i >= 0; i--) {
      const p = items[i]
      p.life -= dt
      if (p.life <= 0) {
        items.splice(i, 1)
        continue
      }
      p.vy += p.gravity * dt
      p.vx *= 1 - 1.2 * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.rot += p.rotSpeed * dt
    }
  }

  function draw(ctx) {
    if (!items.length) return
    ctx.save()
    for (const p of items) {
      const alpha = Math.max(0, Math.min(1, p.life / (p.maxLife * 0.6)))
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.color
      if (p.round) {
        ctx.beginPath()
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      }
      ctx.restore()
    }
    ctx.restore()
  }

  function clear() {
    items.length = 0
  }

  return {
    burst,
    update,
    draw,
    clear,
    get count() {
      return items.length
    },
  }
}
