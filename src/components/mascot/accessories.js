/**
 * accessories.js — каталог шляп, предметов и масок.
 * Каждый аксессуар — объект { id, label, build(ctx) }. Чтобы добавить новый,
 * достаточно дописать объект в список: UI, профили и слоты подхватят его сами.
 */
import * as THREE from './three.module.min.js'

export const MASCOT_3D_HATS = [
  {
    id: 'fedora', label: 'Федора',
    build({ materials, mesh }) {
      const g = new THREE.Group()
      g.add(mesh(new THREE.CylinderGeometry(1.06, 1.09, 0.06, 56), materials.hat, [0, 0, 0], [1, 1, 0.94], 1.02))
      const edge = mesh(new THREE.TorusGeometry(1.06, 0.032, 8, 56), materials.hatDark, [0, 0, 0], [1, 1, 0.94])
      edge.rotation.x = Math.PI / 2
      g.add(edge)
      const profile = [
        new THREE.Vector2(0.72, 0), new THREE.Vector2(0.74, 0.05), new THREE.Vector2(0.73, 0.18),
        new THREE.Vector2(0.66, 0.4), new THREE.Vector2(0.55, 0.54), new THREE.Vector2(0.32, 0.61),
        new THREE.Vector2(0, 0.62),
      ]
      g.add(mesh(new THREE.LatheGeometry(profile, 56), materials.hat, [0, 0.03, 0], [1, 1, 0.96], 1.025))
      g.add(mesh(new THREE.CylinderGeometry(0.74, 0.75, 0.15, 56), materials.band, [0, 0.12, 0], [1, 1, 0.97]))
      const pin = mesh(new THREE.BoxGeometry(0.19, 0.16, 0.035), materials.brass, [0, 0.11, 0.735])
      pin.rotation.x = -0.08
      g.add(pin)
      return g
    },
  },
  {
    id: 'cap', label: 'Кепка',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      g.add(mesh(sphere(0.72, 28), materials.hat, [0, 0.16, 0], [1, 0.72, 0.96], 1.03))
      const visor = mesh(sphere(0.55, 28), materials.hatDark, [0, 0.02, 0.58], [1.35, 0.12, 0.95], 1.02)
      visor.rotation.x = 0.06
      g.add(visor)
      const patch = mesh(new THREE.BoxGeometry(0.32, 0.2, 0.05), materials.accent, [0, 0.22, 0.68])
      patch.rotation.x = -0.1
      g.add(patch)
      g.add(mesh(new THREE.BoxGeometry(0.4, 0.24, 0.03), materials.tie, [0, 0.22, 0.655]))
      g.add(mesh(sphere(0.07, 12), materials.hatDark, [0, 0.68, 0]))
      return g
    },
  },
  {
    id: 'winter', label: 'Зимняя шапка',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      g.add(mesh(sphere(0.72, 28), materials.hat, [0, 0.12, 0], [1, 0.8, 1], 1.03))
      g.add(mesh(new THREE.CylinderGeometry(0.73, 0.75, 0.2, 40), materials.hatDark, [0, 0.02, 0], [1, 1, 0.98]))
      g.add(mesh(sphere(0.17, 18), materials.accent, [0, 0.72, 0], [1, 1, 1], 1.06))
      return g
    },
  },
  { id: 'none', label: 'Без головного убора' },
]

export const MASCOT_3D_ITEMS = [
  {
    id: 'magnifier', label: 'Лупа',
    build({ materials, mesh, sphere, outlineMat }) {
      const g = new THREE.Group()
      g.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.5, 16), materials.band, [0, 0.24, 0], [1, 1, 1], 1.03))
      const rim = new THREE.Group()
      rim.position.set(0, 0.7, 0)
      rim.rotation.x = -0.1
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.05, 12, 44), materials.brass)
      ring.add(new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.05, 12, 44), outlineMat).scale.setScalar(1.05))
      rim.add(ring)
      rim.add(new THREE.Mesh(new THREE.CircleGeometry(0.29, 44), materials.lens))
      const gl = new THREE.Mesh(new THREE.CircleGeometry(0.11, 20), materials.glare)
      gl.position.set(-0.09, 0.09, 0.01)
      gl.scale.set(1, 1.8, 1)
      gl.rotation.z = -0.6
      rim.add(gl)
      g.add(rim)
      return g
    },
  },
  {
    id: 'phone', label: 'Телефон',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      g.add(mesh(new THREE.BoxGeometry(0.26, 0.48, 0.06), materials.band, [0, 0.3, 0], [1, 1, 1], 1.04))
      g.add(mesh(new THREE.BoxGeometry(0.21, 0.38, 0.01), materials.accent, [0, 0.3, 0.04]))
      g.add(mesh(sphere(0.02, 8), materials.glint, [0.06, 0.5, 0.045]))
      return g
    },
  },
  {
    id: 'bone', label: 'Косточка',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      g.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.4, 14), materials.shirt, [0, 0.3, 0], [1, 1, 1], 1.05))
      for (const side of [-1, 1]) {
        for (const dz of [-1, 1]) {
          g.add(mesh(sphere(0.11, 16), materials.shirt, [side * 0.09, 0.5, dz * 0.05], [1, 1, 1], 1.05))
          g.add(mesh(sphere(0.1, 16), materials.shirt, [side * 0.09, 0.1, dz * 0.05], [1, 1, 1], 1.05))
        }
      }
      return g
    },
  },
  {
    id: 'flower', label: 'Цветок',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      g.add(mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.55, 8), materials.coatDark, [0, 0.28, 0], [1, 1, 1], 1.05))
      g.add(mesh(sphere(0.07, 12), materials.brass, [0, 0.58, 0]))
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2
        g.add(mesh(sphere(0.09, 14), materials.pink, [Math.cos(a) * 0.13, 0.58 + Math.sin(a) * 0.13, 0], [1, 1, 0.6]))
      }
      g.add(mesh(sphere(0.12, 12), materials.pink, [0.08, 0.38, 0], [1.6, 0.35, 0.5]))
      return g
    },
  },
  {
    id: 'candyCane', label: 'Леденец',
    build({ materials, mesh }) {
      const g = new THREE.Group()
      g.add(mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.5, 14), materials.shirt, [0, 0.25, 0], [1, 1, 1], 1.04))
      for (let i = 0; i < 4; i++) {
        const ring = mesh(new THREE.TorusGeometry(0.05, 0.014, 6, 16), materials.tie, [0, 0.08 + i * 0.11, 0])
        ring.rotation.x = Math.PI / 2
        g.add(ring)
      }
      const hook = mesh(new THREE.TorusGeometry(0.16, 0.045, 10, 28, Math.PI), materials.shirt, [0.16, 0.5, 0], [1, 1, 1], 1.04)
      g.add(hook)
      for (let i = 0; i < 2; i++) {
        const stripe = mesh(new THREE.TorusGeometry(0.16, 0.047, 10, 6, 0.42), materials.tie, [0.16, 0.5, 0])
        stripe.rotation.z = 0.35 + i * 1.15
        g.add(stripe)
      }
      return g
    },
  },
  {
    id: 'carrot', label: 'Морковка',
    build({ materials, mesh }) {
      const g = new THREE.Group()
      g.add(mesh(new THREE.CylinderGeometry(0.04, 0.14, 0.55, 16), materials.tie, [0, 0.3, 0], [1, 1, 1], 1.04))
      for (const a of [-0.35, 0, 0.35]) {
        const leaf = mesh(new THREE.ConeGeometry(0.05, 0.26, 8), materials.accent, [Math.sin(a) * 0.08, 0.68, 0], [1, 1, 1], 1.02)
        leaf.rotation.z = a
        g.add(leaf)
      }
      return g
    },
  },
  { id: 'none', label: 'Пустые руки' },
]

export const MASCOT_3D_MASKS = [
  {
    id: 'medical', label: 'Медицинская маска',
    build({ materials, mesh }) {
      const g = new THREE.Group()
      // чашечка маски (плоский овал) + складки + дужки
      g.add(mesh(new THREE.SphereGeometry(0.34, 28, 18), materials.mask, [0, 0, 0], [1.15, 0.82, 0.38], 1.03))
      for (let i = -1; i <= 1; i++) {
        g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.66, 6), materials.maskLine, [0, i * 0.11, 0.2]))
      }
      for (const side of [-1, 1]) {
        const strap = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.42, 6), materials.maskLine, [side * 0.38, 0.02, -0.14])
        strap.rotation.z = side * 0.45
        g.add(strap)
      }
      return g
    },
  },
  { id: 'none', label: 'Без маски' },
]

export function buildAccessory(list, id, ctx) {
  const group = new THREE.Group()
  const def = (list || []).find((entry) => entry.id === id)
  if (def && def.build) {
    const built = def.build(ctx)
    if (built) group.add(built)
  }
  return group
}

export const MASCOT_3D_MOUTHS = [
  { id: 'native', label: 'Родной рот' },
  {
    id: 'cat', label: 'Кошачья улыбка',
    build({ materials, mesh }) {
      const g = new THREE.Group()
      for (const side of [-1, 1]) {
        const arc = mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 24, Math.PI * 0.95), materials.nose, [side * 0.085, 0, 0])
        arc.rotation.z = Math.PI + 0.05 * Math.PI
        g.add(arc)
      }
      return g
    },
  },
  {
    id: 'grin', label: 'Улыбка до ушей',
    build({ materials, mesh }) {
      const g = new THREE.Group()
      const arc = mesh(new THREE.TorusGeometry(0.2, 0.026, 8, 28, Math.PI * 0.86), materials.nose, [0, 0.06, 0])
      arc.rotation.z = Math.PI + 0.07 * Math.PI
      g.add(arc)
      return g
    },
  },
  {
    id: 'open', label: 'Открытый рот',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      g.add(mesh(sphere(0.18, 24), materials.nose, [0, 0, 0], [1.15, 0.7, 0.3]))
      g.add(mesh(sphere(0.1, 18), materials.pink, [0, -0.07, 0.06], [1, 0.55, 0.3]))
      g.add(mesh(new THREE.BoxGeometry(0.25, 0.06, 0.05), materials.shirt, [0, 0.06, 0.05]))
      return g
    },
  },
  { id: 'none', label: 'Без рта' },
]

export const MASCOT_3D_EAR_ACCESSORIES = [
  { id: 'none', label: 'Без аксессуара' },
  {
    id: 'earring', label: 'Серьги',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      for (const side of [-1, 1]) {
        const ring = mesh(new THREE.TorusGeometry(0.16, 0.04, 8, 24), materials.brass, [side * 0.92, -0.22, 0.06])
        g.add(ring)
        g.add(mesh(sphere(0.05, 10), materials.brass, [side * 0.92, -0.02, 0.06]))
      }
      return g
    },
  },
  {
    id: 'headphones', label: 'Наушники',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      const band = mesh(new THREE.TorusGeometry(0.94, 0.075, 10, 32, Math.PI), materials.band, [0, 0.12, 0])
      g.add(band)
      for (const side of [-1, 1]) {
        const cup = mesh(sphere(0.24, 20), materials.band, [side * 0.94, 0.02, 0.04], [1, 1.25, 0.7], 1.04)
        g.add(cup)
        g.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 20), materials.accent, [side * 0.94, 0.02, 0.2]).rotateX(Math.PI / 2))
      }
      return g
    },
  },
]

export const MASCOT_3D_NOSE_ACCESSORIES = [
  { id: 'none', label: 'Без аксессуара' },
  {
    id: 'ring', label: 'Пирсинг',
    build({ materials, mesh }) {
      const g = new THREE.Group()
      const ring = mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 24), materials.brass, [0, -0.12, 0.04])
      g.add(ring)
      g.add(mesh(new THREE.SphereGeometry(0.06, 12), materials.brass, [0, 0.02, 0.06]))
      return g
    },
  },
  {
    id: 'clown', label: 'Клоунский нос',
    build({ materials, sphere }) {
      const g = new THREE.Group()
      g.add(sphere(0.3, 24))
      return g
    },
  },
]

export const MASCOT_3D_EYE_ACCESSORIES = [
  { id: 'none', label: 'Без аксессуара' },
  {
    id: 'glasses', label: 'Очки',
    build({ materials, mesh }) {
      const g = new THREE.Group()
      for (const side of [-1, 1]) {
        const rim = mesh(new THREE.TorusGeometry(0.44, 0.045, 10, 32), materials.band, [side * 0.5, 0, 0])
        g.add(rim)
        g.add(new THREE.Mesh(new THREE.CircleGeometry(0.4, 32), materials.lens).translateX(side * 0.5))
      }
      g.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.14, 8), materials.band, [0, 0, 0]).rotateZ(Math.PI / 2))
      for (const side of [-1, 1]) {
        g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 8), materials.band, [side * 1.01, 0.05, -0.28], [1, 1, 1]).rotateX(Math.PI / 2))
      }
      return g
    },
  },
  {
    id: 'eyepatch', label: 'Заплатка',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      g.add(mesh(sphere(0.42, 24), materials.pupil, [-0.5, 0, 0.04], [1, 0.88, 0.35], 1.02))
      const strap = mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.3, 8), materials.pupil, [0, 0.06, 0.02])
      strap.rotation.z = Math.PI / 2 - 0.35
      g.add(strap)
      return g
    },
  },
]

export const MASCOT_3D_LEG_ACCESSORIES = [
  { id: 'none', label: 'Без аксессуара' },
  {
    id: 'snowball', label: 'Снежный шар',
    build({ materials, sphere }) {
      const g = new THREE.Group()
      g.add(sphere(0.5, 28))
      return g
    },
  },
  {
    id: 'skateboard', label: 'Скейтборд',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      const deck = mesh(new THREE.BoxGeometry(1.15, 0.09, 0.36), materials.band, [0, 0.22, 0], [1, 1, 1], 1.03)
      g.add(deck)
      g.add(mesh(new THREE.BoxGeometry(1.0, 0.02, 0.24), materials.accent, [0, 0.27, 0]))
      for (const x of [-0.36, 0.36]) {
        for (const z of [-0.13, 0.13]) {
          const wheel = mesh(sphere(0.1, 14), materials.shirt, [x, 0.1, z], [0.7, 1, 1])
          g.add(wheel)
        }
        g.add(mesh(new THREE.BoxGeometry(0.16, 0.06, 0.2), materials.brass, [x, 0.16, 0]))
      }
      return g
    },
  },
  {
    id: 'scooter', label: 'Самокат',
    build({ materials, mesh, sphere }) {
      const g = new THREE.Group()
      g.add(mesh(new THREE.BoxGeometry(1.0, 0.08, 0.26), materials.band, [-0.05, 0.2, 0], [1, 1, 1], 1.03))
      g.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.35, 10), materials.band, [0.45, 0.85, 0], [1, 1, 1], 1.03))
      g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.75, 10), materials.band, [0.45, 1.52, 0]).rotateZ(Math.PI / 2))
      for (const x of [-0.42, 0.45]) {
        g.add(mesh(sphere(0.15, 16), materials.pupil, [x, 0.15, 0], [0.55, 1, 1]))
      }
      return g
    },
  },
]
