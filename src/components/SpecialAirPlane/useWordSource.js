// src/components/SpecialAirPlane/useWordSource.js
import { ref } from 'vue'
import { AIRPLANE_FALLBACK, toVerbObjects } from './airplaneFallback'

const FALLBACK_VERBS = toVerbObjects(AIRPLANE_FALLBACK)

/**
 * Универсальная загрузка слов для игры.
 *
 * Приоритет:
 *   1. options.words  (массив [{base, past}] — самый высокий)
 *   2. options.sheetId + options.sheetRange (Google Sheets)
 *   3. options.url (fetch JSON — например, с твоего бэкенда)
 *   4. FALLBACK_VERBS (встроенные глаголы)
 *
 * Возвращает:
 *   { verbs: ref<Array<{base, past}>>, source: ref<string>, loading: ref<bool> }
 */
export function useWordSource(options = {}) {
  const verbs = ref([])
  const source = ref('unknown')
  const loading = ref(true)
  const error = ref('')

  async function load() {
    loading.value = true
    error.value = ''

    // 1. Прямо переданные слова
    if (Array.isArray(options.words) && options.words.length > 0) {
      verbs.value = normalizeWords(options.words)
      source.value = 'props'
      loading.value = false
      return
    }

    // 2. Google Sheets
    if (options.sheetId) {
      try {
        const parsed = await loadFromGoogleSheets(
          options.sheetId,
          options.sheetRange || 'A:B',
        )
        if (parsed.length > 0) {
          verbs.value = parsed
          source.value = 'google-sheets'
          loading.value = false
          return
        }
      } catch (e) {
        console.warn('[wordSource] Google Sheets failed:', e)
        error.value = String(e)
      }
    }

    // 3. URL (JSON)
    if (options.url) {
      try {
        const res = await fetch(options.url)
        if (res.ok) {
          const data = await res.json()
          const parsed = normalizeWords(data)
          if (parsed.length > 0) {
            verbs.value = parsed
            source.value = 'url'
            loading.value = false
            return
          }
        }
      } catch (e) {
        console.warn('[wordSource] URL failed:', e)
        error.value = String(e)
      }
    }

    // 4. Fallback
    verbs.value = FALLBACK_VERBS
    source.value = 'fallback'
    loading.value = false
  }

  // ⬇️ ВОТ ЭТОГО НЕ ХВАТАЛО
  // Запускаем загрузку сразу при создании
  load()

  return { verbs, source, loading, error, reload: load }
}

// ─── Хелперы ───

function normalizeWords(raw) {
  // Поддерживаем:
  //   [['go','went'], ...]
  //   [{base:'go', past:'went'}, ...]
  //   [{prompt:'go', answer:'went'}, ...]
  //   [{present:'go', past:'went'}, ...]
  if (!Array.isArray(raw)) return []
  const out = []
  for (const item of raw) {
    if (Array.isArray(item) && item.length >= 2) {
      out.push({ base: String(item[0]).trim(), past: String(item[1]).trim() })
    } else if (item && typeof item === 'object') {
      const base = item.base ?? item.present ?? item.prompt ?? item.word ?? item.front
      const past = item.past ?? item.answer ?? item.translation ?? item.back
      if (base && past) out.push({ base: String(base).trim(), past: String(past).trim() })
    }
  }
  return out
}

async function loadFromGoogleSheets(sheetId, range) {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&range=${range}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Sheets HTTP ${res.status}`)
  const text = await res.text()

  // Google оборачивает JSON в `/*O_o*/\ngoogle.visualization.Query.setResponse({...});`
  const match = text.match(/setResponse\(([\s\S]+)\)/)
  if (!match) throw new Error('Bad Sheets response')
  const data = JSON.parse(match[1])

  const rows = data?.table?.rows || []
  return rows
    .map(r => {
      const cells = (r.c || []).map(c => c?.v ?? '')
      return { base: String(cells[0] || '').trim(), past: String(cells[1] || '').trim() }
    })
    .filter(r => r.base && r.past)
}
