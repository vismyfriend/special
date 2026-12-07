<template>
  <div class="marginTop77">
<!--    <PreviewMaker title="Игры по этому набору" />-->

      <div class="block-with-tasks">
        <div class="phone-toolbar">
          <button
            class="settings-btn"
            title="Настройки набора"
            @click="goToSettings"
          >
            ⚙️
          </button>

        </div>
        <div class="games-grid">
          <div
            class="game-card"
            v-for="currentGame in filteredGames"
            :key="currentGame.path"
            @click="startGame(currentGame?.path)"
            :class="{ 'locked': !currentGame.active }"
          >
            <div class="card-content">
              <span>{{ currentGame.name }}</span>
              <div class="card-icon" v-if="!currentGame.active">🔒</div>
              <div class="card-icon" v-else>
                {{ currentGame.cardIcon || '🎮' }} <!-- Используем иконку из массива или дефолтную -->
              </div>
            </div>
          </div>
        </div>
      </div>
  </div>
</template>


<script setup>
import { onMounted, ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
import { allGamesAndSetsOfWordsList } from "src/dataForGames/allGamesAndSetsOfWordsList";
import questionsData from "../dataForGames/questions-data";
import sortingWordsData from '../dataForGames/sortingWordsData'
import shortWordsData from '../dataForGames/short-words-data';
import shortSentencesWordOrderData from '../dataForGames/short-sentences-word-order';
import tntData from 'src/dataForGames/tnt-data';
import trickyQuizData from 'src/dataForGames/tricky-quiz-data';
import helpBenderData from 'src/dataForGames/help-bender-data';
import storiesData from 'src/dataForGames/stories-data';
import storiesAndWordsData from 'src/dataForGames/storiesData';
import scrambledData from 'src/dataForGames/scrambled-data';
import homeworkLinksData from 'src/dataForGames/homework-links-data';
import hwData from 'src/dataForGames/hw-data';
import gameTestsNoSeedNoShuffleData from "src/dataForGames/GameTestsNoSeedNoShuffleData";
import GameTestsSeedData from "src/dataForGames/GameTestsSeedData";
import NewFuturisticStyleData from "src/dataForGames/NewFuturisticStyle";
import MillionaireData from "src/dataForGames/MillionaireData";
import pnqwData from "src/dataForGames/pnqw";
import shortPicturesData from "src/dataForGames/short-pictures-data";
import dresserGameData from "src/dataForGames/dresserGameData";
import songsData from "src/dataForGames/SongsData";
import pdfPagesData from "src/dataForGames/pdfPagesData";
import definitionsData from "src/dataForGames/definitions-data";
import dataGame4Sentences from "src/dataForGames/game4SentencesData";


import PreviewMaker from 'src/components/previewMaker/PreviewMaker.vue'

const router = useRouter()
const route = useRoute()

// 🆕 Проверяем, является ли текущая миссия gsheet-набором.
// Работает и для длинного ('gsheet:ID'), и для короткого ('Nastya') имени.
const isCurrentMissionGSheet = computed(() => {
  const missionName = route.params.missionName;
  if (!missionName) return false;

  // случай 1: в URL пришло длинное имя (старые ссылки)
  if (missionName.startsWith('gsheet:')) return true;

  // случай 2: в URL короткое имя — ищем в списке по missionVisibleName
  const entry = allGamesAndSetsOfWordsList.find(
    m => m.type === 'gsheet' && m.missionVisibleName === missionName
  );
  return !!entry;
});


const goToSettings = () => {
  router.push(
    `/see-all-sets-of-words/${encodeURIComponent(route.params.missionName)}/wordSetSettings`
  );
};

const AllGames = ref([
  // ========== 100–199: СЛОВА ==========
  {
    id: 101,
    name: "Все слова из набора",
    path: "print-all-words2",
    gameData: shortWordsData,
    cardIcon: '🖨️',
    active: true,
  },
  {
    id: 102,
    name: "Find pairs EASY",
    path: "find-pairs-easy",
    gameData: shortWordsData,
    cardIcon: '✂️',
    active: true,
  },
  {
    id: 103,
    name: "Spell it",
    path: "spell-it",
    gameData: shortWordsData,
    cardIcon: '🔠',
    active: true,
  },
  {
    id: 104,
    name: "Find pairs HARD",
    path: "find-pairs-hard",
    gameData: shortWordsData,
    cardIcon: '🧩',
    active: true,
  },
  {
    id: 105,
    name: "Say it",
    path: "game-pronunciation",
    gameData: shortWordsData,
    cardIcon: '🎤️',
    active: true,
  },
  {
    id: 106,
    name: "Listen to it",
    path: "game-whatDoYouHear",
    gameData: shortWordsData,
    cardIcon: '🎧',
    active: true,
  },
  {
    id: 107,
    name: "Spell Ten",
    path: "spell-ten",
    gameData: shortWordsData,
    cardIcon: '✏️',
    active: true,
  },
  {
    id: 108,
    name: "Translate it",
    path: "game-translate",
    gameData: shortWordsData,
    cardIcon: '🌐',
    active: true,
  },
  {
    id: 109,
    name: "Spelling old game",
    path: "spelling",
    gameData: shortWordsData,
    cardIcon: '🔠',
    active: true,
  },
  {
    id: 110,
    name: "Распутай слово",
    path: "scrambled",
    gameData: scrambledData,
    cardIcon: '🔀',
    active: true,
  },

  // ========== 200–299: ПРЕДЛОЖЕНИЯ И ПОРЯДОК ==========
  {
    id: 201,
    name: "Correct order",
    path: "word-order-sortable",
    gameData: shortSentencesWordOrderData,
    cardIcon: '🔢',
    active: true,
  },
  {
    id: 202,
    name: "game4Sent",
    path: "4sentences",
    gameData: dataGame4Sentences,
    cardIcon: '💰',
    active: true,
  },
  {
    id: 203,
    name: "Help Bender",
    path: "bender",
    gameData: helpBenderData,
    cardIcon: '🤖',
    active: true,
  },

  // ========== 300–399: КВИЗЫ И ВОПРОСЫ ==========
  {
    id: 301,
    name: "Millionaire",
    path: "millionaire",
    gameData: MillionaireData,
    cardIcon: '💰',
    active: true,
  },
  {
    id: 302,
    name: "Brainstorm",
    path: "brainstorm",
    gameData: gameTestsNoSeedNoShuffleData,
    cardIcon: '🧠',
    active: true,
  },
  {
    id: 303,
    name: "Tests",
    path: "tests-and-exams",
    gameData: GameTestsSeedData,
    cardIcon: '📝',
    active: true,
  },
  {
    id: 304,
    name: "Tricky quiz",
    path: "tricky-quiz",
    gameData: trickyQuizData,
    cardIcon: '❓',
    active: true,
  },
  {
    id: 305,
    name: "Definitions",
    path: "definitions-game",
    gameData: definitionsData,
    active: true,
  },
  {
    id: 306,
    name: "+ - ? why (PC only)",
    path: "pnqw",
    gameData: pnqwData,
    cardIcon: '🃏',
    active: true,
  },
  {
    id: 307,
    name: "Tags",
    path: "tag-questions-game",
    gameData: NewFuturisticStyleData,
    cardIcon: '🏷️',
    active: true,
  },
  {
    id: 308,
    name: "A deck of cards",
    path: "deck-of-cards",
    gameData: questionsData,
    cardIcon: '🃏',
    active: true,
  },

  // ========== 400–499: ИСТОРИИ, ПЕСНИ, ТЕКСТЫ ==========
  {
    id: 401,
    name: "Lyrics and Dialogs",
    path: "songs",
    gameData: songsData,
    cardIcon: '🗣️',
    active: true,
  },
  {
    id: 402,
    name: "Stories",
    path: "stories",
    gameData: storiesAndWordsData,
    cardIcon: '📖',
    active: true,
  },

  // ========== 500–599: ДОМАШКИ, PDF, ПЕЧАТЬ ==========
  {
    id: 501,
    name: "Разные домашки",
    path: "hw-links",
    gameData: homeworkLinksData,
    cardIcon: '📚',
    active: true,
  },
  {
    id: 502,
    name: "Ссылка на домаху",
    path: "hw",
    gameData: hwData,
    cardIcon: '📎',
    active: true,
  },
  {
    id: 503,
    name: "PDF",
    path: "pdfPages",
    gameData: pdfPagesData,
    cardIcon: '🎧',
    active: true,
  },

  // ========== 600–699: ВИЗУАЛЬНЫЕ И СПЕЦИАЛЬНЫЕ ==========
  {
    id: 601,
    name: "Sort it out",
    path: "sorting",
    gameData: sortingWordsData,
    cardIcon: '🛒',
    active: true,
  },
  {
    id: 602,
    name: "Pictures",
    path: "gamePics",
    gameData: shortPicturesData,
    cardIcon: '📎',
    active: true,
  },
  {
    id: 603,
    name: "Dresser",
    path: "gameDresser",
    gameData: dresserGameData,
    cardIcon: '👕',
    active: true,
  },
  {
    id: 604,
    name: "Новая змейка",
    path: "gameSnakeWords",
    gameData: shortWordsData,
    cardIcon: '🐍',
    active: true,
  },
  {
    id: 605,
    name: "TNT",
    path: "tnt",
    gameData: tntData,
    cardIcon: '💣',
    active: true,
  },
  {
    id: 606,
    name: "Круговой кроссворд",
    path: "circle",
    gameData: shortWordsData,
    cardIcon: '⭕',
    active: true,
  },

  // ========== 900–999: СЛУЖЕБНОЕ ==========
  {
    id: 901,
    name: "настройки",
    path: "wordSetSettings",
    cardIcon: '⚙️',
    active: true,
  },
])


// 🆕 Игры, которые умеют работать с данными из Google-таблицы.
// Остальные (предложения, квизы, истории) ждут данные из своих файлов
// и для gsheet-наборов не подходят.
const GSHEET_GAME_PATHS = [
  'spell-ten',
  'spell-it',
  'find-pairs-easy',
  'find-pairs-hard',
  'game-pronunciation',
  'game-whatDoYouHear',
  'game-translate',
  'print-all-words2',
  'spelling',
  'scrambled',
  'world-circle',
];

const filteredGames = computed(() => {
  const missionName = route.params.missionName;

  // 🆕 Для gsheet-наборов показываем только игры из белого списка
  if (isCurrentMissionGSheet.value) {
    return AllGames.value.filter(
      game => game.active && GSHEET_GAME_PATHS.includes(game.path)
    );
  }

  // Универсальная проверка: есть ли данные для этой миссии
  const hasData = (dataObj) => {
    if (!dataObj) return false;
    if (dataObj[missionName]) return true;
    for (const key in dataObj) {
      if (dataObj[key] && typeof dataObj[key] === 'object' && dataObj[key][missionName]) {
        return true;
      }
    }
    return false;
  };

  return AllGames.value.filter(game => {
    return hasData(game.gameData) && game.active;
  });
});

watch(
  () => route.params.missionName,
  (newName) => {
    console.log('MISSION NAME CHANGED:', newName);
  },
  { immediate: true }
);



const startGame = (path) => {
  const game = AllGames.value.find(g => g.path === path);
  if (game && game.active) {
    router.push(
      `/see-all-sets-of-words/${encodeURIComponent(route.params.missionName)}/${path}`
    );
  }
};

onMounted(() => {
  // Находим соответствующую миссию
  const missionName = route.params.missionName;
  const mission =
    allGamesAndSetsOfWordsList.find(set => set.missionName === missionName)      // длинное имя
    || allGamesAndSetsOfWordsList.find(set => set.missionVisibleName === missionName); // короткое

  // Выводим в консоль missionName и missionVisibleName
  console.log("missionName:", missionName);

  // Находим соответствующий набор в allGamesAndSetsOfWordsList
  if (mission) {
    console.log("missionVisibleName:", mission.missionVisibleName);
  } else {
    console.log("missionVisibleName not found for this mission");
  }

  console.log('MISSION NAME (mounted):', route.params.missionName);
  console.log('FILTERED GAMES:', filteredGames.value.length);
  console.log('ALL GAMES:', AllGames.value.length);
});

</script>

<style lang="scss" scoped>
.block-with-tasks {
  padding: 10px 15px 15px;
}


.games-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 15px;
}

.game-card {
  background-color: #fff;
  border-radius: 12px;
  padding: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 1px solid #e0e0e0;
  min-height: 60px;
  display: flex;
  align-items: center;
  user-select: none;

  .card-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;

    span {
      font-size: 14px;
      font-weight: 500;
      color: #333;
      flex-grow: 1;
    }


    .card-icon {
      font-size: 20px;
      margin-left: 8px;
      min-width: 20px; /* Добавлено для сохранения места */
      text-align: center; /* Центрируем иконку */
    }

  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &.locked {
    background-color: #f5f5f5;
    cursor: not-allowed;

    .card-content {
      span {
        color: #999;
      }

      .card-icon {
        color: #999;
      }
    }

    &:hover {
      transform: none;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
  }
}

.marginTop77 {
  margin-top: 77px;
}

.phone-toolbar {
  display: flex;
  justify-content: flex-end;
  padding: 4px 0 0;
}

.settings-btn {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  width: 34px;
  height: 34px;
  font-size: 18px;
  line-height: 1;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.15s, box-shadow 0.15s;

  &:hover {
    transform: translateY(-1px) rotate(30deg);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}
</style>
