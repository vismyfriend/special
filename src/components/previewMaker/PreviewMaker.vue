<template>
  <section class="preview-maker" aria-label="Игры по набору">
    <header v-if="title"><h2 class="special-font">{{ title }}</h2></header>
    <p v-if="status === 'loading'" role="status">Загружаем набор…</p>
    <div v-else-if="status === 'error'">
      <p role="alert">{{ error }}</p>
      <button type="button" @click="refresh">Повторить</button>
    </div>
    <p v-else-if="!cards.length" role="status">Для этого набора пока нет подходящих превью.</p>
    <div v-else class="preview-grid">
      <a v-for="card in cards" :key="card.id" class="preview-card" :href="gameHref(card.id)"
        draggable="true" @dragstart="dragLink">
        <GameMiniPreview :type="card.id" :preview="card.preview" />
        <div class="preview-card-body">
          <h3>{{ card.title }}</h3>
          <p>{{ card.description }}</p>
          <span>Играть →</span>
        </div>
      </a>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { whatGameDataToUse } from '../../composables/whatGameDataToUse';
import GameMiniPreview from './GameMiniPreview.vue';
import { buildPreviews, buildSentencePreviews, buildSpellingPreviews, gameRouteSlugs } from './previewModel.mjs';

const props = defineProps({
  missionName: { type: String, default: undefined },
  title: { type: String, default: '' },
  words: { type: Array, default: undefined },
  loadSet: { type: Function, default: undefined },
  // 🆕 источник предложений (SentenceOrder word-order-sortable и подобные игры)
  sentenceWords: { type: Array, default: undefined },
  loadSentenceSet: { type: Function, default: undefined },
  availableGames: { type: Array, default: undefined },
});

const route = useRoute();
const router = useRouter();
const mission = computed(() => props.missionName ?? route.params.missionName ?? '');

// --- слова (как было) ---
const rows = shallowRef([]);
const wordsStatus = ref('loading');
const wordsError = ref('');

// --- предложения (новое) ---
const sentenceRows = shallowRef([]);
const sentencesStatus = ref('loading');
const sentencesError = ref('');

let revision = 0;
let pending;

async function loadWordsSource(key, signal, current) {
  let result = props.words;
  if (result === undefined && key) {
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
  if (result === undefined && key) {
    if (props.loadSentenceSet) {
      result = await props.loadSentenceSet(key, { signal });
    } else {
      // fallback: тот же композабл, но отдельный метод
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
  wordsStatus.value = 'loading';
  sentencesStatus.value = 'loading';

  // грузим параллельно; каждый источник падает независимо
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

const cards = computed(() => {
  if (!mission.value) return [];
  const wordCards = buildPreviews(rows.value, props.availableGames);
  const sentenceCards = buildSentencePreviews(sentenceRows.value, props.availableGames);
  const spellingCards = buildSpellingPreviews(rows.value, props.availableGames);
  return [...wordCards, ...spellingCards, ...sentenceCards];
});

// агрегированный статус для шаблона
const status = computed(() => {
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

function dragLink(event) {
  const url = event.currentTarget.href;
  event.dataTransfer?.setData('text/uri-list', url);
  event.dataTransfer?.setData('text/plain', url);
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
.special-font { font-size: 18px; font-family: Special_f1; }
.preview-maker { color: #edf6ff; font-family: system-ui, sans-serif; }
.preview-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 275px), 1fr)); gap: 16px; }
.preview-card { display: flex; flex-direction: column; overflow: hidden; border: 1px solid #415a73; border-radius: 17px; background: #142236; color: inherit; text-decoration: none; user-select: none; }
.preview-card:hover { border-color: #92dfda; }
.preview-card:focus-visible { outline: 2px solid #92dfda; outline-offset: 4px; }
.preview-card-body { flex: 1; display: flex; flex-direction: column; padding: 15px 18px; }
.preview-card-body h3 { margin: 0; font-size: 21px; }
.preview-card-body p { margin: 6px 0 12px; color: #c5d4e3; }
.preview-card-body span { margin-top: auto; color: #9ae6e4; font-weight: 750; }
</style>
