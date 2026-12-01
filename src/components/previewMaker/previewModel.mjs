export const gameTypes = [
  { id: 'dialSafe', title: 'Код сейфа', description: 'Совмести перевод с меткой, чтобы отпереть засов.' },
  { id: 'find-pairs-easy', title: 'Обезвредь бомбу', description: 'Найди английский перевод и выбери правильный провод.' },
  { id: 'wordSearch', title: 'Слова в руинах', description: 'Найди слова на поле и подтверди их перевод.' },
  { id: 'spellingAgent', title: 'Агент-шпион', description: 'Восстанови слово по буквам, используя перевод и произношение.' },

  { id: 'sentenceOrder', title: 'Собери предложение', description: 'Перетяни слова в правильном порядке, чтобы собрать фразу.' },
];

// ============================================================
// ОБЩИЕ ХЕЛПЕРЫ (объявлены ДО использования)
// ============================================================
const text = value => typeof value === 'string' ? value.trim() : '';
const wordPattern = /^[a-z]+(?:['’-][a-z]+)*$/i;
const imagePattern = /^(?:https?:\/\/|blob:|data:image\/|\/|\.{1,2}\/)|\.(?:png|jpe?g|gif|webp|avif|svg)(?:[?#].*)?$/i;

function uniqueBy(rows, key) {
  const seen = new Set();
  return rows.filter(row => {
    const value = key(row);
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

// ============================================================
// ПРЕВЬЮ ДЛЯ SENTENCE ORDER
// ============================================================
const sentencePattern = /^[a-z][a-z\s'’,.!?-]*$/i;

function normalizeSentences(rows) {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap(row => {
    const eng = text(row?.eng);
    const ru = text(row?.ru) || text(row?.rus);
    if (!eng || !sentencePattern.test(eng)) return [];
    const words = eng.trim().split(/\s+/).filter(Boolean);
    if (words.length < 2) return [];
    return [{ eng, ru, words }];
  });
}

function sentencePreview(rows) {
  const sentences = normalizeSentences(rows);
  if (!sentences.length) return null;

  const best = [...sentences]
      .filter(s => s.words.length >= 2 && s.words.length <= 5)
      .sort((a, b) => a.words.length - b.words.length)[0]
    ?? sentences[0];

  const shuffled = [...best.words];
  if (shuffled.length > 1) {
    const first = shuffled.shift();
    shuffled.push(first);
  }

  return {
    translation: best.ru,
    words: shuffled.map((word, index) => ({ id: index, word })),
  };
}

export function buildSentencePreviews(rows, availableGames) {
  const preview = sentencePreview(rows);
  if (!preview) return [];
  if (availableGames && !availableGames.includes('sentenceOrder')) return [];
  const game = gameTypes.find(g => g.id === 'sentenceOrder');
  if (!game) return [];
  return [{ ...game, preview }];
}

// ============================================================
// ПРЕВЬЮ ДЛЯ SPELLING AGENT (spell-it)
// ============================================================
// Слово на лёгком уровне: убираем , . ; и пробелы (как в GameSpellingAgent)
const cleanSpellingWord = (word) => word.replace(/[,;.]/g, '').trim();

function spellingStructure(word) {
  const clean = cleanSpellingWord(word);
  return [...clean].map(ch =>
    ch === ' ' ? { char: ' ', isSpace: true } : { char: ch.toUpperCase(), isSpace: false },
  );
}

// Перемешивание + гарантия, что первая буква не окажется первой (как в smartShuffle)
function smartShuffleLetters(letters, firstLetter) {
  const result = [...letters];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  if (firstLetter && result.includes(firstLetter) && result[0] === firstLetter && result.length > 1) {
    [result[0], result[1]] = [result[1], result[0]];
  }
  return result;
}

function spellingPreview(rows) {
  const words = rows.flatMap(row => {
    const eng = text(row?.eng);
    const ru = text(row?.ru) || text(row?.rus);
    if (!eng || !ru) return [];
    const clean = cleanSpellingWord(eng);
    // берём слова длиной 3–10, чтобы влезло в превью
    if (clean.length < 3 || clean.length > 10) return [];
    return [{
      eng: clean,
      ru,
      hint: text(row?.hint),
      image: imagePattern.test(text(row?.taskPicture)) ? text(row?.taskPicture) : '',
    }];
  });
  if (!words.length) return null;

  // самое короткое — лучше смотрится
  const word = [...words].sort((a, b) => a.eng.length - b.eng.length)[0];

  const structure = spellingStructure(word.eng);
  const firstLetter = structure.find(item => !item.isSpace)?.char ?? null;

  // на лёгком уровне буквы = буквы слова, перемешанные
  const lettersOnly = structure.filter(item => !item.isSpace).map(item => item.char);
  const tiles = smartShuffleLetters(lettersOnly, firstLetter);

  return {
    translation: word.ru,
    hint: word.hint,
    image: word.image,
    // 🆕 в превью слоты показываем как «?», чтобы не раскрывать ответ
    slots: structure.map(item => ({
      char: item.isSpace ? ' ' : '?',
      isSpace: item.isSpace,
    })),
    tiles: tiles.map((value, index) => ({ id: index, value })),
  };
}

export function buildSpellingPreviews(rows, availableGames) {
  const preview = spellingPreview(rows);
  if (!preview) return [];
  if (availableGames && !availableGames.includes('spellingAgent')) return [];
  const game = gameTypes.find(g => g.id === 'spellingAgent');
  if (!game) return [];
  return [{ ...game, preview }];
}


// ============================================================
// ПРЕВЬЮ ДЛЯ SHORT-WORDS-DATA
// ============================================================
function normalize(rows) {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap(row => {
    const eng = text(row?.eng);
    const ru = text(row?.ru) || text(row?.rus);
    const media = text(row?.taskPicture);
    if (!eng || (!ru && !media)) return [];
    const image = imagePattern.test(media) ? media : '';
    const letters = wordPattern.test(eng) ? eng.replace(/[^a-z]/gi, '').toUpperCase() : '';
    return [{ eng, ru, image, media, hint: text(row?.hint), letters }];
  });
}

function wordGrid(rows) {
  const words = uniqueBy(rows.filter(row => row.letters.length >= 3 && row.letters.length <= 13),
    row => row.letters).slice(0, 3);
  if (!words.length) return null;

  const size = Math.max(8, ...words.map(word => word.letters.length));
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const letters = Array.from({ length: size * size }, (_, index) =>
    alphabet[(index * 31 + Math.floor(index / size) * 3) % alphabet.length]);
  const paths = words.map((word, index) => {
    const row = 1 + index * 2;
    const offset = Math.floor((size - word.letters.length) / 2);
    return [...word.letters].map((letter, letterIndex) => {
      const cell = row * size + offset + letterIndex;
      letters[cell] = letter;
      return cell;
    });
  });
  return { size, letters, words, highlighted: paths[0] };
}

export const gameRouteSlugs = {
  dialSafe: 'dial-safe',
  'find-pairs-easy': 'find-pairs',
  wordSearch: 'word-search',
  sentenceOrder: 'word-order-sortable',
  spellingAgent: 'spell-it',
};

export function buildPreviews(rows, availableGames) {
  const words = normalize(rows);
  const translated = uniqueBy(words.filter(word => word.ru), word => word.ru.toLowerCase());
  const choices = uniqueBy(translated, word => word.eng.toLowerCase()).slice(0, 4);
  const previews = {
    dialSafe: choices.length ? { choices, prompt: choices.at(-1) } : null,
    'find-pairs-easy': choices.length ? { choices, prompt: choices[0] } : null,
    wordSearch: wordGrid(words),
  };
  return gameTypes.flatMap(game => {
    const preview = previews[game.id];
    if (!preview || (availableGames && !availableGames.includes(game.id))) return [];
    return [{ ...game, preview }];
  });
}
