/**
 * useMascotAvatar.js — выбор аватара пользователя (без бэкенда).
 * Пока хранится в localStorage; когда появится API, меняются только load/save.
 */
const KEY = 'm3d:selection'

export const MASCOT_SELECTION_DEFAULT = {
  character: 'snowman',
  hat: 'winter',
  item: 'none',
  mask: 'none',
  visible: true,
}

export function loadMascotSelection() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null')
    return { ...MASCOT_SELECTION_DEFAULT, ...(raw || {}) }
  } catch (e) {
    return { ...MASCOT_SELECTION_DEFAULT }
  }
}

export function saveMascotSelection(selection = {}) {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      character: selection.character || MASCOT_SELECTION_DEFAULT.character,
      hat: selection.hat || MASCOT_SELECTION_DEFAULT.hat,
      item: selection.item || MASCOT_SELECTION_DEFAULT.item,
      mask: selection.mask || MASCOT_SELECTION_DEFAULT.mask,
      visible: selection.visible !== false,
    }))
  } catch (e) { /* localStorage может быть недоступен */ }
}

let PROFILE_DEFAULTS = {}

/** Позволяет зашить заводские настройки для всех пользователей (см. README). */
export function setMascotProfileDefaults(defaults = {}) {
  PROFILE_DEFAULTS = defaults || {}
}

export function loadMascotProfile(character) {
  let stored = {}
  try {
    stored = JSON.parse(localStorage.getItem('m3d:profiles-v2') || '{}')[character] || {}
  } catch (e) { stored = {} }
  const base = PROFILE_DEFAULTS[character] || {}
  const merge = (a, b) => ({ ...(a || {}), ...(b || {}) })
  const mergeDeep = (a, b) => {
    const out = { ...(a || {}) }
    for (const key of Object.keys(b || {})) {
      out[key] = (key === 'shape' || key === 'hats' || key === 'items' || key === 'masks') ? merge(a?.[key], b?.[key]) : b[key]
    }
    return out
  }
  const profile = mergeDeep(base, stored)
  return {
    shape: profile.shape || {},
    hats: profile.hats || {},
    items: profile.items || {},
    masks: profile.masks || {},
    parts: profile.parts || {},
    extras: profile.extras || {},
    extraScale: profile.extraScale || {},
    colors: profile.colors || null,
  }
}

export function clearMascotSelection() {
  try { localStorage.removeItem(KEY) } catch (e) { /* ignore */ }
}
