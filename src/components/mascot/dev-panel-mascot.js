/**
 * dev-panel-mascot.js — dev-панель для настройки маскотов.
 * Крутилки живьём применяются к маскоту и к превью внутри панели,
 * кнопка «Скопировать» отдаёт готовый HTML-сниппет.
 *
 * Зависимостей нет, стили инжектятся один раз. Панель — только для разработки:
 * в прод её не подключайте.
 */

import { mountMascot, MASCOT_CHARACTERS } from './gh-mascot.js'

const PANEL_STYLE_ID = 'gh-mascot-devpanel-styles'
const LS_KEY = 'ghm-devpanel-v1'

const COLORS = {
  cat: [
    { name: '--ghm-body', label: 'Тело', fallback: '#ddceff' },
    { name: '--ghm-ear-inner', label: 'Уши', fallback: '#f8b9d9' },
    { name: '--ghm-iris', label: 'Глаза', fallback: '#241a3f' },
  ],
  agent: [
    { name: '--ghm-brim', label: 'Козырёк', fallback: '#f4623a' },
    { name: '--ghm-cap', label: 'Кепка', fallback: '#12161b' },
    { name: '--ghm-patch', label: 'Нашивка', fallback: '#1f6f68' },
  ],
}

const PANEL_CSS = `
.ghmdp {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1000;
  width: 304px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;
  font-size: 13px;
  color: #efeaff;
  line-height: 1.35;
  -webkit-font-smoothing: antialiased;
}

.ghmdp *, .ghmdp *::before, .ghmdp *::after { box-sizing: border-box; }

.ghmdp__card {
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - 32px);
  background: #16131f;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 26px 70px -24px rgba(0, 0, 0, 0.75);
  overflow: hidden;
}

.ghmdp__head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 12px 11px 14px;
  background: #1e1930;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  cursor: default;
}

.ghmdp__dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #f4623a;
  box-shadow: 0 0 0 4px rgba(244, 98, 58, 0.15);
  flex: 0 0 auto;
}

.ghmdp__title { font-weight: 700; letter-spacing: 0.01em; }
.ghmdp__sub { color: #9c92bd; font-size: 11px; margin-right: auto; letter-spacing: 0.03em; text-transform: uppercase; }

.ghmdp__icon {
  appearance: none; border: 0; background: transparent;
  color: #b9b0d6; font: inherit; font-size: 16px; line-height: 1;
  width: 26px; height: 26px; border-radius: 7px; cursor: pointer;
}
.ghmdp__icon:hover { background: rgba(255, 255, 255, 0.08); color: #fff; }

.ghmdp__body {
  padding: 10px 14px 14px;
  overflow: auto;
  flex: 1 1 auto;
  min-height: 0;
}

.ghmdp__preview {
  height: 132px;
  margin: 4px 0 10px;
  border-radius: 12px;
  background: radial-gradient(120% 90% at 70% 10%, #2b2244, #141020 70%);
  display: grid;
  place-items: center;
  overflow: hidden;
}

.ghmdp__row {
  display: grid;
  grid-template-columns: 1fr 136px;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
}

.ghmdp__label { color: #c9c0e4; }

.ghmdp__control { display: flex; align-items: center; gap: 8px; justify-content: flex-end; }

.ghmdp select {
  width: 100%;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #241f38;
  color: #f2eeff;
  font: inherit;
  font-size: 12px;
  outline: none;
}

.ghmdp input[type="range"] {
  width: 100%;
  accent-color: #f4623a;
}

.ghmdp input[type="checkbox"] {
  width: 16px; height: 16px;
  accent-color: #f4623a;
}

.ghmdp__num {
  min-width: 42px;
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: #a99fd0;
  font-size: 12px;
}

.ghmdp__colors { display: flex; gap: 8px; justify-content: flex-end; }

.ghmdp__swatch {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  font-size: 10px; color: #9c92bd;
}

.ghmdp select,
.ghmdp input,
.ghmdp button,
.ghmdp label { cursor: auto; }

.ghmdp__btn,
.ghmdp__icon,
.ghmdp select,
.ghmdp input[type="range"],
.ghmdp input[type="color"],
.ghmdp input[type="checkbox"] { cursor: pointer; }

.ghmdp__swatch input[type="color"] {
  width: 42px; height: 26px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 7px;
  background: transparent;
  cursor: pointer;
}

.ghmdp__foot {
  display: flex;
  gap: 8px;
  padding: 10px 14px 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}

.ghmdp__btn {
  flex: 1;
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: transparent;
  color: #e8e2ff;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  padding: 8px 10px;
  border-radius: 9px;
  cursor: pointer;
}

.ghmdp__btn:hover { background: rgba(255, 255, 255, 0.06); }

.ghmdp__btn--accent {
  background: #f4623a;
  border-color: #f4623a;
  color: #1a0f0a;
}
.ghmdp__btn--accent:hover { background: #ff754f; }

.ghmdp.is-collapsed .ghmdp__body,
.ghmdp.is-collapsed .ghmdp__foot { display: none; }

.ghmdp__row.is-disabled { opacity: 0.4; pointer-events: none; }
`

function ensurePanelStyles() {
  if (document.getElementById(PANEL_STYLE_ID)) return
  const style = document.createElement('style')
  style.id = PANEL_STYLE_ID
  style.textContent = PANEL_CSS
  document.head.appendChild(style)
}

const characterOptions = MASCOT_CHARACTERS
  .map((c) => `<option value="${c.id}">${c.label}</option>`)
  .join('')

const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]))

/**
 * @param {{ target?: object, mount?: HTMLElement, persist?: boolean }} params
 * target — то, что вернул mountMascot (необязательно: тогда панель крутит только своё превью).
 */
export function mountDevPanel({ target = null, mount = document.body, persist = true, onClose = null } = {}) {
  ensurePanelStyles()

  const host = document.createElement('div')
  host.className = 'ghmdp'
  host.innerHTML = `
    <div class="ghmdp__card" role="dialog" aria-label="Настройка маскота">
      <header class="ghmdp__head">
        <span class="ghmdp__dot"></span>
        <span class="ghmdp__title">Маскот</span>
        <span class="ghmdp__sub">dev</span>
        <button type="button" class="ghmdp__icon" data-act="collapse" title="Свернуть">–</button>
        <button type="button" class="ghmdp__icon" data-act="close" title="Закрыть">×</button>
      </header>
      <div class="ghmdp__body">
        <div class="ghmdp__preview" data-preview></div>

        <div class="ghmdp__row">
          <span class="ghmdp__label">Персонаж</span>
          <div class="ghmdp__control">
            <select data-field="character">${characterOptions}</select>
          </div>
        </div>

        <div class="ghmdp__row">
          <span class="ghmdp__label">Сторона экрана</span>
          <div class="ghmdp__control">
            <select data-field="peek">
              <option value="off">Не выглядывает</option>
              <option value="left">Слева</option>
              <option value="right">Справа</option>
            </select>
          </div>
        </div>

        <div class="ghmdp__row" data-row="peekBase">
          <span class="ghmdp__label">Выглядывание</span>
          <div class="ghmdp__control">
            <input type="range" data-field="peekBase" min="10" max="55" step="1" />
            <span class="ghmdp__num" data-out="peekBase"></span>
          </div>
        </div>

        <div class="ghmdp__row">
          <span class="ghmdp__label">Размер</span>
          <div class="ghmdp__control">
            <input type="range" data-field="size" min="100" max="360" step="4" />
            <span class="ghmdp__num" data-out="size"></span>
          </div>
        </div>

        <div class="ghmdp__row">
          <span class="ghmdp__label">Слежение</span>
          <div class="ghmdp__control">
            <select data-field="follow">
              <option value="page">Везде</option>
              <option value="self">Только рядом</option>
              <option value="off">Выкл</option>
            </select>
          </div>
        </div>

        <div class="ghmdp__row">
          <span class="ghmdp__label">Амплитуда</span>
          <div class="ghmdp__control">
            <input type="range" data-field="strength" min="0.4" max="1.8" step="0.1" />
            <span class="ghmdp__num" data-out="strength"></span>
          </div>
        </div>

        <div class="ghmdp__row">
          <span class="ghmdp__label">Отступ снизу</span>
          <div class="ghmdp__control">
            <input type="range" data-field="edgeOffset" min="0" max="160" step="4" />
            <span class="ghmdp__num" data-out="edgeOffset"></span>
          </div>
        </div>

        <div class="ghmdp__row">
          <span class="ghmdp__label">Моргание</span>
          <div class="ghmdp__control">
            <input type="checkbox" data-field="blink" />
          </div>
        </div>

        <div class="ghmdp__row">
          <span class="ghmdp__label">Прыжок по клику</span>
          <div class="ghmdp__control">
            <input type="checkbox" data-field="pop" />
          </div>
        </div>

        <div class="ghmdp__row">
          <span class="ghmdp__label">Цвета</span>
          <div class="ghmdp__colors" data-colors></div>
        </div>
      </div>
      <footer class="ghmdp__foot">
        <button type="button" class="ghmdp__btn ghmdp__btn--accent" data-act="copy">Скопировать код</button>
        <button type="button" class="ghmdp__btn" data-act="reset">Сбросить</button>
      </footer>
    </div>`
  mount.appendChild(host)

  const field = (name) => host.querySelector(`[data-field="${name}"]`)
  const out = (name) => host.querySelector(`[data-out="${name}"]`)

  const previewEl = document.createElement('div')
  host.querySelector('[data-preview]').appendChild(previewEl)
  const preview = mountMascot(previewEl, {
    character: 'cat',
    size: '110px',
    follow: 'self',
    blink: true,
    pop: true,
  })

  const state = {
    character: 'cat',
    peek: 'off',
    peekBase: 30,
    size: 200,
    follow: 'page',
    strength: 1,
    edgeOffset: 8,
    blink: true,
    pop: true,
    colors: {
      cat: Object.fromEntries(COLORS.cat.map((c) => [c.name, c.fallback])),
      agent: Object.fromEntries(COLORS.agent.map((c) => [c.name, c.fallback])),
    },
  }

  const readNumber = (value) => {
    const n = parseFloat(String(value))
    return Number.isFinite(n) ? n : null
  }

  function hydrate() {
    const fromTarget = target?.getOptions?.()
    if (fromTarget) {
      if (fromTarget.character) state.character = fromTarget.character
      if (fromTarget.peek) state.peek = fromTarget.peek
      if (readNumber(fromTarget.size)) state.size = Math.round(readNumber(fromTarget.size))
      if (fromTarget.follow) state.follow = fromTarget.follow
      if (typeof fromTarget.strength === 'number') state.strength = fromTarget.strength
      if (typeof fromTarget.peekBase === 'number') state.peekBase = fromTarget.peekBase
      if (readNumber(fromTarget.edgeOffset) !== null) state.edgeOffset = readNumber(fromTarget.edgeOffset)
      if (typeof fromTarget.blink === 'boolean') state.blink = fromTarget.blink
      if (typeof fromTarget.pop === 'boolean') state.pop = fromTarget.pop
    }

    if (persist) {
      try {
        const saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null')
        if (saved) Object.assign(state, saved, {
          colors: { ...state.colors, ...(saved.colors || {}) },
        })
      } catch (e) { /* localStorage может быть недоступен */ }
    }

    if (target?.element) {
      const cs = getComputedStyle(target.element)
      for (const set of Object.values(COLORS)) {
        for (const c of set) {
          const value = cs.getPropertyValue(c.name).trim()
          if (value) {
            const key = set === COLORS.cat ? 'cat' : 'agent'
            state.colors[key][c.name] = value
          }
        }
      }
    }
  }

  function renderColors() {
    const wrap = host.querySelector('[data-colors]')
    wrap.innerHTML = COLORS[state.character].map((c) => `
      <label class="ghmdp__swatch" title="${escapeHtml(c.label)}">
        <input type="color" data-color="${c.name}" value="${escapeHtml(state.colors[state.character][c.name])}" />
        <span>${escapeHtml(c.label)}</span>
      </label>`).join('')
    wrap.querySelectorAll('[data-color]').forEach((input) => {
      input.addEventListener('input', () => {
        state.colors[state.character][input.dataset.color] = input.value
        applyColors()
        save()
      })
    })
  }

  function applyColors() {
    const map = state.colors[state.character]
    preview.setColors(map)
    target?.setColors?.(map)
  }

  function syncUI() {
    field('character').value = state.character
    field('peek').value = state.peek
    field('peekBase').value = state.peekBase
    field('size').value = state.size
    field('follow').value = state.follow
    field('strength').value = state.strength
    field('edgeOffset').value = state.edgeOffset
    field('blink').checked = state.blink
    field('pop').checked = state.pop
    out('peekBase').textContent = state.peekBase + '%'
    out('size').textContent = state.size + 'px'
    out('strength').textContent = Number(state.strength).toFixed(1)
    out('edgeOffset').textContent = state.edgeOffset + 'px'
    const row = host.querySelector('[data-row="peekBase"]')
    row.classList.toggle('is-disabled', state.peek === 'off')
    renderColors()
  }

  function options() {
    return {
      character: state.character,
      peek: state.peek,
      peekBase: state.peekBase,
      size: state.size + 'px',
      follow: state.follow,
      strength: state.strength,
      edgeOffset: state.edgeOffset + 'px',
      blink: state.blink,
      pop: state.pop,
    }
  }

  function apply() {
    const opts = options()
    target?.setOptions?.(opts)
    preview.setOptions({ ...opts, peek: 'off', size: '110px' })
    applyColors()
    syncUI()
    save()
  }

  function save() {
    if (!persist) return
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state))
    } catch (e) { /* ignore */ }
  }

  function snippet() {
    const attrs = [
      `character="${state.character}"`,
      state.peek !== 'off' ? `peek="${state.peek}"` : '',
      `size="${state.size}"`,
      `follow="${state.follow}"`,
      `strength="${state.strength}"`,
    ].filter(Boolean).join(' ')
    const colors = Object.entries(state.colors[state.character])
      .map(([k, v]) => `${k}:${v}`)
      .join(';')
    return `<gh-mascot ${attrs} style="${colors}"></gh-mascot>`
  }

  async function copy() {
    const text = snippet()
    try {
      await navigator.clipboard.writeText(text)
    } catch (e) {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try { document.execCommand('copy') } catch (err) { /* ignore */ }
      ta.remove()
    }
    const btn = host.querySelector('[data-act="copy"]')
    btn.textContent = 'Скопировано ✓'
    setTimeout(() => { btn.textContent = 'Скопировать код' }, 1400)
  }

  host.addEventListener('click', (event) => {
    const act = event.target.closest('[data-act]')?.dataset.act
    if (act === 'close') destroy()
    if (act === 'collapse') host.classList.toggle('is-collapsed')
    if (act === 'copy') copy()
    if (act === 'reset') {
      Object.assign(state, {
        character: 'cat', peek: 'off', peekBase: 30, size: 200,
        follow: 'page', strength: 1, edgeOffset: 8, blink: true, pop: true,
      })
      apply()
    }
  })

  field('character').addEventListener('change', (e) => { state.character = e.target.value; apply() })
  field('peek').addEventListener('change', (e) => { state.peek = e.target.value; apply() })
  field('follow').addEventListener('change', (e) => { state.follow = e.target.value; apply() })
  field('peekBase').addEventListener('input', (e) => { state.peekBase = Number(e.target.value); apply() })
  field('size').addEventListener('input', (e) => { state.size = Number(e.target.value); apply() })
  field('strength').addEventListener('input', (e) => { state.strength = Number(e.target.value); apply() })
  field('edgeOffset').addEventListener('input', (e) => { state.edgeOffset = Number(e.target.value); apply() })
  field('blink').addEventListener('change', (e) => { state.blink = e.target.checked; apply() })
  field('pop').addEventListener('change', (e) => { state.pop = e.target.checked; apply() })

  hydrate()
  if (!MASCOT_CHARACTERS.some((c) => c.id === state.character)) state.character = 'cat'
  syncUI()
  apply()

  let closed = false
  function destroy() {
    if (closed) return
    closed = true
    preview.destroy()
    host.remove()
    if (typeof onClose === 'function') onClose()
  }

  return {
    element: host,
    getConfig() { return { ...state, snippet: snippet() } },
    destroy,
  }
}
