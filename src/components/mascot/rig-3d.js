/**
 * rig-3d.js — новый конструктор аватаров на общем Rig-скелете.
 * Шесть готовых персонажей не затрагиваются; это отдельная ветка.
 * Части и аксессуары описываются каталогами, у каждого объекта есть
 * собственный трансформ, который хранится в конфиге аватара.
 */
import * as THREE from './three.module.min.js'
import {
  MASCOT_3D_HATS, MASCOT_3D_ITEMS, MASCOT_3D_MASKS,
  MASCOT_3D_EAR_ACCESSORIES, MASCOT_3D_NOSE_ACCESSORIES, MASCOT_3D_EYE_ACCESSORIES,
  MASCOT_3D_LEG_ACCESSORIES, buildAccessory,
} from './accessories.js'

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v)
const lerp = (a, b, t) => a + (b - a) * t

export const RIG_DEFAULT = {
  parts: {
    head: 'round', ears: 'none', eyes: 'round', pupils: 'small', nose: 'dot', mouth: 'smile',
    brows: 'none', hair: 'none', body: 'capsule', arms: 'human', legs: 'human', tail: 'none',
  },
  accessories: {
    hat: 'none', earAccessory: 'none', eyeAccessory: 'none', noseAccessory: 'none', mask: 'none',
    leftHand: 'none', rightHand: 'none', underfoot: 'none',
  },
  transforms: {},
  colors: { skin: '#c8813f', secondary: '#e2a86b', dark: '#9a5f2c', accent: '#f4623a', eye: '#241a12' },
}

const PART_LABELS = {
  head: 'Голова', ears: 'Уши', eyes: 'Глаза', pupils: 'Зрачки', nose: 'Нос', mouth: 'Рот',
  brows: 'Брови', hair: 'Волосы', body: 'Тело', arms: 'Руки', legs: 'Ноги', tail: 'Хвост',
}

const none = (label = 'Без') => ({ id: 'none', label })

export const RIG_PARTS = {
  head: [
    { id: 'round', label: 'Круглая', build: ({ mesh, sphere, materials }) => mesh(sphere(0.72, 36), materials.fur, [0, 0, 0], [1, 1, 1], 1.03) },
    { id: 'wide', label: 'Широкая', build: ({ mesh, sphere, materials }) => mesh(sphere(0.72, 36), materials.fur, [0, 0, 0], [1.16, 0.95, 0.95], 1.03) },
    { id: 'tall', label: 'Вытянутая', build: ({ mesh, sphere, materials }) => mesh(sphere(0.72, 36), materials.fur, [0, 0, 0], [0.9, 1.16, 0.92], 1.03) },
    none('Без головы'),
  ],
  ears: [
    none(),
    {
      id: 'round', label: 'Круглые',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          g.add(mesh(sphere(0.16, 16), materials.fur, [side * 0.56, 0.42, 0], [1, 0.9, 0.6], 1.04))
          g.add(mesh(sphere(0.09, 12), materials.furLight, [side * 0.56, 0.43, 0.06], [1, 0.85, 0.5]))
        }
        return g
      },
    },
    {
      id: 'pointy', label: 'Заострённые',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          g.add(mesh(new THREE.ConeGeometry(0.2, 0.4, 20), materials.fur, [side * 0.48, 0.62, 0], [1, 1, 0.7], 1.04))
          g.add(mesh(new THREE.ConeGeometry(0.11, 0.27, 16), materials.furLight, [side * 0.48, 0.62, 0.1], [1, 1, 0.5]))
        }
        return g
      },
    },
    {
      id: 'floppy', label: 'Висячие',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const ear = new THREE.Group()
          ear.position.set(side * 0.62, 0.22, -0.04)
          ear.rotation.z = side * 0.25
          ear.add(mesh(sphere(0.3, 20), materials.furDark, [0, -0.28, 0], [0.42, 1.25, 0.42], 1.03))
          g.add(ear)
        }
        return g
      },
    },
  ],
  eyes: [
    none(),
    {
      id: 'round', label: 'Круглые',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          g.add(mesh(sphere(0.17, 24), materials.eye, [side * 0.24, 0.12, 0.58], [0.95, 1, 0.48], 1.02))
        }
        return g
      },
    },
    {
      id: 'big', label: 'Большие',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          g.add(mesh(sphere(0.21, 24), materials.eye, [side * 0.26, 0.12, 0.58], [0.95, 1, 0.48], 1.02))
        }
        return g
      },
    },
    {
      id: 'cat', label: 'Кошачьи',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const eye = new THREE.Group()
          eye.position.set(side * 0.25, 0.12, 0.59)
          eye.rotation.z = side * -0.22
          eye.add(mesh(sphere(0.17, 24), materials.eye, [0, 0, 0], [1.1, 0.85, 0.46], 1.02))
          g.add(eye)
        }
        return g
      },
    },
  ],
  pupils: [
    none(),
    {
      id: 'small', label: 'Маленькие',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          g.add(mesh(sphere(0.1, 18), materials.pupil, [side * 0.24, 0.12, 0.68], [1, 1.1, 0.5]))
        }
        return g
      },
    },
    {
      id: 'large', label: 'Большие',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          g.add(mesh(sphere(0.14, 18), materials.pupil, [side * 0.24, 0.12, 0.68], [1, 1.1, 0.5]))
        }
        return g
      },
    },
  ],
  nose: [
    { id: 'dot', label: 'Кнопка', build: ({ mesh, sphere, materials }) => mesh(sphere(0.13, 20), materials.nose, [0, -0.02, 0.72], [1.1, 0.95, 0.8], 1.04) },
    {
      id: 'triangle', label: 'Треугольный',
      build: ({ mesh, materials }) => {
        const n = mesh(new THREE.ConeGeometry(0.13, 0.2, 16), materials.nose, [0, -0.04, 0.72], [1, 1, 0.8], 1.05)
        n.rotation.x = Math.PI / 2
        return n
      },
    },
    none(),
  ],
  mouth: [
    {
      id: 'smile', label: 'Улыбка',
      build: ({ mesh, materials }) => {
        const m = mesh(new THREE.TorusGeometry(0.17, 0.027, 8, 28, Math.PI * 0.85), materials.nose, [0, -0.26, 0.67])
        m.rotation.z = Math.PI + 0.08 * Math.PI
        return m
      },
    },
    {
      id: 'cat', label: 'Кошачья',
      build: ({ mesh, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const arc = mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 24, Math.PI * 0.95), materials.nose, [side * 0.085, -0.28, 0.68])
          arc.rotation.z = Math.PI + 0.05 * Math.PI
          g.add(arc)
        }
        return g
      },
    },
    {
      id: 'open', label: 'Открытый',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        g.add(mesh(sphere(0.17, 22), materials.nose, [0, -0.28, 0.67], [1.1, 0.7, 0.3]))
        g.add(mesh(sphere(0.09, 16), materials.pink, [0, -0.34, 0.72], [1, 0.55, 0.3]))
        return g
      },
    },
    none(),
  ],
  brows: [
    none(),
    {
      id: 'straight', label: 'Прямые',
      build: ({ mesh, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const b = mesh(new THREE.CapsuleGeometry(0.035, 0.22, 4, 10), materials.hair, [side * 0.23, 0.35, 0.6])
          b.rotation.z = Math.PI / 2 + side * 0.08
          g.add(b)
        }
        return g
      },
    },
    {
      id: 'angry', label: 'Сердитые',
      build: ({ mesh, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const b = mesh(new THREE.CapsuleGeometry(0.035, 0.22, 4, 10), materials.hair, [side * 0.23, 0.36, 0.6])
          b.rotation.z = Math.PI / 2 + side * 0.4
          g.add(b)
        }
        return g
      },
    },
  ],
  hair: [
    none(),
    {
      id: 'short', label: 'Короткие',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        g.add(mesh(new THREE.SphereGeometry(0.73, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.42), materials.hair, [0, 0.08, -0.03], [1.01, 0.9, 1.01], 1.02))
        return g
      },
    },
    {
      id: 'long', label: 'Длинные',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        g.add(mesh(new THREE.SphereGeometry(0.73, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.45), materials.hair, [0, 0.08, -0.03], [1.01, 0.93, 1.01], 1.02))
        g.add(mesh(sphere(0.42, 20), materials.hair, [0, -0.15, -0.58], [0.95, 1.35, 0.55], 1.02))
        for (const side of [-1, 1]) g.add(mesh(sphere(0.16, 16), materials.hair, [side * 0.62, -0.18, 0.02], [0.55, 1.8, 0.6], 1.02))
        return g
      },
    },
    {
      id: 'bob', label: 'Каре',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        g.add(mesh(new THREE.SphereGeometry(0.74, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.44), materials.hair, [0, 0.06, -0.02], [1.02, 0.9, 1.02], 1.02))
        for (const side of [-1, 1]) g.add(mesh(sphere(0.22, 18), materials.hair, [side * 0.66, -0.08, 0], [0.55, 1.35, 0.72], 1.02))
        return g
      },
    },
  ],
  body: [
    {
      id: 'capsule', label: 'Капсула',
      build: ({ mesh, materials }) => mesh(new THREE.CapsuleGeometry(0.48, 0.42, 8, 28), materials.fur, [0, 1.0, 0], [1, 1, 0.86], 1.03),
    },
    {
      id: 'oval', label: 'Овал',
      build: ({ mesh, sphere, materials }) => mesh(sphere(0.68, 32), materials.fur, [0, 1.0, 0], [0.95, 1.15, 0.82], 1.03),
    },
    {
      id: 'slim', label: 'Стройное',
      build: ({ mesh, materials }) => mesh(new THREE.CapsuleGeometry(0.4, 0.6, 8, 24), materials.fur, [0, 1.0, 0], [1, 1, 0.85], 1.03),
    },
    none('Без тела'),
  ],
  arms: [
    none(),
    {
      id: 'human', label: 'Обычные',
      build: ({ limb, mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const shoulder = [side * 0.62, 1.28, 0.05], hand = [side * 0.88, 0.82, 0.22]
          g.add(limb(shoulder, hand, 0.13, materials.fur))
          g.add(mesh(sphere(0.16, 18), materials.fur, hand, [1, 0.95, 1], 1.03))
        }
        return g
      },
    },
    {
      id: 'bone', label: 'Костяные',
      build: ({ limb, mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const shoulder = [side * 0.62, 1.28, 0.05], hand = [side * 0.88, 0.82, 0.22]
          g.add(limb(shoulder, hand, 0.07, materials.fur))
          g.add(mesh(sphere(0.11, 16), materials.fur, shoulder, [1, 1, 1], 1.03))
          g.add(mesh(sphere(0.12, 16), materials.fur, hand, [1, 1, 1], 1.03))
        }
        return g
      },
    },
    {
      id: 'twig', label: 'Ветки',
      build: ({ limb, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const shoulder = [side * 0.55, 1.22, 0.05]
          g.add(limb(shoulder, [side * 1.05, 1.32, 0.15], 0.04, materials.furDark))
          g.add(limb(shoulder, [side * 0.98, 1.12, 0.28], 0.035, materials.furDark))
        }
        return g
      },
    },
  ],
  legs: [
    none(),
    {
      id: 'human', label: 'Обычные',
      build: ({ mesh, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          g.add(mesh(new THREE.CapsuleGeometry(0.16, 0.26, 6, 20), materials.furDark, [side * 0.26, 0.25, 0.04], [1, 1, 1], 1.04))
        }
        return g
      },
    },
    {
      id: 'paws', label: 'Лапки',
      build: ({ mesh, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          g.add(mesh(new THREE.CapsuleGeometry(0.19, 0.12, 6, 20), materials.furDark, [side * 0.3, 0.2, 0.12], [1, 0.95, 1], 1.04))
        }
        return g
      },
    },
    {
      id: 'bone', label: 'Костяные',
      build: ({ limb, mesh, sphere, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const hip = [side * 0.22, 0.72, 0], foot = [side * 0.26, 0.16, 0.05]
          g.add(limb(hip, foot, 0.06, materials.fur))
          g.add(mesh(sphere(0.09, 14), materials.fur, foot, [1.2, 0.75, 1.2], 1.03))
          g.add(mesh(sphere(0.085, 14), materials.fur, hip, [1, 1, 1], 1.03))
        }
        return g
      },
    },
    {
      id: 'twig', label: 'Ветки',
      build: ({ limb, materials }) => {
        const g = new THREE.Group()
        for (const side of [-1, 1]) {
          const hip = [side * 0.28, 0.78, 0], foot = [side * 0.32, 0.12, 0.08]
          g.add(limb(hip, foot, 0.045, materials.furDark))
        }
        return g
      },
    },
  ],
  tail: [
    none(),
    {
      id: 'cat', label: 'Кошачий',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.15, 0.3, -0.25), new THREE.Vector3(0.42, 0.62, -0.3), new THREE.Vector3(0.62, 0.9, -0.12)])
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.09, 8, false), materials.furDark))
        g.add(mesh(sphere(0.1, 14), materials.furDark, [0.62, 0.9, -0.12]))
        return g
      },
    },
    {
      id: 'dog', label: 'Собачий',
      build: ({ mesh, sphere, materials }) => {
        const g = new THREE.Group()
        const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.1, 0.38, -0.28), new THREE.Vector3(0.36, 0.66, -0.4), new THREE.Vector3(0.62, 0.82, -0.32)])
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.08, 8, false), materials.furDark))
        g.add(mesh(sphere(0.1, 14), materials.furDark, [0.62, 0.82, -0.32]))
        return g
      },
    },
  ],
}

export const RIG_PART_ORDER = [
  ['head', 'Голова'], ['ears', 'Уши'], ['eyes', 'Глаза'], ['pupils', 'Зрачки'], ['nose', 'Нос'],
  ['mouth', 'Рот'], ['brows', 'Брови'], ['hair', 'Волосы'], ['body', 'Тело'],
  ['arms', 'Руки'], ['legs', 'Ноги'], ['tail', 'Хвост'],
]

export const RIG_ACCESSORY_ROWS = [
  ['hat', 'Головной убор', MASCOT_3D_HATS],
  ['earAccessory', 'Уши (аксессуар)', MASCOT_3D_EAR_ACCESSORIES],
  ['eyeAccessory', 'Глаза (аксессуар)', MASCOT_3D_EYE_ACCESSORIES],
  ['noseAccessory', 'Нос (аксессуар)', MASCOT_3D_NOSE_ACCESSORIES],
  ['mask', 'Маска', MASCOT_3D_MASKS],
  ['leftHand', 'Левая рука', MASCOT_3D_ITEMS],
  ['rightHand', 'Правая рука', MASCOT_3D_ITEMS],
  ['underfoot', 'Под ногами', MASCOT_3D_LEG_ACCESSORIES],
]

export const RIG_ACCESSORY_SLOTS = {
  hat: { parent: 'head', pos: [0, 0.58, 0], scale: 0.78 },
  earAccessory: { parent: 'head', pos: [0, 0.05, 0], scale: 0.78 },
  eyeAccessory: { parent: 'head', pos: [0, 0.12, 0.72], scale: 0.7 },
  noseAccessory: { parent: 'head', pos: [0, -0.02, 0.82], scale: 0.38 },
  mask: { parent: 'head', pos: [0, -0.25, 0.72], scale: 0.68 },
  leftHand: { parent: 'root', pos: [-0.88, 0.82, 0.28], scale: 0.85 },
  rightHand: { parent: 'root', pos: [0.88, 0.82, 0.28], scale: 0.85 },
  underfoot: { parent: 'root', pos: [0, 0, 0.3], scale: 0.75 },
}

const ensureStyles = () => {
  if (typeof document === 'undefined' || document.getElementById('rigm-styles')) return
  const style = document.createElement('style')
  style.id = 'rigm-styles'
  style.textContent = `
    .rigm { position: relative; display: inline-block; width: var(--rigm-size, 460px); height: var(--rigm-size, 460px); line-height: 0; }
    .rigm canvas { display: block; width: 100%; height: 100%; }
  `
  document.head.appendChild(style)
}

function makeGradientMap() {
  const data = new Uint8Array([95, 165, 222, 255])
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RedFormat)
  tex.minFilter = THREE.NearestFilter
  tex.magFilter = THREE.NearestFilter
  tex.generateMipmaps = false
  tex.needsUpdate = true
  return tex
}

export function mountRigAvatar(root, options = {}) {
  if (!root) throw new Error('mountRigAvatar: нужен DOM-элемент')
  ensureStyles()
  const size = options.size || 460
  root.classList.add('rigm')
  root.style.setProperty('--rigm-size', typeof size === 'number' ? size + 'px' : size)

  let config = normalizeConfig(options.config || options)
  let disposed = false
  let raf = 0
  let lookX = 0
  let lookY = 0
  let targetX = 0
  let targetY = 0
  let headPivot = null
  let figure = null

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  camera.position.set(0, 2.15, 7.0)
  camera.lookAt(0, 1.95, 0)

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.setClearColor(0x000000, 0)
  root.appendChild(renderer.domElement)

  scene.add(new THREE.HemisphereLight(0xfff3e2, 0x352a22, 1.15))
  const key = new THREE.DirectionalLight(0xfff1d8, 2.1)
  key.position.set(3.2, 5.2, 4.2)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x9fd0ff, 1.1)
  rim.position.set(-4, 2.4, -3.2)
  scene.add(rim)

  const gradientMap = makeGradientMap()
  const outlineMat = new THREE.MeshBasicMaterial({ color: 0x2a1b10, side: THREE.BackSide })
  const mat = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap, ...extra })
  const materials = {
    fur: mat(0xc8813f, { transparent: true, opacity: 0.78 }),
    furLight: mat(0xe2a86b, { transparent: true, opacity: 0.78 }),
    furDark: mat(0x9a5f2c, { transparent: true, opacity: 0.78 }),
    hair: mat(0x4a3322),
    pink: mat(0xf4623a),
    nose: mat(0x2f2b29),
    hat: mat(0x5d5f35), hatDark: mat(0x4a4c2b), band: mat(0x3f3722),
    brass: new THREE.MeshStandardMaterial({ color: 0xb78b3f, roughness: 0.35, metalness: 0.55 }),
    accent: mat(0xf4623a), tie: mat(0xf4623a), shirt: mat(0xf5efe2),
    coat: mat(0x6b6b3a), coatDark: mat(0x53552c),
    eye: new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.25 }),
    pupil: new THREE.MeshStandardMaterial({ color: 0x241a12, roughness: 0.2 }),
    glint: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    lens: new THREE.MeshBasicMaterial({ color: 0xcdeff5, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
    glare: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }),
    mask: mat(0xeaf4ff), maskLine: mat(0x9fb6cc),
  }

  function applyColors() {
    const c = config.colors || RIG_DEFAULT.colors
    materials.fur.color.set(c.skin)
    materials.furLight.color.set(c.secondary)
    materials.furDark.color.set(c.dark)
    materials.hair.color.set(c.dark)
    materials.accent.color.set(c.accent)
    materials.tie.color.set(c.accent)
    materials.pink.color.set(c.accent)
    materials.pupil.color.set(c.eye)
    outlineMat.color.set(c.dark ? new THREE.Color(c.dark).multiplyScalar(0.45) : 0x2a1b10)
  }

  function normalizeConfig(raw = {}) {
    const base = JSON.parse(JSON.stringify(RIG_DEFAULT))
    base.parts = { ...base.parts, ...(raw.parts || {}) }
    base.accessories = { ...base.accessories, ...(raw.accessories || {}) }
    base.transforms = { ...(raw.transforms || {}) }
    base.colors = { ...base.colors, ...(raw.colors || {}) }
    return base
  }

  function disposeObject(obj) {
    obj.traverse((node) => {
      if (node.geometry) node.geometry.dispose()
      if (node.material) {
        const list = Array.isArray(node.material) ? node.material : [node.material]
        list.forEach((m) => { if (m !== outlineMat && !Object.values(materials).includes(m)) m.dispose() })
      }
    })
  }

  function mesh(geometry, material, position = [0, 0, 0], scale = [1, 1, 1], outline = 0) {
    const m = new THREE.Mesh(geometry, material)
    m.position.set(...position)
    m.scale.set(...scale)
    if (outline) {
      const o = new THREE.Mesh(geometry, outlineMat)
      o.scale.setScalar(outline)
      m.add(o)
    }
    return m
  }
  const sphere = (r, seg = 32) => new THREE.SphereGeometry(r, seg, Math.max(12, seg / 2))
  const limb = (from, to, radius, material, outline = 1.035) => {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to)
    const dir = b.clone().sub(a)
    const len = Math.max(0.05, dir.length())
    const m = mesh(new THREE.CapsuleGeometry(Math.max(0.02, radius), Math.max(0.05, len - radius * 2), 6, 20), material,
      a.clone().add(b).multiplyScalar(0.5).toArray(), [1, 1, 1], outline)
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize())
    return m
  }
  const ctx = { materials, mesh, sphere, limb }

  const transformKey = (key) => config.transforms?.[key]
  function applyTransform(obj, base, key) {
    const t = transformKey(key) || {}
    const pos = base.pos || [0, 0, 0]
    const rot = base.rot || [0, 0, 0]
    const scale = base.scale ?? 1
    obj.position.set(pos[0] + (t.x || 0), pos[1] + (t.y || 0), pos[2] + (t.z || 0))
    obj.rotation.set(rot[0] + (t.rx || 0), rot[1] + (t.ry || 0), rot[2] + (t.rz || 0))
    obj.scale.setScalar(scale * (t.scale ?? 1))
  }

  function variantOf(list, id) {
    return (list || []).find((v) => v.id === id) || null
  }

  function buildVariant(list, id) {
    const def = variantOf(list, id)
    if (!def || def.id === 'none' || !def.build) return null
    return def.build(ctx) || null
  }

  function rebuild() {
    if (figure) {
      scene.remove(figure)
      disposeObject(figure)
      figure = null
    }
    applyColors()
    figure = new THREE.Group()
    figure.position.y = 0
    scene.add(figure)

    // тень
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.9, 32),
      new THREE.MeshBasicMaterial({ color: 0x2a1b10, transparent: true, opacity: 0.16, depthWrite: false })
    )
    shadow.rotation.x = -Math.PI / 2
    shadow.position.set(0, 0.005, 0.05)
    figure.add(shadow)

    headPivot = new THREE.Group()
    headPivot.position.set(0, 2.3, 0)
    figure.add(headPivot)

    const headContent = new THREE.Group()
    headPivot.add(headContent)
    applyTransform(headContent, { pos: [0, 0, 0], rot: [0, 0, 0], scale: 1 }, 'head')

    const addPart = (id, parent, base = {}) => {
      const container = new THREE.Group()
      parent.add(container)
      applyTransform(container, base, id)
      const built = buildVariant(RIG_PARTS[id], config.parts[id])
      if (built) container.add(built)
    }

    addPart('head', headContent)
    addPart('ears', headContent)
    addPart('eyes', headContent)
    if (config.parts.eyes !== 'none') addPart('pupils', headContent)
    addPart('nose', headContent)
    addPart('mouth', headContent)
    addPart('brows', headContent)
    addPart('hair', headContent)
    addPart('body', figure)
    addPart('arms', figure)
    addPart('legs', figure)
    addPart('tail', figure, { pos: [0, 0.8, -0.5] })

    for (const [key, slotDef] of Object.entries(RIG_ACCESSORY_SLOTS)) {
      const row = RIG_ACCESSORY_ROWS.find(([rowKey]) => rowKey === key)
      if (!row) continue
      const id = config.accessories[key] || 'none'
      if (id === 'none') continue
      const slot = new THREE.Group()
      ;(slotDef.parent === 'head' ? headContent : figure).add(slot)
      applyTransform(slot, { pos: slotDef.pos, rot: [0, 0, 0], scale: slotDef.scale }, key)
      const built = buildAccessory(row[2], id, ctx)
      if (built) slot.add(built)
    }
  }

  rebuild()
  if (config.parts.eyes === 'none') config.parts.pupils = 'none'

  function resize() {
    const w = root.clientWidth || 460
    const h = root.clientHeight || 460
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(root)
  resize()

  function onPointer(e) {
    if (e.pointerType === 'touch' || disposed) return
    const r = root.getBoundingClientRect()
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2
    targetX = clamp((e.clientX - cx) / (r.width * 0.7), -1, 1)
    targetY = clamp((e.clientY - cy) / (r.height * 0.9), -1, 1)
  }
  function onLeave() { targetX = 0; targetY = 0 }
  window.addEventListener('pointermove', onPointer, { passive: true })
  document.addEventListener('mouseleave', onLeave)

  let last = performance.now()
  function frame() {
    if (disposed) return
    raf = requestAnimationFrame(frame)
    const now = performance.now()
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    lookX = lerp(lookX, targetX, 1 - Math.exp(-dt * 6))
    lookY = lerp(lookY, targetY, 1 - Math.exp(-dt * 6))
    if (headPivot) {
      headPivot.rotation.y = lookX * 0.32
      headPivot.rotation.x = lookY * 0.18
    }
    renderer.render(scene, camera)
  }
  frame()

  return {
    element: root,
    scene,
    camera,
    getConfig() { return JSON.parse(JSON.stringify(config)) },
    setConfig(next = {}) {
      config = normalizeConfig(next)
      rebuild()
    },
    getOptions() { return JSON.parse(JSON.stringify(config)) },
    setOptions(next = {}) {
      config = normalizeConfig({ ...config, ...next })
      rebuild()
    },
    destroy() {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('mouseleave', onLeave)
      if (figure) disposeObject(figure)
      renderer.dispose()
      renderer.domElement.remove()
      root.classList.remove('rigm')
    },
  }
}
