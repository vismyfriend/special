/**
 * gh-mascot.js — маскот, который смотрит на курсор: голова поворачивается,
 * зрачки ходят внутри глаз. Два персонажа: кот-агент и детектив в кепке.
 * Умеет «выглядывать» из края экрана.
 *
 * Zero-deps: SVG + CSS 3D + rAF. Работает как модуль, как <gh-mascot> и как
 * основа для Vue-обёртки.
 */

const STYLE_ID = 'gh-mascot-styles'

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v)
const lerp = (a, b, t) => a + (b - a) * t
const uid = () => 'ghm' + Math.random().toString(36).slice(2, 8)
const toCssSize = (v) =>
  typeof v === 'number' || /^\d+(\.\d+)?$/.test(String(v)) ? v + 'px' : v

export const MASCOT_CHARACTERS = [
  { id: 'cat', label: 'Кот-агент' },
  { id: 'agent', label: 'Детектив в кепке' },
]

const CSS = `
:where(.ghm) {
  --ghm-size: 180px;
  --ghm-body-hi: #fdfaff;
  --ghm-body: #ddceff;
  --ghm-body-lo: #a98cf0;
  --ghm-ear-inner: #f8b9d9;
  --ghm-sclera: #ffffff;
  --ghm-sclera-lo: #e6d9ff;
  --ghm-iris: #241a3f;
  --ghm-iris-hi: #4b3676;
  --ghm-mouth: #4b3868;
  --ghm-blush: #f79cc4;
  --ghm-shade: #6a4aa8;
  --ghm-shadow: rgba(44, 27, 84, 0.18);
  --ghm-gx: 0px;
  --ghm-gy: 0px;
  width: var(--ghm-size);
  height: var(--ghm-size);
}

/* Детектив в кепке SPECIAL: чёрный снэпбэк, оранжевый плоский козырёк, бирюзовая нашивка */
:where(.ghm--agent) {
  --ghm-skin-hi: #ffdfc6;
  --ghm-skin-lo: #e8b088;
  --ghm-cap: #12161b;
  --ghm-cap-hi: #363d46;
  --ghm-brim: #f4623a;
  --ghm-brim-lo: #cf4620;
  --ghm-patch: #1f6f68;
  --ghm-coat: #22655e;
  --ghm-coat-lo: #0f3a36;
  --ghm-hair: #3b2a1f;
  --ghm-shirt: #f6efe4;
  --ghm-tie: #f4623a;
  --ghm-nose: #cf9670;
  --ghm-cheek: #f2947c;
  --ghm-sclera: #fffdfa;
  --ghm-iris: #2b1d15;
  --ghm-iris-hi: #4a3324;
  --ghm-mouth: #9a5540;
}

.ghm {
  display: inline-grid;
  grid-template-areas: "ghm";
  vertical-align: middle;
  line-height: 0;
  isolation: isolate;
}

.ghm > .ghm-lean {
  grid-area: ghm;
  display: grid;
  grid-template-areas: "l";
  width: 100%;
  height: 100%;
  will-change: transform;
}

.ghm-lean > * {
  grid-area: l;
  min-width: 0;
  min-height: 0;
}

.ghm-shadow {
  align-self: end;
  justify-self: center;
  width: 74%;
  height: 9%;
  margin-bottom: 1.5%;
  border-radius: 50%;
  background: var(--ghm-shadow);
  filter: blur(7px);
  will-change: transform;
}

.ghm-bob {
  position: relative;
  width: 100%;
  height: 100%;
  animation: ghm-float 5.6s ease-in-out infinite;
}

.ghm-pop {
  position: absolute;
  inset: 0;
  transform-origin: 50% 88%;
}

.ghm.is-poked .ghm-pop {
  animation: ghm-poke 460ms cubic-bezier(0.22, 1.4, 0.4, 1);
}

.ghm-stage {
  position: absolute;
  inset: 0;
  perspective: 640px;
  perspective-origin: 50% 42%;
}

.ghm-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  transform-style: preserve-3d;
  will-change: transform;
  backface-visibility: hidden;
}

.ghm-gloss { will-change: transform; }

.ghm-lid {
  transform-box: fill-box;
  transform-origin: center;
}

.ghm.is-blinking .ghm-lid {
  animation: ghm-blink 170ms ease-in-out;
}

.ghm-pupil { will-change: transform; }

.ghm-leg {
  transform-box: fill-box;
  transform-origin: top center;
  animation: ghm-leg 4.8s ease-in-out infinite;
}

.ghm-leg:nth-child(2) { animation-delay: -1.6s; }
.ghm-leg:nth-child(3) { animation-delay: -3.2s; }

.ghm:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 6px;
  border-radius: 12px;
}

/* ── «Выглядывает из края экрана» ───────────────────────────────── */
.ghm--peek {
  position: fixed;
  bottom: var(--ghm-edge-bottom, 8px);
  z-index: var(--ghm-z, 60);
  pointer-events: none;
}

.ghm--peek-left { left: 0; }
.ghm--peek-right { right: 0; }

.ghm--peek .ghm-shadow { display: none; }

.ghm--peek .ghm-bob { animation-duration: 7s; }

@keyframes ghm-float {
  0%, 100% { transform: translateY(0) }
  50% { transform: translateY(-2.6%) }
}

@keyframes ghm-blink {
  0%, 100% { transform: scaleY(1) }
  46%, 56% { transform: scaleY(0.06) }
}

@keyframes ghm-leg {
  0%, 100% { transform: rotate(-3deg) }
  50% { transform: rotate(3deg) }
}

@keyframes ghm-poke {
  0% { transform: scale(1, 1) }
  35% { transform: scale(1.06, 0.93) }
  60% { transform: scale(0.97, 1.04) }
  100% { transform: scale(1, 1) }
}

.ghm.is-static .ghm-bob,
.ghm.is-static .ghm-leg,
.ghm.is-static .ghm-pop {
  animation: none !important;
}

@media (prefers-reduced-motion: reduce) {
  .ghm-bob, .ghm-leg, .ghm-pop { animation: none !important; }
  .ghm.is-blinking .ghm-lid { animation: none; }
}
`

function ensureStyles() {
  if (typeof document === 'undefined') return
  if (document.getElementById(STYLE_ID)) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = CSS
  document.head.appendChild(style)
}

function catBody(id) {
  return `
        <defs>
          <radialGradient id="${id}-body" cx="38%" cy="18%" r="92%">
            <stop offset="0" stop-color="var(--ghm-body-hi)" />
            <stop offset=".55" stop-color="var(--ghm-body)" />
            <stop offset="1" stop-color="var(--ghm-body-lo)" />
          </radialGradient>
          <radialGradient id="${id}-shade" cx="50%" cy="26%" r="78%">
            <stop offset=".5" stop-color="var(--ghm-shade)" stop-opacity="0" />
            <stop offset="1" stop-color="var(--ghm-shade)" stop-opacity=".6" />
          </radialGradient>
          <linearGradient id="${id}-ear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--ghm-body-hi)" />
            <stop offset="1" stop-color="var(--ghm-body)" />
          </linearGradient>
          <radialGradient id="${id}-sclera" cx="45%" cy="32%" r="80%">
            <stop offset="0" stop-color="#ffffff" />
            <stop offset=".8" stop-color="var(--ghm-sclera)" />
            <stop offset="1" stop-color="var(--ghm-sclera-lo)" />
          </radialGradient>
          <radialGradient id="${id}-iris" cx="36%" cy="30%" r="85%">
            <stop offset="0" stop-color="var(--ghm-iris-hi)" />
            <stop offset="1" stop-color="var(--ghm-iris)" />
          </radialGradient>
          <radialGradient id="${id}-gloss" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#ffffff" stop-opacity=".85" />
            <stop offset="1" stop-color="#ffffff" stop-opacity="0" />
          </radialGradient>
          <clipPath id="${id}-ear-l">
            <path d="M60 68 C47 52 39 32 42 21 C45 12 55 11 62 18 L97 46 Z" />
          </clipPath>
          <clipPath id="${id}-ear-r">
            <path d="M140 68 C153 52 161 32 158 21 C155 12 145 11 138 18 L103 46 Z" />
          </clipPath>
        </defs>

        <g class="ghm-legs">
          <rect class="ghm-leg" x="76" y="136" width="15" height="38" rx="7.5" fill="var(--ghm-body-lo)" />
          <rect class="ghm-leg" x="92.5" y="140" width="15" height="38" rx="7.5" fill="var(--ghm-body-lo)" />
          <rect class="ghm-leg" x="109" y="136" width="15" height="38" rx="7.5" fill="var(--ghm-body-lo)" />
        </g>

        <g class="ghm-ears">
          <path d="M60 68 C47 52 39 32 42 21 C45 12 55 11 62 18 L97 46 Z" fill="url(#${id}-ear)" />
          <path d="M140 68 C153 52 161 32 158 21 C155 12 145 11 138 18 L103 46 Z" fill="url(#${id}-ear)" />
          <g clip-path="url(#${id}-ear-l)">
            <path d="M64 56 C55 43 50 31 52 24 C54 18 60 19 64 24 L87 44 Z" fill="var(--ghm-ear-inner)" opacity=".85" />
          </g>
          <g clip-path="url(#${id}-ear-r)">
            <path d="M136 56 C145 43 150 31 148 24 C146 18 140 19 136 24 L113 44 Z" fill="var(--ghm-ear-inner)" opacity=".85" />
          </g>
        </g>

        <ellipse cx="100" cy="102" rx="66" ry="60" fill="url(#${id}-body)" />
        <ellipse cx="100" cy="102" rx="66" ry="60" fill="url(#${id}-shade)" style="mix-blend-mode: multiply" />
        <ellipse class="ghm-gloss" cx="77" cy="65" rx="34" ry="21" fill="url(#${id}-gloss)" />

        <g class="ghm-face">
          <g class="ghm-eyes">
            <g class="ghm-eye" transform="translate(78 97)">
              <g class="ghm-lid">
                <ellipse rx="17.5" ry="19.5" fill="url(#${id}-sclera)" />
                <g class="ghm-pupil">
                  <circle r="9.4" fill="url(#${id}-iris)" />
                  <circle cx="-3.2" cy="-3.8" r="3.4" fill="#ffffff" />
                  <circle cx="3.4" cy="3.6" r="1.6" fill="#ffffff" opacity=".55" />
                </g>
              </g>
            </g>
            <g class="ghm-eye" transform="translate(122 97)">
              <g class="ghm-lid">
                <ellipse rx="17.5" ry="19.5" fill="url(#${id}-sclera)" />
                <g class="ghm-pupil">
                  <circle r="9.4" fill="url(#${id}-iris)" />
                  <circle cx="-3.2" cy="-3.8" r="3.4" fill="#ffffff" />
                  <circle cx="3.4" cy="3.6" r="1.6" fill="#ffffff" opacity=".55" />
                </g>
              </g>
            </g>
          </g>

          <ellipse cx="57" cy="122" rx="9.5" ry="5.5" fill="var(--ghm-blush)" opacity=".5" />
          <ellipse cx="143" cy="122" rx="9.5" ry="5.5" fill="var(--ghm-blush)" opacity=".5" />
          <path d="M91 125 q4.5 5.5 9 0 q4.5 5.5 9 0" fill="none" stroke="var(--ghm-mouth)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        </g>`
}

function agentBody(id) {
  return `
        <defs>
          <radialGradient id="${id}-skin" cx="38%" cy="28%" r="82%">
            <stop offset="0" stop-color="var(--ghm-skin-hi)" />
            <stop offset="1" stop-color="var(--ghm-skin-lo)" />
          </radialGradient>
          <linearGradient id="${id}-cap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--ghm-cap-hi)" />
            <stop offset="1" stop-color="var(--ghm-cap)" />
          </linearGradient>
          <linearGradient id="${id}-brim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--ghm-brim)" />
            <stop offset="1" stop-color="var(--ghm-brim-lo)" />
          </linearGradient>
          <linearGradient id="${id}-coat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--ghm-coat)" />
            <stop offset="1" stop-color="var(--ghm-coat-lo)" />
          </linearGradient>
          <radialGradient id="${id}-sclera" cx="45%" cy="32%" r="80%">
            <stop offset="0" stop-color="#ffffff" />
            <stop offset=".8" stop-color="var(--ghm-sclera)" />
            <stop offset="1" stop-color="var(--ghm-sclera-lo)" />
          </radialGradient>
          <radialGradient id="${id}-iris" cx="36%" cy="30%" r="85%">
            <stop offset="0" stop-color="var(--ghm-iris-hi)" />
            <stop offset="1" stop-color="var(--ghm-iris)" />
          </radialGradient>
          <radialGradient id="${id}-cheek" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="var(--ghm-cheek)" stop-opacity=".5" />
            <stop offset="1" stop-color="var(--ghm-cheek)" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="${id}-brim-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#8a3a1c" stop-opacity="0" />
            <stop offset="1" stop-color="#8a3a1c" stop-opacity=".45" />
          </linearGradient>
        </defs>

        <g class="ghm-coat">
          <path d="M30 200 Q34 166 68 158 L132 158 Q166 166 170 200 Z" fill="url(#${id}-coat)" />
          <path d="M68 158 L100 180 L84 200 L58 170 Z" fill="var(--ghm-coat-lo)" opacity=".55" />
          <path d="M132 158 L100 180 L116 200 L142 170 Z" fill="var(--ghm-coat-lo)" opacity=".55" />
          <path d="M90 160 L110 160 L100 174 Z" fill="var(--ghm-shirt)" />
          <path d="M97 175 L103 175 L106 192 L100 198 L94 192 Z" fill="var(--ghm-tie)" />
        </g>

        <g class="ghm-head">
          <rect x="90" y="138" width="20" height="26" rx="9" fill="var(--ghm-skin-lo)" />
          <ellipse cx="46" cy="116" rx="9" ry="13" fill="url(#${id}-skin)" />
          <ellipse cx="154" cy="116" rx="9" ry="13" fill="url(#${id}-skin)" />
          <ellipse cx="100" cy="110" rx="55" ry="54" fill="url(#${id}-skin)" />
          <path d="M45 98 Q41 122 50 137 Q43 114 52 98 Z" fill="var(--ghm-hair)" />
          <path d="M155 98 Q159 122 150 137 Q157 114 148 98 Z" fill="var(--ghm-hair)" />
        </g>

        <g class="ghm-hat">
          <path d="M45 95 C45 60 64 35 100 35 C136 35 155 60 155 95 Z" fill="url(#${id}-cap)" />
          <path d="M45 95 C45 60 64 35 100 35 C112 35 122 37 130 41 C112 39 84 46 72 60 C58 76 54 88 54 95 Z" fill="#ffffff" opacity=".06" />
          <g stroke="#4a525c" stroke-width="1.1" fill="none" opacity=".7">
            <path d="M100 35 L100 95" />
            <path d="M72 42 C61 62 58 80 58 94" />
            <path d="M128 42 C139 62 142 80 142 94" />
          </g>
          <circle cx="70" cy="64" r="3.2" fill="var(--ghm-brim)" />
          <circle cx="130" cy="64" r="3.2" fill="var(--ghm-brim)" />
          <circle cx="100" cy="35" r="5.2" fill="var(--ghm-brim)" />
          <path d="M72 55 L128 55 L134 69 L128 83 L72 83 L66 69 Z" fill="var(--ghm-patch)" stroke="var(--ghm-brim)" stroke-width="2.2" />
          <text x="100" y="73" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="9.6" font-weight="900" fill="#ffffff" textLength="44" lengthAdjust="spacingAndGlyphs">SPECIAL</text>
          <path d="M26 90 Q100 99 174 90 L176 97 Q100 116 24 97 Z" fill="url(#${id}-brim)" />
          <path d="M26 90 Q100 99 174 90" stroke="#ffab8b" stroke-width="1.8" fill="none" opacity=".75" />
          <path d="M24 97 Q100 116 176 97 L174 101 Q100 120 26 101 Z" fill="var(--ghm-brim-lo)" opacity=".55" />
          <path d="M48 99 Q100 108 152 99 Q100 118 48 99 Z" fill="url(#${id}-brim-shade)" opacity=".2" />
        </g>

        <g class="ghm-face">
          <ellipse cx="74" cy="146" rx="12" ry="7" fill="url(#${id}-cheek)" />
          <ellipse cx="126" cy="146" rx="12" ry="7" fill="url(#${id}-cheek)" />
          <g class="ghm-eyes">
            <g class="ghm-eye" transform="translate(79 131)">
              <g class="ghm-lid">
                <ellipse rx="14" ry="15" fill="url(#${id}-sclera)" />
                <g class="ghm-pupil">
                  <circle cy="2" r="7.4" fill="url(#${id}-iris)" />
                  <circle cx="-2.6" cy="-1.5" r="2.6" fill="#ffffff" />
                </g>
              </g>
            </g>
            <g class="ghm-eye" transform="translate(121 131)">
              <g class="ghm-lid">
                <ellipse rx="14" ry="15" fill="url(#${id}-sclera)" />
                <g class="ghm-pupil">
                  <circle cy="2" r="7.4" fill="url(#${id}-iris)" />
                  <circle cx="-2.6" cy="-1.5" r="2.6" fill="#ffffff" />
                </g>
              </g>
            </g>
          </g>
          <path d="M100 143 q3.5 5 0 8" fill="none" stroke="var(--ghm-nose)" stroke-width="2.4" stroke-linecap="round" />
          <path d="M89 155 q11 8 22 1" fill="none" stroke="var(--ghm-mouth)" stroke-width="3" stroke-linecap="round" />
        </g>`
}

const CHARACTERS = {
  cat: { body: catBody, layers: [['.ghm-face', 7, 4.5], ['.ghm-ears', 3.5, 2.2]] },
  agent: { body: agentBody, layers: [['.ghm-face', 7, 4.5], ['.ghm-head', 7, 4.5], ['.ghm-hat', 3.2, 2], ['.ghm-coat', 1.4, 0.9]] },
}

function mascotMarkup(id, character) {
  const preset = CHARACTERS[character] || CHARACTERS.cat
  return `
<div class="ghm-lean">
  <div class="ghm-shadow" aria-hidden="true"></div>
  <div class="ghm-bob" aria-hidden="true">
    <div class="ghm-pop">
      <div class="ghm-stage">
        <svg class="ghm-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
          ${preset.body(id)}
        </svg>
      </div>
    </div>
  </div>
</div>`
}

const DEFAULTS = {
  character: 'cat',
  size: '180px',
  follow: 'page', // page | self | off
  peek: 'off', // off | left | right — «выглядывает» из края экрана
  peekBase: 30, // сколько прячется в покое, % ширины
  peekOut: 4, // сколько остаётся спрятанным, когда курсор рядом, %
  edgeOffset: '8px', // отступ от нижнего края для режима peek
  strength: 1,
  maxYaw: 20,
  maxPitch: 15,
  eyeRange: 5.4,
  blink: true,
  pop: true,
  reducedMotion: 'auto',
}

/**
 * @param {HTMLElement} root
 * @param {Partial<typeof DEFAULTS>} options
 */
export function mountMascot(root, options = {}) {
  if (!root) throw new Error('mountMascot: нужен DOM-элемент')
  ensureStyles()

  const cfg = { ...DEFAULTS, ...options }
  let parts = null
  let reduced = false

  root.classList.add('ghm')
  if (!root.hasAttribute('role')) root.setAttribute('role', 'img')
  if (!root.hasAttribute('aria-label')) root.setAttribute('aria-label', 'Маскот')

  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null

  let x = 0, y = 0, tx = 0, ty = 0
  let reveal = 0, revealTarget = 0
  let raf = 0, last = 0
  let blinkTimer = 0, pokeTimer = 0
  let disposed = false
  let lastPointer = null
  let pokeLinked = false

  const isPeek = () => cfg.peek === 'left' || cfg.peek === 'right'

  function applyRootClasses() {
    root.classList.toggle('ghm--cat', cfg.character !== 'agent')
    root.classList.toggle('ghm--agent', cfg.character === 'agent')
    root.classList.toggle('ghm--peek', isPeek())
    root.classList.toggle('ghm--peek-left', cfg.peek === 'left')
    root.classList.toggle('ghm--peek-right', cfg.peek === 'right')
    if (cfg.size) root.style.setProperty('--ghm-size', toCssSize(cfg.size))
    root.style.setProperty('--ghm-edge-bottom', toCssSize(cfg.edgeOffset))
    if (reduced) root.classList.add('is-static')
  }

  function render() {
    root.innerHTML = mascotMarkup(uid(), cfg.character)
    const preset = CHARACTERS[cfg.character] || CHARACTERS.cat
    parts = {
      svg: root.querySelector('.ghm-svg'),
      lean: root.querySelector('.ghm-lean'),
      shadow: root.querySelector('.ghm-shadow'),
      gloss: root.querySelector('.ghm-gloss'),
      pupils: [...root.querySelectorAll('.ghm-pupil')],
      layers: preset.layers
        .map(([sel, fx, fy]) => ({ el: root.querySelector(sel), fx, fy }))
        .filter((l) => l.el),
    }
    apply()
  }

  function apply() {
    if (!parts) return
    const st = cfg.strength
    const yaw = x * cfg.maxYaw * st
    const pitch = y * cfg.maxPitch * st
    parts.svg.style.transform =
      `translate(${(x * 2).toFixed(2)}%, ${(y * 1.4).toFixed(2)}%) ` +
      `rotateX(${pitch.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg)`

    for (const l of parts.layers) {
      l.el.style.transform = `translate(${(x * l.fx * st).toFixed(2)}px, ${(y * l.fy * st).toFixed(2)}px)`
    }
    if (parts.shadow) {
      parts.shadow.style.transform = `translateX(${(x * 4).toFixed(1)}px) scaleX(${(1 - Math.abs(x) * 0.05).toFixed(3)})`
    }
    if (parts.gloss) {
      parts.gloss.style.transform = `translate(${(-x * 4).toFixed(1)}px, ${(-y * 3).toFixed(1)}px)`
    }

    const px = x * cfg.eyeRange * st
    const py = y * cfg.eyeRange * 0.8 * st
    for (const p of parts.pupils) {
      p.style.transform = `translate(${px.toFixed(2)}px, ${py.toFixed(2)}px)`
    }

    if (parts.lean) {
      if (!isPeek()) {
        parts.lean.style.transform = 'translateX(0)'
      } else {
        const base = clamp(cfg.peekBase / 100, 0, 0.8)
        const out = clamp(cfg.peekOut / 100, 0, 0.8)
        const hidden = base - (base - Math.min(out, base)) * reveal
        const sign = cfg.peek === 'left' ? -1 : 1
        parts.lean.style.transform = `translateX(${(sign * hidden * 100).toFixed(2)}%)`
      }
    }
  }

  function tick(now) {
    raf = 0
    if (disposed) return
    const dt = Math.min(0.064, Math.max(0.001, (now - last) / 1000))
    last = now
    const k = 1 - Math.exp(-dt * 9)
    x = lerp(x, tx, k)
    y = lerp(y, ty, k)
    reveal = lerp(reveal, revealTarget, k)
    if (Math.abs(x - tx) < 0.0015) x = tx
    if (Math.abs(y - ty) < 0.0015) y = ty
    if (Math.abs(reveal - revealTarget) < 0.002) reveal = revealTarget
    apply()
    if (x !== tx || y !== ty || reveal !== revealTarget) raf = requestAnimationFrame(tick)
  }

  function start() {
    if (raf || disposed || reduced) return
    last = performance.now()
    raf = requestAnimationFrame(tick)
  }

  function setTarget(nx, ny) {
    tx = clamp(nx, -1, 1)
    ty = clamp(ny, -1, 1)
    start()
  }

  function pointerToTarget(clientX, clientY) {
    if (isPeek()) {
      const left = cfg.peek === 'left'
      const anchorX = left ? 0 : window.innerWidth
      const r = root.getBoundingClientRect()
      const cy = r.top + r.height / 2
      const nx = clamp((clientX - anchorX) / Math.max(360, window.innerWidth * 0.4), -1, 1)
      const ny = clamp((clientY - cy) / 420, -1, 1)
      const dist = Math.hypot(clientX - anchorX, clientY - cy)
      revealTarget = clamp(1 - dist / 560, 0, 1)
      return [nx, ny]
    }
    const r = root.getBoundingClientRect()
    if (!r.width || !r.height) return [0, 0]
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const rangeX = r.width / 2 + (cfg.follow === 'self' ? 90 : 260)
    const rangeY = r.height / 2 + (cfg.follow === 'self' ? 90 : 260)
    if (cfg.follow === 'self') {
      const inside =
        clientX > r.left - 40 && clientX < r.right + 40 &&
        clientY > r.top - 40 && clientY < r.bottom + 40
      if (!inside) return [0, 0]
    }
    return [(clientX - cx) / rangeX, (clientY - cy) / rangeY]
  }

  function onPointerMove(event) {
    if (reduced || disposed || cfg.follow === 'off') return
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
    lastPointer = { x: event.clientX, y: event.clientY }
    const [nx, ny] = pointerToTarget(event.clientX, event.clientY)
    setTarget(nx, ny)
  }

  function onPointerLeave() {
    lastPointer = null
    revealTarget = 0
    setTarget(0, 0)
  }

  // при скролле элемент уезжает от курсора — пересчитываем взгляд по последней позиции мыши
  function onScroll() {
    if (!lastPointer || reduced || disposed || cfg.follow === 'off' || isPeek()) return
    const [nx, ny] = pointerToTarget(lastPointer.x, lastPointer.y)
    setTarget(nx, ny)
  }

  function onPoke(event) {
    if (reduced || disposed || !cfg.pop) return
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
    root.classList.remove('is-poked')
    void root.offsetWidth
    root.classList.add('is-poked')
    clearTimeout(pokeTimer)
    pokeTimer = window.setTimeout(() => root.classList.remove('is-poked'), 500)
  }

  function scheduleBlink() {
    clearTimeout(blinkTimer)
    if (!cfg.blink || reduced || disposed) return
    blinkTimer = window.setTimeout(() => {
      if (disposed) return
      root.classList.add('is-blinking')
      window.setTimeout(() => root.classList.remove('is-blinking'), 200)
      scheduleBlink()
    }, 2600 + Math.random() * 4200)
  }

  function onMotionChange() {
    reduced = cfg.reducedMotion === true || (cfg.reducedMotion !== false && !!mq && mq.matches)
    root.classList.toggle('is-static', reduced)
    if (reduced) {
      clearTimeout(blinkTimer)
      tx = ty = 0
      x = y = 0
      reveal = 1
      apply()
    } else {
      scheduleBlink()
    }
  }

  function onVisibility() {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    } else if (!reduced) {
      start()
    }
  }

  function bind() {
    const interactive = cfg.follow !== 'off'
    if (interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('scroll', onScroll, { passive: true })
      document.addEventListener('mouseleave', onPointerLeave)
      window.addEventListener('blur', onPointerLeave)
      if (!isPeek()) {
        root.addEventListener('pointerleave', onPointerLeave, { passive: true })
        root.addEventListener('pointerdown', onPoke, { passive: true })
        pokeLinked = true
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    if (mq) {
      if (mq.addEventListener) mq.addEventListener('change', onMotionChange)
      else if (mq.addListener) mq.addListener(onMotionChange)
    }
  }

  reduced = cfg.reducedMotion === true || (cfg.reducedMotion !== false && !!mq && mq.matches)
  applyRootClasses()
  render()
  bind()
  if (reduced) reveal = 1
  apply()
  scheduleBlink()

  return {
    element: root,
    look(nx, ny) {
      setTarget(nx, ny)
    },
    reset() {
      setTarget(0, 0)
      revealTarget = 0
    },
    getOptions() {
      return { ...cfg }
    },
    setColors(vars = {}) {
      for (const [name, value] of Object.entries(vars)) {
        if (value) root.style.setProperty(name, value)
        else root.style.removeProperty(name)
      }
      return this
    },
    setOptions(next = {}) {
      const prevCharacter = cfg.character
      const prevPeek = cfg.peek
      Object.assign(cfg, next)
      if (next.size) root.style.setProperty('--ghm-size', toCssSize(next.size))
      if (next.edgeOffset) root.style.setProperty('--ghm-edge-bottom', toCssSize(next.edgeOffset))
      if (next.character && next.character !== prevCharacter) {
        applyRootClasses()
        render()
      }
      if (next.peek && next.peek !== prevPeek) {
        applyRootClasses()
        x = y = tx = ty = 0
        reveal = revealTarget = 0
        if (pokeLinked) {
          root.removeEventListener('pointerleave', onPointerLeave)
          root.removeEventListener('pointerdown', onPoke)
          pokeLinked = false
        }
        if (!isPeek()) {
          root.addEventListener('pointerleave', onPointerLeave, { passive: true })
          root.addEventListener('pointerdown', onPoke, { passive: true })
          pokeLinked = true
        }
        apply()
      }
      if (next.blink === false) {
        clearTimeout(blinkTimer)
        root.classList.remove('is-blinking')
      }
      if (next.reducedMotion !== undefined) {
        if (next.reducedMotion === true) {
          reduced = true
          root.classList.add('is-static')
          clearTimeout(blinkTimer)
          tx = ty = x = y = 0
          reveal = 1
          apply()
        } else if (next.reducedMotion === false) {
          reduced = false
          root.classList.remove('is-static')
          scheduleBlink()
        }
      }
      apply()
      return this
    },
    destroy() {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      clearTimeout(blinkTimer)
      clearTimeout(pokeTimer)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('mouseleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('blur', onPointerLeave)
      root.removeEventListener('pointerleave', onPointerLeave)
      root.removeEventListener('pointerdown', onPoke)
      if (mq) {
        if (mq.removeEventListener) mq.removeEventListener('change', onMotionChange)
        else if (mq.removeListener) mq.removeListener(onMotionChange)
      }
      root.innerHTML = ''
      root.classList.remove(
        'ghm', 'ghm--cat', 'ghm--agent', 'ghm--peek', 'ghm--peek-left', 'ghm--peek-right',
        'is-static', 'is-blinking', 'is-poked',
      )
    },
  }
}

// Класс объявляем только в браузере: иначе модуль падает при SSR (Nuxt, SSR Vue).
function defineMascotElement() {
  if (typeof window === 'undefined' || typeof HTMLElement === 'undefined') return
  if (customElements.get('gh-mascot')) return

  class GhMascotElement extends HTMLElement {
    static get observedAttributes() {
      return ['character', 'peek', 'follow', 'size', 'strength', 'blink', 'edge-offset']
    }

    connectedCallback() {
      if (this._api) return
      this._api = mountMascot(this, this._readOptions())
    }

    disconnectedCallback() {
      this._api?.destroy()
      this._api = null
    }

    attributeChangedCallback() {
      if (this._api) this._api.setOptions(this._readOptions())
    }

    _readOptions() {
      const blink = this.getAttribute('blink')
      const strength = parseFloat(this.getAttribute('strength'))
      return {
        character: this.getAttribute('character') || DEFAULTS.character,
        peek: this.getAttribute('peek') || DEFAULTS.peek,
        follow: this.getAttribute('follow') || DEFAULTS.follow,
        size: this.getAttribute('size') || DEFAULTS.size,
        edgeOffset: this.getAttribute('edge-offset') || DEFAULTS.edgeOffset,
        strength: Number.isFinite(strength) ? strength : DEFAULTS.strength,
        blink: blink === null ? DEFAULTS.blink : blink !== 'false',
      }
    }
  }

  customElements.define('gh-mascot', GhMascotElement)
}

defineMascotElement()
