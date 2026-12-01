// src/components/SpecialAirPlane/airplaneData.js
export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Собирает вопрос из правильного глагола + 3 ложных ответа */
export function buildQuestion(correctVerb, allVerbs) {
  const wrong = shuffle(
    allVerbs.filter(v => v.past !== correctVerb.past)
  ).slice(0, 3).map(v => v.past)
  const answers = shuffle([correctVerb.past, ...wrong])
  return {
    prompt: correctVerb.base,
    answer: correctVerb.past,
    options: answers,
  }
}

/** Парсит ?words=go:went,run:ran из URL */
export function parseWordsFromUrl(raw) {
  if (!raw) return null
  try {
    const parts = decodeURIComponent(raw).split(',')
    const out = []
    for (const p of parts) {
      const [base, past] = p.split(':')
      if (base && past) out.push({ base: base.trim(), past: past.trim() })
    }
    return out.length > 0 ? out : null
  } catch {
    return null
  }
}
