/**
 * panels-mascot-3d.js — панели 3D-маскота.
 *  • mountUserPanel()          — пользователь: карусели «кто / шляпа / предмет» + цвета.
 *  • mountDevPanelDeveloper()  — разработчик: профили по персонажам, отдельная настройка
 *                                каждого предмета, пропорции, «с краю», реплика, сохранения.
 */
import { MASCOT_3D_CHARACTERS, MASCOT_3D_HATS, MASCOT_3D_ITEMS, MASCOT_3D_MASKS, MASCOT_3D_MOUTHS, MASCOT_3D_EAR_ACCESSORIES, MASCOT_3D_NOSE_ACCESSORIES, MASCOT_3D_EYE_ACCESSORIES, MASCOT_3D_LEG_ACCESSORIES, MASCOT_3D_PART_SOURCES } from './mascot-3d.js'

const STYLE_ID = 'm3dp-styles'
const PROFILES_KEY = 'm3d:profiles-v2'
const PRESETS_KEY = 'm3d:presets-v2'
const USER_COLORS_KEY = 'm3d:user-colors'

const CSS = `
.m3dp { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif; font-size: 13px; color: #efeaff; line-height: 1.35; }
.m3dp *, .m3dp *::before, .m3dp *::after { box-sizing: border-box; }
.m3dp__card { background: #17131f; border: 1px solid rgba(255,255,255,.1); border-radius: 18px; box-shadow: 0 26px 70px -24px rgba(0,0,0,.7); overflow: hidden; display: flex; flex-direction: column; max-height: calc(100vh - 32px); }
.m3dp__head { display: flex; align-items: center; gap: 8px; padding: 12px 14px; background: #1e1930; border-bottom: 1px solid rgba(255,255,255,.07); }
.m3dp__dot { width: 8px; height: 8px; border-radius: 50%; background: #f4623a; box-shadow: 0 0 0 4px rgba(244,98,58,.15); flex: 0 0 auto; }
.m3dp__title { font-weight: 700; }
.m3dp__sub { color: #9c92bd; font-size: 11px; text-transform: uppercase; letter-spacing: .04em; margin-right: auto; }
.m3dp__icon { appearance: none; border: 0; background: transparent; color: #b9b0d6; font: inherit; font-size: 16px; width: 26px; height: 26px; border-radius: 7px; cursor: pointer; flex: 0 0 auto; }
.m3dp__icon:hover { background: rgba(255,255,255,.08); color: #fff; }
.m3dp__body { padding: 10px 14px 14px; overflow: auto; flex: 1 1 auto; min-height: 0; }
.m3dp__row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 0; }
.m3dp__label { color: #bdb4d8; white-space: nowrap; }
.m3dp__carousel { display: flex; align-items: center; gap: 6px; }
.m3dp__arrow { appearance: none; border: 1px solid rgba(255,255,255,.14); background: #251f38; color: #efeaff; width: 28px; height: 28px; border-radius: 8px; cursor: pointer; font-size: 15px; line-height: 1; flex: 0 0 auto; }
.m3dp__arrow:hover { background: #322a4c; }
.m3dp__value { min-width: 112px; text-align: center; font-size: 12px; color: #fff; }
.m3dp__colors { display: flex; gap: 10px; justify-content: flex-end; }
.m3dp__swatch { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 10px; color: #9c92bd; }
.m3dp__swatch input { width: 42px; height: 26px; padding: 0; border: 1px solid rgba(255,255,255,.16); border-radius: 7px; background: transparent; cursor: pointer; }
.m3dp__hint { font-size: 11px; color: #8f86ae; line-height: 1.5; margin-top: 8px; }
.m3dp__section { margin: 12px 0 4px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,.08); color: #f7f1ff; font-size: 11px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; }
.m3dp select, .m3dp input[type="text"] { width: 100%; padding: 6px 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,.12); background: #241f38; color: #f2eeff; font: inherit; font-size: 12px; min-width: 0; }
.m3dp input[type="range"] { width: 100%; accent-color: #f4623a; }
.m3dp__slider { display: grid; grid-template-columns: 1fr 96px 40px; align-items: center; gap: 8px; padding: 3px 0; }
.m3dp__slider span:first-child { color: #bdb4d8; font-size: 12px; }
.m3dp__num { text-align: right; color: #a99fd0; font-size: 11px; font-variant-numeric: tabular-nums; }
.m3dp__foot { display: flex; gap: 8px; padding: 10px 14px 14px; border-top: 1px solid rgba(255,255,255,.07); flex-wrap: wrap; }
.m3dp__btn { flex: 1; appearance: none; border: 1px solid rgba(255,255,255,.14); background: transparent; color: #e8e2ff; font: inherit; font-size: 11px; font-weight: 600; padding: 8px 8px; border-radius: 9px; cursor: pointer; white-space: nowrap; }
.m3dp__btn:hover { background: rgba(255,255,255,.06); }
.m3dp__btn--accent { background: #f4623a; border-color: #f4623a; color: #1a0f0a; }
.m3dp__btn--accent:hover { background: #ff754f; }
.m3dp__mini { flex: 0 0 auto; padding: 6px 8px; }
.m3dp--dev { position: fixed; right: 16px; bottom: 16px; z-index: 1000; width: 620px; max-width: calc(100vw - 32px); }
.m3dp--dev .m3dp__body { max-height: calc(100vh - 170px); }
.m3dp__parts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px 10px; padding: 2px 0 8px; }
.m3dp__part { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #cfc7e6; cursor: pointer; }
.m3dp__part input { accent-color: #f4623a; }
.m3dp__partcell { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.m3dp__partcell select { font-size: 10px; padding: 1px 2px; height: 20px; }
.m3dp__cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 18px; align-items: start; }
.m3dp--dev .m3dp__slider { grid-template-columns: 1fr 86px 34px; gap: 6px; }
@media (max-width: 700px) { .m3dp__cols { grid-template-columns: 1fr; } .m3dp--dev { width: calc(100vw - 32px); } }
`

function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = CSS
  document.head.appendChild(style)
}

const COLOR_DEFAULTS = {
  dog: { fur: '#c8813f', hat: '#6b6b3a', accent: '#f4623a' },
  cat: { fur: '#d8c6ff', hat: '#6b6b3a', accent: '#f7a6c9' },
  human: { fur: '#f0c49a', hat: '#2e3a55', accent: '#f4623a' },
  pig: { fur: '#f7b6c8', hat: '#6b6b3a', accent: '#f4623a' },
  skeleton: { fur: '#efe9dc', hat: '#3b2f4a', accent: '#f4623a' },
  snowman: { fur: '#f4f7ff', hat: '#2e3a55', accent: '#f4623a' },
  rabbit: { fur: '#f3eee6', hat: '#6b6b3a', accent: '#5f9e6e' },
  cow: { fur: '#ffffff', hat: '#6b6b3a', accent: '#1f6f68' },
  panda: { fur: '#ffffff', hat: '#6b6b3a', accent: '#1f6f68' },
}

const SHAPE_FIELDS = [
  ['headScale', 'Голова', 0.7, 1.3],
  ['bodyScale', 'Тело', 0.7, 1.3],
  ['overallScale', 'Общий размер', 0.6, 1.6],
  ['armLength', 'Длина рук', 0.5, 1.4],
  ['armThickness', 'Толщина рук', 0.5, 1.8],
  ['armSpread', 'Расстояние рук', -0.4, 0.4],
  ['armAngle', 'Угол рук', -0.9, 0.9],
  ['legLength', 'Длина ног', 0.5, 1.5],
  ['legSpread', 'Расстояние ног', 0, 0.5],
  ['eyeScale', 'Размер глаз', 0.6, 1.5],
  ['earScale', 'Размер ушей', 0.6, 1.6],
  ['browAngle', 'Угол бровей', -0.6, 0.6],
  ['browThickness', 'Толщина бровей', 0.4, 2.2],
]

const ZERO_SHAPE_KEYS = new Set(['armSpread', 'legSpread', 'armAngle', 'browAngle'])

const EXTRA_FIELDS = [
  ['itemLeft', 'Левая рука', MASCOT_3D_ITEMS],
  ['earAccessory', 'Уши', MASCOT_3D_EAR_ACCESSORIES],
  ['noseAccessory', 'Нос', MASCOT_3D_NOSE_ACCESSORIES],
  ['eyeAccessory', 'Глаза', MASCOT_3D_EYE_ACCESSORIES],
  ['legAccessory', 'Третья нога', MASCOT_3D_LEG_ACCESSORIES],
]

const EXTRA_SCALE_FIELDS = [
  ['itemLeft', 'Левая рука'], ['ear', 'Уши'], ['nose', 'Нос'], ['eyes', 'Глаза'], ['leg', 'Третья нога'],
]

const PART_FIELDS = [
  ['head', 'Голова'], ['hair', 'Волосы'], ['body', 'Тело'], ['brows', 'Брови'], ['ears', 'Уши'],
  ['eyes', 'Глаза'], ['pupils', 'Зрачки'], ['nose', 'Нос'], ['mouth', 'Рот'],
  ['leftArm', 'Левая рука'], ['rightArm', 'Правая рука'], ['leftLeg', 'Левая нога'],
  ['rightLeg', 'Правая нога'], ['middleLeg', 'Средняя нога'], ['tail', 'Хвост'],
]

const ACCESSORY_FIELDS = [
  ['scale', 'Размер', 0.4, 1.8],
  ['y', 'Сдвиг Y', -0.6, 0.6],
  ['z', 'Сдвиг Z', -0.6, 0.6],
  ['rx', 'Наклон X', -0.8, 0.8],
  ['rz', 'Наклон Z', -0.8, 0.8],
]

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback } catch (e) { return fallback }
}
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch (e) { /* ignore */ } }
const clone = (value) => JSON.parse(JSON.stringify(value))
const labelOf = (list, id) => list.find((x) => x.id === id)?.label || id

function blankProfile() {
  return { shape: {}, hats: {}, items: {}, masks: {}, parts: {}, extras: {}, extraScale: {}, colors: null }
}

function readProfiles() {
  const data = load(PROFILES_KEY, {})
  for (const c of MASCOT_3D_CHARACTERS) {
    if (!data[c.id]) data[c.id] = blankProfile()
  }
  return data
}

// ────────────────────────────────────────────────────────────────────────
// Пользовательская панель
// ────────────────────────────────────────────────────────────────────────
export function mountUserPanel({ target, mount = document.body, onChange = null, visible = null } = {}) {
  ensureStyles()
  const opts = target?.getOptions?.() || {}
  let profiles = readProfiles()
  const savedColors = load(USER_COLORS_KEY, {})
  const presets = load(PRESETS_KEY, [])

  const state = { character: opts.character || 'dog', hat: opts.hat || 'fedora', item: opts.item || 'magnifier', mask: opts.mask || 'none', visible: visible !== false }

  const host = document.createElement('div')
  host.className = 'm3dp'
  host.innerHTML = `
    <div class="m3dp__card">
      <header class="m3dp__head">
        <span class="m3dp__dot"></span>
        <span class="m3dp__title">Маскот</span>
        <span class="m3dp__sub">настрой</span>
      </header>
      <div class="m3dp__body">
        ${['character', 'hat', 'item', 'mask'].map((key) => `
          <div class="m3dp__row" data-row="${key}">
            <span class="m3dp__label">${key === 'character' ? 'Кто это?' : key === 'hat' ? 'На голове' : key === 'mask' ? 'На лице' : 'В руке'}</span>
            <div class="m3dp__carousel">
              <button class="m3dp__arrow" data-dir="-1" type="button">‹</button>
              <span class="m3dp__value" data-value></span>
              <button class="m3dp__arrow" data-dir="1" type="button">›</button>
            </div>
          </div>`).join('')}
        <div class="m3dp__row">
          <span class="m3dp__label">Цвета</span>
          <div class="m3dp__colors" data-colors></div>
        </div>
        <div class="m3dp__row">
          <span class="m3dp__label">Показывать аватар</span>
          <input type="checkbox" data-visible ${state.visible ? 'checked' : ''} style="width:auto;accent-color:#f4623a" />
        </div>
        <div class="m3dp__hint">Листайте стрелками — персонаж, шляпа и предмет меняются сразу.</div>
      </div>
    </div>`
  mount.appendChild(host)

  const lists = { character: MASCOT_3D_CHARACTERS, hat: MASCOT_3D_HATS, item: MASCOT_3D_ITEMS, mask: MASCOT_3D_MASKS }
  const valueEl = (row) => host.querySelector(`[data-row="${row}"] [data-value]`)

  function colorsFor(character) {
    const profile = profiles[character] || blankProfile()
    return savedColors[character] || profile.colors || COLOR_DEFAULTS[character] || COLOR_DEFAULTS.dog
  }

  function renderColors() {
    const map = colorsFor(state.character)
    const labels = { fur: 'Основной', hat: 'Шляпа', accent: 'Акцент' }
    const wrap = host.querySelector('[data-colors]')
    wrap.innerHTML = Object.entries(labels).map(([key, label]) => `
      <label class="m3dp__swatch">
        <input type="color" data-color="${key}" value="${map[key] || '#ffffff'}" />
        <span>${label}</span>
      </label>`).join('')
    wrap.querySelectorAll('[data-color]').forEach((input) => {
      input.addEventListener('input', () => {
        savedColors[state.character] = { ...colorsFor(state.character), [input.dataset.color]: input.value }
        save(USER_COLORS_KEY, savedColors)
        target?.setColors(savedColors[state.character], true)
        notify()
      })
    })
  }

  function applySelection() {
    profiles = readProfiles()
    const profile = profiles[state.character] || blankProfile()
    target?.setOptions?.({
      character: state.character,
      hat: state.hat,
      item: state.item,
      mask: state.mask,
      shape: profile.shape || {},
      hatTransform: profile.hats?.[state.hat] || null,
      itemTransform: profile.items?.[state.item] || null,
      maskTransform: profile.masks?.[state.mask] || null,
      parts: profile.parts || {},
      ...(profile.extras || {}),
      extraScale: profile.extraScale || {},
    })
    target?.setColors?.(colorsFor(state.character), true)
    for (const key of ['character', 'hat', 'item', 'mask']) {
      valueEl(key).textContent = labelOf(lists[key], state[key])
    }
    renderColors()
    applyVisibility()
    notify()
  }

  function notify() {
    if (!onChange) return
    onChange({
      character: state.character, hat: state.hat, item: state.item, mask: state.mask,
      visible: state.visible, colors: { ...colorsFor(state.character) },
    })
  }

  function applyVisibility() {
    if (target?.element) target.element.style.visibility = state.visible ? '' : 'hidden'
  }

  host.addEventListener('change', (event) => {
    const el = event.target.closest('[data-visible]')
    if (!el) return
    state.visible = el.checked
    applyVisibility()
    notify()
  })

  host.addEventListener('click', (event) => {
    const arrow = event.target.closest('.m3dp__arrow')
    if (!arrow) return
    const row = arrow.closest('[data-row]').dataset.row
    const list = lists[row]
    const idx = list.findIndex((x) => x.id === state[row])
    state[row] = list[(idx + Number(arrow.dataset.dir) + list.length) % list.length].id
    applySelection()
  })

  applySelection()

  return {
    element: host,
    getState() { return { ...state } },
    refresh() { applySelection() },
    destroy() { host.remove() },
  }
}

// ────────────────────────────────────────────────────────────────────────
// Панель разработчика
// ────────────────────────────────────────────────────────────────────────
export function mountDevPanelDeveloper({ target, mount = document.body } = {}) {
  ensureStyles()
  const opts = target?.getOptions?.() || {}
  const profiles = readProfiles()
  let presets = load(PRESETS_KEY, [])

  let character = opts.character || 'dog'
  let hat = opts.hat || 'fedora'
  let item = opts.item || 'magnifier'
  let mask = opts.mask || 'none'
  let shape = { ...(opts.shape || {}) }
  let hatTransform = { ...(opts.hatTransform || {}) }
  let itemTransform = { ...(opts.itemTransform || {}) }
  let maskTransform = { ...(opts.maskTransform || {}) }
  let parts = { ...(opts.parts || {}) }
  let extras = {
    itemLeft: opts.itemLeft || 'none', earAccessory: opts.earAccessory || 'none',
    noseAccessory: opts.noseAccessory || 'none', eyeAccessory: opts.eyeAccessory || 'none',
    legAccessory: opts.legAccessory || 'none',
  }
  let extraScale = { itemLeft: 1, ear: 1, nose: 1, eyes: 1, leg: 1, ...(opts.extraScale || {}) }

  const host = document.createElement('div')
  host.className = 'm3dp m3dp--dev'
  host.innerHTML = `
    <div class="m3dp__card">
      <header class="m3dp__head">
        <span class="m3dp__dot"></span>
        <span class="m3dp__title">Маскот</span>
        <span class="m3dp__sub">developer</span>
        <button class="m3dp__icon" data-act="close" type="button" title="Закрыть">×</button>
      </header>
      <div class="m3dp__body">
        <div class="m3dp__row">
          <span class="m3dp__label">Персонаж</span>
          <div style="flex:1"><select data-field="character">
            ${MASCOT_3D_CHARACTERS.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
          </select></div>
        </div>

        <div class="m3dp__section">Профиль персонажа</div>
        <div class="m3dp__row">
          <select data-presets style="flex:1"></select>
          <button class="m3dp__btn m3dp__mini" data-act="loadPreset" type="button">Загрузить</button>
          <button class="m3dp__btn m3dp__mini" data-act="deletePreset" type="button">×</button>
        </div>
        <div class="m3dp__row">
          <input type="text" data-name placeholder="Имя профиля" style="flex:1" />
          <button class="m3dp__btn m3dp__mini" data-act="savePreset" type="button">Сохранить</button>
        </div>

        <div class="m3dp__section">Части</div>
        <div class="m3dp__parts">
          ${PART_FIELDS.map(([id, label]) => `
            <div class="m3dp__partcell">
              <label class="m3dp__part"><input type="checkbox" data-part="${id}" />${label}</label>
              ${id === 'mouth' ? '' : `<select data-part-variant="${id}">
                <option value="native">родной</option>
                ${(MASCOT_3D_PART_SOURCES[id] || []).map((cid) => `<option value="${cid}">${labelOf(MASCOT_3D_CHARACTERS, cid)}</option>`).join('')}
              </select>`}
            </div>`).join('')}
        </div>
        <div class="m3dp__row"><span class="m3dp__label">Рот</span><div style="flex:1"><select data-field="mouthVariant">
          ${MASCOT_3D_MOUTHS.map((m) => `<option value="${m.id}">${m.label}</option>`).join('')}
        </select></div></div>

        <div class="m3dp__section">Аксессуары</div>
        ${EXTRA_FIELDS.map(([key, label, list]) => `
          <div class="m3dp__row"><span class="m3dp__label">${label}</span><div style="flex:1"><select data-field="${key}">
            ${list.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
          </select></div></div>`).join('')}
        ${EXTRA_SCALE_FIELDS.map(([key, label]) => `
          <div class="m3dp__slider">
            <span>${label}</span>
            <input type="range" data-extra-scale="${key}" min="0.4" max="2" step="0.01" />
            <span class="m3dp__num" data-extra-out="${key}"></span>
          </div>`).join('')}

        <div class="m3dp__cols">
          <div>
            <div class="m3dp__section">Аватар</div>
            ${SHAPE_FIELDS.map(([key, label, min, max]) => `
              <div class="m3dp__slider">
                <span>${label}</span>
                <input type="range" data-group="shape" data-key="${key}" min="${min}" max="${max}" step="0.01" />
                <span class="m3dp__num" data-out="shape:${key}"></span>
              </div>`).join('')}
          </div>
          <div>
        <div class="m3dp__section">Шляпа</div>
        <div class="m3dp__row"><span class="m3dp__label">Модель</span><div style="flex:1"><select data-field="hat">
          ${MASCOT_3D_HATS.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
        </select></div></div>
        ${ACCESSORY_FIELDS.map(([key, label, min, max]) => `
          <div class="m3dp__slider">
            <span>${label}</span>
            <input type="range" data-group="hat" data-key="${key}" min="${min}" max="${max}" step="0.01" />
            <span class="m3dp__num" data-out="hat:${key}"></span>
          </div>`).join('')}

        <div class="m3dp__section">Предмет в руке</div>
        <div class="m3dp__row"><span class="m3dp__label">Модель</span><div style="flex:1"><select data-field="item">
          ${MASCOT_3D_ITEMS.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
        </select></div></div>
        ${ACCESSORY_FIELDS.map(([key, label, min, max]) => `
          <div class="m3dp__slider">
            <span>${label}</span>
            <input type="range" data-group="item" data-key="${key}" min="${min}" max="${max}" step="0.01" />
            <span class="m3dp__num" data-out="item:${key}"></span>
          </div>`).join('')}

        <div class="m3dp__section">Маска</div>
        <div class="m3dp__row"><span class="m3dp__label">Модель</span><div style="flex:1"><select data-field="mask">
          ${MASCOT_3D_MASKS.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
        </select></div></div>
        ${ACCESSORY_FIELDS.map(([key, label, min, max]) => `
          <div class="m3dp__slider">
            <span>${label}</span>
            <input type="range" data-group="mask" data-key="${key}" min="${min}" max="${max}" step="0.01" />
            <span class="m3dp__num" data-out="mask:${key}"></span>
          </div>`).join('')}

          </div>
        </div>

        <div class="m3dp__section">Сцена</div>
        <div class="m3dp__slider">
          <span>Размер</span>
          <input type="range" data-field="size" min="160" max="520" step="4" />
          <span class="m3dp__num" data-out="size"></span>
        </div>
        <div class="m3dp__row"><span class="m3dp__label">С краю</span><div style="flex:1"><select data-field="peek">
          <option value="off">Нет</option>
          <option value="left">Слева</option>
          <option value="right">Справа</option>
          <option value="bottom">Снизу</option>
        </select></div></div>
        <div class="m3dp__slider">
          <span>Выглядывание</span>
          <input type="range" data-field="peekBase" min="0" max="60" step="1" />
          <span class="m3dp__num" data-out="peekBase"></span>
        </div>
        <div class="m3dp__row">
          <span class="m3dp__label">Тело при «снизу»</span>
          <input type="checkbox" data-field="peekBody" style="width:auto;accent-color:#f4623a" />
        </div>

        <div class="m3dp__section">Реплика</div>
        <div class="m3dp__row">
          <input type="text" data-speech placeholder="Hi !" value="Hi !" style="flex:1" />
          <button class="m3dp__btn m3dp__mini" data-act="say" type="button">Сказать</button>
          <button class="m3dp__btn m3dp__mini" data-act="hideSpeech" type="button">×</button>
        </div>
        <div class="m3dp__hint">Все правки сохраняются в профиль персонажа. «Сохранить» создаёт именованный пресет, который можно быстро переключать.</div>
      </div>
      <div class="m3dp__foot">
        <button class="m3dp__btn" data-act="copy" type="button">JSON</button>
        <button class="m3dp__btn" data-act="reset" type="button">Сброс предмета</button>
        <button class="m3dp__btn" data-act="resetAvatar" type="button">Сбросить аватар</button>
      </div>
    </div>`
  mount.appendChild(host)

  const field = (name) => host.querySelector(`[data-field="${name}"]`)
  const out = (name) => host.querySelector(`[data-out="${name}"]`)

  field('character').value = character
  field('hat').value = hat
  field('item').value = item
  field('size').value = parseInt(opts.size) || 320
  field('peek').value = opts.peek || 'off'
  field('peekBase').value = opts.peekBase ?? 30

  function profile() {
    if (!profiles[character]) profiles[character] = blankProfile()
    return profiles[character]
  }

  function persist() {
    save(PROFILES_KEY, profiles)
  }

  function syncShape() {
    for (const [key] of SHAPE_FIELDS) {
      const input = host.querySelector(`[data-group="shape"][data-key="${key}"]`)
      input.value = shape[key] ?? (ZERO_SHAPE_KEYS.has(key) ? 0 : 1)
      out('shape:' + key).textContent = Number(input.value).toFixed(2)
    }
  }

  function syncTransform(group, transform) {
    for (const [key] of ACCESSORY_FIELDS) {
      const input = host.querySelector(`[data-group="${group}"][data-key="${key}"]`)
      input.value = transform[key] ?? (key === 'scale' ? 1 : 0)
      out(`${group}:${key}`).textContent = Number(input.value).toFixed(2)
    }
  }

  function syncParts() {
    const available = target?.getOptions?.().availableParts || {}
    for (const [id] of PART_FIELDS) {
      const input = host.querySelector(`[data-part="${id}"]`)
      if (input) {
        const explicit = parts[id]?.on
        const hasVariant = parts[id]?.variant && parts[id].variant !== 'native'
        input.checked = explicit !== undefined ? explicit !== false : (hasVariant || available[id] !== false)
      }
      const variant = host.querySelector(`[data-part-variant="${id}"]`)
      if (variant) variant.value = parts[id]?.variant || 'native'
    }
    const variant = field('mouthVariant')
    if (variant) variant.value = parts.mouth?.variant || 'native'
  }

  function syncExtras() {
    for (const [key] of EXTRA_FIELDS) {
      const select = field(key)
      if (select) select.value = extras[key] || 'none'
    }
    for (const [key] of EXTRA_SCALE_FIELDS) {
      const input = host.querySelector(`[data-extra-scale="${key}"]`)
      if (input) {
        input.value = extraScale[key] ?? 1
        const o = host.querySelector(`[data-extra-out="${key}"]`)
        if (o) o.textContent = Number(input.value).toFixed(2)
      }
    }
  }

  function syncScene() {
    out('size').textContent = field('size').value + 'px'
    out('peekBase').textContent = field('peekBase').value + '%'
    if (field('peekBody')) field('peekBody').checked = target?.getOptions?.().peekBody !== false
  }

  function syncPresets() {
    const select = host.querySelector('[data-presets]')
    select.innerHTML = presets.length
      ? presets.map((p) => `<option value="${p.id}">${p.name} · ${labelOf(MASCOT_3D_CHARACTERS, p.character)}</option>`).join('')
      : '<option value="">— нет сохранений —</option>'
  }

  function applyAll(extra = {}) {
    target?.setOptions?.({
      character,
      hat,
      item,
      mask,
      ...extras,
      extraScale,
      parts,
      shape,
      hatTransform,
      itemTransform,
      maskTransform,
      size: Number(field('size').value),
      peek: field('peek').value,
      peekBase: Number(field('peekBase').value),
      peekBody: field('peekBody') ? field('peekBody').checked : true,
      ...extra,
    })
    const effective = target?.getOptions?.() || {}
    if (effective.shape) shape = { ...effective.shape }
    if (effective.hatTransform) hatTransform = { ...effective.hatTransform }
    if (effective.itemTransform) itemTransform = { ...effective.itemTransform }
    if (effective.maskTransform) maskTransform = { ...effective.maskTransform }
    if (effective.parts) parts = JSON.parse(JSON.stringify(effective.parts))
    for (const [key] of EXTRA_FIELDS) if (effective[key]) extras[key] = effective[key]
    if (effective.extraScale) extraScale = { ...extraScale, ...effective.extraScale }
    profile().shape = { ...shape }
    profile().hats[hat] = { ...hatTransform }
    profile().items[item] = { ...itemTransform }
    profile().masks[mask] = { ...maskTransform }
    profile().parts = JSON.parse(JSON.stringify(parts))
    profile().extras = { ...extras }
    profile().extraScale = { ...extraScale }
    profile().colors = profile().colors || null
    persist()
    syncShape()
    syncTransform('hat', hatTransform)
    syncTransform('item', itemTransform)
    syncTransform('mask', maskTransform)
    syncParts()
    syncExtras()
    syncScene()
  }

  function loadCharacter(next) {
    character = next
    field('character').value = next
    const p = profile()
    shape = { ...(p.shape || {}) }
    hatTransform = { ...(p.hats?.[hat] || {}) }
    itemTransform = { ...(p.items?.[item] || {}) }
    maskTransform = { ...(p.masks?.[mask] || {}) }
    parts = JSON.parse(JSON.stringify(p.parts || {}))
    extras = { itemLeft: 'none', earAccessory: 'none', noseAccessory: 'none', eyeAccessory: 'none', legAccessory: 'none', ...(p.extras || {}) }
    extraScale = { itemLeft: 1, ear: 1, nose: 1, eyes: 1, leg: 1, ...(p.extraScale || {}) }
    applyAll()
  }

  function loadHat(next) {
    hat = next
    field('hat').value = next
    const stored = profile().hats?.[hat]
    hatTransform = stored ? { ...stored } : null
    target?.setOptions?.({ hat, hatTransform })
    const effective = target?.getOptions?.() || {}
    hatTransform = effective.hatTransform ? { ...effective.hatTransform } : { ...hatTransform }
    profile().hats[hat] = { ...hatTransform }
    persist()
    syncTransform('hat', hatTransform)
  }

  function loadItem(next) {
    item = next
    field('item').value = next
    const stored = profile().items?.[item]
    itemTransform = stored ? { ...stored } : null
    target?.setOptions?.({ item, itemTransform })
    const effective = target?.getOptions?.() || {}
    itemTransform = effective.itemTransform ? { ...effective.itemTransform } : { ...itemTransform }
    profile().items[item] = { ...itemTransform }
    persist()
    syncTransform('item', itemTransform)
  }

  function loadMask(next) {
    mask = next
    field('mask').value = next
    const stored = profile().masks?.[mask]
    maskTransform = stored ? { ...stored } : null
    target?.setOptions?.({ mask, maskTransform })
    const effective = target?.getOptions?.() || {}
    maskTransform = effective.maskTransform ? { ...effective.maskTransform } : { ...maskTransform }
    profile().masks[mask] = { ...maskTransform }
    persist()
    syncTransform('mask', maskTransform)
  }

  // начальные значения
  {
    const p = profile()
    shape = { ...(p.shape || {}), ...shape }
    const eff = target?.getOptions?.() || {}
    if (eff.hatTransform) hatTransform = { ...eff.hatTransform }
    if (eff.itemTransform) itemTransform = { ...eff.itemTransform }
    if (eff.maskTransform) maskTransform = { ...eff.maskTransform }
    parts = JSON.parse(JSON.stringify(p.parts || eff.parts || {}))
    extras = { ...extras, ...(p.extras || {}), ...Object.fromEntries(EXTRA_FIELDS.map(([k]) => [k, eff[k] || extras[k]])) }
    extraScale = { ...extraScale, ...(p.extraScale || {}) }
    syncShape()
    syncTransform('hat', hatTransform)
    syncTransform('item', itemTransform)
    syncTransform('mask', maskTransform)
    syncParts()
    syncExtras()
    syncScene()
    syncPresets()
  }

  let timer = 0
  host.addEventListener('input', (event) => {
    const el = event.target
    if (el.matches('[data-group="shape"]')) {
      shape[el.dataset.key] = Number(el.value)
      out('shape:' + el.dataset.key).textContent = Number(el.value).toFixed(2)
      profile().shape = { ...shape }
      persist()
      clearTimeout(timer)
      timer = setTimeout(() => target?.setOptions?.({ shape }), 90)
    } else if (el.matches('[data-group="hat"]')) {
      hatTransform[el.dataset.key] = Number(el.value)
      out('hat:' + el.dataset.key).textContent = Number(el.value).toFixed(2)
      profile().hats[hat] = { ...hatTransform }
      persist()
      target?.setOptions?.({ hatTransform })
    } else if (el.matches('[data-group="item"]')) {
      itemTransform[el.dataset.key] = Number(el.value)
      out('item:' + el.dataset.key).textContent = Number(el.value).toFixed(2)
      profile().items[item] = { ...itemTransform }
      persist()
      target?.setOptions?.({ itemTransform })
    } else if (el.matches('[data-group="mask"]')) {
      maskTransform[el.dataset.key] = Number(el.value)
      out('mask:' + el.dataset.key).textContent = Number(el.value).toFixed(2)
      profile().masks[mask] = { ...maskTransform }
      persist()
      target?.setOptions?.({ maskTransform })
    } else if (el.matches('[data-extra-scale]')) {
      const key = el.dataset.extraScale
      extraScale[key] = Number(el.value)
      const o = host.querySelector(`[data-extra-out="${key}"]`)
      if (o) o.textContent = Number(el.value).toFixed(2)
      profile().extraScale = { ...extraScale }
      persist()
      target?.setOptions?.({ extraScale })
    } else if (el.matches('[data-part]')) {
      const id = el.dataset.part
      parts[id] = { ...(parts[id] || {}), on: el.checked }
      profile().parts = JSON.parse(JSON.stringify(parts))
      persist()
      target?.setOptions?.({ parts })
    } else if (el.matches('[data-field="size"]')) {
      syncScene()
      target?.setOptions?.({ size: Number(el.value) })
    } else if (el.matches('[data-field="peekBase"]')) {
      syncScene()
      target?.setOptions?.({ peekBase: Number(el.value) })
    } else if (el.matches('[data-field="peekBody"]')) {
      target?.setOptions?.({ peekBody: el.checked })
    }
  })

  host.addEventListener('change', (event) => {
    const el = event.target
    if (el.matches('[data-field="character"]')) loadCharacter(el.value)
    else if (el.matches('[data-field="hat"]')) loadHat(el.value)
    else if (el.matches('[data-field="item"]')) loadItem(el.value)
    else if (el.matches('[data-field="mask"]')) loadMask(el.value)
    else if (el.matches('[data-field="itemLeft"], [data-field="earAccessory"], [data-field="noseAccessory"], [data-field="eyeAccessory"], [data-field="legAccessory"]')) {
      const key = el.dataset.field
      extras[key] = el.value
      profile().extras = { ...extras }
      persist()
      target?.setOptions?.({ [key]: el.value })
    }
    else if (el.matches('[data-part-variant]')) {
      const id = el.dataset.partVariant
      parts[id] = { ...(parts[id] || {}), on: parts[id]?.on !== false, variant: el.value }
      profile().parts = JSON.parse(JSON.stringify(parts))
      persist()
      target?.setOptions?.({ parts })
    }
    else if (el.matches('[data-field="mouthVariant"]')) {
      parts.mouth = { ...(parts.mouth || {}), on: parts.mouth?.on !== false, variant: el.value }
      profile().parts = JSON.parse(JSON.stringify(parts))
      persist()
      target?.setOptions?.({ parts })
    }
    else if (el.matches('[data-field="peek"]')) {
      target?.setOptions?.({ peek: el.value, edgeOffset: 0 })
    }
  })

  host.addEventListener('click', async (event) => {
    const act = event.target.closest('[data-act]')?.dataset.act
    if (act === 'close') host.remove()
    if (act === 'say') {
      const text = host.querySelector('[data-speech]').value.trim()
      target?.say?.(text || 'Hi !', 5000)
    }
    if (act === 'hideSpeech') target?.say?.('')
    if (act === 'savePreset') {
      const name = host.querySelector('[data-name]').value.trim() || `Профиль ${presets.length + 1}`
      presets.unshift({ id: String(Date.now()), name, character, profile: clone(profile()) })
      presets = presets.slice(0, 30)
      save(PRESETS_KEY, presets)
      syncPresets()
      host.querySelector('[data-name]').value = ''
    }
    if (act === 'loadPreset') {
      const id = host.querySelector('[data-presets]').value
      const preset = presets.find((p) => p.id === id)
      if (preset) {
        profiles[preset.character] = clone(preset.profile)
        persist()
        if (preset.character !== character) {
          character = preset.character
          field('character').value = character
        }
        const p = profile()
        shape = { ...(p.shape || {}) }
        hatTransform = { ...(p.hats?.[hat] || {}) }
        itemTransform = { ...(p.items?.[item] || {}) }
        maskTransform = { ...(p.masks?.[mask] || {}) }
        parts = JSON.parse(JSON.stringify(p.parts || {}))
        extras = { itemLeft: 'none', earAccessory: 'none', noseAccessory: 'none', eyeAccessory: 'none', legAccessory: 'none', ...(p.extras || {}) }
        extraScale = { itemLeft: 1, ear: 1, nose: 1, eyes: 1, leg: 1, ...(p.extraScale || {}) }
        applyAll()
      }
    }
    if (act === 'deletePreset') {
      const id = host.querySelector('[data-presets]').value
      presets = presets.filter((p) => p.id !== id)
      save(PRESETS_KEY, presets)
      syncPresets()
    }
    if (act === 'resetAvatar') {
      profiles[character] = blankProfile()
      shape = {}
      hatTransform = null
      itemTransform = null
      maskTransform = null
      parts = {}
      extras = { itemLeft: 'none', earAccessory: 'none', noseAccessory: 'none', eyeAccessory: 'none', legAccessory: 'none' }
      extraScale = { itemLeft: 1, ear: 1, nose: 1, eyes: 1, leg: 1 }
      target?.setOptions?.({
        character, hat, item, mask, parts: {}, shape: {}, hatTransform: null, itemTransform: null, maskTransform: null,
        ...extras, extraScale,
      })
      target?.setColors?.({}, true)
      const userColors = load(USER_COLORS_KEY, {})
      delete userColors[character]
      save(USER_COLORS_KEY, userColors)
      const effective = target?.getOptions?.() || {}
      shape = { ...(effective.shape || {}) }
      hatTransform = { ...(effective.hatTransform || {}) }
      itemTransform = { ...(effective.itemTransform || {}) }
      maskTransform = { ...(effective.maskTransform || {}) }
      parts = JSON.parse(JSON.stringify(effective.parts || {}))
      for (const [key] of EXTRA_FIELDS) extras[key] = effective[key] || 'none'
      if (effective.extraScale) extraScale = { ...extraScale, ...effective.extraScale }
      const p = profile()
      p.shape = { ...shape }
      p.hats[hat] = { ...hatTransform }
      p.items[item] = { ...itemTransform }
      p.masks[mask] = { ...maskTransform }
      p.parts = JSON.parse(JSON.stringify(parts))
      p.extras = { ...extras }
      p.extraScale = { ...extraScale }
      p.colors = null
      persist()
      syncShape()
      syncTransform('hat', hatTransform)
      syncTransform('item', itemTransform)
      syncTransform('mask', maskTransform)
      syncParts()
      syncExtras()
    }
    if (act === 'reset') {
      hatTransform = { scale: 1, y: 0, z: 0, rx: 0, rz: 0 }
      itemTransform = { scale: 1, y: 0, z: 0, rx: 0, rz: 0 }
      profile().hats[hat] = { ...hatTransform }
      profile().items[item] = { ...itemTransform }
      persist()
      target?.setOptions?.({ hatTransform, itemTransform })
      syncTransform('hat', hatTransform)
      syncTransform('item', itemTransform)
    }
    if (act === 'copy') {
      const data = target?.getOptions?.() || {}
      const text = JSON.stringify({
        character: data.character, hat: data.hat, item: data.item, mask: data.mask, itemLeft: data.itemLeft,
        earAccessory: data.earAccessory, noseAccessory: data.noseAccessory, eyeAccessory: data.eyeAccessory, legAccessory: data.legAccessory,
        shape: data.shape, parts: data.parts, extraScale: data.extraScale, hatTransform: data.hatTransform, itemTransform: data.itemTransform, maskTransform: data.maskTransform,
      }, null, 2)
      try { await navigator.clipboard.writeText(text) } catch (e) { /* ignore */ }
      const btn = host.querySelector('[data-act="copy"]')
      btn.textContent = 'Скопировано'
      setTimeout(() => { btn.textContent = 'JSON' }, 1200)
    }
  })

  return {
    element: host,
    getConfig() { return { character, hat, item, mask, parts, extras, extraScale, shape, hatTransform, itemTransform, maskTransform } },
    destroy() { host.remove() },
  }
}
