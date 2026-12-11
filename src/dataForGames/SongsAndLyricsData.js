const SongsAndLyricsData = {

  songYouAreSoBeautiful: {
    title: 'You Are So Beautiful',
    author: 'Joe Cocker (cover)',
    audio: new URL('../assets/audio/songs/You Are So Beautiful - Joe Cocker Cover.mp3', import.meta.url).href,
    youtubeUrl: 'https://www.youtube.com/watch?v=fbJwIBD4scE',

    taskPicture: null,
    verses: [
      {
        label: 'part 1',
        lines: [
          { en: 'You are so beautiful to me', ru: 'Для меня ты так прекрасна' },
          { en: 'You are so beautiful to me', ru: 'Для меня ты так прекрасна' },
          { en: "Can't you see", ru: 'Неужели не видишь, что' },
          { en: "You're everything I hoped for", ru: 'Ты — всё, на что я надеялся' },
          { en: "You're everything I need", ru: 'Ты — всё, что мне нужно' },
          { en: 'You are so beautiful to me', ru: 'Для меня ты так прекрасна' },
        ],
      },
      {
        label: 'part 2',
        lines: [
          { en: 'Such joy and happiness you bring', ru: 'Ты приносишь такую радость и счастье' },
          { en: 'Such joy and happiness you bring', ru: 'Ты приносишь такую радость и счастье' },
          { en: 'Like a dream', ru: 'Ты словно мечта' },
          { en: 'A guiding light that shines in the night', ru: 'Путеводный свет, что сияет в ночи' },
          { en: "Heaven's gift to me", ru: 'Райский дар мне' },
          { en: 'You are so beautiful to me', ru: 'Для меня ты так прекрасна' },
        ],
      },
      {
        label: 'words from the author',
        lines: [
          { en: 'I hope you enjoyed this video. ', ru: '' },
          { en: 'If you did, why dont you give it a like', ru: '' },
          { en: 'I apreciate it, it helps the channel', ru: 'Я признателен этому, это помогает каналу.' },
          { en: 'And also,', ru: 'А так же,' },
          { en: "go ahead and enjoy this video right here...", ru: '' },
        ],
      },
    ],
  },
  poemMice: {
    title: 'Mice',
    author: 'Rose Fyleman',
    verses: [
      {
        label: 'part 1',
        lines: [
          { en: 'I think mice', ru: 'Я думаю, мыши' },
          { en: 'are rather nice.', ru: 'довольно милые.' },
        ],
      },
      {
        label: 'part 2',
        lines: [
          { en: 'Their tails are long,', ru: 'Их хвосты длинные,' },
          { en: 'Their faces are small,', ru: 'Их мордочки маленькие,' },
          { en: "They don't have", ru: 'У них нет' },
          { en: 'any chins at all.', ru: 'никаких подбородков вообще.' },
        ],
      },
      {
        label: 'part 3',
        lines: [
          { en: 'Their ears are pink,', ru: 'Их уши розовые,' },
          { en: 'Their teeth are white,', ru: 'Их зубы белые,' },
          { en: 'They run around', ru: 'Они бегают вокруг' },
          { en: 'my house at night.', ru: 'моего дома по ночам.' },
        ],
      },
      {
        label: 'part 4',
        lines: [
          { en: 'They nibble things', ru: 'Они грызут вещи,' },
          { en: "They shouldn't touch", ru: 'Которые им не следует трогать,' },
          { en: 'Nobody seems', ru: 'Кажется, никому' },
          { en: 'to like them much.', ru: 'они не нравятся сильно.' },

        ],
      },
      {
        label: 'part 5',
        lines: [
          { en: 'But I think mice...', ru: 'Но я думаю, мыши...' },
          { en: 'are nice.', ru: 'милые.' },
        ],
      },
    ],
  },
  /* ============================================================
   * Northlane — Deathwish (без аудио)
   * ============================================================ */
  deathwish: {
    title: 'Deathwish',
    author: 'Northlane',
    audio: null,
    taskPicture: null,
    verses: [
      {
        label: '{Chorus}',
        lines: [
          { en: 'I tear the world apart', ru: 'Я разрываю мир на части' },
          { en: 'Just to feel your fractured heart explode', ru: 'Просто чтобы почувствовать, как твоё разбитое сердце взорвётся' },
          { en: "I'm the centre of the universe", ru: 'Я центр вселенной' },
          { en: "I'm blind to what you need", ru: 'Я слеп к тому, что тебе нужно' },
          { en: "Am I the one that's cursed", ru: 'Я тот, кто проклят?' },
          { en: "I know it's all I've come to be", ru: 'Я знаю, что это всё, чем я стал' },
          { en: "I'm the centre of the universe", ru: 'Я центр вселенной' },
          { en: "I don't care what you believe", ru: 'Мне всё равно, во что ты веришь' },
          { en: "I don't care what you beli—", ru: 'Меня не волнует, во что ты веришь…' },
        ],
      },
      {
        label: '{Verse 1}',
        lines: [
          { en: "I can't take it", ru: 'Я не могу это принять' },
          { en: 'Better destroy this', ru: 'Лучше уничтожь это' },
          { en: 'Eating away at me', ru: 'Поедание меня' },
          { en: "Can't ignore it", ru: 'Не могу игнорировать это' },
          { en: 'Why does it hurt so much', ru: 'Почему это так больно' },
          { en: "I'm the one who's right", ru: 'Я тот, кто прав' },
          { en: "You're the culprit", ru: 'Ты виновник' },
          { en: "I don't respect your perspective", ru: 'Я не уважаю твою точку зрения' },
          { en: "You can't teach me a lesson", ru: 'Ты не можешь преподать мне урок' },
          { en: 'Use my truth as a weapon', ru: 'Используй мою правду как оружие' },
          { en: 'I can see your objective', ru: 'Я вижу твою цель' },
          { en: "It's all just projection", ru: 'Это всё просто проекция' },
          { en: "Yeah, you've been neglected", ru: 'Да, тобой пренебрегли' },
          { en: "You're over-protective", ru: 'Ты чрезмерно защищаешь' },
          { en: "But you've got a death-wish", ru: 'Но у тебя есть желание смерти' },
        ],
      },
      {
        label: '{Chorus}',
        lines: [
          { en: 'I tear the world apart', ru: 'Я разрываю мир на части' },
          { en: 'Just to feel your fractured heart explode', ru: 'Просто чтобы почувствовать, как твоё разбитое сердце взорвётся' },
          { en: "I'm the centre of the universe", ru: 'Я центр вселенной' },
          { en: "I'm blind to what you need", ru: 'Я слеп к тому, что тебе нужно' },
          { en: "Am I the one that's cursed", ru: 'Я тот, кто проклят?' },
          { en: "I know it's all I've come to be", ru: 'Я знаю, что это всё, чем я стал' },
          { en: "I'm the centre of the universe", ru: 'Я центр вселенной' },
          { en: "I don't care what you believe", ru: 'Мне всё равно, во что ты веришь' },
          { en: "I don't care what you believe", ru: 'Мне всё равно, во что ты веришь' },
          { en: "I don't care what you believe", ru: 'Мне всё равно, во что ты веришь' },
          { en: "I'm the centre of the universe", ru: 'Я центр вселенной' },
          { en: "I don't care what you believe", ru: 'Мне всё равно, во что ты веришь' },
        ],
      },
      {
        label: '{Verse 2}',
        lines: [
          { en: "I can't take it", ru: 'Я не могу это принять' },
          { en: 'Gotta destroy this', ru: 'Надо уничтожить это' },
          { en: 'My words are reality', ru: 'Мои слова — реальность' },
          { en: 'Yours are pointless', ru: 'Твои бессмысленны' },
          { en: "You're living proof of a lie", ru: 'Ты живое доказательство лжи' },
          { en: 'When will you realise', ru: 'Когда ты поймёшь' },
          { en: "That I don't care what you believe", ru: 'Что мне всё равно, во что ты веришь' },
          { en: 'Sick of walking a tightrope', ru: 'Надоело ходить по канату' },
          { en: "I'm under a microscope", ru: 'Я под микроскопом' },
          { en: 'A slippery slope, so cut-throat', ru: 'Скользкий склон, такой беспощадный' },
          { en: "If you won't hear me out", ru: 'Если ты не выслушаешь меня' },
          { en: 'Then why are we talking now', ru: 'Тогда почему мы говорим сейчас' },
          { en: 'Conflict is not allowed', ru: 'Конфликт не допускается' },
          { en: "Don't care what you believe", ru: 'Плевать, во что ты веришь' },
        ],
      },
      {
        label: '{Bridge}',
        lines: [
          { en: "It's all just projection", ru: 'Это всё просто проекция' },
          { en: "Yeah, you've been neglected", ru: 'Да, тобой пренебрегли' },
          { en: "You're over-protective", ru: 'Ты чрезмерно защищаешь' },
          { en: "Like you've got a death-wish", ru: 'Как будто у тебя есть желание смерти' },
          { en: "Like you've got a death-wish", ru: 'Как будто у тебя есть желание смерти' },
        ],
      },
      {
        label: '{Chorus}',
        lines: [
          { en: 'I tear the world apart', ru: 'Я разрываю мир на части' },
          { en: 'Just to feel your fractured heart explode', ru: 'Просто чтобы почувствовать, как твоё разбитое сердце взорвётся' },
          { en: "I'm the centre of the universe", ru: 'Я центр вселенной' },
          { en: "I'm blind to what you need", ru: 'Я слеп к тому, что тебе нужно' },
          { en: "Am I the one that's cursed", ru: 'Я тот, кто проклят?' },
          { en: "I know it's all I've come to be", ru: 'Я знаю, что это всё, чем я стал' },
          { en: "I'm the centre of the universe", ru: 'Я центр вселенной' },
          { en: "I don't care what you believe", ru: 'Мне всё равно, во что ты веришь' },
          { en: "I don't care what you believe", ru: 'Мне всё равно, во что ты веришь' },
          { en: "I don't care what you believe", ru: 'Мне всё равно, во что ты веришь' },
          { en: "I'm the centre of the universe", ru: 'Я центр вселенной' },
          { en: "I don't care what you believe", ru: 'Мне всё равно, во что ты веришь' },
        ],
      },
    ],
  },

  /* ============================================================
   * George Michael — Faith (Young Sheldon S1E3)
   * ============================================================ */
  songFaith: {
    title: 'Faith',
    author: 'George Michael',
    audio: new URL('../assets/audio/FaithYoungSheldonS1e3.mp3', import.meta.url).href,
    taskPicture: new URL('../assets/images/faith.png', import.meta.url).href,
    verses: [
      {
        label: '{Verse 1}',
        lines: [
          { en: 'Well, I guess it would be nice', ru: 'Что ж, наверное, было бы неплохо' },
          { en: 'if I could touch your body', ru: 'если бы я мог коснуться твоего тела' },
          { en: 'I know not everybody has', ru: 'Я знаю, не у всех' },
          { en: 'got a body like you!', ru: 'есть такое тело, как у тебя!' },
        ],
      },
      {
        label: '{Pre-Chorus}',
        lines: [
          { en: 'But I gotta think twice', ru: 'Но я должен подумать дважды' },
          { en: 'before I give my heart away', ru: 'прежде чем отдать своё сердце' },
          { en: 'And I know all the games you play', ru: 'И я знаю все игры, в которые ты играешь' },
          { en: 'because I played them too', ru: 'потому что я тоже в них играл' },
        ],
      },
      {
        label: '{Pre-Chorus}',
        lines: [
          { en: 'Oh, but I need some time off', ru: 'О, но мне нужно немного времени отдохнуть' },
          { en: 'from that emotion', ru: 'от этой эмоции' },
          { en: 'Time to pick my heart up', ru: 'Время поднять моё сердце' },
          { en: 'off the floor', ru: 'с пола' },
          { en: 'Oh, when that love comes down', ru: 'О, когда эта любовь обрушивается' },
          { en: 'without devotion', ru: 'без преданности' },
          { en: 'Well it takes a strong man, baby', ru: 'Что ж, для этого нужен сильный мужчина, детка' },
          { en: "But I'm showing you the door", ru: 'Но я указываю тебе на дверь' },
        ],
      },
      {
        label: '{Chorus}',
        lines: [
          { en: "'Cause I gotta have faith", ru: 'Потому что мне нужна вера' },
          { en: 'I gotta have faith', ru: 'Мне нужна вера' },
          { en: 'Because I gotta have faith, faith, faith', ru: 'Потому что мне нужна вера, вера, вера' },
          { en: 'I got to have faith, faith, faith', ru: 'Я должен иметь веру, веру, веру' },
        ],
      },
      {
        label: '{Verse 2}',
        lines: [
          { en: 'Baby, I know you are asking me to stay', ru: 'Детка, я знаю, ты просишь меня остаться' },
          { en: 'Say, "Please, please, please', ru: 'Говоришь: «Пожалуйста, пожалуйста, пожалуйста' },
          { en: "don't go away\"", ru: 'не уходи»' },
          { en: "You say I'm giving you the blues", ru: 'Ты говоришь, что я приношу тебе грусть' },
          { en: 'Maybe, you mean every word you say', ru: 'Может быть, ты серьёзна в каждом слове' },
          { en: "Can't help but think of yesterday", ru: 'Не могу не думать о вчерашнем дне' },
        ],
      },
    ],
  },

  /* ============================================================
   * Daft Punk — Technologic (Buy It Use It Break It Fix It)
   * ============================================================ */
  songTechnologicBuyItUseItBreakItFixIt: {
    title: 'Technologic',
    author: 'Daft Punk',
    audio: new URL('../assets/audio/TechnologicDaftPunkLyricsBuyItUseIt.mp3', import.meta.url).href,
    taskPicture: new URL('../assets/images/agents_TJPEG.jpeg', import.meta.url).href,
    verses: [
      {
        label: '{Verse 1}',
        lines: [
          { en: 'Buy it, use it, break it, fix it', ru: 'Купи это, используй, сломай, почини' },
          { en: 'Trash it, change it, mail – upgrade it', ru: 'Выбрось, измени, отправь – обнови' },
          { en: 'Charge it, point it, zoom it, press it', ru: 'Заряди, наведи, приблизь, нажми' },
          { en: 'Snap it, work it, quick – erase it', ru: 'Сфотографируй, обработай, быстро – сотри' },
        ],
      },
      {
        label: '{Verse 2}',
        lines: [
          { en: 'Write it, cut it, paste it, save it', ru: 'Напиши, вырежи, вставь, сохрани' },
          { en: 'Load it, check it, quick – rewrite it', ru: 'Загрузи, проверь, быстро – перепиши' },
          { en: 'Plug it, play it, burn it, rip it', ru: 'Подключи, включи, запиши, скопируй' },
          { en: 'Drag and drop it, zip – unzip it', ru: 'Перетащи, заархивируй – распакуй' },
        ],
      },
      {
        label: '{Verse 3}',
        lines: [
          { en: 'Lock it, fill it, call it, find it', ru: 'Закрой, заполни, позвони, найди' },
          { en: 'View it, code it, jam – unlock it', ru: 'Посмотри, закодируй, заблокируй – разблокируй' },
          { en: 'Surf it, scroll it, pause it, click it', ru: 'Сёрфь, прокрути, поставь на паузу, кликни' },
          { en: 'Cross it, crack it, switch – update it', ru: 'Перечеркни, взломай, переключи – обнови' },
        ],
      },
      {
        label: '{Verse 4}',
        lines: [
          { en: 'Name it, read it, tune it, print it', ru: 'Назови, прочитай, настрой, распечатай' },
          { en: 'Scan it, send it, fax – rename it', ru: 'Отсканируй, отправь, факс – переименуй' },
          { en: 'Touch it, bring it, pay it, watch it', ru: 'Коснись, принеси, оплати, посмотри' },
          { en: 'Turn it, leave it, start – format it', ru: 'Поверни, оставь, запусти – отформатируй' },
        ],
      },
      {
        label: '{Chorus}',
        lines: [
          { en: 'Technologic, technologic', ru: 'Технологично, технологично' },
        ],
      },
    ],
  },

  /* ============================================================
   * Billie Holiday — Crazy He Calls Me
   * EN + RU (сведено построчно)
   * ============================================================ */
  songImpossibleFallout: {
    title: 'Crazy He Calls Me',
    author: 'Billie Holiday',
    audio: new URL('../assets/audio/Crazy He Calls Me – Billie Holiday.mp3', import.meta.url).href,
    taskPicture: new URL('../assets/images/Billie_Holiday_with_Gordon_Jenkins_and_His_Orchestra_-_Crazy_He_Calls_Me.webp', import.meta.url).href,
    verses: [
      {
        label: '{Verse 1}',
        lines: [
          { en: "I say I'll move the mountains", ru: 'Я произношу: я сдвину горы' },
          { en: "And I'll move the mountains", ru: 'и я сдвину горы' },
          { en: 'If he wants them out of the way', ru: 'Если он хочет убрать их с пути' },
          { en: 'Crazy he calls me', ru: 'Сумасшедшей он меня называет' },
          { en: "Sure, I'm crazy", ru: 'Конечно, я сумасшедшая' },
          { en: 'Crazy in love, I say', ru: 'Безумно влюблена, говорю я' },
        ],
      },
      {
        label: '{Verse 2}',
        lines: [
          { en: "I say I'll go through fire", ru: 'Я говорю, что пройду через огонь' },
          { en: "And I'll go through fire", ru: 'и я пройду через огонь' },
          { en: 'As he wants it, so it will be', ru: 'Как он хочет, так и будет' },
          { en: 'Crazy he calls me', ru: 'Сумасшедшей он меня называет' },
          { en: "Sure, I'm crazy", ru: 'Конечно, я сумасшедшая' },
          { en: 'Crazy in love, you see', ru: 'Безумно влюблена, видишь ли' },
        ],
      },
      {
        label: '{Bridge}',
        lines: [
          { en: 'Like the wind that shakes the bough', ru: 'Словно ветер, который качает ветви' },
          { en: 'He moves me with a smile', ru: 'Он двигает меня улыбкой' },
          { en: "The difficult I'll do right now", ru: 'Трудное я сделаю прямо сейчас' },
          { en: 'The impossible will take a little while', ru: 'А невозможному потребуется чуть больше времени' },
        ],
      },
      {
        label: '{Verse 3}',
        lines: [
          { en: "I say I'll care forever", ru: 'Я говорю, что буду заботиться вечно' },
          { en: 'And I mean forever', ru: 'И я действительно имею в виду вечно' },
          { en: 'If I have to hold up the sky', ru: 'Если мне придётся держать небо' },
          { en: 'Crazy he calls me', ru: 'Сумасшедшей он меня называет' },
          { en: "Sure, I'm crazy", ru: 'Конечно, я сумасшедшая' },
          { en: 'Crazy in love am I', ru: 'Безумно влюблена я' },
        ],
      },
      {
        label: '{Outro}',
        lines: [
          { en: 'Like the wind that shakes the bough', ru: 'Словно ветер, который качает ветви' },
          { en: 'He moves me with a smile', ru: 'Он двигает меня улыбкой' },
          { en: "The difficult I'll do right now", ru: 'Трудное я сделаю прямо сейчас' },
          { en: 'The impossible will take a little while', ru: 'А невозможному потребуется чуть больше времени' },
          { en: "I say I'll care forever", ru: 'Я говорю, что буду заботиться вечно' },
          { en: 'And I mean forever', ru: 'И я действительно имею в виду вечно' },
          { en: 'If I have to hold up the sky', ru: 'Если мне придётся держать небо' },
          { en: 'Crazy he calls me', ru: 'Сумасшедшей он меня называет' },
          { en: "Sure, I'm crazy", ru: 'Конечно, я сумасшедшая' },
          { en: 'Crazy in love am I', ru: 'Безумно влюблена я' },
        ],
      },
    ],
  },

  /* ============================================================
   * Hello How Are You (детская песенка)
   * ============================================================ */
  devSet: {
    title: 'Hello, How Are You?',
    author: null,
    audio: new URL('../assets/audio/Hello_how_are_you.mp3', import.meta.url).href,
    taskPicture: new URL('../assets/images/agents_TJPEG.jpeg', import.meta.url).href,
    verses: [
      {
        label: '{Verse 1}',
        lines: [
          { en: 'Hello hello hello', ru: 'Привет, привет, привет' },
          { en: 'how are you?', ru: 'как дела?' },
          { en: 'Hello hello hello', ru: 'Привет, привет, привет' },
          { en: 'how are you?', ru: 'как дела?' },
        ],
      },
      {
        label: '{Verse 2}',
        lines: [
          { en: 'I am good,', ru: 'У меня всё хорошо,' },
          { en: 'I am great,', ru: 'У меня всё отлично,' },
          { en: 'I am wonderful!', ru: 'Я чувствую себя прекрасно!' },
          { en: 'I am good,', ru: 'У меня всё хорошо,' },
          { en: 'I am great,', ru: 'У меня всё отлично,' },
          { en: 'I am wonderful!', ru: 'Я чувствую себя прекрасно!' },
        ],
      },
      {
        label: '{Verse 3}',
        lines: [
          { en: 'Hello hello hello', ru: 'Привет, привет, привет' },
          { en: 'how are you?', ru: 'как дела?' },
          { en: 'Hello hello hello', ru: 'Привет, привет, привет' },
          { en: 'how are you?', ru: 'как дела?' },
        ],
      },
      {
        label: '{Verse 4}',
        lines: [
          { en: 'I am tired,', ru: 'Я устал,' },
          { en: 'I am hungry,', ru: 'Я голоден,' },
          { en: 'I am not so good!', ru: 'Мне не очень хорошо!' },
          { en: 'I am tired,', ru: 'Я устал,' },
          { en: 'I am hungry,', ru: 'Я голоден,' },
          { en: 'I am not so good!', ru: 'Мне не очень хорошо!' },
        ],
      },
    ],
  },
}

export default SongsAndLyricsData
