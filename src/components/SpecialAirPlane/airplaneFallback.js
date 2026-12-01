// src/components/SpecialAirPlane/airplaneFallback.js
// Fallback: используется, если не удалось загрузить слова извне.
// Формат пар: [present, past]
export const AIRPLANE_FALLBACK = [
  ['give',      'gave'],
  ['leave',     'left'],
  ['come back', 'came back'],
  ['cut',       'cut'],
  ['sing',      'sang'],
  ['see',       'saw'],
  ['run',       'ran'],
  ['make',      'made'],
  ['hurt',      'hurt'],
  ['forget',    'forgot'],
  ['sleep',     'slept'],
  ['put',       'put'],
  ['buy',       'bought'],
  ['fall',      'fell'],
  ['sit',       'sat'],
  ['think',     'thought'],
  ['read',      'read'],
  ['burn',      'burnt'],
  ['say',       'said'],
  ['know',      'knew'],
  ['hear',      'heard'],
  ['wear',      'wore'],
  ['draw',      'drew'],
  ['meet',      'met'],
  ['find',      'found'],
  ['get',       'got'],
  ['tell',      'told'],
  ['break',     'broke'],
  ['wake up',   'woke up'],
  ['feel',      'felt'],
  ['fly',       'flew'],
]

export function toVerbObjects(pairs) {
  return pairs.map(([base, past]) => ({ base, past }))
}
