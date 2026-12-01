<template>
  <section class="see-all-previews" aria-label="Все превью игр">
    <header>
      <h1 class="special-font">Все превью игр</h1>
      <p v-if="mission" class="see-all-previews__mission">
        Набор: <strong>{{ mission }}</strong>
      </p>
    </header>

    <p v-if="status === 'loading'" role="status">Загружаем набор…</p>
    <div v-else-if="status === 'error'">
      <p role="alert">{{ error }}</p>
      <button type="button" @click="refresh">Повторить</button>
    </div>
    <p v-else-if="!cards.length" role="status">Пока нет ни одной игры.</p>

    <div v-else class="preview-grid">
      <article
        v-for="card in cards"
        :key="card.id"
        class="preview-card"
        :class="{ 'preview-card--empty': !card.preview }"
      >
        <GameMiniPreview v-if="card.preview" :type="card.id" :preview="card.preview" />
        <div v-else class="preview-card__placeholder">Нет данных для этой игры</div>
        <div class="preview-card-body">
          <h3>{{ card.title }}</h3>
          <p>{{ card.description }}</p>
          <a
            v-if="card.preview && mission"
            class="preview-card__link"
            :href="gameHref(card.id)"
          >Играть →</a>
          <span v-else-if="!card.preview" class="preview-card__muted">—</span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { whatGameDataToUse } from 'src/composables/whatGameDataToUse';
import GameMiniPreview from './GameMiniPreview.vue';
import {
  gameTypes,
  gameRouteSlugs,
  buildPreviews,
  buildSentencePreviews,
  buildSpellingPreviews,
} from './previewModel.mjs';

const props = defineProps({
  missionName: { type: String, default: undefined },
  words: { type: Array, default: undefined },
  loadSet: { type: Function, default: undefined },
  sentenceWords: { type: Array, default: undefined },
  loadSentenceSet: { type: Function, default: undefined },
  // если false — не запрашиваем данные, строим только то, что передали явно
  autoLoad: { type: Boolean, default: true },
});

const route = useRoute();
const router = useRouter();
const mission = computed(() => props.missionName ?? route.params.missionName ?? '');

const rows = shallowRef([]);
const sentenceRows = shallowRef([]);
const wordsStatus = ref('loading');
const sentencesStatus = ref('loading');
const wordsError = ref('');
const sentencesError = ref('');

let revision = 0;
let pending;

async function loadWordsSource(key, signal, current) {
  let result = props.words;
  if (result === undefined && key && props.autoLoad) {
    if (props.loadSet) {
      result = await props.loadSet(key, { signal });
    } else {
      const loader = whatGameDataToUse();
      result = await loader.loadWords(key);
      if (current !== revision) return null;
      if (!result?.length && loader.error.value) throw new Error(loader.error.value);
    }
  }
  if (current !== revision) return null;
  if (result != null && !Array.isArray(result)) {
    throw new Error('Источник набора слов должен вернуть список слов.');
  }
  return result ?? [];
}

async function loadSentencesSource(key, signal, current) {
  let result = props.sentenceWords;
  if (result === undefined && key && props.autoLoad) {
    if (props.loadSentenceSet) {
      result = await props.loadSentenceSet(key, { signal });
    } else {
      const loader = whatGameDataToUse();
      result = await loader.loadSentences(key);
      if (current !== revision) return null;
      if (!result?.length && loader.error.value) throw new Error(loader.error.value);
    }
  }
  if (current !== revision) return null;
  if (result != null && !Array.isArray(result)) {
    throw new Error('Источник набора предложений должен вернуть список предложений.');
  }
  return result ?? [];
}

async function refresh() {
  const current = ++revision;
  pending?.abort();
  pending = new AbortController();
  const signal = pending.signal;
  const key = mission.value;

  rows.value = [];
  sentenceRows.value = [];
  wordsError.value = '';
  sentencesError.value = '';

  if (!props.autoLoad) {
    wordsStatus.value = 'ready';
    sentencesStatus.value = 'ready';
    return;
  }

  wordsStatus.value = 'loading';
  sentencesStatus.value = 'loading';

  const [wordsRes, sentencesRes] = await Promise.allSettled([
    loadWordsSource(key, signal, current),
    loadSentencesSource(key, signal, current),
  ]);

  if (current !== revision) return;

  if (wordsRes.status === 'fulfilled' && wordsRes.value != null) {
    rows.value = wordsRes.value;
    wordsStatus.value = 'ready';
  } else {
    wordsError.value =
      wordsRes.reason instanceof Error ? wordsRes.reason.message : 'Не удалось загрузить набор слов.';
    wordsStatus.value = 'error';
  }

  if (sentencesRes.status === 'fulfilled' && sentencesRes.value != null) {
    sentenceRows.value = sentencesRes.value;
    sentencesStatus.value = 'ready';
  } else {
    sentencesError.value =
      sentencesRes.reason instanceof Error
        ? sentencesRes.reason.message
        : 'Не удалось загрузить набор предложений.';
    sentencesStatus.value = 'error';
  }
}

// карта: id игры → { card, preview }
const previewsByGame = computed(() => {
  const map = new Map();

  // обычные игры (dialSafe, find-pairs-easy, wordSearch, …)
  for (const card of buildPreviews(rows.value)) {
    map.set(card.id, card);
  }
  // spelling
  for (const card of buildSpellingPreviews(rows.value)) {
    map.set(card.id, card);
  }
  // sentence order
  for (const card of buildSentencePreviews(sentenceRows.value)) {
    map.set(card.id, card);
  }
  return map;
});

// пробегаем по ВСЕМ играм из gameTypes — даже если превью нет
const cards = computed(() =>
  gameTypes.map(game => previewsByGame.value.get(game.id) ?? { ...game, preview: null }),
);

const status = computed(() => {
  if (!props.autoLoad) return 'ready';
  const statuses = [wordsStatus.value, sentencesStatus.value];
  if (statuses.every(s => s === 'error')) return 'error';
  if (statuses.includes('loading')) return 'loading';
  return 'ready';
});

const error = computed(() => {
  if (status.value !== 'error') return '';
  return [wordsError.value, sentencesError.value].filter(Boolean).join(' ');
});

function gameHref(id) {
  const slug = gameRouteSlugs[id] ?? id;
  const path = `/see-all-sets-of-words/${encodeURIComponent(mission.value)}/${slug}`;
  return router.resolve(path).href;
}

watch(
  [mission, () => props.words, () => props.loadSet, () => props.sentenceWords, () => props.loadSentenceSet],
  refresh,
  { immediate: true },
);

defineExpose({ refresh });
onBeforeUnmount(() => {
  revision++;
  pending?.abort();
});
</script>

<style scoped>
.see-all-previews {
  color: #edf6ff;
  font-family: system-ui, sans-serif;
  padding: 24px;
}
.see-all-previews header { margin-bottom: 20px; }
.see-all-previews__mission { color: #9db4c9; font-size: 14px; }
.special-font { font-size: 22px; font-family: Special_f1; margin: 0 0 6px; }

.preview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 275px), 1fr));
  gap: 16px;
}
.preview-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #415a73;
  border-radius: 17px;
  background: #142236;
  color: inherit;
}
.preview-card--empty { opacity: 0.75; }
.preview-card__placeholder {
  height: 230px;
  display: grid;
  place-items: center;
  background: #0e1a2b;
  color: #6f8399;
  font-size: 14px;
  border-bottom: 1px solid #415a73;
}
.preview-card-body { flex: 1; display: flex; flex-direction: column; padding: 15px 18px; }
.preview-card-body h3 { margin: 0; font-size: 19px; }
.preview-card-body p { margin: 6px 0 12px; color: #c5d4e3; font-size: 14px; }
.preview-card__link {
  margin-top: auto;
  color: #9ae6e4;
  font-weight: 750;
  text-decoration: none;
}
.preview-card__link:hover { text-decoration: underline; }
.preview-card__muted { margin-top: auto; color: #5c7189; font-weight: 700; }
</style>
