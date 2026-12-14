/**
 * useMascotAvatar.js — выбор аватара пользователя (без бэкенда).
 * Пока хранится в localStorage; когда появится API, меняются только load/save.
 */
const KEY = 'm3d:selection'

export const MASCOT_SELECTION_DEFAULT = {
  character: 'dog',
  hat: 'fedora',
  item: 'magnifier',
  mask: 'none',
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
    }))
  } catch (e) { /* localStorage может быть недоступен */ }
}

export function clearMascotSelection() {
  try { localStorage.removeItem(KEY) } catch (e) { /* ignore */ }
}
