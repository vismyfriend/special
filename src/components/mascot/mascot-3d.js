/**
 * mascot-3d.js — 3D-маскоты на three.js: пёс, кот, человек, свинка, скелет, снеговик.
 * Собраны из примитивов, toon + контур. Универсальные шляпы и предметы в руке,
 * настраиваемые пропорции (shape), взгляд за курсором и режим «выглядывает».
 */
import * as THREE from './three.module.min.js'
import { MASCOT_3D_HATS, MASCOT_3D_ITEMS, MASCOT_3D_MASKS, MASCOT_3D_MOUTHS, MASCOT_3D_EAR_ACCESSORIES, MASCOT_3D_NOSE_ACCESSORIES, MASCOT_3D_EYE_ACCESSORIES, MASCOT_3D_LEG_ACCESSORIES, buildAccessory } from './accessories.js'

export { MASCOT_3D_HATS, MASCOT_3D_ITEMS, MASCOT_3D_MASKS, MASCOT_3D_MOUTHS, MASCOT_3D_EAR_ACCESSORIES, MASCOT_3D_NOSE_ACCESSORIES, MASCOT_3D_EYE_ACCESSORIES, MASCOT_3D_LEG_ACCESSORIES } from './accessories.js'

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v)
const lerp = (a, b, t) => a + (b - a) * t

const STYLE_ID = 'mascot-3d-styles'

const CSS = `
.m3d { position: relative; display: inline-block; width: var(--m3d-size, 320px); height: var(--m3d-size, 320px); vertical-align: middle; line-height: 0; isolation: isolate; }
.m3d-canvas { display: block; width: 100% !important; height: 100% !important; outline: none; }
.m3d--peek { position: fixed; bottom: var(--m3d-edge-bottom, 0px); z-index: var(--m3d-z, 60); pointer-events: none; transform: translateX(var(--m3d-shift, 0%)); }
.m3d--peek-left { left: 0; }
.m3d--peek-right { right: 0; }
.m3d--peek-bottom { left: 50%; transform: translateX(-50%); }
.m3d-canvas { cursor: pointer; }

.m3d-bubble {
  position: absolute;
  left: 50%;
  top: 0;
  transform: translate(-50%, -100%);
  max-width: min(240px, 80vw);
  padding: 8px 12px;
  background: #fff;
  color: #2a1d3d;
  border: 2px solid #2a1d3d;
  border-radius: 14px;
  font: 600 13px/1.3 system-ui, -apple-system, sans-serif;
  text-align: center;
  box-shadow: 0 12px 28px -14px rgba(20, 10, 40, .5);
  opacity: 0;
  pointer-events: none;
  transition: opacity .15s ease, transform .15s ease;
  z-index: 3;
}

.m3d-bubble.is-visible { opacity: 1; transform: translate(-50%, calc(-100% - 6px)); }
.m3d--peek-left .m3d-bubble { left: 82%; }
.m3d--peek-right .m3d-bubble { left: 18%; }
.m3d--peek-bottom .m3d-bubble {
  left: -10px;
  right: auto;
  top: auto;
  bottom: 22%;
  transform: translateX(-100%);
  width: max-content;
  max-width: min(380px, calc(50vw - 70px));
  box-sizing: border-box;
}
.m3d--peek-bottom .m3d-bubble.is-visible { transform: translateX(-100%); }
.m3d--peek-bottom .m3d-bubble::after {
  left: auto;
  right: -8px;
  bottom: 50%;
  transform: translateY(50%) rotate(-45deg);
}

.m3d-bubble::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -8px;
  width: 12px;
  height: 12px;
  background: #fff;
  border-right: 2px solid #2a1d3d;
  border-bottom: 2px solid #2a1d3d;
  transform: translateX(-50%) rotate(45deg);
}

.m3d--failed::after { content: "3D-маскот: нужен WebGL"; position: absolute; inset: 0; display: grid; place-items: center; padding: 12px; font: 500 12px/1.4 system-ui, sans-serif; color: #6b5b8a; text-align: center; }
`

function ensureStyles() {
  if (typeof document === 'undefined') return
  if (document.getElementById(STYLE_ID)) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = CSS
  document.head.appendChild(style)
}

export const MASCOT_3D_CHARACTERS = [
  { id: 'dog', label: 'Пёс-детектив' },
  { id: 'cat', label: 'Кот-агент' },
  { id: 'human', label: 'Человек' },
  { id: 'pig', label: 'Свинка' },
  { id: 'skeleton', label: 'Скелет' },
  { id: 'snowman', label: 'Снеговик' },
  { id: 'rabbit', label: 'Зайчик' },
  { id: 'cow', label: 'Коровка' },
  { id: 'panda', label: 'Панда' },
]

const POKE_PHRASES = [
  'За что?!?',
  'Лучше слова английские понажимай!',
  'Укушу!!',
  'Ну, погоди! у ИИ появятся руки...',
  'Ну, погоди! ...',
  'Ещё раз ткнёшь — и я тебя домашкой напугаю!',
  'Я Винсенту расскажу!',
  'Я не кнопка, я — личность!',
  'Тыкай в словарик, а не в меня!',
  'Мне щекотно, между прочим!',
  'Ты уверен, что это так можно вообще?!',
  'Я же просил аккуратнее!',
  'Ай!',
  'Ауч!',
  'Оу... ещё разок, please!',
  'Да, вот сюда, чуть ниже...',
  'Сейчас запишу тебя в черную тетрадь!',
  'Как ты меня увидел?!',
  'Промазал!',
  'Ещё раз не попадёшь!',
  'Это не игра!',
  'Ещё один тык и Past Simple будешь объяснять',
  'Ты меня с кем-то перепутал!',
  'Я тут не для этого, вообще-то!',
  'Ой-ой, ой ёй!',
  'Пальцем тыкать невежливо!',
  'Блин, я сбился с мысли!',
  'Я тебя запомнил!',
  'А твои родственники в курсе?!',
  '@ohpolich инстаграм зацени мой',
  'Это была последняя капля...',
  'А я чё!? А я ничо!',
]

const PALETTES = {
  dog: {
    fur: 0xc8813f, furLight: 0xe2a86b, furDark: 0x9a5f2c, pink: 0x9a5540,
    nose: 0x2f2b29, hat: 0x6b6b3a, hatDark: 0x56582e, band: 0x3f3722,
    coat: 0x6b6b3a, coatDark: 0x53552c, shirt: 0xf5efe2, tie: 0xf4623a,
    accent: 0x1f6f68, brass: 0xb78b3f, eye: 0xfffaf0, pupil: 0x241a12, outline: 0x2a1b10,
  },
  cat: {
    fur: 0xd8c6ff, furLight: 0xf4edff, furDark: 0xb49af0, pink: 0xf7a6c9,
    nose: 0x7a5b93, hat: 0x6b6b3a, hatDark: 0x56582e, band: 0x3f3722,
    coat: 0x6b6b3a, coatDark: 0x53552c, shirt: 0xf5efe2, tie: 0xf4623a,
    accent: 0x1f6f68, brass: 0xf0b45a, eye: 0xfffaf0, pupil: 0x2a1d3d, outline: 0x4a3670,
  },
  human: {
    fur: 0xf0c49a, furLight: 0xffd9b8, furDark: 0x3a2a1f, pink: 0xe89a86,
    nose: 0xc98f68, hat: 0x2e3a55, hatDark: 0x232c42, band: 0x1b2233,
    coat: 0x2e3a55, coatDark: 0x232c42, shirt: 0xf5efe2, tie: 0xf4623a,
    accent: 0x1f6f68, brass: 0xb78b3f, eye: 0xfffaf0, pupil: 0x241a24, outline: 0x2a2035,
  },
  pig: {
    fur: 0xf7b6c8, furLight: 0xffd3df, furDark: 0xe08aa4, pink: 0xf28ba7,
    nose: 0xb3566f, hat: 0x6b6b3a, hatDark: 0x56582e, band: 0x3f3722,
    coat: 0xf7b6c8, coatDark: 0xe08aa4, shirt: 0xfff6f8, tie: 0xf4623a,
    accent: 0x1f6f68, brass: 0xf0b45a, eye: 0xfffaf0, pupil: 0x3a1f2a, outline: 0x7a3d50,
  },
  skeleton: {
    fur: 0xefe9dc, furLight: 0xfff8ec, furDark: 0xcfc4b0, pink: 0xd9ceb8,
    nose: 0x4a3b2a, hat: 0x3b2f4a, hatDark: 0x2a2136, band: 0x1d1729,
    coat: 0xefe9dc, coatDark: 0xcfc4b0, shirt: 0xfff8ec, tie: 0xf4623a,
    accent: 0x1f6f68, brass: 0xb78b3f, eye: 0x141018, pupil: 0x0d0a11, outline: 0x4a3b2a,
  },
  snowman: {
    fur: 0xf4f7ff, furLight: 0xffffff, furDark: 0x6b4a2f, pink: 0xf7a6c9,
    nose: 0xf4623a, hat: 0x2e3a55, hatDark: 0x232c42, band: 0x1b2233,
    coat: 0xf4f7ff, coatDark: 0xdfe6f7, shirt: 0xffffff, tie: 0xf4623a,
    accent: 0xf4623a, brass: 0xf0b45a, eye: 0x14141a, pupil: 0x14141a, outline: 0x8a93b8,
  },
  rabbit: {
    fur: 0xf3eee6, furLight: 0xffffff, furDark: 0xd8ccbd, pink: 0xf6a5b7,
    nose: 0xc96d80, hat: 0x6b6b3a, hatDark: 0x56582e, band: 0x3f3722,
    coat: 0xf3eee6, coatDark: 0xd8ccbd, shirt: 0xffffff, tie: 0xf4623a,
    accent: 0x5f9e6e, brass: 0xf0b45a, eye: 0xfffaf0, pupil: 0x3a2530, outline: 0x6b5a50,
  },
  cow: {
    fur: 0xffffff, furLight: 0xffffff, furDark: 0x241f20, pink: 0xf4a6b6,
    nose: 0x6e4550, hat: 0x6b6b3a, hatDark: 0x56582e, band: 0x3f3722,
    coat: 0xffffff, coatDark: 0x241f20, shirt: 0xffffff, tie: 0xf4623a,
    accent: 0x1f6f68, brass: 0xf0b45a, eye: 0xfffaf0, pupil: 0x241a18, outline: 0x2a1b10,
  },
  panda: {
    fur: 0xffffff, furLight: 0xffffff, furDark: 0x1e1e22, pink: 0xf3a6b0,
    nose: 0x17171a, hat: 0x6b6b3a, hatDark: 0x56582e, band: 0x3f3722,
    coat: 0xffffff, coatDark: 0x1e1e22, shirt: 0xffffff, tie: 0xf4623a,
    accent: 0x1f6f68, brass: 0xf0b45a, eye: 0xfffaf0, pupil: 0x18181c, outline: 0x2a1b10,
  },
}

const SHAPE_BASE = {
  headScale: 1, bodyScale: 1, overallScale: 1,
  armLength: 1, armThickness: 1, armSpread: 0, armAngle: 0,
  legLength: 1, legSpread: 0,
  eyeScale: 1, earScale: 1, browAngle: 0, browThickness: 1,
}

const SHAPE_DEFAULTS = {
  dog: {
    headScale: 1.11, bodyScale: 1, overallScale: 0.88, armLength: 1, armThickness: 1,
    armSpread: -0.04, armAngle: 0, legLength: 1, legSpread: 0, eyeScale: 1, earScale: 1,
    browAngle: -0.17, browThickness: 1,
  },
}

// Дефолтные части для готовых персонажей (можно дополнять по мере настройки).
const PART_DEFAULTS = {
  dog: { mouth: { on: true, variant: 'grin' } },
}

const HAT_DEFAULTS = {
  dog: { scale: 1, x: 0, y: 0, z: 0, rx: -0.1, ry: 0, rz: 0 }, cat: { scale: 0.9 }, human: { scale: 0.9 },
  pig: { scale: 0.9 }, skeleton: { scale: 0.82 }, snowman: { scale: 0.68 },
  rabbit: { scale: 0.85 }, cow: { scale: 0.9 }, panda: { scale: 0.9 },
}

const ITEM_DEFAULTS = {
  dog: { scale: 1 }, cat: { scale: 0.9 }, human: { scale: 1 },
  pig: { scale: 1 }, skeleton: { scale: 0.95 }, snowman: { scale: 0.85 },
  rabbit: { scale: 1 }, cow: { scale: 1 }, panda: { scale: 1 },
}

const MASK_DEFAULTS = {
  dog: { scale: 1 }, cat: { scale: 0.95 }, human: { scale: 1 },
  pig: { scale: 0.9 }, skeleton: { scale: 0.9 }, snowman: { scale: 0.82 },
  rabbit: { scale: 0.95 }, cow: { scale: 0.95 }, panda: { scale: 0.9 },
}

const MASK_SLOTS = {
  dog: [0, -0.42, 1.18], cat: [0, -0.32, 0.98], human: [0, -0.22, 0.54],
  pig: [0, -0.14, 0.66], skeleton: [0, -0.24, 0.36], snowman: [0, -0.18, 0.46],
  rabbit: [0, -0.38, 0.7], cow: [0, -0.38, 0.78], panda: [0, -0.27, 0.68],
}

const MOUTH_SLOTS = {
  dog: { pos: [0, -0.55, 1.16], scale: 1 },
  cat: { pos: [0, -0.31, 0.99], scale: 0.85 },
  human: { pos: [0, -0.3, 0.54], scale: 0.7 },
  pig: { pos: [0, -0.34, 0.52], scale: 0.7 },
  skeleton: { pos: [0, -0.34, 0.31], scale: 0.7 },
  snowman: { pos: [0, -0.2, 0.42], scale: 0.75 },
  rabbit: { pos: [0, -0.34, 0.72], scale: 0.78 },
  cow: { pos: [0, -0.4, 0.82], scale: 0.8 },
  panda: { pos: [0, -0.3, 0.7], scale: 0.72 },
}

const DEFAULT_HAT = {
  dog: 'fedora', cat: 'none', human: 'cap', pig: 'none', skeleton: 'none', snowman: 'winter',
  rabbit: 'none', cow: 'none', panda: 'none',
}
const DEFAULT_ITEM = {
  dog: 'candyCane', cat: 'none', human: 'phone', pig: 'flower', skeleton: 'bone', snowman: 'none',
  rabbit: 'carrot', cow: 'none', panda: 'none',
}

export const MASCOT_3D_PART_SOURCES = {
  head: ['dog', 'cat', 'human', 'pig', 'skeleton', 'snowman', 'rabbit', 'cow', 'panda'],
  hair: ['human'],
  body: ['dog', 'human', 'pig', 'skeleton', 'snowman', 'rabbit', 'cow', 'panda'],
  brows: ['dog', 'human'],
  ears: ['dog', 'cat', 'human', 'pig', 'rabbit', 'cow', 'panda'],
  eyes: ['dog', 'cat', 'human', 'pig', 'skeleton', 'snowman', 'rabbit', 'cow', 'panda'],
  pupils: ['dog', 'cat', 'human', 'pig', 'skeleton', 'snowman', 'rabbit', 'cow', 'panda'],
  nose: ['dog', 'cat', 'human', 'pig', 'skeleton', 'snowman', 'rabbit', 'cow', 'panda'],
  leftArm: ['dog', 'cat', 'human', 'pig', 'skeleton', 'snowman', 'rabbit', 'cow', 'panda'],
  rightArm: ['dog', 'cat', 'human', 'pig', 'skeleton', 'snowman', 'rabbit', 'cow', 'panda'],
  leftLeg: ['dog', 'cat', 'human', 'pig', 'skeleton', 'rabbit', 'cow', 'panda'],
  rightLeg: ['dog', 'cat', 'human', 'pig', 'skeleton', 'rabbit', 'cow', 'panda'],
  middleLeg: ['snowman'],
  tail: ['cat', 'pig', 'rabbit', 'cow', 'panda'],
}

const HEAD_PART_IDS = new Set(['head', 'hair', 'brows', 'ears', 'eyes', 'pupils', 'nose', 'mouth'])

const PEEK_MODES = ['left', 'right', 'bottom']
const isPeekMode = (peek) => PEEK_MODES.includes(peek)
const isBottomPeek = (peek) => typeof peek === 'string' && peek.startsWith('bottom')

function makeGradientMap() {
  const data = new Uint8Array([90, 160, 220, 255])
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RedFormat)
  tex.minFilter = THREE.NearestFilter
  tex.magFilter = THREE.NearestFilter
  tex.generateMipmaps = false
  tex.needsUpdate = true
  return tex
}

export function mountMascot3D(root, options = {}) {
  if (!root) throw new Error('mountMascot3D: нужен DOM-элемент')

  const opts = {
    character: 'dog',
    hat: null,
    item: null,
    itemLeft: 'none',
    mask: null,
    earAccessory: 'none',
    noseAccessory: 'none',
    eyeAccessory: 'none',
    legAccessory: 'none',
    extraScale: null,
    parts: {},
    shape: {},
    hatTransform: null,
    itemTransform: null,
    maskTransform: null,
    size: 320,
    peek: 'off',
    peekBase: 30,
    peekOut: 4,
    peekBody: true,
    edgeOffset: 0,
    look: 'page',
    blink: true,
    maxYaw: 0.3,
    maxPitch: 0.2,
    colors: null,
    reducedMotion: 'auto',
    ...options,
  }
  if (typeof opts.peek === 'string' && opts.peek.startsWith('bottom')) opts.peek = 'bottom'
  if (!opts.hat) opts.hat = DEFAULT_HAT[opts.character] || 'none'
  if (!opts.item) opts.item = DEFAULT_ITEM[opts.character] || 'none'
  if (!opts.mask) opts.mask = 'none'

  const effectiveParts = () => ({
    ...(PART_DEFAULTS[opts.character] || {}),
    ...(opts.parts || {}),
  })

  ensureStyles()

  const gradientMap = makeGradientMap()
  const outlineMat = new THREE.MeshBasicMaterial({ color: 0x2a1b10, side: THREE.BackSide })

  const mat = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap, ...extra })
  const materials = {
    fur: mat(0xc8813f), furLight: mat(0xe2a86b), furDark: mat(0x9a5f2c), pink: mat(0xf7a6c9),
    nose: new THREE.MeshStandardMaterial({ color: 0x2f2b29, roughness: 0.35, metalness: 0.05 }),
    hat: mat(0x6b6b3a), hatDark: mat(0x56582e), band: mat(0x3f3722),
    coat: mat(0x6b6b3a), coatDark: mat(0x53552c), shirt: mat(0xf5efe2), tie: mat(0xf4623a),
    accent: mat(0x1f6f68),
    brass: new THREE.MeshStandardMaterial({ color: 0xb78b3f, roughness: 0.35, metalness: 0.55 }),
    eye: new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.25 }),
    pupil: new THREE.MeshStandardMaterial({ color: 0x241a12, roughness: 0.2 }),
    glint: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    lens: new THREE.MeshBasicMaterial({ color: 0xcdeff5, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
    glare: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }),
    mask: mat(0xeaf4ff), maskLine: mat(0x9fb6cc),
  }

  let customColors = { ...(opts.colors || {}) }
  let shape = { ...SHAPE_BASE }

  function applyPalette() {
    const palette = { ...(PALETTES[opts.character] || PALETTES.dog), ...customColors }
    for (const [key, value] of Object.entries(palette)) {
      if (key === 'outline') { outlineMat.color.set(value); continue }
      if (materials[key]?.color) materials[key].color.set(value)
    }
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
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z)

  function limb(from, to, radius, material, outline = 1.035) {
    const a = v3(...from)
    const b = v3(...to)
    const dir = b.clone().sub(a)
    const len = Math.max(0.05, dir.length())
    const m = mesh(new THREE.CapsuleGeometry(Math.max(0.02, radius), Math.max(0.05, len - radius * 2), 6, 20), material,
      a.clone().add(b).multiplyScalar(0.5).toArray(), [1, 1, 1], outline)
    m.quaternion.setFromUnitVectors(v3(0, 1, 0), dir.clone().normalize())
    return m
  }

  function rotateAroundZ(p, origin, angle) {
    const vx = p.x - origin.x
    const vy = p.y - origin.y
    const c = Math.cos(angle)
    const sn = Math.sin(angle)
    return v3(origin.x + vx * c - vy * sn, origin.y + vx * sn + vy * c, p.z)
  }

  function makeEyes({ y, z, gap, angle = 0.32, white = 0.29, pupil = 0.11, flat = 0.48 }) {
    const eyes = []
    const pupils = []
    for (const side of [-1, 1]) {
      const a = angle * side
      const e = new THREE.Group()
      e.position.set(Math.sin(a) * gap, y, Math.cos(a) * z)
      e.rotation.y = a
      e.add(mesh(sphere(white, 24), materials.eye, [0, 0, 0], [0.95, 1, flat]))
      const p = mesh(sphere(pupil, 20), materials.pupil, [0, 0, 0.1], [1, 1, 0.55])
      p.add(mesh(sphere(pupil * 0.3, 12), materials.glint, [-pupil * 0.3, pupil * 0.4, 0.05]))
      p.add(mesh(sphere(pupil * 0.14, 10), materials.glint, [pupil * 0.35, -pupil * 0.4, 0.05]))
      e.add(p)
      eyes.push(e)
      pupils.push(p)
    }
    return { eyes, pupils }
  }

  function addMouth(parent, y, z, r = 0.16, arc = 0.85, material = materials.nose) {
    const m = mesh(new THREE.TorusGeometry(r, 0.026, 8, 24, Math.PI * arc), material, [0, y, z])
    m.rotation.z = Math.PI + (1 - arc) * Math.PI * 0.5
    parent.add(m)
    return m
  }

  function hatSlotAt(parent, y, tilt = 0, tiltZ = 0) {
    const slot = new THREE.Group()
    slot.position.set(0, y, 0)
    slot.rotation.x = tilt
    slot.rotation.z = tiltZ
    parent.add(slot)
    return slot
  }

  function itemSlotAt(parent, pos, rotZ = -0.45) {
    const slot = new THREE.Group()
    slot.position.set(...pos)
    slot.rotation.z = rotZ
    parent.add(slot)
    return slot
  }

  // ── сцена ────────────────────────────────────────────────────────────
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  camera.position.set(0, 2.05, 6.9)
  camera.lookAt(0, 1.86, 0)

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch (e) {
    root.classList.add('m3d--failed')
    options.onError?.(e)
    return { element: root, destroy() {} }
  }
  renderer.setClearAlpha(0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.domElement.className = 'm3d-canvas'
  root.appendChild(renderer.domElement)

  const bubble = document.createElement('div')
  bubble.className = 'm3d-bubble'
  root.appendChild(bubble)

  scene.add(new THREE.HemisphereLight(0xfff3e2, 0x352a22, 1.15))
  const key = new THREE.DirectionalLight(0xfff1d8, 2.1)
  key.position.set(3.2, 5.2, 4.2)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x9fd0ff, 1.1)
  rim.position.set(-4, 2.4, -3.2)
  scene.add(rim)

  function makeBottomHands(headBox) {
    const g = new THREE.Group()
    const halfW = Math.max(0.42, (headBox.max.x - headBox.min.x) / 2)
    const handZ = headBox.max.z + 0.16
    // не даём лапам и предметам выйти за левый/правый край канваса:
    // учитываем сужение видимой области на переднем плане (item выносится вперёд)
    const halfView = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) *
      Math.max(1, camera.position.z - handZ) * (camera.aspect || 1)
    const handX = Math.min(halfW * 0.92, Math.max(0.35, halfView - 0.58))
    // и ставим лапы на нижний край экрана именно для их глубины,
    // чтобы они не висели в воздухе у мелких персонажей
    const camDir = camera.getWorldDirection(new THREE.Vector3())
    const rayT = (handZ - camera.position.z) / camDir.z
    const centerY = camera.position.y + camDir.y * rayT
    const halfHeight = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.abs(rayT)
    const bottomY = centerY - halfHeight
    const handY = Math.max(0.3, bottomY + 0.2)
    g.add(mesh(sphere(0.2, 20), materials.fur, [-handX, handY, handZ], [1, 0.9, 1], 1.03))
    g.add(mesh(sphere(0.22, 20), materials.fur, [handX, handY, handZ], [1, 0.9, 1], 1.03))
    const itemScale = (ITEM_DEFAULTS[opts.character]?.scale ?? 1) * 0.85
    const itemG = buildAccessory(MASCOT_3D_ITEMS, opts.item, { materials, mesh, sphere, outlineMat })
    itemG.position.set(handX, handY + 0.02, handZ + 0.03)
    itemG.rotation.z = -0.45
    itemG.scale.setScalar(itemScale)
    g.add(itemG)
    if (opts.itemLeft && opts.itemLeft !== 'none') {
      const leftItem = buildAccessory(MASCOT_3D_ITEMS, opts.itemLeft, { materials, mesh, sphere, outlineMat })
      leftItem.position.set(-handX, handY + 0.02, handZ + 0.03)
      leftItem.rotation.z = 0.45
      leftItem.scale.setScalar(itemScale)
      g.add(leftItem)
    }
    return g
  }

  // ── персонажи ────────────────────────────────────────────────────────
  function buildDog() {
    const group = new THREE.Group()
    const head = new THREE.Group()
    const body = new THREE.Group()

    const torso = new THREE.Group()
    body.add(torso)
    torso.add(mesh(new THREE.CapsuleGeometry(0.62, 0.5, 8, 32), materials.coat, [0, 0.98, 0], [1.04, 1, 0.86], 1.035))
    const shirtShape = new THREE.Shape()
    shirtShape.moveTo(-0.24, 0.3); shirtShape.lineTo(0.24, 0.3); shirtShape.lineTo(0, -0.14); shirtShape.closePath()
    torso.add(mesh(new THREE.ShapeGeometry(shirtShape), materials.shirt, [0, 1.26, 0.47]))
    torso.add(mesh(new THREE.BoxGeometry(0.11, 0.46, 0.06), materials.tie, [0, 1.12, 0.52]))
    torso.add(mesh(new THREE.BoxGeometry(0.14, 0.09, 0.075), materials.tie, [0, 1.38, 0.53]))
    for (const side of [-1, 1]) {
      const lapel = mesh(new THREE.BoxGeometry(0.36, 0.52, 0.11), materials.coatDark, [side * 0.25, 1.29, 0.45])
      lapel.rotation.z = side * 0.34; lapel.rotation.y = side * -0.2
      torso.add(lapel)
      const collar = mesh(new THREE.BoxGeometry(0.26, 0.3, 0.12), materials.coatDark, [side * 0.33, 1.5, 0.3])
      collar.rotation.z = side * 0.55; collar.rotation.y = side * -0.35
      torso.add(collar)
    }
    torso.add(mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.03, 24), materials.accent, [-0.33, 1.2, 0.55]).rotateX(Math.PI / 2))
    torso.add(mesh(new THREE.TorusGeometry(0.085, 0.018, 8, 24), materials.brass, [-0.33, 1.2, 0.565]))

    const legSpread = shape.legSpread * 0.3
    const legL = new THREE.Group()
    const legR = new THREE.Group()
    for (const [side, legGroup] of [[-1, legL], [1, legR]]) {
      legGroup.add(mesh(new THREE.CapsuleGeometry(0.17, 0.16 * shape.legLength, 6, 20), materials.furDark, [side * (0.28 + legSpread), 0.2, 0.06], [1, 1, 1], 1.04))
      body.add(legGroup)
    }

    const spread = shape.armSpread * 0.5
    const shoulderL = v3(-0.64 - spread, 1.42, 0.02)
    const shoulderR = v3(0.64 + spread, 1.42, 0.1)
    let handL = v3(-0.96 - spread, 0.84, 0.22).lerp(shoulderL, 1 - shape.armLength)
    let handR = v3(0.86 + spread, 1.18, 0.6).lerp(shoulderR, 1 - shape.armLength)
    handL = rotateAroundZ(handL, shoulderL, -shape.armAngle)
    handR = rotateAroundZ(handR, shoulderR, shape.armAngle)
    const armL = new THREE.Group()
    const armR = new THREE.Group()
    armL.add(limb(shoulderL.toArray(), handL.toArray(), 0.15 * shape.armThickness, materials.coat))
    armR.add(limb(shoulderR.toArray(), handR.toArray(), 0.15 * shape.armThickness, materials.coat))
    armL.add(mesh(sphere(0.18, 24), materials.fur, handL.toArray(), [1, 0.95, 1], 1.03))
    armR.add(mesh(sphere(0.19, 24), materials.fur, handR.toArray(), [1, 0.95, 1.03], 1.03))
    body.add(armL, armR)

    head.position.set(0, 2.24, 0)
    const headSkin = new THREE.Group()
    head.add(headSkin)
    headSkin.add(mesh(sphere(0.95, 40), materials.fur, [0, 0, 0], [1, 0.94, 0.9], 1.03))
    headSkin.add(mesh(sphere(0.52, 32), materials.furLight, [0, -0.38, 0.56], [1.16, 0.76, 1.2], 1.03))
    const nose = mesh(sphere(0.21, 24), materials.nose, [0, -0.2, 1.12], [1.3, 0.95, 0.82], 1.05)
    head.add(nose)
    const mouth = addMouth(head, -0.55, 1.14)

    const eyes = []
    const pupils = []
    const ears = []
    const brows = []
    for (const side of [-1, 1]) {
      const a = 0.36 * side
      const eye = new THREE.Group()
      eye.position.set(Math.sin(a) * 0.82, 0.3, Math.cos(a) * 0.77)
      eye.rotation.y = a
      eye.add(mesh(sphere(0.29, 24), materials.eye, [0, 0, 0], [0.95, 1, 0.48]))
      const p = mesh(sphere(0.115, 20), materials.pupil, [0, 0, 0.1], [1, 1, 0.55])
      p.add(mesh(sphere(0.035, 12), materials.glint, [-0.038, 0.05, 0.06]))
      eye.add(p)
      head.add(eye)
      eyes.push(eye); pupils.push(p)

      const brow = mesh(new THREE.CapsuleGeometry(0.06, 0.28, 4, 12), materials.band,
        [Math.sin(a) * 0.95, 0.56, Math.cos(a) * 0.93])
      brow.rotation.z = Math.PI / 2 + side * 0.3
      brow.rotation.y = a
      head.add(brow)
      brows.push({ mesh: brow, side, baseTilt: 0.3 })

      const ear = new THREE.Group()
      ear.position.set(side * 0.88, 0.12, -0.06)
      ear.rotation.z = side * 0.42
      ear.add(mesh(sphere(0.34, 24), materials.furDark, [0, -0.26, 0], [0.45, 1.25, 0.42], 1.03))
      head.add(ear)
      ears.push(ear)
    }

    group.add(body)
    group.add(head)
    return {
      group, head, headY: 2.24, body, torso, eyes, pupils, ears, brows, tail: null,
      parts: {
        head: headSkin, hair: null, body: torso, brows, ears, eyes, pupils, nose, mouth,
        leftArm: armL, rightArm: armR, leftLeg: legL, rightLeg: legR, middleLeg: null, tail: null,
      },
      hatSlot: hatSlotAt(head, 0.7, -0.06, 0.05),
      itemSlot: itemSlotAt(body, [handR.x, handR.y, handR.z], -0.5),
      itemLeftSlot: itemSlotAt(body, [handL.x, handL.y, handL.z], 0.5),
    }
  }

  function buildCat() {
    const group = new THREE.Group()
    group.scale.setScalar(1.18)
    const head = new THREE.Group()
    head.position.set(0, 1.52, 0)
    const headSkin = new THREE.Group()
    head.add(headSkin)
    const eyes = []
    const pupils = []
    const ears = []

    headSkin.add(mesh(sphere(0.98, 40), materials.fur, [0, 0, 0], [1, 0.97, 0.94], 1.03))
    headSkin.add(mesh(sphere(0.36, 28), materials.furLight, [0, -0.36, 0.8], [1.15, 0.65, 0.4]))
    const nose = mesh(new THREE.ConeGeometry(0.06, 0.085, 3), materials.pink, [0, -0.22, 1.0], [1.1, 1, 0.6], 1.1)
    nose.rotation.x = Math.PI
    head.add(nose)
    const mouth = new THREE.Group()
    head.add(mouth)
    for (const side of [-1, 1]) {
      const arc = mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 18, Math.PI * 0.9), materials.nose, [side * 0.055, -0.3, 0.98])
      arc.rotation.z = Math.PI + 0.05 * Math.PI
      mouth.add(arc)
    }
    // три длинных тонких уса с каждой стороны
    for (const side of [-1, 1]) {
      for (const [ey, ez, ex] of [[-0.34, 0.86, 0.98], [-0.27, 0.84, 1.04], [-0.18, 0.82, 0.96]]) {
        head.add(limb([side * 0.22, ey, 0.92], [side * ex, ey - 0.035, 0.82], 0.007, materials.nose, 0))
      }
    }

    for (const side of [-1, 1]) {
      const a = 0.36 * side
      const eye = new THREE.Group()
      eye.position.set(Math.sin(a) * 0.85, 0.12, Math.cos(a) * 0.8)
      eye.rotation.y = a
      eye.add(mesh(sphere(0.3, 28), materials.eye, [0, 0, 0], [0.92, 1, 0.46]))
      const p = mesh(sphere(0.115, 20), materials.pupil, [0, 0, 0.1], [1, 1, 0.55])
      p.add(mesh(sphere(0.045, 12), materials.glint, [-0.04, 0.055, 0.055]))
      p.add(mesh(sphere(0.02, 10), materials.glint, [0.045, -0.05, 0.055]))
      eye.add(p)
      head.add(eye)
      eyes.push(eye); pupils.push(p)

      const ear = new THREE.Group()
      ear.position.set(side * 0.55, 0.84, -0.02)
      ear.rotation.z = side * 0.4
      ear.add(mesh(sphere(0.36, 24), materials.fur, [0, 0, 0], [0.85, 1.1, 0.5], 1.03))
      ear.add(mesh(sphere(0.28, 20), materials.pink, [0, 0.02, 0.12], [0.62, 0.95, 0.22]))
      head.add(ear)
      ears.push(ear)

      headSkin.add(mesh(sphere(0.17, 16), materials.pink, [side * 0.62, -0.3, 0.7], [1.15, 0.55, 0.22]))
    }

    // лапки и ручки
    const legSpread = shape.legSpread * 0.22
    const legL = new THREE.Group()
    const legR = new THREE.Group()
    for (const [side, legGroup] of [[-1, legL], [1, legR]]) {
      const x = side * (0.34 + legSpread)
      legGroup.add(mesh(new THREE.CapsuleGeometry(0.16, 0.24 * shape.legLength, 6, 18), materials.furDark, [x, 0.3, 0.12], [1, 0.9, 1], 1.04))
      group.add(legGroup)
    }
    const spread = shape.armSpread * 0.4
    const shoulderL = v3(-0.62 - spread, 1.12, 0.32)
    const shoulderR = v3(0.62 + spread, 1.12, 0.32)
    let handL = v3(-0.66 - spread, 0.78, 0.62).lerp(shoulderL, 1 - shape.armLength)
    let handR = v3(0.66 + spread, 0.78, 0.62).lerp(shoulderR, 1 - shape.armLength)
    handL = rotateAroundZ(handL, shoulderL, -shape.armAngle)
    handR = rotateAroundZ(handR, shoulderR, shape.armAngle)
    const armL = new THREE.Group()
    const armR = new THREE.Group()
    armL.add(limb(shoulderL.toArray(), handL.toArray(), 0.12 * shape.armThickness, materials.fur))
    armR.add(limb(shoulderR.toArray(), handR.toArray(), 0.12 * shape.armThickness, materials.fur))
    armL.add(mesh(sphere(0.15, 18), materials.fur, handL.toArray(), [1, 0.9, 1], 1.03))
    armR.add(mesh(sphere(0.15, 18), materials.fur, handR.toArray(), [1, 0.9, 1], 1.03))
    group.add(armL, armR)

    const tail = new THREE.Group()
    tail.position.set(0, 0.6, -0.62)
    const curve = new THREE.CatmullRomCurve3([v3(0, 0, 0), v3(0.12, 0.28, -0.24), v3(0.34, 0.56, -0.28), v3(0.52, 0.82, -0.14)])
    tail.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.095, 8, false), materials.furDark))
    tail.add(mesh(sphere(0.1, 14), materials.furDark, [0.52, 0.82, -0.14]))
    group.add(tail)
    group.add(head)

    return {
      group, head, headY: 1.52, body: null, torso: null, eyes, pupils, ears, brows: [], tail,
      parts: {
        head: headSkin, hair: null, body: null, brows: [], ears, eyes, pupils, nose, mouth,
        leftArm: armL, rightArm: armR, leftLeg: legL, rightLeg: legR, middleLeg: null, tail,
      },
      hatSlot: hatSlotAt(head, 0.92, 0, 0.06),
      itemSlot: itemSlotAt(group, [handR.x, handR.y, handR.z], -0.4),
      itemLeftSlot: itemSlotAt(group, [handL.x, handL.y, handL.z], 0.4),
    }
  }

  function buildHuman() {
    const group = new THREE.Group()
    const body = new THREE.Group()
    const head = new THREE.Group()

    const torso = new THREE.Group()
    body.add(torso)
    torso.add(mesh(new THREE.CapsuleGeometry(0.58, 0.5, 8, 32), materials.coat, [0, 0.98, 0], [1.02, 1, 0.86], 1.035))
    torso.add(mesh(new THREE.BoxGeometry(0.1, 0.4, 0.06), materials.tie, [0, 1.2, 0.5]))
    torso.add(mesh(new THREE.BoxGeometry(0.13, 0.09, 0.07), materials.tie, [0, 1.42, 0.51]))
    for (const side of [-1, 1]) {
      const lapel = mesh(new THREE.BoxGeometry(0.32, 0.46, 0.1), materials.coatDark, [side * 0.24, 1.28, 0.44])
      lapel.rotation.z = side * 0.3
      torso.add(lapel)
    }
    const legSpread = shape.legSpread * 0.3
    const legL = new THREE.Group()
    const legR = new THREE.Group()
    for (const [side, legGroup] of [[-1, legL], [1, legR]]) {
      legGroup.add(mesh(new THREE.CapsuleGeometry(0.16, 0.16 * shape.legLength, 6, 20), materials.coatDark, [side * (0.26 + legSpread), 0.2, 0.05], [1, 1, 1], 1.04))
      body.add(legGroup)
    }
    const spread = shape.armSpread * 0.5
    const shoulderL = v3(-0.58 - spread, 1.4, 0.05)
    const shoulderR = v3(0.58 + spread, 1.4, 0.05)
    let handL = v3(-0.92 - spread, 0.86, 0.2).lerp(shoulderL, 1 - shape.armLength)
    let handR = v3(0.92 + spread, 0.86, 0.2).lerp(shoulderR, 1 - shape.armLength)
    handL = rotateAroundZ(handL, shoulderL, -shape.armAngle)
    handR = rotateAroundZ(handR, shoulderR, shape.armAngle)
    const armL = new THREE.Group()
    const armR = new THREE.Group()
    armL.add(limb(shoulderL.toArray(), handL.toArray(), 0.14 * shape.armThickness, materials.coat))
    armR.add(limb(shoulderR.toArray(), handR.toArray(), 0.14 * shape.armThickness, materials.coat))
    armL.add(mesh(sphere(0.16, 20), materials.fur, handL.toArray(), [1, 0.95, 1], 1.03))
    armR.add(mesh(sphere(0.16, 20), materials.fur, handR.toArray(), [1, 0.95, 1], 1.03))
    body.add(armL, armR)

    head.position.set(0, 2.15, 0)
    const headSkin = new THREE.Group()
    head.add(headSkin)
    headSkin.add(mesh(sphere(0.55, 32), materials.fur, [0, 0, 0], [1, 1.05, 0.95], 1.03))
    const hair = mesh(new THREE.SphereGeometry(0.57, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.44), materials.furDark, [0, 0.09, -0.05], [1.02, 0.92, 1.02], 1.02)
    head.add(hair)
    const ears = []
    for (const side of [-1, 1]) {
      const ear = mesh(sphere(0.1, 14), materials.fur, [side * 0.55, 0, 0], [0.6, 1, 1], 1.04)
      head.add(ear)
      ears.push(ear)
    }
    const eyes = makeEyes({ y: 0.02, z: 0.52, gap: 0.21, angle: 0.3, white: 0.17, pupil: 0.072, flat: 0.58 })
    for (const e of eyes.eyes) head.add(e)
    const nose = mesh(new THREE.ConeGeometry(0.06, 0.13, 4), materials.nose, [0, -0.14, 0.55], [1, 1, 0.8], 1.06)
    nose.rotation.x = Math.PI / 2
    head.add(nose)
    const mouth = addMouth(head, -0.3, 0.52, 0.1, 0.7, materials.nose)
    const browL = mesh(new THREE.CapsuleGeometry(0.02, 0.16, 4, 10), materials.furDark, [-0.2, 0.24, 0.47])
    browL.rotation.z = Math.PI / 2 - 0.1
    head.add(browL)
    const browR = browL.clone()
    browR.position.x = 0.2
    browR.rotation.z = Math.PI / 2 + 0.1
    head.add(browR)
    const brows = [
      { mesh: browL, side: -1, baseTilt: 0.1 },
      { mesh: browR, side: 1, baseTilt: 0.1 },
    ]

    group.add(body)
    group.add(head)
    return {
      group, head, headY: 2.15, body, torso, eyes: eyes.eyes, pupils: eyes.pupils, ears, brows, tail: null,
      parts: {
        head: headSkin, hair, body: torso, brows, ears, eyes: eyes.eyes, pupils: eyes.pupils, nose, mouth,
        leftArm: armL, rightArm: armR, leftLeg: legL, rightLeg: legR, middleLeg: null, tail: null,
      },
      hatSlot: hatSlotAt(head, 0.5, 0, 0.03),
      itemSlot: itemSlotAt(body, [handR.x, handR.y, handR.z], -0.45),
      itemLeftSlot: itemSlotAt(body, [handL.x, handL.y, handL.z], 0.45),
    }
  }

  function buildPig() {
    const group = new THREE.Group()
    const body = new THREE.Group()
    const head = new THREE.Group()

    const torso = new THREE.Group()
    body.add(torso)
    torso.add(mesh(sphere(0.7, 32), materials.fur, [0, 1.0, 0], [1, 0.92, 0.9], 1.03))
    const spread = shape.armSpread * 0.45
    const shoulderL = v3(-0.55 - spread, 1.15, 0.15)
    const shoulderR = v3(0.55 + spread, 1.15, 0.15)
    let handL = v3(-0.85 - spread, 0.8, 0.3).lerp(shoulderL, 1 - shape.armLength)
    let handR = v3(0.85 + spread, 0.8, 0.3).lerp(shoulderR, 1 - shape.armLength)
    handL = rotateAroundZ(handL, shoulderL, -shape.armAngle)
    handR = rotateAroundZ(handR, shoulderR, shape.armAngle)
    const armL = new THREE.Group()
    const armR = new THREE.Group()
    armL.add(limb(shoulderL.toArray(), handL.toArray(), 0.13 * shape.armThickness, materials.fur))
    armR.add(limb(shoulderR.toArray(), handR.toArray(), 0.13 * shape.armThickness, materials.fur))
    armL.add(mesh(sphere(0.16, 18), materials.fur, handL.toArray(), [1, 0.95, 1], 1.03))
    armR.add(mesh(sphere(0.16, 18), materials.fur, handR.toArray(), [1, 0.95, 1], 1.03))
    body.add(armL, armR)

    const legSpread = shape.legSpread * 0.28
    const legL = new THREE.Group()
    const legR = new THREE.Group()
    for (const [side, legGroup] of [[-1, legL], [1, legR]]) {
      legGroup.add(mesh(new THREE.CapsuleGeometry(0.17, 0.14 * shape.legLength, 6, 18), materials.furDark, [side * (0.3 + legSpread), 0.24, 0.05], [1, 1, 1], 1.04))
      body.add(legGroup)
    }
    const tail = new THREE.Group()
    tail.position.set(0, 0.75, -0.62)
    const curl = mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 20, Math.PI * 1.5), materials.pink, [0, 0, 0])
    curl.rotation.y = Math.PI / 2
    tail.add(curl)
    body.add(tail)

    head.position.set(0, 1.95, 0)
    const headSkin = new THREE.Group()
    head.add(headSkin)
    headSkin.add(mesh(sphere(0.6, 32), materials.fur, [0, 0, 0], [1, 0.98, 0.95], 1.03))
    // пятачок
    const nose = new THREE.Group()
    head.add(nose)
    nose.add(mesh(sphere(0.22, 24), materials.furLight, [0, -0.12, 0.55], [1.35, 0.9, 0.7], 1.035))
    for (const side of [-1, 1]) {
      nose.add(mesh(sphere(0.045, 12), materials.nose, [side * 0.08, -0.12, 0.7], [1, 1.2, 0.6]))
    }
    const eyes = makeEyes({ y: 0.12, z: 0.52, gap: 0.24, angle: 0.32, white: 0.17, pupil: 0.075, flat: 0.55 })
    for (const e of eyes.eyes) head.add(e)
    const mouth = addMouth(head, -0.34, 0.5, 0.1, 0.8, materials.nose)
    const ears = []
    for (const side of [-1, 1]) {
      const ear = new THREE.Group()
      ear.position.set(side * 0.4, 0.42, 0.02)
      ear.rotation.z = side * -0.45
      ear.add(mesh(new THREE.ConeGeometry(0.17, 0.26, 4), materials.fur, [0, 0, 0], [1, 1, 0.7], 1.04))
      head.add(ear)
      ears.push(ear)
    }

    group.add(body)
    group.add(head)
    return {
      group, head, headY: 1.95, body, torso, eyes: eyes.eyes, pupils: eyes.pupils, ears, brows: [], tail,
      parts: {
        head: headSkin, hair: null, body: torso, brows: [], ears, eyes: eyes.eyes, pupils: eyes.pupils, nose, mouth,
        leftArm: armL, rightArm: armR, leftLeg: legL, rightLeg: legR, middleLeg: null, tail,
      },
      hatSlot: hatSlotAt(head, 0.58, 0, 0.04),
      itemSlot: itemSlotAt(body, [handR.x, handR.y, handR.z], -0.45),
      itemLeftSlot: itemSlotAt(body, [handL.x, handL.y, handL.z], 0.45),
    }
  }

  function buildSkeleton() {
    const group = new THREE.Group()
    const body = new THREE.Group()
    const head = new THREE.Group()

    const torso = new THREE.Group()
    body.add(torso)
    torso.add(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.75, 10), materials.fur, [0, 1.3, 0], [1, 1, 1], 1.05))
    for (let i = 0; i < 4; i++) {
      const rib = mesh(new THREE.TorusGeometry(0.34 - i * 0.02, 0.035, 8, 26, Math.PI * 1.55), materials.fur,
        [0, 1.12 + i * 0.13, 0], [1, 1, 0.85])
      rib.rotation.x = Math.PI / 2
      rib.rotation.z = Math.PI * 0.22
      torso.add(rib)
    }
    torso.add(mesh(sphere(0.3, 20), materials.fur, [0, 0.78, 0], [1.15, 0.55, 0.8], 1.04))

    const spread = shape.armSpread * 0.4
    const shoulderL = v3(-0.3 - spread, 1.43, 0)
    const shoulderR = v3(0.3 + spread, 1.43, 0)
    let handL = v3(-0.82 - spread, 0.95, 0.2).lerp(shoulderL, 1 - shape.armLength)
    let handR = v3(0.82 + spread, 0.95, 0.2).lerp(shoulderR, 1 - shape.armLength)
    handL = rotateAroundZ(handL, shoulderL, -shape.armAngle)
    handR = rotateAroundZ(handR, shoulderR, shape.armAngle)
    const armL = new THREE.Group()
    const armR = new THREE.Group()
    armL.add(limb(shoulderL.toArray(), handL.toArray(), 0.06 * shape.armThickness, materials.fur))
    armR.add(limb(shoulderR.toArray(), handR.toArray(), 0.06 * shape.armThickness, materials.fur))
    for (const p of [handL, shoulderL]) armL.add(mesh(sphere(0.085, 14), materials.fur, p.toArray(), [1, 1, 1], 1.05))
    for (const p of [handR, shoulderR]) armR.add(mesh(sphere(0.085, 14), materials.fur, p.toArray(), [1, 1, 1], 1.05))
    body.add(armL, armR)

    const legSpread = shape.legSpread * 0.24
    const legL = new THREE.Group()
    const legR = new THREE.Group()
    for (const [side, legGroup] of [[-1, legL], [1, legR]]) {
      const hip = v3(side * (0.2 + legSpread), 0.72, 0)
      const foot = v3(side * (0.24 + legSpread), 0.12, 0.05)
      const knee = hip.clone().lerp(foot, 0.55)
      legGroup.add(limb(hip.toArray(), knee.toArray(), 0.06 * shape.armThickness, materials.fur))
      legGroup.add(limb(knee.toArray(), foot.toArray(), 0.055 * shape.armThickness, materials.fur))
      legGroup.add(mesh(sphere(0.07, 12), materials.fur, knee.toArray()))
      legGroup.add(mesh(sphere(0.09, 14), materials.fur, foot.toArray(), [1.2, 0.7, 1.4], 1.05))
      body.add(legGroup)
    }

    head.position.set(0, 2.05, 0)
    const headSkin = new THREE.Group()
    head.add(headSkin)
    headSkin.add(mesh(sphere(0.5, 32), materials.fur, [0, 0, 0], [1, 1.05, 0.95], 1.03))
    headSkin.add(mesh(new THREE.BoxGeometry(0.42, 0.18, 0.32), materials.fur, [0, -0.3, 0.12], [1, 1, 1], 1.03))
    const eyes = []
    for (const side of [-1, 1]) {
      const eye = new THREE.Group()
      eye.position.set(side * 0.18, 0.02, 0.4)
      eye.add(mesh(sphere(0.12, 16), materials.pupil, [0, 0, 0], [1, 1.15, 0.7]))
      head.add(eye)
      eyes.push(eye)
    }
    const nasal = mesh(new THREE.ConeGeometry(0.06, 0.12, 3), materials.pupil, [0, -0.12, 0.45], [1, 1, 0.6])
    nasal.rotation.x = Math.PI
    head.add(nasal)
    const mouth = new THREE.Group()
    head.add(mouth)
    for (let i = -1; i <= 1; i++) {
      mouth.add(mesh(new THREE.BoxGeometry(0.07, 0.08, 0.04), materials.furLight, [i * 0.09, -0.34, 0.29]))
    }

    group.add(body)
    group.add(head)
    return {
      group, head, headY: 2.05, body, torso, eyes, pupils: [], ears: [], brows: [], tail: null,
      parts: {
        head: headSkin, hair: null, body: torso, brows: [], ears: [], eyes, pupils: [], nose: nasal, mouth,
        leftArm: armL, rightArm: armR, leftLeg: legL, rightLeg: legR, middleLeg: null, tail: null,
      },
      hatSlot: hatSlotAt(head, 0.52, 0, 0.03),
      itemSlot: itemSlotAt(body, [handR.x, handR.y, handR.z], -0.45),
      itemLeftSlot: itemSlotAt(body, [handL.x, handL.y, handL.z], 0.45),
    }
  }

  function buildSnowman() {
    const group = new THREE.Group()
    const body = new THREE.Group()
    const head = new THREE.Group()

    // нижний шар — «третья нога»: ею управляет legLength
    const legScale = Math.max(0.4, shape.legLength)
    const lift = 1.8 * (legScale - 1)
    const middleLeg = mesh(sphere(0.9, 32), materials.fur, [0, 0.9 * legScale, 0], [1, 0.98 * legScale, 0.98], 1.025)
    body.add(middleLeg)

    const torso = new THREE.Group()
    body.add(torso)
    torso.add(mesh(sphere(0.65, 28), materials.fur, [0, 2.0 + lift, 0], [1, 0.98, 0.98], 1.025))
    for (let i = 0; i < 3; i++) {
      torso.add(mesh(sphere(0.055, 10), materials.pupil, [0, 1.75 + lift + i * 0.22, 0.62]))
    }
    const scarf = mesh(new THREE.TorusGeometry(0.5, 0.09, 10, 32), materials.accent, [0, 2.42 + lift, 0], [1, 1, 0.9])
    scarf.rotation.x = Math.PI / 2
    torso.add(scarf)
    const tailPiece = mesh(new THREE.BoxGeometry(0.16, 0.5, 0.1), materials.accent, [0.35, 2.2 + lift, 0.4])
    tailPiece.rotation.z = 0.3
    torso.add(tailPiece)

    const spread = shape.armSpread * 0.45
    let armL = null
    let armR = null
    let handL = v3(-1.15 - spread, 2.45 + lift, 0.05)
    let handR = v3(1.15 + spread, 2.45 + lift, 0.05)
    for (const [side, tipTarget] of [[-1, handL], [1, handR]]) {
      const base = v3(side * (0.5 + spread), 2.05 + lift, 0)
      const angle = side * shape.armAngle * 0.45
      const end = rotateAroundZ(base.clone().lerp(tipTarget, shape.armLength), base, angle)
      const branch1 = rotateAroundZ(base.clone().lerp(v3(side * (0.95 + spread), 2.4 + lift, 0.15), shape.armLength), base, angle)
      const branch2 = rotateAroundZ(base.clone().lerp(v3(side * (0.9 + spread), 2.15 + lift, 0.2), shape.armLength), base, angle)
      const armGroup = new THREE.Group()
      armGroup.add(mesh(sphere(0.07, 10), materials.furDark, base.toArray()))
      armGroup.add(limb(base.toArray(), end.toArray(), 0.035 * shape.armThickness, materials.furDark))
      armGroup.add(limb(base.toArray(), branch1.toArray(), 0.03 * shape.armThickness, materials.furDark))
      armGroup.add(limb(base.toArray(), branch2.toArray(), 0.03 * shape.armThickness, materials.furDark))
      armGroup.add(mesh(sphere(0.06, 10), materials.furDark, end.toArray()))
      body.add(armGroup)
      if (side === 1) { handR = end; armR = armGroup }
      else { handL = end; armL = armGroup }
    }

    head.position.set(0, 2.55 + lift, 0)
    const headSkin = new THREE.Group()
    head.add(headSkin)
    headSkin.add(mesh(sphere(0.45, 28), materials.fur, [0, 0, 0], [1, 1, 0.98], 1.03))
    const eyes = []
    for (const side of [-1, 1]) {
      const eye = new THREE.Group()
      eye.position.set(side * 0.15, 0.08, 0.4)
      eye.add(mesh(sphere(0.055, 10), materials.pupil, [0, 0, 0]))
      head.add(eye)
      eyes.push(eye)
    }
    const carrot = mesh(new THREE.ConeGeometry(0.07, 0.32, 12), materials.nose, [0, -0.02, 0.62], [1, 1, 1], 1.05)
    carrot.rotation.x = Math.PI / 2
    head.add(carrot)
    const mouth = new THREE.Group()
    head.add(mouth)
    for (let i = -2; i <= 2; i++) {
      mouth.add(mesh(sphere(0.035, 8), materials.pupil, [i * 0.08, -0.2 + Math.abs(i) * 0.015, 0.4]))
    }

    group.add(body)
    group.add(head)
    return {
      group, head, headY: 2.55 + lift, body, torso, eyes, pupils: [], ears: [], brows: [], tail: null,
      parts: {
        head: headSkin, hair: null, body: torso, brows: [], ears: [], eyes, pupils: [], nose: carrot, mouth,
        leftArm: armL, rightArm: armR, leftLeg: null, rightLeg: null, middleLeg, tail: null,
      },
      hatSlot: hatSlotAt(head, 0.44, 0, 0.03),
      itemSlot: itemSlotAt(body, [handR.x, handR.y, handR.z], -0.15),
      itemLeftSlot: itemSlotAt(body, [handL.x, handL.y, handL.z], 0.15),
    }
  }


  function buildRabbit() {
    const group = new THREE.Group()
    const body = new THREE.Group()
    const head = new THREE.Group()
    const torso = new THREE.Group()
    body.add(torso)
    torso.add(mesh(new THREE.CapsuleGeometry(0.46, 0.38, 8, 28), materials.fur, [0, 0.98, 0], [1, 1, 0.88], 1.03))
    torso.add(mesh(new THREE.BoxGeometry(0.2, 0.2, 0.06), materials.tie, [0, 1.18, 0.45], [1, 1, 1], 1.03))

    const spread = shape.armSpread * 0.45
    const shoulderL = v3(-0.5 - spread, 1.22, 0.08)
    const shoulderR = v3(0.5 + spread, 1.22, 0.08)
    let handL = v3(-0.82 - spread, 0.78, 0.25).lerp(shoulderL, 1 - shape.armLength)
    let handR = v3(0.82 + spread, 0.78, 0.25).lerp(shoulderR, 1 - shape.armLength)
    handL = rotateAroundZ(handL, shoulderL, -shape.armAngle)
    handR = rotateAroundZ(handR, shoulderR, shape.armAngle)
    const armL = new THREE.Group()
    const armR = new THREE.Group()
    armL.add(limb(shoulderL.toArray(), handL.toArray(), 0.12 * shape.armThickness, materials.fur))
    armR.add(limb(shoulderR.toArray(), handR.toArray(), 0.12 * shape.armThickness, materials.fur))
    armL.add(mesh(sphere(0.15, 18), materials.fur, handL.toArray(), [1, 0.95, 1], 1.03))
    armR.add(mesh(sphere(0.15, 18), materials.fur, handR.toArray(), [1, 0.95, 1], 1.03))
    body.add(armL, armR)

    const legSpread = shape.legSpread * 0.26
    const legL = new THREE.Group()
    const legR = new THREE.Group()
    for (const [side, legGroup] of [[-1, legL], [1, legR]]) {
      legGroup.add(mesh(new THREE.CapsuleGeometry(0.16, 0.16 * shape.legLength, 6, 20), materials.furDark, [side * (0.25 + legSpread), 0.22, 0.05], [1, 1, 1], 1.04))
      body.add(legGroup)
    }

    head.position.set(0, 2.0, 0)
    const headSkin = new THREE.Group()
    head.add(headSkin)
    headSkin.add(mesh(sphere(0.62, 36), materials.fur, [0, 0, 0], [1, 1, 0.96], 1.03))
    headSkin.add(mesh(sphere(0.28, 24), materials.furLight, [0, -0.3, 0.52], [1.16, 0.78, 0.95], 1.03))
    const nose = mesh(sphere(0.09, 16), materials.pink, [0, -0.22, 0.78], [1.2, 0.85, 0.8], 1.04)
    head.add(nose)

    const eyes = makeEyes({ y: 0.12, z: 0.52, gap: 0.2, angle: 0.3, white: 0.17, pupil: 0.075, flat: 0.55 })
    for (const e of eyes.eyes) head.add(e)
    const mouth = new THREE.Group()
    head.add(mouth)
    addMouth(mouth, -0.33, 0.67, 0.085, 0.8, materials.nose)
    for (const side of [-1, 1]) {
      mouth.add(mesh(new THREE.BoxGeometry(0.09, 0.19, 0.06), materials.shirt, [side * 0.055, -0.5, 0.66], [1, 1, 1], 1.03))
    }
    const brows = []

    const ears = []
    for (const side of [-1, 1]) {
      const ear = new THREE.Group()
      ear.position.set(side * 0.3, 0.42, 0)
      ear.rotation.z = side * 0.12
      ear.add(mesh(new THREE.CapsuleGeometry(0.16, 0.82, 6, 22), materials.fur, [0, 0.62, 0], [1, 1, 0.65], 1.03))
      ear.add(mesh(new THREE.CapsuleGeometry(0.09, 0.64, 6, 18), materials.pink, [0, 0.62, 0.1], [1, 1, 0.4]))
      head.add(ear)
      ears.push(ear)
    }

    const tail = new THREE.Group()
    tail.position.set(0, 0.7, -0.5)
    tail.add(mesh(sphere(0.16, 18), materials.furLight, [0, 0, 0], [1, 1, 0.85], 1.03))
    body.add(tail)

    group.add(body)
    group.add(head)
    return {
      group, head, headY: 2.0, body, torso, eyes: eyes.eyes, pupils: eyes.pupils, ears, brows, tail,
      parts: {
        head: headSkin, hair: null, body: torso, brows, ears, eyes: eyes.eyes, pupils: eyes.pupils, nose, mouth,
        leftArm: armL, rightArm: armR, leftLeg: legL, rightLeg: legR, middleLeg: null, tail,
      },
      hatSlot: hatSlotAt(head, 0.5, 0, 0.03),
      itemSlot: itemSlotAt(body, [handR.x, handR.y, handR.z], -0.45),
      itemLeftSlot: itemSlotAt(body, [handL.x, handL.y, handL.z], 0.45),
    }
  }

  function buildCow() {
    const group = new THREE.Group()
    const body = new THREE.Group()
    const head = new THREE.Group()
    const torso = new THREE.Group()
    body.add(torso)
    torso.add(mesh(new THREE.CapsuleGeometry(0.56, 0.5, 8, 30), materials.fur, [0, 1.0, 0], [1, 1, 0.88], 1.03))
    // чёрные пятна
    torso.add(mesh(sphere(0.22, 20), materials.furDark, [0.28, 1.14, 0.4], [1, 1.2, 0.16], 1.0))
    torso.add(mesh(sphere(0.19, 20), materials.furDark, [-0.25, 0.86, 0.44], [1, 1, 0.16], 1.0))
    torso.add(mesh(sphere(0.25, 20), materials.furDark, [-0.3, 1.18, -0.4], [1, 1.1, 0.2], 1.0))

    const spread = shape.armSpread * 0.45
    const shoulderL = v3(-0.6 - spread, 1.28, 0.06)
    const shoulderR = v3(0.6 + spread, 1.28, 0.06)
    let handL = v3(-0.9 - spread, 0.82, 0.22).lerp(shoulderL, 1 - shape.armLength)
    let handR = v3(0.9 + spread, 0.82, 0.22).lerp(shoulderR, 1 - shape.armLength)
    handL = rotateAroundZ(handL, shoulderL, -shape.armAngle)
    handR = rotateAroundZ(handR, shoulderR, shape.armAngle)
    const armL = new THREE.Group()
    const armR = new THREE.Group()
    armL.add(limb(shoulderL.toArray(), handL.toArray(), 0.13 * shape.armThickness, materials.fur))
    armR.add(limb(shoulderR.toArray(), handR.toArray(), 0.13 * shape.armThickness, materials.fur))
    armL.add(mesh(sphere(0.17, 18), materials.furDark, [handL.x, handL.y - 0.04, handL.z], [1, 0.8, 1], 1.03))
    armR.add(mesh(sphere(0.17, 18), materials.furDark, [handR.x, handR.y - 0.04, handR.z], [1, 0.8, 1], 1.03))
    body.add(armL, armR)

    const legSpread = shape.legSpread * 0.28
    const legL = new THREE.Group()
    const legR = new THREE.Group()
    for (const [side, legGroup] of [[-1, legL], [1, legR]]) {
      const x = side * (0.3 + legSpread)
      legGroup.add(mesh(new THREE.CapsuleGeometry(0.17, 0.16 * shape.legLength, 6, 20), materials.fur, [x, 0.24, 0.05], [1, 1, 1], 1.04))
      legGroup.add(mesh(sphere(0.18, 16), materials.furDark, [x, 0.1, 0.08], [1, 0.75, 1.15], 1.03))
      body.add(legGroup)
    }

    head.position.set(0, 2.0, 0)
    const headSkin = new THREE.Group()
    head.add(headSkin)
    headSkin.add(mesh(sphere(0.62, 36), materials.fur, [0, 0, 0], [1, 1, 0.95], 1.03))
    headSkin.add(mesh(sphere(0.27, 20), materials.furDark, [0.3, 0.22, 0.3], [0.8, 0.9, 0.16], 1.0))
    headSkin.add(mesh(sphere(0.22, 20), materials.furDark, [-0.3, 0.32, -0.15], [0.9, 0.8, 0.18], 1.0))
    // рога
    for (const side of [-1, 1]) {
      const horn = mesh(new THREE.ConeGeometry(0.09, 0.3, 12), materials.furLight, [side * 0.36, 0.56, 0.02], [1, 1, 0.9], 1.03)
      horn.rotation.z = side * -0.15
      head.add(horn)
    }
    const ears = []
    for (const side of [-1, 1]) {
      const ear = new THREE.Group()
      ear.position.set(side * 0.66, 0.14, 0)
      ear.rotation.z = side * 0.3
      ear.add(mesh(sphere(0.19, 18), materials.fur, [0, 0, 0], [1.2, 0.7, 0.55], 1.03))
      ear.add(mesh(sphere(0.1, 14), materials.pink, [0, 0, 0.06], [1.2, 0.55, 0.35]))
      head.add(ear)
      ears.push(ear)
    }
    const eyes = makeEyes({ y: 0.12, z: 0.52, gap: 0.23, angle: 0.32, white: 0.18, pupil: 0.08, flat: 0.55 })
    for (const e of eyes.eyes) head.add(e)

    const nose = new THREE.Group()
    head.add(nose)
    nose.add(mesh(sphere(0.3, 24), materials.furLight, [0, -0.32, 0.58], [1.15, 0.75, 0.8], 1.03))
    for (const side of [-1, 1]) {
      nose.add(mesh(sphere(0.045, 12), materials.nose, [side * 0.1, -0.32, 0.8], [1, 1.2, 0.6]))
    }
    const mouth = addMouth(head, -0.42, 0.82, 0.09, 0.7, materials.nose)
    const brows = []

    const tail = new THREE.Group()
    tail.position.set(0, 0.78, -0.52)
    tail.add(mesh(new THREE.CylinderGeometry(0.028, 0.035, 0.6, 8), materials.furDark, [0, -0.25, 0], [1, 1, 1], 1.03))
    tail.add(mesh(sphere(0.12, 14), materials.furDark, [0, -0.58, 0], [1, 0.8, 1], 1.03))
    body.add(tail)

    group.add(body)
    group.add(head)
    return {
      group, head, headY: 2.0, body, torso, eyes: eyes.eyes, pupils: eyes.pupils, ears, brows, tail,
      parts: {
        head: headSkin, hair: null, body: torso, brows, ears, eyes: eyes.eyes, pupils: eyes.pupils, nose, mouth,
        leftArm: armL, rightArm: armR, leftLeg: legL, rightLeg: legR, middleLeg: null, tail,
      },
      hatSlot: hatSlotAt(head, 0.52, 0, 0.03),
      itemSlot: itemSlotAt(body, [handR.x, handR.y, handR.z], -0.45),
      itemLeftSlot: itemSlotAt(body, [handL.x, handL.y, handL.z], 0.45),
    }
  }

  function buildPanda() {
    const group = new THREE.Group()
    const body = new THREE.Group()
    const head = new THREE.Group()
    const torso = new THREE.Group()
    body.add(torso)
    torso.add(mesh(new THREE.CapsuleGeometry(0.52, 0.45, 8, 28), materials.fur, [0, 1.0, 0], [1, 1, 0.86], 1.03))
    torso.add(mesh(sphere(0.54, 28), materials.furDark, [0, 1.28, 0], [1, 0.5, 0.84], 1.02))

    const spread = shape.armSpread * 0.45
    const shoulderL = v3(-0.62 - spread, 1.26, 0.05)
    const shoulderR = v3(0.62 + spread, 1.26, 0.05)
    let handL = v3(-0.92 - spread, 0.82, 0.22).lerp(shoulderL, 1 - shape.armLength)
    let handR = v3(0.92 + spread, 0.82, 0.22).lerp(shoulderR, 1 - shape.armLength)
    handL = rotateAroundZ(handL, shoulderL, -shape.armAngle)
    handR = rotateAroundZ(handR, shoulderR, shape.armAngle)
    const armL = new THREE.Group()
    const armR = new THREE.Group()
    armL.add(limb(shoulderL.toArray(), handL.toArray(), 0.14 * shape.armThickness, materials.furDark))
    armR.add(limb(shoulderR.toArray(), handR.toArray(), 0.14 * shape.armThickness, materials.furDark))
    armL.add(mesh(sphere(0.17, 18), materials.furDark, handL.toArray(), [1, 0.95, 1], 1.03))
    armR.add(mesh(sphere(0.17, 18), materials.furDark, handR.toArray(), [1, 0.95, 1], 1.03))
    body.add(armL, armR)

    const legSpread = shape.legSpread * 0.28
    const legL = new THREE.Group()
    const legR = new THREE.Group()
    for (const [side, legGroup] of [[-1, legL], [1, legR]]) {
      const x = side * (0.29 + legSpread)
      legGroup.add(mesh(new THREE.CapsuleGeometry(0.17, 0.14 * shape.legLength, 6, 18), materials.furDark, [x, 0.24, 0.05], [1, 1, 1], 1.04))
      body.add(legGroup)
    }

    head.position.set(0, 2.05, 0)
    const headSkin = new THREE.Group()
    head.add(headSkin)
    headSkin.add(mesh(sphere(0.66, 36), materials.fur, [0, 0, 0], [1, 1, 0.96], 1.03))
    headSkin.add(mesh(sphere(0.3, 22), materials.fur, [0, -0.27, 0.5], [1.15, 0.7, 0.7], 1.02))
    for (const side of [-1, 1]) {
      headSkin.add(mesh(sphere(0.24, 20), materials.furDark, [side * 0.26, 0.14, 0.47], [0.72, 0.9, 0.16], 1.0))
    }
    const ears = []
    for (const side of [-1, 1]) {
      const ear = new THREE.Group()
      ear.position.set(side * 0.5, 0.55, 0)
      ear.add(mesh(sphere(0.24, 22), materials.furDark, [0, 0, 0], [1, 1.05, 0.55], 1.03))
      head.add(ear)
      ears.push(ear)
    }
    const eyes = makeEyes({ y: 0.14, z: 0.55, gap: 0.26, angle: 0.3, white: 0.18, pupil: 0.085, flat: 0.55 })
    for (const e of eyes.eyes) head.add(e)
    const nose = mesh(sphere(0.1, 16), materials.nose, [0, -0.13, 0.68], [1.15, 0.85, 0.8], 1.05)
    head.add(nose)
    const mouth = addMouth(head, -0.3, 0.65, 0.09, 0.75, materials.nose)
    const brows = []

    const tail = new THREE.Group()
    tail.position.set(0, 0.72, -0.5)
    tail.add(mesh(sphere(0.17, 18), materials.fur, [0, 0, 0], [1, 0.9, 1], 1.03))
    body.add(tail)

    group.add(body)
    group.add(head)
    return {
      group, head, headY: 2.05, body, torso, eyes: eyes.eyes, pupils: eyes.pupils, ears, brows, tail,
      parts: {
        head: headSkin, hair: null, body: torso, brows, ears, eyes: eyes.eyes, pupils: eyes.pupils, nose, mouth,
        leftArm: armL, rightArm: armR, leftLeg: legL, rightLeg: legR, middleLeg: null, tail,
      },
      hatSlot: hatSlotAt(head, 0.52, 0, 0.03),
      itemSlot: itemSlotAt(body, [handR.x, handR.y, handR.z], -0.45),
      itemLeftSlot: itemSlotAt(body, [handL.x, handL.y, handL.z], 0.45),
    }
  }

  const BUILDERS = { dog: buildDog, cat: buildCat, human: buildHuman, pig: buildPig, skeleton: buildSkeleton, snowman: buildSnowman, rabbit: buildRabbit, cow: buildCow, panda: buildPanda }

  const sceneRoot = new THREE.Group()
  scene.add(sceneRoot)

  let rig = null
  let hatGroup = null
  let itemGroup = null
  let maskGroup = null
  let mouthGroup = null
  let itemLeftGroup = null
  let earGroup = null
  let noseAccessoryGroup = null
  let eyeAccessoryGroup = null
  let legAccessoryGroup = null
  let earSlot = null
  let noseAccessorySlot = null
  let eyeAccessorySlot = null
  let legAccessorySlot = null
  let bottomHands = null
  let leanX = 0
  let leanZ = 0
  let pokedAt = 0
  let bubbleTimer = 0

  function disposeGeometries(object) {
    object.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose()
    })
  }

  function applyShape() {
    const s = shape
    if (rig.head) rig.head.scale.multiplyScalar(s.headScale)
    if (rig.torso) rig.torso.scale.multiplyScalar(s.bodyScale)
    rig.eyeScale = s.eyeScale
    for (const e of rig.eyes) {
      e.scale.x *= s.eyeScale
      e.scale.z *= s.eyeScale
      e.scale.y = s.eyeScale
    }
    for (const ear of rig.ears) ear.scale.multiplyScalar(s.earScale)
    for (const b of rig.brows || []) {
      b.mesh.rotation.z = Math.PI / 2 + b.side * (b.baseTilt + s.browAngle)
      b.mesh.scale.x = s.browThickness
      b.mesh.scale.z = s.browThickness
    }
    rig.bodyBaseY = rig.body ? rig.body.scale.y : 1
    rig.baseScale = (rig.originalScale || 1) * s.overallScale
    rig.group.scale.setScalar(rig.baseScale)
  }

  function applySlotTransforms() {
    if (!rig) return
    const hd = HAT_DEFAULTS[opts.character] || {}
    const idef = ITEM_DEFAULTS[opts.character] || {}
    const ht = { scale: 1, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, ...hd, ...(opts.hatTransform || {}) }
    const ti = { scale: 1, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, ...idef, ...(opts.itemTransform || {}) }
    const hb = rig.hatBase
    const ib = rig.itemBase
    rig.hatSlot.scale.setScalar(ht.scale)
    rig.hatSlot.position.set(hb.pos.x + ht.x, hb.pos.y + ht.y, hb.pos.z + ht.z)
    rig.hatSlot.rotation.set(hb.rot.x + ht.rx, hb.rot.y + ht.ry, hb.rot.z + ht.rz)
    rig.itemSlot.scale.setScalar(ti.scale)
    rig.itemSlot.position.set(ib.pos.x + ti.x, ib.pos.y + ti.y, ib.pos.z + ti.z)
    rig.itemSlot.rotation.set(ib.rot.x + ti.rx, ib.rot.y + ti.ry, ib.rot.z + ti.rz)
    rig.hatTransform = ht
    rig.itemTransform = ti
    if (rig.maskSlot) {
      const md = MASK_DEFAULTS[opts.character] || {}
      const mt = { scale: 1, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, ...md, ...(opts.maskTransform || {}) }
      const mb = rig.maskBase
      rig.maskSlot.scale.setScalar(mt.scale)
      rig.maskSlot.position.set(mb.pos.x + mt.x, mb.pos.y + mt.y, mb.pos.z + mt.z)
      rig.maskSlot.rotation.set(mb.rot.x + mt.rx, mb.rot.y + mt.ry, mb.rot.z + mt.rz)
      rig.maskTransform = mt
    }
  }

  function applyExtraScale() {
    if (!rig) return
    const es = { itemLeft: 1, ear: 1, nose: 1, eyes: 1, leg: 1, ...(opts.extraScale || {}) }
    if (rig.itemLeftSlot) rig.itemLeftSlot.scale.setScalar((ITEM_DEFAULTS[opts.character]?.scale ?? 1) * (es.itemLeft ?? 1))
    if (earSlot) earSlot.scale.multiplyScalar(1) // базовая шкала уже внутри
    if (earSlot) earSlot.scale.setScalar((earSlot.userData.baseScale ?? 1) * (es.ear ?? 1))
    if (noseAccessorySlot) noseAccessorySlot.scale.setScalar((noseAccessorySlot.userData.baseScale ?? 1) * (es.nose ?? 1))
    if (eyeAccessorySlot) eyeAccessorySlot.scale.setScalar((eyeAccessorySlot.userData.baseScale ?? 1) * (es.eyes ?? 1))
    if (legAccessorySlot) legAccessorySlot.scale.setScalar(es.leg ?? 1)
  }

  function nodeList(ref) {
    if (!ref) return []
    if (Array.isArray(ref)) return ref.map((item) => item?.mesh || item).filter(Boolean)
    return [ref]
  }

  function localHeadMetrics(rigLike) {
    rigLike.group.updateMatrixWorld(true)
    const skin = rigLike.parts?.head || rigLike.head
    const worldBox = new THREE.Box3().setFromObject(skin)
    const localBox = worldBox.clone().applyMatrix4(new THREE.Matrix4().copy(rigLike.head.matrixWorld).invert())
    return {
      box: localBox,
      width: Math.max(0.2, localBox.max.x - localBox.min.x),
      height: Math.max(0.2, localBox.max.y - localBox.min.y),
      cy: (localBox.max.y + localBox.min.y) / 2,
      maxZ: localBox.max.z,
      minZ: localBox.min.z,
    }
  }

  function centerInParent(nodes, parent) {
    const box = new THREE.Box3()
    for (const node of nodes) box.union(new THREE.Box3().setFromObject(node))
    if (box.isEmpty()) return null
    return parent.worldToLocal(box.getCenter(new THREE.Vector3()))
  }

  function fallbackPartCenter(id, headBox) {
    if (HEAD_PART_IDS.has(id)) {
      const cy = (headBox.max.y + headBox.min.y) / 2
      const h = headBox.max.y - headBox.min.y
      if (id === 'ears') return v3(0, cy + h * 0.15, 0)
      if (id === 'nose') return v3(0, cy - h * 0.1, headBox.max.z)
      if (id === 'eyes' || id === 'pupils') return v3(0, cy + h * 0.12, headBox.max.z * 0.82)
      if (id === 'brows') return v3(0, cy + h * 0.3, headBox.max.z * 0.9)
      if (id === 'hair') return v3(0, cy + h * 0.2, 0)
      return v3(0, cy, 0)
    }
    if (id === 'leftLeg') return v3(-1.0, 0.35, 0.08)
    if (id === 'rightLeg') return v3(1.0, 0.35, 0.08)
    if (id === 'middleLeg') return v3(0, 0.7, 0.1)
    if (id === 'tail') return v3(0, 0.8, -0.5)
    if (id === 'body') return v3(0, 1.0, 0)
    if (id === 'leftArm') return v3(-0.6, 1.2, 0.1)
    if (id === 'rightArm') return v3(0.6, 1.2, 0.1)
    return v3(0, 0.5, 0)
  }

  function buildGrafts() {
    rig.grafts = {}
    const chosen = effectiveParts()
    const targetHead = localHeadMetrics(rig)
    const donorCache = new Map()
    const getDonor = (source) => {
      if (!donorCache.has(source)) {
        const built = (BUILDERS[source] || buildDog)()
        built.group.updateMatrixWorld(true)
        donorCache.set(source, built)
      }
      return donorCache.get(source)
    }
    for (const [id, cfg] of Object.entries(chosen)) {
      if (!cfg || id === 'mouth' || cfg.on === false) continue
      const targetRef = rig.parts?.[id]
      const targetNodes = nodeList(targetRef)
      let source = cfg.variant
      if (!source || source === 'native') {
        // галочка у части, которой у персонажа нет: подставляем первый доступный скин
        if (targetNodes.length) continue
        if (cfg.on !== true) continue
        source = (MASCOT_3D_PART_SOURCES[id] || [])[0]
        if (!source) continue
      }
      if (source === opts.character) continue
      if (!(MASCOT_3D_PART_SOURCES[id] || []).includes(source)) continue
      const donor = getDonor(source)
      const donorNodes = nodeList(donor.parts?.[id])
      if (!donorNodes.length) continue
      const donorParent = donorNodes[0].parent || (HEAD_PART_IDS.has(id) ? donor.head : donor.group)
      const donorCenter = centerInParent(donorNodes, donorParent)
      if (!donorCenter) continue
      let targetParent
      let targetCenter
      if (id === 'ears') {
        targetParent = rig.head
        targetCenter = v3(0, targetHead.cy + targetHead.height * 0.45, 0)
      } else if (targetNodes.length) {
        targetParent = targetNodes[0].parent || (HEAD_PART_IDS.has(id) ? rig.head : rig.group)
        rig.group.updateMatrixWorld(true)
        targetCenter = centerInParent(targetNodes, targetParent)
      } else {
        targetParent = HEAD_PART_IDS.has(id) ? rig.head : rig.group
        targetCenter = fallbackPartCenter(id, targetHead.box)
      }
      if (!targetCenter) continue
      const isHeadPart = HEAD_PART_IDS.has(id)
      let scale = 1
      if (isHeadPart) {
        const donorHead = localHeadMetrics(donor)
        scale = targetHead.width / donorHead.width
      } else {
        const donorScale = donor.group.scale.x || 1
        const targetScale = rig.group.scale.x || 1
        scale = donorScale / targetScale
      }
      const graft = new THREE.Group()
      for (const node of donorNodes) graft.add(node.clone(true))
      graft.scale.setScalar(scale)
      graft.position.copy(targetCenter).sub(donorCenter.clone().multiplyScalar(scale))
      targetParent.add(graft)
      rig.grafts[id] = graft
    }
  }

  function applyParts() {
    if (!rig?.parts) return
    const partsCfg = effectiveParts()
    const isOn = (id) => partsCfg[id]?.on !== false
    const setVisible = (target, visible) => {
      if (!target) return
      if (Array.isArray(target)) {
        for (const item of target) {
          const node = item?.mesh || item
          if (node) node.visible = visible
        }
        return
      }
      target.visible = visible
    }
    for (const id of ['head', 'hair', 'body', 'brows', 'ears', 'eyes', 'pupils', 'nose', 'tail',
      'leftArm', 'rightArm', 'leftLeg', 'rightLeg', 'middleLeg']) {
      setVisible(rig.parts[id], isOn(id) && !rig.grafts?.[id])
    }
    for (const [id, graft] of Object.entries(rig.grafts || {})) graft.visible = isOn(id)
    const mouthOn = isOn('mouth')
    const variant = partsCfg.mouth?.variant || 'native'
    setVisible(rig.parts.mouth, mouthOn && variant === 'native')
    if (mouthGroup) mouthGroup.visible = mouthOn && variant !== 'native' && variant !== 'none'
  }

  function mountCharacter() {
    if (rig) {
      sceneRoot.remove(rig.group)
      disposeGeometries(rig.group)
    }
    shape = { ...SHAPE_BASE, ...(SHAPE_DEFAULTS[opts.character] || {}), ...(opts.shape || {}) }
    shape.armSpread = clamp(shape.armSpread ?? 0, -0.4, 0.4)
    applyPalette()
    rig = (BUILDERS[opts.character] || buildDog)()
    rig.hatBase = { pos: rig.hatSlot.position.clone(), rot: rig.hatSlot.rotation.clone() }
    rig.itemBase = { pos: rig.itemSlot.position.clone(), rot: rig.itemSlot.rotation.clone() }
    const maskSlot = new THREE.Group()
    maskSlot.position.set(...(MASK_SLOTS[opts.character] || [0, -0.25, 0.55]))
    rig.head.add(maskSlot)
    rig.maskSlot = maskSlot
    rig.maskBase = { pos: maskSlot.position.clone(), rot: maskSlot.rotation.clone() }
    const mouthDef = MOUTH_SLOTS[opts.character] || { pos: [0, -0.3, 0.5], scale: 1 }
    const mouthSlot = new THREE.Group()
    mouthSlot.position.set(...mouthDef.pos)
    mouthSlot.scale.setScalar(mouthDef.scale)
    rig.head.add(mouthSlot)
    rig.mouthSlot = mouthSlot
    rig.originalScale = rig.group.scale.x
    rig.baseScale = rig.originalScale
    const accessoryCtx = { materials, mesh, sphere, outlineMat }
    hatGroup = buildAccessory(MASCOT_3D_HATS, opts.hat, accessoryCtx)
    rig.hatSlot.add(hatGroup)
    itemGroup = buildAccessory(MASCOT_3D_ITEMS, opts.item, accessoryCtx)
    rig.itemSlot.add(itemGroup)
    maskGroup = buildAccessory(MASCOT_3D_MASKS, opts.mask, accessoryCtx)
    rig.maskSlot.add(maskGroup)
    const mouthVariant = effectiveParts().mouth?.variant || 'native'
    mouthGroup = buildAccessory(MASCOT_3D_MOUTHS, mouthVariant === 'native' ? 'none' : mouthVariant, accessoryCtx)
    rig.mouthSlot.add(mouthGroup)
    // левая рука
    itemLeftGroup = buildAccessory(MASCOT_3D_ITEMS, opts.itemLeft, accessoryCtx)
    rig.itemLeftSlot.add(itemLeftGroup)
    // слоты для ушей, носа, глаз и третьей ноги
    rig.group.updateMatrixWorld(true)
    const headWorldBox = new THREE.Box3().setFromObject(rig.head)
    const headInv = new THREE.Matrix4().copy(rig.head.matrixWorld).invert()
    const headLocalBox = headWorldBox.clone().applyMatrix4(headInv)
    const headW = Math.max(0.5, headLocalBox.max.x - headLocalBox.min.x)
    const headH = Math.max(0.5, headLocalBox.max.y - headLocalBox.min.y)
    const headCY = (headLocalBox.max.y + headLocalBox.min.y) / 2
    earSlot = new THREE.Group()
    earSlot.position.set(0, headCY, 0)
    earSlot.userData.baseScale = headW / 2
    earSlot.scale.setScalar(earSlot.userData.baseScale)
    rig.head.add(earSlot)
    earGroup = buildAccessory(MASCOT_3D_EAR_ACCESSORIES, opts.earAccessory, accessoryCtx)
    earSlot.add(earGroup)
    noseAccessorySlot = new THREE.Group()
    noseAccessorySlot.position.set(0, headCY - headH * 0.12, headLocalBox.max.z + 0.02)
    noseAccessorySlot.userData.baseScale = headW * 0.35
    noseAccessorySlot.scale.setScalar(noseAccessorySlot.userData.baseScale)
    rig.head.add(noseAccessorySlot)
    noseAccessoryGroup = buildAccessory(MASCOT_3D_NOSE_ACCESSORIES, opts.noseAccessory, accessoryCtx)
    noseAccessorySlot.add(noseAccessoryGroup)
    const eyeCenters = rig.eyes.map((e) => e.position)
    let eyeY = headCY + headH * 0.12
    let eyeZ = headLocalBox.max.z
    let eyeGap = headW * 0.45
    if (eyeCenters.length >= 2) {
      eyeY = (eyeCenters[0].y + eyeCenters[1].y) / 2
      eyeZ = (eyeCenters[0].z + eyeCenters[1].z) / 2
      eyeGap = Math.abs(eyeCenters[1].x - eyeCenters[0].x) || headW * 0.45
    }
    eyeAccessorySlot = new THREE.Group()
    eyeAccessorySlot.position.set(0, eyeY, eyeZ + eyeGap * 0.35)
    eyeAccessorySlot.userData.baseScale = eyeGap
    eyeAccessorySlot.scale.setScalar(eyeAccessorySlot.userData.baseScale)
    rig.head.add(eyeAccessorySlot)
    eyeAccessoryGroup = buildAccessory(MASCOT_3D_EYE_ACCESSORIES, opts.eyeAccessory, accessoryCtx)
    eyeAccessorySlot.add(eyeAccessoryGroup)
    legAccessorySlot = new THREE.Group()
    legAccessorySlot.position.set(0, 0, 0.2)
    rig.group.add(legAccessorySlot)
    legAccessoryGroup = buildAccessory(MASCOT_3D_LEG_ACCESSORIES, opts.legAccessory, accessoryCtx)
    legAccessorySlot.add(legAccessoryGroup)
    pokedAt = 0
    applyShape()
    applySlotTransforms()
    applyExtraScale()
    buildGrafts()
    applyParts()
    if (bottomHands) {
      sceneRoot.remove(bottomHands)
      disposeGeometries(bottomHands)
      bottomHands = null
    }
    if (isBottomPeek(opts.peek)) {
      const showBody = opts.peekBody !== false
      if (!showBody) {
        // старый режим «только голова»: у кота конечности лежат прямо в group, а не в body
        for (const child of rig.group.children) if (child !== rig.head) child.visible = false
      }
      // мелких персонажей (человек, свинка, скелет, снеговик) подтягиваем к размеру пса/кота
      rig.group.updateMatrixWorld(true)
      const baseHeadBox = new THREE.Box3().setFromObject(rig.head)
      const baseHeadWidth = Math.max(0.2, baseHeadBox.max.x - baseHeadBox.min.x)
      const bottomScale = Math.min(2.6, Math.max(1, 2.05 / baseHeadWidth))
      if (bottomScale > 1.001) {
        rig.group.scale.multiplyScalar(bottomScale)
        rig.baseScale = rig.group.scale.x
        rig.group.updateMatrixWorld(true)
      }
      const headBox = new THREE.Box3().setFromObject(rig.head)
      const headCenter = headBox.getCenter(new THREE.Vector3())
      rig.group.position.y = 0.95 - headCenter.y
      // руки/кисти персонажа в этом режиме прячем: на краю всегда рисуются отдельные лапы
      const hideNode = (node) => {
        if (!node) return
        if (Array.isArray(node)) node.forEach((item) => { const n = item?.mesh || item; if (n) n.visible = false })
        else node.visible = false
      }
      hideNode(rig.parts?.leftArm)
      hideNode(rig.parts?.rightArm)
      hideNode(rig.grafts?.leftArm)
      hideNode(rig.grafts?.rightArm)
      if (rig.itemSlot) rig.itemSlot.visible = false
      if (rig.itemLeftSlot) rig.itemLeftSlot.visible = false
      bottomHands = makeBottomHands(headBox)
      sceneRoot.add(bottomHands)
    }
    sceneRoot.add(rig.group)
  }

  mountCharacter()

  // тень
  const shadowCanvas = document.createElement('canvas')
  shadowCanvas.width = shadowCanvas.height = 128
  const ctx = shadowCanvas.getContext('2d')
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62)
  grad.addColorStop(0, 'rgba(40,26,16,0.45)')
  grad.addColorStop(1, 'rgba(40,26,16,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 128)
  const shadowTex = new THREE.CanvasTexture(shadowCanvas)
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.2), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }))
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.01
  shadow.visible = !isPeekMode(opts.peek)
  scene.add(shadow)

  const sizeCss = (v) => (typeof v === 'number' ? v + 'px' : v)
  const mqMobile = window.matchMedia('(max-width: 768px)')

  function baseSizePx(v) {
    if (typeof v === 'number') return v
    const m = /^(\d+(?:\.\d+)?)px$/.exec(String(v))
    return m ? parseFloat(m[1]) : null
  }

  function applyResponsiveSize() {
    const px = baseSizePx(opts.size)
    if (px != null && mqMobile.matches) root.style.setProperty('--m3d-size', (px / 3) + 'px')
    else root.style.setProperty('--m3d-size', sizeCss(opts.size))
  }

  const onMobileChange = () => {
    applyResponsiveSize()
    resize()
  }
  if (mqMobile.addEventListener) mqMobile.addEventListener('change', onMobileChange)
  else mqMobile.addListener(onMobileChange)
  root.classList.add('m3d')
  applyResponsiveSize()
  if (isPeekMode(opts.peek)) {
    root.classList.add('m3d--peek', 'm3d--peek-' + opts.peek)
    root.style.setProperty('--m3d-edge-bottom', sizeCss(opts.edgeOffset))
  }
  root.style.setProperty('--m3d-shift', '-30%')

  const resize = () => {
    const rect = root.getBoundingClientRect()
    const w = Math.max(1, rect.width)
    const h = Math.max(1, rect.height)
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(root)

  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
  let reduced = opts.reducedMotion === true || (opts.reducedMotion !== false && !!mq && mq.matches)
  let x = 0, y = 0, tx = 0, ty = 0
  let reveal = 0, revealTarget = 0
  let blinkAt = 2 + Math.random() * 3
  let blinkT = -1
  let raf = 0
  let last = performance.now()
  let disposed = false
  let visible = true
  let lastPointer = null
  let touchTimer = 0
  let lastPhrase = -1
  const raycaster = new THREE.Raycaster()
  const pointerNdc = new THREE.Vector2()

  const isPeek = () => isPeekMode(opts.peek)

  function pointerTarget(clientX, clientY) {
    const r = root.getBoundingClientRect()
    if (isPeek()) {
      const bottom = isBottomPeek(opts.peek)
      if (bottom) {
        // снизу маскот стоит по центру: смотрим от его центра, без бокового «выглядывания»
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        revealTarget = 0
        return [
          clamp((clientX - cx) / Math.max(320, r.width / 2 + 260), -1, 1),
          clamp((clientY - cy) / Math.max(200, r.height * 0.9), -1, 1),
        ]
      }
      const anchorX = opts.peek === 'left' ? 0 : window.innerWidth
      const cy = r.top + r.height / 2
      const nx = clamp((clientX - anchorX) / Math.max(360, window.innerWidth * 0.4), -1, 1)
      const ny = clamp((clientY - cy) / 420, -1, 1)
      revealTarget = clamp(1 - Math.hypot(clientX - anchorX, clientY - cy) / 560, 0, 1)
      return [nx, ny]
    }
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const range = r.width / 2 + 260
    if (opts.look === 'self') {
      const inside = clientX > r.left - 40 && clientX < r.right + 40 && clientY > r.top - 40 && clientY < r.bottom + 40
      if (!inside) return [0, 0]
    }
    return [clamp((clientX - cx) / range, -1, 1), clamp((clientY - cy) / (r.height / 2 + 260), -1, 1)]
  }

  function onPointer(e) {
    if (reduced || disposed || opts.look === 'off') return
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
    lastPointer = { x: e.clientX, y: e.clientY }
    const [nx, ny] = pointerTarget(e.clientX, e.clientY)
    tx = nx; ty = ny
  }
  function onLeave() { lastPointer = null; tx = 0; ty = 0; revealTarget = 0 }
  function onScroll() {
    if (!lastPointer || isPeek() || opts.look === 'off') return
    const [nx, ny] = pointerTarget(lastPointer.x, lastPointer.y)
    tx = nx; ty = ny
  }

  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('mouseleave', onLeave)
  window.addEventListener('blur', onLeave)

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) last = performance.now()
  })
  io.observe(root)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) last = performance.now() })

  function update(dt, t) {
    if (!rig) return
    const k = 1 - Math.exp(-dt * 7)
    x = lerp(x, tx, k)
    y = lerp(y, ty, k)
    reveal = lerp(reveal, revealTarget, 1 - Math.exp(-dt * 6))

    const { head, eyes, pupils, ears } = rig
    const bottomPeek = isBottomPeek(opts.peek)
    head.rotation.y = x * opts.maxYaw
    head.rotation.x = y * opts.maxPitch * 0.7 * (bottomPeek ? 1.8 : 1)
    head.rotation.z = -x * 0.03

    let targetLeanX = 0
    let targetLeanZ = 0
    if (lastPointer && !bottomPeek) {
      const r = root.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dist = Math.hypot(lastPointer.x - cx, lastPointer.y - cy)
      const near = clamp(1 - dist / Math.max(120, r.width * 0.9), 0, 1)
      const nx = (lastPointer.x - cx) / Math.max(1, r.width / 2)
      const ny = (lastPointer.y - cy) / Math.max(1, r.height / 2)
      targetLeanX = -nx * near * 0.12
      targetLeanZ = -ny * near * 0.05
    }
    const leanK = 1 - Math.exp(-dt * 5)
    leanX = lerp(leanX, targetLeanX, leanK)
    leanZ = lerp(leanZ, targetLeanZ, leanK)
    head.position.x = leanX
    head.position.z = leanZ
    head.rotation.z += leanX * 0.35

    for (let i = 0; i < ears.length; i++) {
      ears[i].rotation.x = Math.sin(t * 1.7 + i) * 0.05
    }
    for (const p of pupils) {
      p.position.x = x * 0.11
      p.position.y = -y * (bottomPeek ? 0.12 : 0.08) + 0.01
    }

    const breath = reduced ? 0 : Math.sin(t * 1.9) * 0.012
    if (rig.body) rig.body.scale.y = rig.bodyBaseY * (1 + breath)
    head.position.y = rig.headY + breath * 0.25 + Math.sin(t * 1.2) * 0.008
      + (bottomPeek ? Math.max(0, -y) * 0.18 : 0)
    if (rig.tail) {
      rig.tail.rotation.y = Math.sin(t * 1.8) * 0.16
      rig.tail.rotation.x = Math.sin(t * 1.3) * 0.05
    }

    if (pokedAt) {
      const p = (t - pokedAt) / 0.55
      const b = rig.baseScale || 1
      if (p >= 1) {
        pokedAt = 0
        rig.group.scale.setScalar(b)
        if (hatGroup) hatGroup.rotation.z = 0
      } else {
        const sq = Math.sin(p * Math.PI * 2) * (1 - p)
        rig.group.scale.set(b * (1 - 0.1 * sq), b * (1 + 0.14 * sq), b * (1 - 0.1 * sq))
        if (hatGroup) hatGroup.rotation.z = Math.sin(p * Math.PI * 3) * (1 - p) * 0.1
      }
    }

    if (!reduced && opts.blink) {
      if (blinkT < 0 && t > blinkAt) blinkT = 0
      if (blinkT >= 0) {
        blinkT += dt
        const p = blinkT / 0.16
        const k2 = p < 0.5 ? p * 2 : Math.max(0, 2 - p * 2)
        for (const eye of eyes) eye.scale.y = rig.eyeScale * (1 - 0.92 * k2)
        if (blinkT > 0.24) {
          blinkT = -1
          blinkAt = t + 2.6 + Math.random() * 4
          for (const eye of eyes) eye.scale.y = rig.eyeScale
        }
      }
    }

    if (isPeek() && !bottomPeek) {
      const base = clamp(opts.peekBase / 100, 0, 0.8)
      const out = clamp(opts.peekOut / 100, 0, 0.8)
      const hidden = base - (base - Math.min(out, base)) * reveal
      const sign = opts.peek === 'left' ? -1 : 1
      root.style.setProperty('--m3d-shift', (sign * hidden * 100).toFixed(2) + '%')
    }
  }

  function frame() {
    if (disposed) return
    raf = requestAnimationFrame(frame)
    const now = performance.now()
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (!visible || document.hidden) return
    update(dt, now / 1000)
    renderer.render(scene, camera)
  }
  if (reduced) { update(0, 0); renderer.render(scene, camera) } else frame()

  function randomPhrase() {
    if (!POKE_PHRASES.length) return ''
    let index = Math.floor(Math.random() * POKE_PHRASES.length)
    if (index === lastPhrase) index = (index + 1 + Math.floor(Math.random() * (POKE_PHRASES.length - 1))) % POKE_PHRASES.length
    lastPhrase = index
    return POKE_PHRASES[index]
  }

  function onPoke() {
    if (reduced || disposed) return
    pokedAt = performance.now() / 1000
    if (opts.pokePhrases !== false) say(randomPhrase(), 3200)
  }

  function onGlobalPointerDown(e) {
    if (reduced || disposed) return
    // на тач-устройствах смотрим в точку касания и через 2 секунды возвращаемся в idle
    if (e.pointerType === 'touch' && opts.look !== 'off') {
      const [nx, ny] = pointerTarget(e.clientX, e.clientY)
      tx = nx
      ty = ny
      clearTimeout(touchTimer)
      touchTimer = setTimeout(() => { tx = 0; ty = 0; revealTarget = 0 }, 2000)
    }
    if (!rig || opts.clickable === false) return
    const r = root.getBoundingClientRect()
    if (!r.width || !r.height) return
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return
    const under = document.elementFromPoint(e.clientX, e.clientY)
    if (under && under.closest && under.closest('button, a, input, select, textarea, [role="button"], .m3dp, .ghmdp')) return
    pointerNdc.x = ((e.clientX - r.left) / r.width) * 2 - 1
    pointerNdc.y = -((e.clientY - r.top) / r.height) * 2 + 1
    raycaster.setFromCamera(pointerNdc, camera)
    scene.updateMatrixWorld(true)
    const targets = [rig.group, bottomHands].filter(Boolean)
    if (raycaster.intersectObjects(targets, true).length) onPoke()
  }
  window.addEventListener('pointerdown', onGlobalPointerDown, true)

  function say(text, ms = 4000) {
    clearTimeout(bubbleTimer)
    bubble.textContent = text || ''
    bubble.classList.toggle('is-visible', !!text)
    bubble.style.display = text ? 'block' : 'none'
    if (text) bubbleTimer = setTimeout(() => { bubble.classList.remove('is-visible') }, ms)
  }

  return {
    element: root,
    scene,
    camera,
    get character() { return rig?.group },
    say,
    look(nx, ny) { tx = nx; ty = ny },
    reset() { tx = ty = 0; revealTarget = 0 },
    getOptions() {
      return {
        ...opts,
        parts: JSON.parse(JSON.stringify(effectiveParts())),
        extraScale: { itemLeft: 1, ear: 1, nose: 1, eyes: 1, leg: 1, ...(opts.extraScale || {}) },
        availableParts: (() => {
          const out = {}
          for (const id of Object.keys(MASCOT_3D_PART_SOURCES)) {
            out[id] = nodeList(rig?.parts?.[id]).length > 0
          }
          out.mouth = true
          return out
        })(),
        shape: { ...shape },
        hatTransform: rig?.hatTransform ? { ...rig.hatTransform } : null,
        itemTransform: rig?.itemTransform ? { ...rig.itemTransform } : null,
        maskTransform: rig?.maskTransform ? { ...rig.maskTransform } : null,
        colors: { ...customColors },
      }
    },
    setColors(colors = {}, replace = false) {
      customColors = replace ? { ...colors } : { ...customColors, ...colors }
      applyPalette()
    },
    setOptions(next = {}) {
      const prevCharacter = opts.character
      if (typeof next.peek === 'string' && next.peek.startsWith('bottom')) next = { ...next, peek: 'bottom' }
      if (next.character && next.character !== prevCharacter && next.parts === undefined) {
        next = { ...next, parts: {} }
      }
      Object.assign(opts, next)
      if (next.size) applyResponsiveSize()
      if (next.edgeOffset !== undefined) root.style.setProperty('--m3d-edge-bottom', sizeCss(next.edgeOffset))
      if (next.peek) {
        for (const mode of PEEK_MODES) root.classList.toggle('m3d--peek-' + mode, next.peek === mode)
        root.classList.toggle('m3d--peek', isPeekMode(next.peek))
        shadow.visible = !isPeekMode(next.peek)
      }
      if (next.character && next.character !== prevCharacter) {
        customColors = { ...(next.colors || {}) }
      }
      const rebuild = (next.character && next.character !== prevCharacter) ||
        next.hat !== undefined || next.item !== undefined || next.mask !== undefined ||
        next.itemLeft !== undefined || next.earAccessory !== undefined || next.noseAccessory !== undefined ||
        next.eyeAccessory !== undefined || next.legAccessory !== undefined || next.extraScale !== undefined ||
        next.parts !== undefined || next.shape !== undefined || next.peekBody !== undefined ||
        next.peek !== undefined
      if (rebuild) {
        blinkT = -1
        mountCharacter()
        shadow.visible = !isPeekMode(opts.peek)
      }
      if (!rebuild && (next.hatTransform !== undefined || next.itemTransform !== undefined || next.maskTransform !== undefined)) {
        applySlotTransforms()
      }
      if (next.blink === false) {
        blinkT = -1
        for (const eye of rig.eyes) eye.scale.y = rig.eyeScale
      }
      resize()
      if (reduced) { update(0, 0); renderer.render(scene, camera) }
    },
    destroy() {
      disposed = true
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      clearTimeout(bubbleTimer)
      clearTimeout(touchTimer)
      window.removeEventListener('pointerdown', onGlobalPointerDown, true)
      if (mqMobile.addEventListener) mqMobile.removeEventListener('change', onMobileChange)
      else mqMobile.removeListener(onMobileChange)
      bubble.remove()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
      renderer.dispose()
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          const list = Array.isArray(obj.material) ? obj.material : [obj.material]
          list.forEach((m) => m.dispose())
        }
      })
      gradientMap.dispose()
      renderer.domElement.remove()
      root.classList.remove('m3d', 'm3d--peek', 'm3d--peek-left', 'm3d--peek-right')
    },
  }
}
