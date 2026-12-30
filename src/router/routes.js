// компоненты без лэйаутов вообще
const noLayoutRoutes = [
  {
    path: '/backendDashboard',
    component: () => import('src/pages/BackendDashboard.vue')
  },
  {
    path: '/test',
    component: () => import('src/components/TestPageDev.vue')
  },
  {
    path: '/tablet',
    component: () => import('src/layouts/TabletLayout.vue'),
    meta: {device: 'tablet', deviceButtons: true, transparentDevice: false},
    children: [
      {
        path: 'test',
        component: () => import('src/components/TestPageDev.vue')
      },
    ]
  },
  {
    path: '/previews',
    component: () => import('components/previewMaker/SeeAllPreviews.vue')
  },
  {
    path: '/previews1/:missionName?',
    component: () => import('components/previewMaker/SeeAllPreviews.vue'),
    props: true,
    // c пропсами покажет все доступные игры для данного набора, например localhost:9000/#/previews1/devSet
  },
  // это старый менеджер звуков
  {
    path: '/SoundManagerKeyboard',
    component: () => import('src/components/KeyboardSoundManager.vue'),
  },
  // это сама дэка, а чтобы ее использовать есть виджет компонент
  {
    path: '/soundManagerPage',
    component: () => import('src/components/KeyboardSoundManager/SoundManagerPage.vue'),
  },
  {
    path: '/SoundManagerWidget',
    component: () => import('src/components/KeyboardSoundManager/SoundManagerWidget.vue'),
  },
  {
    path: '/notebook2',
    component: () => import('src/pages/intros/notebookBlank.vue')
  },
  {
    path: '/desk1',
    component: () => import('src/pages/intros/specialDesk1.vue')
  },
  {
    path: '/picResizer',
    component: () => import('src/ComponentsIDEAS/picResizer.vue')
  },
  {
    path: '/my-games',
    component: () => import('src/pages/myGames.vue')
  },
  {
    path: '/whackAnEmoji',
    component: () => import('src/pages/whackAnEmoji.vue')
  },
  {
    path: '/pixelArt',
    component: () => import('pages/PixelArtEditor.vue')
  },
  {
    path: '/workbench1',
    component: () => import('src/pages/pageWorkbench1.vue')
  },
  {
    path: '/workbench2',
    component: () => import('src/pages/pageWorkbench2.vue')
  },
  {
    path: '/workbench3',
    component: () => import('src/pages/pageWorkbench3.vue')
  },
  {
    path: '/workbench4',
    component: () => import('src/pages/pageWorkbench4.vue')
  },
  {
    path: '/workbench5',
    component: () => import('src/pages/pageWorkbench5.vue')
  },
  {
    path: '/workbench6',
    component: () => import('src/pages/pageWorkbench6.vue')
  },
  {
    path: '/flipBook',
    component: () => import('src/pages/flipBook.vue')
  },
  {
    path: '/game-puzzle-squares',
    component: () => import('src/pages/gamePuzzleSquares.vue')
  },
  {
    path: '/games',
    component: () => import('pages/SeeAllGames.vue'),
  },
  {
    path: '/vismycoder',
    component: () => import('src/pages/vismycoder.vue')
  },
  { path: '/pre',
    component: () => import('src/components/SpecialPreloader.vue')
  },
  {
    path: '/see-all-sets-of-words/:missionName/twoDecks',
    component: () => import('src/components/GameTwoDecks.vue'),
    props: true,
  },

  {
    path: '/vismyfriend',
    component: () => import('src/pages/Vismyfriend.vue')
  },
  {
    path: '/soundcheck',
    component: () => import('layouts/BackgroundByDayLayout.vue')
  },
  {
    path: '/scroll-zoom-in',
    component: () => import('src/pages/intros/scrollZoomIn.vue')
  },
  {
    path: '/noLayoutPage',
    component: () => import('src/pages/pageWithoutMainLayout.vue')
  },
  {
    path: '/tablitsa',
    component: () => import('src/pages/tablitsa.vue')
  },
  {
    path: '/tablitsaRef',
    component: () => import('src/pages/tablitsaRef.vue')
  },
  {
    path: '/jokes',
    component: () => import('src/components/BookJokes.vue')
  },
  {
    path: '/yearGuesser/:id?',  // 🔥 :id? — необязательный параметр, это сылка на конкретную фотографию с которой начнется игра
    component: () => import('src/pages/gameYearGuesser.vue')
  },
  {
    path: '/describePhoto/:id?',  // 🔥 :id? — необязательный параметр, это сылка на конкретную фотографию с которой начнется игра
    component: () => import('src/components/describePhotoDesign2.vue')
  },

  {
    path: '/differenceSeeLook',
    component: () => import('src/components/pageInfoWordDifference.vue')
  },
  {
    path: '/gameSnakeCursor',
    component: () => import('src/pages/GameSnakeCursor.vue')
  },
  {
    path: '/gameSnakeWords',
    component: () => import('src/pages/GameSnakeShortWords.vue')
  },
  {
    path: '/gameSnakeForYandex',
    component: () => import('src/pages/GameSnakeForYandex.vue')
  },
  {
    path: '/noLayoutPage2',
    component: () => import('src/pages/pageWithoutMainLayout2.vue')
  },
  {
    path: '/v-is-my-friend',
    component: () => import('src/pages/MyCornerOfTheInternet.vue')
  },
  {
    path: '/landing',
    component: () => import('src/pages/LandingPage/LandingPageVismyfriend.vue')
  },
  {
    path: '/api2',
    component: () => import('components/dictionaryAPI2.vue')
  },
  {
    path: '/pronunciationTrainer',
    component: () => import('components/PronunciationTrainer.vue')
  },
  {
    path: '/puterTester',
    component: () => import('components/PuterTester.vue')
  },
  {
    path: '/ai1',
    component: () => import('components/AIChat.vue')
  },
  {
    path: '/ai-assistant',
    component: () => import('src/layouts/MainLayoutWithCursor.vue'),
    children: [
      { path: '', component: () => import('components/AIChat.vue') },
      { path: 'api', component: () => import('components/dictionaryAPIspecial.vue') },
    ]
  },
  {
    path: '/test-gsheet',
    component: () => import('src/components/TestGoogleSheet.vue'),
  },
  {
    path: '/sounds',
    component: () => import('src/pages/EnglishSounds.vue')
  },
  {
    path: '/NV',
    component: () => import('src/pages/NaughtyVerbsWithAudio.vue')
  },
  {
    path: '/canvas-test',
    component: () => import('src/pages/canvasTest.vue')
  },
  {
    path: '/NOcanvas-test',
    component: () => import('pages/noCanvasTest.vue')
  },
  {
    path: '/effects',
    component: () => import('pages/PageForTestingImports.vue')
  },
  {
    path: '/grammar/:tableId',
    component: () => import('src/pages/GrammarChartView.vue') // путь к вашему view
  },
  {
    path: '/test-no-layout',
    component: () => import('src/components/TestNoLayout.vue'),
  },
  { path: '/mainLayout',
    component: () => import('layouts/BackgroundByDayLayout.vue')
  },
  { path: '/BackgroundByDayOldComponentButWorking',
    component: () => import('layouts/BackgroundByDayLayout.vue'),
  },
  { path: '/dc',
    component: () => import('layouts/DayBackgroundWithSpecialCursorLayout.vue'),
  },
  {
    path: '/test-custom-cursor',
    component: () => import('src/components/TestCustomCursorLayout.vue'),
  },
  {
    path: '/specialCursor',
    component: () => import('src/layouts/CustomCursorLayout.vue'),
  },
  { path: '/sa', component: () => import('pages/SeeAllSetsOfWords.vue') },

]

// Компоненты с лэйаутом только студии курсоров, сам лэйаут первый родитель
const cursorStudioLayoutRoutes = [
  {
    path: '/CursorStudio',
    component: () => import('layouts/cursors/CursorStudio.vue'),
    children: [
      {
        path: 'test',
        component: () => import('src/components/TestPageDev.vue'),
        meta: {
          // cursor: { type: 'magic', preset: 'forest' },
          cursor: { type: 'magic' },
          cursorStudio: { scene: false },
        },
      },
    ],
  },
]

const differentRoutes = [

  // Компоненты с лэйаутом только фона разного по дням- он первый родитель
  {
    path: '/SpecialBackground',
    component: () => import('src/layouts/SpecialBackground.vue'),
    meta: { showDevPanel: false },        // ← включить/выключить панель на всех компонентах
    children: [
      { path: 'test1', component: () => import('src/components/TestPageDev.vue'),
        meta: { showDevPanel: true, blur: 6 },        // ← панель РАЗРАБОТЧИКА здесь включена/видна И включено размытие всей страницы
      },
      {
        path: 'test2', component: () => import('src/components/TestPageDev.vue'),
        meta: { blur: false },         // ← blur выключен / нет размытия фона
      },
    ]
  },

  // Mix несколько лэйаутов микс со студией курсора и с меняющимся фоном по дню недели
  {
    path: '/MixOfLayouts',
    component: () => import('src/layouts/SpecialBackground.vue'),
    meta: { showDevPanel: false },        // ← включить/выключить панель на всех компонентах
    children: [
      { path: '', component: () => import('layouts/cursors/CursorStudio.vue'), // '' - значит URL не меняется
        meta: { showDevPanel: true, blur: false },        // ← панель РАЗРАБОТЧИКА РОДИТЕЛЯ включена, размытие РОДИТЕЛЯ отключено
        children: [
          { path: 'test1', component: () => import('src/components/TestPageDev.vue'),
            meta: { showDevPanel: true, blur: 6 },        // ← панель РАЗРАБОТЧИКА здесь включена/видна И включено размытие всей страницы
          },
          {
            path: 'test2', component: () => import('src/components/TestPageDev.vue'),
            meta: { showDevPanel: false, blur: false },         // ← blur выключен / нет размытия фона
          },
          {
            path: 'specialHeader',
            component: () => import('layouts/specialHeaderLayout.vue'),
            meta: {
              cursor: { type: 'magic', preset: 'forest' },
              // cursor: 'flashlight',
              cursorStudio: { scene: false },
              blur: true,
              showDevPanel: false
            },
            children: [
              { path: 'sas', component: () => import('pages/SeeAllSetsOfWords.vue') },
              { path: 'test', component: () => import('src/components/TestPageDev.vue') },
              {
                path: ':missionName',
                component: () => import('src/layouts/GameLayout.vue'),
                children: [

                  {
                    path: 'lyr',
                    component: () => import('src/components/SongsAndLyrics.vue')
                  },
                  { path: 'cg1', component: () => import('src/pages/ChooseGameNoFrame.vue') },
                  // здесь редирект на короткую ссылку для пользователя вместо длинной
                  // localhost:9000/#/MixOfLayouts/specialHeader/tablet/devSet/spell-ten
                  // будет короткая
                  // localhost:9000/#/mission/devSet/spell-ten
                  {
                    path: 'find-pairs-easy',
                    redirect: (to) => `/mission/${to.params.missionName}/find-pairs-easy`,
                  },
                  {
                    // здесь нет редиректа на короткую ссылку
                    // localhost:9000/#/MixOfLayouts/specialHeader/devSet/find-pairs-easy1
                    path: 'find-pairs-easy1',
                    component: () => import('src/components/GameFindPairsWires.vue'),
                  },
                  {
                    path: 'find-pairs-hard',
                    component: () => import('src/components/GameFindPairsHard.vue')
                  },

                  {
                    path: 'print-all-words2',
                    component: () => import('components/GameHWNotebook.vue'),
                    meta: { cursor: {
                        type: 'flashlight',
                        diameter: 350,
                        softness: 0.7,
                        glow: 0.3,
                        darkness: 0.75,
                        flicker: 0.15,
                        color: 'night',
                        memory: 'fade',
                        seconds: 10,
                        showDot: false,
                      },
                      effectOverContent: false,   // ← магия ПОД контентом
                    }
                  },
                  {
                    path: 'wordSearch',
                    component: () => import('src/components/GameWordSearch.vue'),
                  },
                  {
                    path: 'nfs',
                    component: () => import('src/components/SpecialAirPlane/SpecialAirPlane.vue'),
                  },
                  {
                    //localhost:9000/special/#/MixOfLayouts/specialHeader/devSet/lockPicking1
                    path: 'lockPicking1',
                    component: () => import('src/components/GamePickLock.vue'),
                  },
                  {
                    path: 'hw',
                    component: () => import('src/pages/hw.vue'),
                    meta: {
                      effectOverContent: false,   // ← магия ПОД контентом
                    },
                  },

                ]
              },
              // Редактор — БЕЗ планшета (на всю ширину)
              {
                path: 'connectLine-editor',
                component: () => import('src/components/connectLine/ConnectLineEditor.vue'),
              },

              {
                path: 'tablet',
                component: () => import('src/layouts/TabletLayout.vue'),
                meta: {
                  mascot: 'bottom',

                  // cursor: { type: 'magic', preset: 'forest' },
                  cursor: 'ring',
                  device: 'tablet', deviceButtons: false
                },
                children: [
                  { path: 'sas', component: () => import('pages/SeeAllSetsOfWords.vue') },

                  {
                    path: 'specialAirplane',
                    component: () => import('src/components/SpecialAirPlane/SpecialAirPlane.vue'),
                  },
                  {
                    path: 'connectLine',
                    component: () => import('src/components/connectLine/ConnectLineGame.vue'),
                  },
                  {
                    path: 'connectLine-hardcore',
                    component: () => import('src/components/connectLine/ConnectLineHardcore.vue'),
                  },
                  {
                    path: 'cardsTest',
                    component: () => import('src/components/Game52Cards.vue')
                  },
                  {
                    path: 'pixelArt',
                    component: () => import('pages/PixelArtEditor.vue'),
                    alias: '/SpecialPixelArt', // алиас это короткий путь для строки браузера вместо длинного
                  },
                  {
                    path: 'desk1',
                    component: () => import('src/pages/intros/specialDesk1.vue')
                  },

                  {
                    path: ':missionName',
                    children: [
                      { path: 'cg2', component: () => import('src/pages/ChooseGame.vue') },
                      { path: 'cg3', component: () => import('src/pages/ChooseGameNoFrame.vue') },
                      {
                        path: 'books',
                        component: () => import('components/engBooks.vue'),
                        meta: { deviceButtons: true, blur: false },
                      },

                      {
                        path: 'find-pairs-hard',
                        component: () => import('src/components/GameFindPairsHard.vue')
                      },
                      {
                        path: 'find-pairs-hard2',
                        component: () => import('src/components/GameFindPairsHard.vue'),
                        //localhost:9000/special/#/MixOfLayouts/specialHeader/tablet/devSet/find-pairs-hard2
                      },


                      {
                        path: 'lyr',
                        component: () => import('src/components/SongsAndLyrics.vue')
                      },
                      {
                        path: 'lockPicking2',
                        component: () => import('src/components/GamePickLock.vue'),
                        alias: '/:missionName/lockPicking2', // алиас это короткий путь для строки браузера вместо длинного
                        //localhost:9000/special/#/MixOfLayouts/specialHeader/tablet/devSet/lockPicking2
                        meta: {
                          transparentDevice: false,
                          device: 'tablet',
                          deviceButtons: true
                        },
                      },
                      {
                        // здесь нет редиректа на короткую ссылку, поэтому можно по длинной с 1 единичкой вконце
                        //localhost:9000/#/MixOfLayouts/specialHeader/tablet/devSet/spell-ten1
                        path: 'spell-ten1',
                        component: () => import('components/GameSpellTen.vue'),
                        meta: {
                          transparentDevice: false,
                          device: 'tablet',
                          deviceButtons: true
                        },
                      },

                      // здесь редирект на короткую ссылку для пользователя вместо длинной
                      // localhost:9000/#/MixOfLayouts/specialHeader/tablet/devSet/spell-ten
                      // будет короткая
                      // localhost:9000/#/mission/devSet/spell-ten
                      {
                        path: 'spell-ten',
                        redirect: (to) => `/mission/${to.params.missionName}/spell-ten3`,
                      },
                      {
                        path: 'wordSearch',
                        component: () => import('src/components/GameWordSearch.vue'),
                      },
                      {
                        path: 'nfs',
                        component: () => import('src/components/SpecialAirPlane/SpecialAirPlane.vue'),
                      },
                      {
                        path: 'circle',
                        component: () => import('src/components/GameWorldCircle/GameWorldCircle.vue')
                      },
                      {
                        path: 'game-translate/:direction?',  // :direction? - необязательный параметр
                        component: () => import('src/components/GameTranslate.vue'),
                        props: true
                      },
                    ]
                  },
                ],
              },
            ],
          },
        ]
      },
      // вот сюда тоже можно вставить компоненты это будет просто фон без курсора, но это внутри микс лэйаута
    ]
  },


  {
    path: '/',
    component: () => import('src/layouts/MainLayoutWithCursor.vue'),
    children: [
      { path: '',
        component: () => import('pages/rooms/room.vue')
      },
      {
        path: 'avatar',
        component: () => import('src/layouts/TabletLayout.vue'),
        meta: {
          mascot: 'bottom',
          device: 'none',
          deviceButtons: true,
          effectOverContent: false,   // ← магия ПОД контентом
        },
        children: [
          {
            path: '',
            component: () => import('src/components/mascot/AvatarPicker.vue'),
          },
          {
            path: 'dev',
            component: () => import('src/components/mascot/AvatarLab.vue'),
            beforeEnter: () => (import.meta.env.DEV ? true : '/'),
          },
        ]
      },





      // { path: '',
      //   component: () => import('src/pages/intros/specialDesk1.vue')
      // },
      { path: '/intro',
        component: () => import('pages/IntroPage.vue')
      },
      {
        path: '/see-all-sets-of-words',
        component: () => import('layouts/specialHeaderLayout.vue'), // без курсора (если хочешь)
        children: [
          { path: '', component: () => import('pages/SeeAllSetsOfWords.vue') },
          // ←  редактор набора не зависит от missionName
          {
            path: '/create-special-set',
            component: () => import('src/components/CreateSpecialSet.vue'),
          },

          {
            path: '/leader-board',
            component: () => import('src/pages/LeaderBoard.vue'),
            // props: {time: 0, mistakes: 0},
            props: true,
          },
          {
            path: '/phoneFramePattern',
            component: () => import('pages/PhoneFramePattern.vue'),
          },
          {
            path: 'cards52',
            component: () => import('src/components/Game52Cards.vue')
          },
          {
            path: ':missionName',
            component: () => import('src/layouts/GameLayout.vue'),
            children: [
              { path: '', component: () => import('src/pages/ChooseGame.vue') },
              {
                path: 'wordSetSettings',
                component: () => import('src/components/WordSetSettings.vue'),
              },
              {
                path: 'edit',
                component: () => import('src/components/CreateSpecialSet.vue'),
              },
              {
                // компонент с историями и вписыванием слов рабочий но пока я его нигде не использовал,
                path: 'stories',
                component: () => import('components/GameStoriesAndWords.vue')
              },

              {
                path: 'this-game-is-coming-soon',
                component: () => import('components/ThisGameIsComingSoon.vue')
              },

              {
                path: 'print-all-words2',
                component: () => import('components/GameHWNotebook.vue')
              },
              {
                path: 'print-all-words',
                component: () => import('components/GamePrintAllWordsNotebook.vue')
              },
              {
                path: '/level/:level/words',
                name: 'AllWordsByLevel',
                component: () => import('src/components/AllWordsByLevel.vue')
              },
              {
                path: 'print',
                component: () => import('components/GamePrintAllWords.vue')
              },

              {
                path: 'brainStorm',
                component: () => import('components/GameTestsNoSeedNoShuffle.vue')
              },
              {
                path: 'songs',
                component: () => import('components/GameSongs.vue')
              },
              {
                path: 'tests-and-exams',
                component: () => import('components/GameTestsSeed.vue')
              },
              {
                path: 'tag-questions-game',
                component: () => import('components/GameTagQuestions.vue')
              },
              {
                path: 'pnqw',
                component: () => import('components/GamePNQW.vue')
              },
              {
                path: 'find-pairs-hard',
                component: () => import('src/components/GameFindPairsHard.vue')
              },
              {
                path: 'darts2',
                component: () => import('src/components/GameDarts.vue')
              },
              {
                //localhost:9000/special/#/see-all-sets-of-words/monsterManeskin/lockPicking3
                path: 'lockPicking3',
                component: () => import('src/components/GamePickLock.vue'),
              },
              {
                path: 'find-pairs-easy',
                component: () => import('src/components/GameFindPairsWires.vue')
              },

              {
                path: 'find-pairs-white',
                component: () => import('src/components/GameFindPairsWhite.vue')
              },
              // 🆕 Маршрут для Spell-it с уровнем в URL
              {
                path: 'spell-it/:level?',  // :level? - необязательный параметр
                component: () => import('src/components/GameSpellingAgent.vue'),
                props: true // Позволяет передавать level как пропс
              },
              {
                path: 'listenAndSpell',
                component: () => import('src/components/GameListenAndSpell.vue')
              },

              {
                path: 'millionaire',
                component: () => import('src/components/GameMillionaire.vue')
              },
              {
                path: 'slotMachine',
                component: () => import('src/components/GameSlotMachine.vue')
              },

              {
                path: 'sorting',
                component: () => import('src/components/GameDragAndSorting.vue')
              },
              {
                path: 'word-order-sortable',
                component: () => import('src/components/GameDragAndDropSwapy.vue')
              },
              // {
              //   path: 'find-pairs-easy',
              //   component: () => import('src/components/GameFindPairsNEW.vue')
              // },
              {
                path: 'find-pairs-hardcore',
                component: () => import('src/components/GameFindPairsHardcore.vue')
              },
              {
                path: 'explain-the-word',
                component: () => import('components/GameExplainTheWord.vue')
              },
              {
                path: 'bender',
                component: () => import('src/components/GameBenderWordOrder.vue')
              },
              {
                path: 'deck-of-cards',
                component: () => import('src/components/GameDeckOfCards.vue')
              },
              // {
              //   path: 'twoDecks',
              //   component: () => import('src/components/GameTwoDecks.vue')
              // },
              {
                path: 'tnt',
                component: () => import('src/components/GameTNT.vue')
              },
              {
                path: 'tricky-quiz',
                component: () => import('src/components/GameTrickyQuiz.vue')
              },
              {
                path: 'scrambled',
                component: () => import('src/components/GameScrambled.vue')
              },
              {
                path: 'hw3',
                component: () => import('src/components/GameHW.vue')
              },
              {
                path: 'hw-links',
                component: () => import('src/components/GameHomeworkLinks.vue')
              },
              {
                path: 'spelling',
                component: () => import('src/components/GameSpelling.vue')
              },
              {
                //localhost:9000/#/see-all-sets-of-words/devSet/spell-ten
                path: 'spell-ten',
                component: () => import('components/GameSpellTen.vue')
              },

              {
                path: 'definitions-game',
                component: () => import('components/GameDefinitions.vue')
              },
              // 🆕 Маршрут для карточек с направлением перевода
              {
                path: 'game-translate/:direction?',  // :direction? - необязательный параметр
                component: () => import('src/components/GameTranslate.vue'),
                props: true
              },

              {
                path: 'game-pronunciation',
                component: () => import('src/components/GamePronunciation.vue')
              },
              {
                path: 'game-whatDoYouHear',
                component: () => import('src/components/GameWhatDoYouHear.vue')
              },
              {
                path: '4sentences',
                component: () => import('components/Game4Sentences.vue')
              },
              {
                path: 'gamePics',
                component: () => import('src/components/GamePictures.vue')
              },
              {
                path: 'pdfPages',
                component: () => import('src/components/pdfPages.vue')
              },
              {
                path: 'gameDresser',
                component: () => import('src/components/GameDresser.vue')
              },

            ]

          },
        ]
      },
      {
        path: '/OldMainPage',
        component: () => import('src/pages/MainPage.vue')
      },
      {
        path: '/OldNewPageButtons',
        component: () => import('src/pages/visAnewPage.vue')
      },
      {
        path: '/OldExtraPage',
        component: () => import('src/pages/extraPage.vue'),
      },
      {
        path: '/registration',
        component: () => import('src/pages/Registration.vue')
      },
      {
        path: '/registrationOld',
        component: () => import('src/pages/RegistrationOld.vue')
      },
      {
        path: '/photos-of-agents',
        component: () => import('src/pages/PhotosOfAgents.vue')
      },
    ]
  },




  {
    path: '/special',
    // двоилось из-за этого
    // component: () => import('src/layouts/TestingLayout.vue'),
    children: [
      {
        path: 'tablet',
        component: () => import('src/layouts/TabletLayout.vue')
      },
      {
        path: 'desk1',
        component: () => import('src/pages/intros/specialDesk1.vue')
      },
      {
        path: 'notebook2',
        component: () => import('src/pages/intros/notebookBlank.vue')
      },
      {
        path: '/specialSpellingCheck',
        component: () => import('src/composables/specialSpellingCheckTest.vue')
      },
      {
        path: '/specialInputs',
        component: () => import('src/composables/specialInputs.vue')
      },
      {
        path: '/hw/:missionName?',
        name: 'Homework',
        component: () => import('src/pages/hw.vue')
      },
      {
        path: '/myLife',
        component: () => import('src/pages/MyLifeJournal.vue')
      },
      {
        path: '/storyDice',
        component: () => import('src/pages/storyDice.vue')
      },
      {
        path: '/alternativeUse',
        component: () => import('src/pages/alternativeUse.vue')
      },
      {
        path: '/ttt',
        component: () => import('src/pages/ticTacToe.vue')
      },
      {
        path: '/neat',
        component: () => import('src/pages/intros/neatDeskIntro.vue')
      },
      {
        path: '/patterns',
        component: () => import('src/pages/SeeAllPatterns.vue')
      },
      {
        path: '/rain',
        component: () => import('src/pages/intros/rain.vue')
      },
      {
        path: '/testing',
        component: () => import('src/pages/intros/testing.vue')
      },
      {
        path: '/weather',
        component: () => import('src/pages/intros/specialWeather.vue')
      },
      {
        path: '/preloader1',
        component: () => import('src/pages/intros/preloader1.vue')
      },
      {
        path: '/notebook',
        component: () => import('src/pages/intros/notebookBlank.vue')
      },
      {
        path: '/notebook1',
        component: () => import('src/pages/intros/notebook1.vue')
      },
      {
        path: '/keypad',
        component: () => import('src/pages/specialKeypad.vue')
      },
      // Обычный доступ (без данных)
      {
        path: '/wordCloud1',
        component: () => import('src/components/WordCloudCapcha.vue')
      },
      // Доступ с данными из shortWordsData
      {
        path: '/see-all-sets-of-words/:missionName/wordCloud2',
        component: () => import('src/components/WordCloudCapcha.vue')
      },
      {
        path: '/grammarDrill',
        component: () => import('src/components/GameGrammarDrilling.vue')
      },
      {
        path: '/examplePage',
        component: () => import('src/pages/intros/ExamplePage.vue')
      },
      {
        path: '/hw1',
        component: () => import('src/pages/intros/notebookPattern1.vue')
      },
      {
        path: '/newspaper',
        component: () => import('src/pages/GameNewspaper.vue')
      },
      {
        path: '/specialHeader',
        component: () => import('layouts/specialHeaderLayout.vue'),
        children: [
          {
            path: 'test-special-header',
            component: () => import('src/components/TestPageDev.vue'),
          },
          // 🆕 canvas-игры под планшетом
          {
            path: '/see-all-sets-of-words/:missionName/whack',
            component: () => import('src/pages/whackAnEmoji.vue')
          },
          {
            path: '/see-all-sets-of-words/:missionName/dialSafe',
            component: () => import('src/components/GameDialSafe.vue'),
          },
          {
            path: '/see-all-sets-of-words/:missionName/wordSearch',
            component: () => import('src/components/GameWordSearch.vue'),
          },
          {
            path: '/homework1',
            component: () => import('src/pages/CopyBook/HomeWork1.vue'),
          },
          // НОВЫЙ МАРШРУТ БЕЗ ЛЕЙАУТА
          {
            path: '/direct-print/:missionName',
            component: () => import('src/components/GamePrintAllWordsNotebook.vue')
          },
          {
            path: '/see-all-sets-of-words/:missionName/gameSnakeWords',
            component: () => import('src/pages/GameSnakeShortWords.vue')
          },
          {
            path: '/see-all-sets-of-words/:missionName/darts',
            component: () => import('src/components/GameDarts.vue')
          },
          {
            path: '/see-all-sets-of-words/:missionName/nfs',
            component: () => import('src/components/SpecialAirPlane/SpecialAirPlane.vue'),
          },
          {
            //localhost:9000/#/see-all-sets-of-words/monsterManeskin/lockPicking4
            path: '/see-all-sets-of-words/:missionName/lockPicking4',
            component: () => import('src/components/GamePickLock.vue'),
          },
          {
            path: '/see-all-sets-of-words/:missionName/flipCards/:cover?',  // :cover? - необязательный параметр
            component: () => import('src/components/GameFlipCards.vue'),
            props: true // Позволяет передавать cover как пропс
          },
          {
            path: '/see-all-sets-of-words/:missionName/decksManyPlayers/:style?',
            component: () => import('src/components/GameDecksManyPlayers.vue'),
            props: true,
          },
          {
            path: '/see-all-sets-of-words/:missionName/jeopardy/:style?',  // :style? - необязательный параметр
            component: () => import('src/components/GameJeopardy.vue'),
            props: true // Позволяет передавать стили и настройки игры как пропс
          },
          {
            path: '/see-all-sets-of-words/:missionName/passTheBomb/:style?',  // ← НОВАЯ СТРОКА
            component: () => import('src/components/GamePassTheBomb.vue'),
            props: true
          },
          {
            path: '/see-all-sets-of-words/:missionName/bowling',
            component: () => import('src/components/GameBowling.vue')
          },
          { path: '/see-all-sets-of-words/:missionName/sd',
            component: () => import('src/components/SpaceDetective.vue')
          },
          {
            path: '/see-all-sets-of-words/:missionName/books',
            component: () => import('components/engBooks.vue')
          },
        ]
      },
    ]
  },
]


// короткие пути
const shortRoutesBackgroundCursorHeaderTablet = withBackgroundCursorHeaderTablet([
  {
    path: 'spell-ten',
    component: () => import('components/GameSpellTen.vue'),
    meta: { transparentDevice: false,
      device: 'tablet',
      deviceButtons: true,
      effectOverContent: false,   // ← магия ПОД контентом
    },
  },
])
const shortRoutesBackgroundCursorHeader = withBackgroundCursorHeader([
  {
    path: 'find-pairs-easy',
    component: () => import('src/components/GameFindPairsWires.vue'),
  },
])

// функции, которые миксуют несколько компонентов,
// чтобы удобнее добавлять игры одной строкой в нужный маршрут
// и чтобы у пользователя отображались короткие ссылки в URL

function withBackgroundCursorHeaderTablet(children) {
  return [
    {
      path: '/mission/:missionName',
      component: () => import('src/layouts/SpecialBackground.vue'),
      meta: { showDevPanel: false },
      children: [
        {
          path: '',
          component: () => import('layouts/cursors/CursorStudio.vue'),
          meta: { cursorStudio: { scene: false }, showDevPanel: false },
          children: [
            {
              path: '',
              component: () => import('layouts/specialHeaderLayout.vue'),
              meta: { blur: true, showDevPanel: false },
              children: [
                {
                  path: '',
                  component: () => import('src/layouts/TabletLayout.vue'),
                  meta: { device: 'tablet', deviceButtons: true },
                  children,
                },
              ],
            },
          ],
        },
      ],
    },
  ]
}
function withBackgroundCursorHeader(children) {
  return [
    {
      path: '/mission/:missionName',
      component: () => import('src/layouts/SpecialBackground.vue'),
      meta: { showDevPanel: false },
      children: [
        {
          path: '',
          component: () => import('layouts/cursors/CursorStudio.vue'),
          meta: { cursorStudio: { scene: false }, showDevPanel: false },
          children: [
            {
              path: '',
              component: () => import('layouts/specialHeaderLayout.vue'),
              meta: { blur: true, showDevPanel: false },
              children, // ← игры кладём прямо сюда, без TabletLayout
            },
          ],
        },
      ],
    },
  ]
}


// этот должен быть всегда вконце маршрут
const fallback = {
  path: '/:catchAll(.*)*', component: () => import('pages/ErrorNotFound.vue')
}

const routes = [
  ...noLayoutRoutes,
  ...shortRoutesBackgroundCursorHeaderTablet,
  ...shortRoutesBackgroundCursorHeader,
  ...cursorStudioLayoutRoutes,
  ...differentRoutes,
  fallback,
]
export default routes
