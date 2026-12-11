const engBooksData = {
  componentBookManualDocumentation: {
    id: 'componentBookManualDocumentation',
    mainTitleOfTheText: "📖 Библиотека примеров",
    author: "Vincent & Polina",
    chapters: [
       {
        title: "1. Жирный, курсив и подчеркивание ((Bold, Italic and Underline))",

         content: `Это пример <strong>жирного текста</strong> (strong). Используется для выделения важных слов.

Это пример <em>курсивного текста</em> (em).((this is an example of cursive)) Используется для акцента или иностранных слов.

Это пример <u>подчеркнутого текста</u> (u). Используется для указания на что-то важное.

Комбинация: <strong><em>жирный + курсив</em></strong> и <u><em>подчеркнутый + курсив</em></u>.`,
         picture: new URL("../assets/images/ielts_listening_7.png", import.meta.url).href,

       },
      {
        title: "2. Выделение цветом и фоном ((Color and Background Highlight))",
        content: `Это пример <span style="color: #ff6b35;">текста оранжевого цвета</span>.

Это пример <span style="color: #4CAF50;">текста зеленого цвета</span>.

Это пример <span style="color: #2196F3;">текста синего цвета</span>.

Это пример <span style="background: #ffdd57; padding: 0 4px; border-radius: 3px;">текста с желтым фоном</span>.

Это пример <span style="background: #ff6b35; color: white; padding: 0 4px; border-radius: 3px;">текста с оранжевым фоном</span>.`
      },
      {
        title: "3. Выделение маркером ((Mark Highlight))",
        content: `Это пример <mark>текста выделенного маркером</mark> (mark).

Можно выделять <mark>важные фрагменты</mark> в тексте, чтобы <mark>привлечь внимание</mark> читателя.

В темной теме маркер остается желтым, но текст становится темнее для контраста.`
      },
      {
        title: "4. Списки с маркерами ((Bullet Lists))",
        content: `В тексте можно использовать списки с маркерами. Для этого нужно начинать строку с символа • (Option+8 на Mac или Alt+7 на Windows):

• Первый пункт списка((First bullet point))
• Второй пункт списка((Second bullet point))
• Третий пункт списка с <strong>жирным</strong> текстом((Third bullet point with bold text))

Каждый пункт автоматически отображается с новой строки и с отступом.`
      },
      {
        title: "5. Перевод предложений ((Sentence Translation))",
        content: `Для перевода предложений используется специальный синтаксис:

Английский текст((Перевод на русский язык))

Например:
Welcome to the revolution.((Добро пожаловать в революцию.))

<strong>Важно:</strong> перевод отображается при клике на предложение.`

      },
      {
        title: "6. Комбинирование стилей ((Combining Styles))",
        content: `Можно комбинировать разные стили в одном предложении:

<strong><em><span style="color: #ff6b35;">Важное и выделенное</span></em></strong> слово в тексте.

<mark><strong><u>Максимальное выделение</u></strong></mark> для самых важных моментов.

<span style="background: #ffdd57; padding: 0 4px; border-radius: 3px;"><strong><em>Жирный курсив на желтом фоне</em></strong></span>.`
      },
      {
        title: "7. Заголовки и структура ((Headers and Structure))",
        content: `Заголовки глав автоматически отображаются крупным шрифтом.

Их тоже можно переводить:
How This Changed Brian Tracy's Life((Как это изменило жизнь Брайана Трейси))

Заголовки <strong>не</strong> имеют подчеркивания по умолчанию, но становятся кликабельными при наведении.`
      },
      {
        title: "8. Технические детали ((Technical Details))",
        content: `📌 <strong>Как это работает:</strong>

• Текст хранится в data с HTML-тегами
• Для отображения используется v-html
• Все стили описаны в CSS

📌 <strong>Доступные теги:</strong>

• <strong>strong</strong> — жирный текст
• <em>em</em> — курсив
• <u>u</u> — подчеркивание
• <mark>mark</mark> — выделение маркером
• <span style="...">span</span> — произвольные стили

📌 <strong>Синтаксис перевода:</strong>
Английский текст((Перевод на русский))

📌 <strong>Маркированные списки:</strong>
• Пункт списка((Перевод пункта))`
      }
    ]
  },

  poemMice: {
    mainTitleOfTheText: "📖 Mice",
    author: "Rose Fyleman",
    chapters: [
      {
        title: "/ майс / мыши",
        picture: null,
        textAlign: "center",   // ← выравнивание главы по центру или можно книги целиком
        content: `I think mice ((Я думаю, мыши))

are rather nice. ((Довольно милые.))

-

Their tails are long, ((Их хвосты длинные,))

Their faces are small, ((Их мордочки маленькие,))

They don't have ((У них нет))

any Chins at all. ((никаких подбородков вообще.))

-

Their ears are pink, ((Их уши розовые,))

Their teeth are white, ((Их зубы белые,))

They run around ((Они бегают вокруг))

my house at night. ((моего дома по ночам.))

-

They nibble things ((Они грызут вещи,))
They shouldn't touch ((Которые им не следует трогать,))

-

Nobody seems ((Кажется никому))
to like them much. ((они не нравятся сильно.))

But I think mice... ((Но я думаю, мыши))
are nice. ((Милые.))`
      }
    ]
  },
  devSet: {
    mainTitleOfTheText: "THE LEARNING REVOLUTION 1",
    author: "(это не ИИ) -> this is one of Vincent's favorite books. Часть первая.",
    chapters: [

      {
        title: null,
        content: `Welcome to the revolution.((Добро пожаловать в революцию.)) We entered into the most <em>turbulent /\u00A0тёр\u00A0бу\u00A0лент\u00A0/</em> time in all of human history. ((Мы вступили в самое неспокойное время во всей истории человечества)) Now, the changes happen more often, more <em><b>rapidly</b> /\u00A0рэ\u00A0пид\u00A0ли\u00A0/</em>, and more <em><b>unpredictably</b> /\u00A0ан\u00A0пре\u00A0дик\u00A0та\u00A0бли\u00A0/</em> than ever before. ((Сейчас перемены происходят чаще, быстрее и непредсказуемее, чем когда-либо прежде.))

And the only thing we know about the future is that it will be faster, more changing, and more unpredictable than the present.((И единственное, что мы знаем о будущем — оно будет быстрее, изменчивее и непредсказуемее, чем настоящее.)) Your job is to learn how to <em>survive</em> and <em><b>thrive</b></em> in the months and years ahead. ((Ваша задача — научиться выживать и процветать в предстоящие месяцы и годы))

And this Special book is designed to help you do exactly that.((И эта особенная программа создана, чтобы помочь вам именно в этом.))`
      },
      {
        title: null,
        content: `The Key Principle is : ((Ключевой момент, принцип :))

<strong>The great breakthrough in your life</strong> ((Самый великий прорыв в вашей жизни)) <strong>comes when you realize</strong> ((наступает, когда вы осознаёте)) <strong> - you can learn anything you need to learn</strong>((вы можете выучить все что требуется выучить))<strong>, to accomplish any goal that you can set for yourself.((вы можете научиться всему, чему вам нужно научиться, чтобы достичь любой цели, которую вы перед собой ставите.))</strong>`
      },
      {
        title: "This is the story of Brian Tracy ((Это история Брайана Трэйси))",

        content: `I have studied, practiced, and taught / тот / in the <i> area of human potential development</i> for more than 30 years.((Я изучал, практиковал и преподавал в области развития человеческого потенциала более 30 лет.))

I left high school without graduating and worked at laboring jobs, drifting from place to place.((Я бросил школу, не закончив её, и работал на работах требующих физической активности, скитаясь с места на место.)) The turning point came for me when I began to ask myself right questions.((Поворотный момент наступил, когда я начал задавать себе правильные вопросы.))

"Why is it ?" ((почему так?))

"Why are some people <b>more successful / сак сэс фул /</b> than others?"((«Почему так? Почему одни люди более успешны, чем другие?»))

"Why is it that some people make more money?" ((Почему так - почему некоторые люди зарабатывают больше денег?))

"Why is it that some people have nicer homes and cars?" ((Почему так - почему некотоые имеют более красивые дома и машины?))

"Why do they enjoy better lives and relationships?" ((Почему они наслаждаются лучшей жизнью и отношениями?))

And why do they have better health and seem to get far more satisfaction out of life? ((И почему они имеют лучшее здоровье и, кажется, получают гораздо больше удовлетворения от жизни?))

And at the same time, why is it that the great majority are frustrated and unhappy with their current levels of achievement?((И в то же время, почему подавляющее большинство разочарованы и недовольны своим текущим уровнем достижений?)) Why is it that so few people realize their full potentials for living?((Почему так мало людей реализуют свой полный жизненный потенциал?))`
      },
      {
        title: "The First Insight / инсайт / ((первое озарение))",

        content: `If you look for something - you will find it. ((Если вы что-то ищите, то вы найдете это))

Even The Bible says it:((Даже в Библии сказано про это:)) "Seek and you shall find, for all who seek find it."((«Ищите и найдете, ибо всякий ищущий находит.»))

My searching for the answer to the question about <b>success / сак сэс /</b> led to my first <b>breakthrough.</b>((Поиски ответа на вопрос об успехе привели к моему первому прорыву.)) I learned that:((Я понял, что:))

<b>If you could find out</b> ((если сможете выяснить)) <b>what the most successful people did in any area, and then you did the same thing over and over,</b> ((что делали самые успешные люди в любой области, и затем делали бы то же самое снова и снова, ))<b>you would </b> /вуд ивЭнчули/ <strong> eventually get the same results as they do.</strong>(( вы бы в итоге получили те же результаты, что и они.))

This idea is so simple that most people have passed it over without noticing it.((Эта идея настолько проста, что большинство людей прошли мимо, не заметив её.)) Yet in every field, the people at the top were once at the bottom.((И всё же в каждой области люди на вершине когда-то были внизу.)) When they were at the bottom, they studied the people at the top and they did what they were doing.((Когда они были внизу, они изучали людей на вершине и делали то, что делали они.)) As a result, they moved ahead rapidly and eventually they were at the top themselves.((В результате они быстро продвигались вперед и в конце концов сами оказывались на вершине.))

Their success had very little to do with luck or being at the right place at the right time.((Их успех имел очень мало общего с удачей или оказанием в нужном месте в нужное время.)) They are just people. ((Они всего лишь люди)) And you and I are people too. ((Вы и я - мы тоже люди)) We create our own success by learning what we need to learn. ((Мы создаем свой собственный успех, изучая то, что нам нужно изучить)) And then by practicing it until we become /про фИшэнт/ proficient at it.(( И затем практикуя это до тех пор, пока не станем в этом искусными.)) It's no miracle.((Это не чудо.))`
      },
      {
        title: "How This Changed Brian's Life",
        content: `--

I used this strategy while being at a junior position in sales: ((Будучи на начальной позиции в продажах я использовал эту стратегию)) This discovery did change my life.((Это открытие действительно изменило мою жизнь.)) I was stuck in sales without progress for a year.((Я топтался на месте в продажах в течение года.)) When I looked and learned what top-managers were doing, I immediately began:((Когда я посмотрел и изучил, что топ-менеджеры делали, я немедленно начал:))

• Interviewing the top salespeople((• Интервьюировать лучших продавцов))

• Reading books written by the top salespeople((• Читать книги, написанные лучшими продавцами))

• Listening to audio tapes produced by top salespeople((• Слушать аудиозаписи, созданные лучшими продавцами))

• Attending seminars given by top salespeople((• Посещать семинары, проводимые лучшими продавцами))

In one more year, I was at the top of my sales force and earning more money than I'd ever dreamed possible.((Ещё через год я был на вершине моего отдела продаж и зарабатывал больше денег, чем когда-либо мог мечтать.))

---

As a middle Sales Manager.((В качестве мидл-позиции менеджера по продажам:)) I applied the same principles:((Я применил те же принципы:))

1. I talked to other successful sales managers((• Я разговаривал с другими успешными менеджерами по продажам))
2. I read books on management((• Я читал книги по управлению))
3. I listened to tapes and took courses on management((• Я слушал записи и проходил курсы по управлению))

In no time, I had 95 people working for me, and I was in charge of six countries.((В мгновение ока у меня работало 95 человек, и я отвечал за шесть стран.)) The amount of money I was earning was more than I had ever expected.((Сумма денег, которую я зарабатывал, была больше, чем я когда-либо ожидал.))

---

In Real Estate Development((В сфере развития недвижимости)) I applied the same principles:((Я применил те же принципы:))

• I read all the books, articles, and magazines I could find((• Я прочитал все книги, статьи и журналы, которые мог найти))

• I talked to other people who were successful in real estate development((• Я разговаривал с другими людьми, которые были успешны в развитии недвижимости))

• I attended lectures given by experts in real estate((• Я посещал лекции экспертов в сфере недвижимости))

• I took courses and got a real estate license((• Я проходил курсы и получил лицензию на недвижимость))

Over the next few years, I bought, developed, leased, sold, and otherwise disposed of more than $50 million worth of real estate.((В течение следующих нескольких лет я купил, развил, сдал в аренду, продал и иным образом распорядился недвижимостью на сумму более 50 миллионов долларов.))

--

I moved from a rented apartment to a condominium, to a home, to an even bigger home.((Я переехал из съемной квартиры в кондоминиум, затем в дом, затем в ещё больший дом.)) I went from driving an old car to a new car and then to a new Mercedes.((Я перешел от вождения старой машины к новой, а затем к новому Мерседесу.)) I went from traveling by car and staying with friends to traveling by jet and staying in the best hotels.((Я перешел от путешествий на машине и остановок у друзей к путешествиям на реактивных самолетах и проживанию в лучших отелях.))`
      },
      {
        title: `We already mentioned the Key Principle : ((Мы уже упоминали ключевой принцип :))`,
        content: `The great breakthrough in your life comes when you realize that you can learn anything you need to learn to accomplish any goal that you can set for yourself. ((Великий прорыв в вашей жизни наступает, когда вы осознаёте, что можете научиться всему, что вам нужно, чтобы достичь любой цели, которую вы перед собой ставите.))

Wow! ((Вау!))

<b>This means that there are no limits on what you can be, have, or do.</b> ((Это означает, что нет никаких ограничений на то, кем вы можете быть, что иметь и что делать.))

All you have to do is: ((Всё, что вам нужно сделать, это:))

1. Decide what you want. ((1. Решить, чего вы хотите.))

2. Decide what you have to learn and be able to do to achieve it. ((2. Решить, чему вам нужно научиться и что уметь делать, чтобы достичь этого.))

3. Then get busy. ((3. Затем приступить к делу.))

It may take you a week or a month or a year, but your success is inevitable / инЭви тэбл / using this simple approach. ((Это может занять неделю, месяц или год, но ваш успех неизбежен при использовании этого простого подхода.))`
      },
      {
        title: `The end of Part 1`,
        content: `Questions to discuss :

        -- Who are top successful people in your field of work?
        -- Did you watch the interviews with those people?
        -- Do you have goals to achieve this year? What are they? (any goals at all - not only connected with the work, maybe sport goals, relationships, habits, dreams, desires, share anything that comes to your mind)
        -- Choose one of the goals that you mentioned and answer: "What do I need to learn to achieve my goal?"
        `,
      },
    ]
  },
  acceleratedLearningInAction1: {
    mainTitleOfTheText: "THE LEARNING REVOLUTION 1",
    author: "(это не ИИ) -> this is one of Vincent's favorite books. Часть первая.",
    chapters: [

      {
        title: null,
        content: `Welcome to the revolution.((Добро пожаловать в революцию.)) We entered into the most <em>turbulent /\u00A0тёр\u00A0бу\u00A0лент\u00A0/</em> time in all of human history. ((Мы вступили в самое неспокойное время во всей истории человечества)) Now, the changes happen more often, more <em><b>rapidly</b> /\u00A0рэ\u00A0пид\u00A0ли\u00A0/</em>, and more <em><b>unpredictably</b> /\u00A0ан\u00A0пре\u00A0дик\u00A0та\u00A0бли\u00A0/</em> than ever before. ((Сейчас перемены происходят чаще, быстрее и непредсказуемее, чем когда-либо прежде.))

And the only thing we know about the future is that it will be faster, more changing, and more unpredictable than the present.((И единственное, что мы знаем о будущем — оно будет быстрее, изменчивее и непредсказуемее, чем настоящее.)) Your job is to learn how to <em>survive</em> and <em><b>thrive</b></em> in the months and years ahead. ((Ваша задача — научиться выживать и процветать в предстоящие месяцы и годы))

And this Special book is designed to help you do exactly that.((И эта особенная программа создана, чтобы помочь вам именно в этом.))`
      },
      {
        title: null,
        content: `The Key Principle is : ((Ключевой момент, принцип :))

<strong>The great breakthrough in your life</strong> ((Самый великий прорыв в вашей жизни)) <strong>comes when you realize</strong> ((наступает, когда вы осознаёте)) <strong> - you can learn anything you need to learn</strong>((вы можете выучить все что требуется выучить))<strong>, to accomplish any goal that you can set for yourself.((вы можете научиться всему, чему вам нужно научиться, чтобы достичь любой цели, которую вы перед собой ставите.))</strong>`
      },
      {
        title: "This is the story of Brian Tracy ((Это история Брайана Трэйси))",

        content: `I have studied, practiced, and taught / тот / in the <i> area of human potential development</i> for more than 30 years.((Я изучал, практиковал и преподавал в области развития человеческого потенциала более 30 лет.))

I left high school without graduating and worked at laboring jobs, drifting from place to place.((Я бросил школу, не закончив её, и работал на работах требующих физической активности, скитаясь с места на место.)) The turning point came for me when I began to ask myself right questions.((Поворотный момент наступил, когда я начал задавать себе правильные вопросы.))

"Why is it ?" ((почему так?))

"Why are some people <b>more successful / сак сэс фул /</b> than others?"((«Почему так? Почему одни люди более успешны, чем другие?»))

"Why is it that some people make more money?" ((Почему так - почему некоторые люди зарабатывают больше денег?))

"Why is it that some people have nicer homes and cars?" ((Почему так - почему некотоые имеют более красивые дома и машины?))

"Why do they enjoy better lives and relationships?" ((Почему они наслаждаются лучшей жизнью и отношениями?))

And why do they have better health and seem to get far more satisfaction out of life? ((И почему они имеют лучшее здоровье и, кажется, получают гораздо больше удовлетворения от жизни?))

And at the same time, why is it that the great majority are frustrated and unhappy with their current levels of achievement?((И в то же время, почему подавляющее большинство разочарованы и недовольны своим текущим уровнем достижений?)) Why is it that so few people realize their full potentials for living?((Почему так мало людей реализуют свой полный жизненный потенциал?))`
      },
      {
        title: "The First Insight / инсайт / ((первое озарение))",

        content: `If you look for something - you will find it. ((Если вы что-то ищите, то вы найдете это))

Even The Bible says it:((Даже в Библии сказано про это:)) "Seek and you shall find, for all who seek find it."((«Ищите и найдете, ибо всякий ищущий находит.»))

My searching for the answer to the question about <b>success / сак сэс /</b> led to my first <b>breakthrough.</b>((Поиски ответа на вопрос об успехе привели к моему первому прорыву.)) I learned that:((Я понял, что:))

<b>If you could find out</b> ((если сможете выяснить)) <b>what the most successful people did in any area, and then you did the same thing over and over,</b> ((что делали самые успешные люди в любой области, и затем делали бы то же самое снова и снова, ))<b>you would </b> /вуд ивЭнчули/ <strong> eventually get the same results as they do.</strong>(( вы бы в итоге получили те же результаты, что и они.))

This idea is so simple that most people have passed it over without noticing it.((Эта идея настолько проста, что большинство людей прошли мимо, не заметив её.)) Yet in every field, the people at the top were once at the bottom.((И всё же в каждой области люди на вершине когда-то были внизу.)) When they were at the bottom, they studied the people at the top and they did what they were doing.((Когда они были внизу, они изучали людей на вершине и делали то, что делали они.)) As a result, they moved ahead rapidly and eventually they were at the top themselves.((В результате они быстро продвигались вперед и в конце концов сами оказывались на вершине.))

Their success had very little to do with luck or being at the right place at the right time.((Их успех имел очень мало общего с удачей или оказанием в нужном месте в нужное время.)) They are just people. ((Они всего лишь люди)) And you and I are people too. ((Вы и я - мы тоже люди)) We create our own success by learning what we need to learn. ((Мы создаем свой собственный успех, изучая то, что нам нужно изучить)) And then by practicing it until we become /про фИшэнт/ proficient at it.(( И затем практикуя это до тех пор, пока не станем в этом искусными.)) It's no miracle.((Это не чудо.))`
      },
      {
        title: "How This Changed Brian's Life",
        content: `--

I used this strategy while being at a junior position in sales: ((Будучи на начальной позиции в продажах я использовал эту стратегию)) This discovery did change my life.((Это открытие действительно изменило мою жизнь.)) I was stuck in sales without progress for a year.((Я топтался на месте в продажах в течение года.)) When I looked and learned what top-managers were doing, I immediately began:((Когда я посмотрел и изучил, что топ-менеджеры делали, я немедленно начал:))

• Interviewing the top salespeople((• Интервьюировать лучших продавцов))

• Reading books written by the top salespeople((• Читать книги, написанные лучшими продавцами))

• Listening to audio tapes produced by top salespeople((• Слушать аудиозаписи, созданные лучшими продавцами))

• Attending seminars given by top salespeople((• Посещать семинары, проводимые лучшими продавцами))

In one more year, I was at the top of my sales force and earning more money than I'd ever dreamed possible.((Ещё через год я был на вершине моего отдела продаж и зарабатывал больше денег, чем когда-либо мог мечтать.))

---

As a middle Sales Manager.((В качестве мидл-позиции менеджера по продажам:)) I applied the same principles:((Я применил те же принципы:))

1. I talked to other successful sales managers((• Я разговаривал с другими успешными менеджерами по продажам))
2. I read books on management((• Я читал книги по управлению))
3. I listened to tapes and took courses on management((• Я слушал записи и проходил курсы по управлению))

In no time, I had 95 people working for me, and I was in charge of six countries.((В мгновение ока у меня работало 95 человек, и я отвечал за шесть стран.)) The amount of money I was earning was more than I had ever expected.((Сумма денег, которую я зарабатывал, была больше, чем я когда-либо ожидал.))

---

In Real Estate Development((В сфере развития недвижимости)) I applied the same principles:((Я применил те же принципы:))

• I read all the books, articles, and magazines I could find((• Я прочитал все книги, статьи и журналы, которые мог найти))

• I talked to other people who were successful in real estate development((• Я разговаривал с другими людьми, которые были успешны в развитии недвижимости))

• I attended lectures given by experts in real estate((• Я посещал лекции экспертов в сфере недвижимости))

• I took courses and got a real estate license((• Я проходил курсы и получил лицензию на недвижимость))

Over the next few years, I bought, developed, leased, sold, and otherwise disposed of more than $50 million worth of real estate.((В течение следующих нескольких лет я купил, развил, сдал в аренду, продал и иным образом распорядился недвижимостью на сумму более 50 миллионов долларов.))

--

I moved from a rented apartment to a condominium, to a home, to an even bigger home.((Я переехал из съемной квартиры в кондоминиум, затем в дом, затем в ещё больший дом.)) I went from driving an old car to a new car and then to a new Mercedes.((Я перешел от вождения старой машины к новой, а затем к новому Мерседесу.)) I went from traveling by car and staying with friends to traveling by jet and staying in the best hotels.((Я перешел от путешествий на машине и остановок у друзей к путешествиям на реактивных самолетах и проживанию в лучших отелях.))`
      },
      {
        title: `We already mentioned the Key Principle : ((Мы уже упоминали ключевой принцип :))`,
        content: `The great breakthrough in your life comes when you realize that you can learn anything you need to learn to accomplish any goal that you can set for yourself. ((Великий прорыв в вашей жизни наступает, когда вы осознаёте, что можете научиться всему, что вам нужно, чтобы достичь любой цели, которую вы перед собой ставите.))

Wow! ((Вау!))

<b>This means that there are no limits on what you can be, have, or do.</b> ((Это означает, что нет никаких ограничений на то, кем вы можете быть, что иметь и что делать.))

All you have to do is: ((Всё, что вам нужно сделать, это:))

1. Decide what you want. ((1. Решить, чего вы хотите.))

2. Decide what you have to learn and be able to do to achieve it. ((2. Решить, чему вам нужно научиться и что уметь делать, чтобы достичь этого.))

3. Then get busy. ((3. Затем приступить к делу.))

It may take you a week or a month or a year, but your success is inevitable / инЭви тэбл / using this simple approach. ((Это может занять неделю, месяц или год, но ваш успех неизбежен при использовании этого простого подхода.))`
      },
      {
        title: `The end of Part 1`,
        content: `Questions to discuss :

        -- Who are top successful people in your field of work?
        -- Did you watch the interviews with those people?
        -- Do you have goals to achieve this year? What are they? (any goals at all - not only connected with the work, maybe sport goals, relationships, habits, dreams, desires, share anything that comes to your mind)
        -- Choose one of the goals that you mentioned and answer: "What do I need to learn to achieve my goal?"
        `,
      },
    ]
  },
  acceleratedLearningInAction2: {
    mainTitleOfTheText: "THE LEARNING REVOLUTION 2",
    author: "(это не ИИ) -> this is one of Vincent's favorite books. Часть вторая.",
    chapters: [


      {
        title: "Three Types of People ((Три типа людей))",
        content: `It's been said that there are three types of people:((Говорят, что есть три типа людей:))

1. Those who MAKE things happen((1. Те, кто ЗАСТАВЛЯЕТ вещи происходить))
2. Those who WATCH things that are happening((2. Те, кто НАБЛЮДАЕТ за происходящим))
3. The vast majority who simply say, "What happened?"((3. Подавляющее большинство, которые просто говорят: «Что случилось?»))

The great majority of people are walking around today saying, "What happened? What happened?"((Подавляющее большинство людей сегодня ходят и говорят: «Что случилось? Что случилось?»)) They don't understand that our society has gone through a fundamental transformation and things will never be the same again.((Они не понимают, что наше общество прошло через фундаментальную трансформацию и вещи уже никогда не будут прежними.))`
      },
      {
        title: "Colin Rose Speaks ((Колин Роуз говорит))",
        content: `"Hello, I'm Colin Rose, and I'd like to tell you how accelerated learning developed and what it will do for you.((«Здравствуйте, я Колин Роуз, и я хотел бы рассказать вам, как развивалось ускоренное обучение и что оно даст вам.))

Over the years, I've spent literally thousands of hours pursuing my passion, which is the discovery of how people can use more of their phenomenal brain capacity.((За эти годы я провёл буквально тысячи часов, следуя своей страсти — открытию того, как люди могут использовать больше своего феноменального мозгового потенциала.)) I've explored extensive research on the brain and on how memory works, on intelligence and on how people learn.((Я исследовал обширные научные работы о мозге, о том, как работает память, об интеллекте и о том, как люди учатся.))

As a result, we've built the methods of accelerated learning into a system that's really powerful.((В результате мы превратили методы ускоренного обучения в действительно мощную систему.))

What emerged from my research is this proven fact:((Из моего исследования вышло это доказанное утверждение:))

You learn best in a low-stress environment and when you can make best use of your personal learning style.((Вы учитесь лучше всего в среде с низким уровнем стресса и когда вы можете наилучшим образом использовать свой личный стиль обучения.))

If the way that information reaches you exactly matches the way that you prefer to learn, you'll truly be learning naturally.((Если способ, которым информация доходит до вас, точно соответствует тому, как вы предпочитаете учиться, вы будете учиться по-настоящему естественно.)) And when you're learning naturally, you're also learning easily, effectively and quickly, which is why we call the method accelerated learning."((А когда вы учитесь естественно, вы также учитесь легко, эффективно и быстро, именно поэтому мы называем этот метод ускоренным обучением.»))`
      },


      {
        title: "Colin Rose and / эк сэ ли рэй тид / Accelerated Learning ((Колин Роуз и ускоренное обучение))",
        content: `I became so impressed with the power of accelerated learning to change a person's life. ((Я был настолько впечатлён силой ускоренного обучения, способной изменить жизнь человека)) And I began studying the subject of learning in greater depth. ((И я начал изучать тему обучения более глубоко.)) I studied:((Я изучал:))

• Sales((• Продажи))
• Management((• Управление))
• Psychology / сай кОлоджи/ ((• Психологию))
• Philosophy / фи лОсофи /((• Философию))
• History((• Историю))
• Metaphysics((• Метафизику))
• The workings of the human mind((• Работу человеческого разума))
• The learning process((• Процесс обучения))

What I found was quite amazing:((Что я обнаружил, было довольно удивительным:)) instead of being boring, frustrating, painstaking hard work, learning was really enjoyable, entertaining, and highly effective.((вместо того чтобы быть скучным, разочаровывающим, кропотливым трудом, обучение было действительно приятным, увлекательным и высокоэффективным.))

I began practicing concepts of accelerated learning, including:((Я начал применять концепции ускоренного обучения, включая:))

• Relaxation((• Расслабление))
• Music((• Музыку))
• Visualization((• Визуализацию))
• Memorization techniques((• Техники запоминания))
• Whole brain learning methodologies((• Методологии обучения с использованием всего мозга))

I soon found that I could read, learn, remember, apply, and get better results faster using these methods than I ever could before.((Вскоре я обнаружил, что могу читать, учиться, запоминать, применять и получать лучшие результаты быстрее, используя эти методы, чем когда-либо раньше.))`
      },

      {
        title: "Colin Rose's Goal ((Цель Колина Роуза))",
        content: `"I have a goal which I'm determined to reach.((«У меня есть цель, которую я полон решимости достичь.)) I want to see everyone, from children to adults, acquire the tools and the motivation to realise their dreams.((Я хочу, чтобы каждый — от детей до взрослых — приобрёл инструменты и мотивацию для реализации своих мечтаний.)) I've seen the incredible impact that accelerated learning has on people's lives and I hope that when you've experienced it too, you'll be just as excited as I am about this dynamic / дай нэмик/ breakthrough in personal achievement."((Я видел невероятное влияние, которое ускоренное обучение оказывает на жизнь людей, и я надеюсь, что когда вы тоже испытаете это, вы будете так же взволнованы, как и я, этим динамичным прорывом в личных достижениях.»))`
      },

      // ===== ГЛАВА 10 =====
      {
        title: "The Information Age: Knowledge is King ((Эпоха информации: знание — король))",
        content: `It took thousands of years for man to pass from the agricultural age into the industrial age.((Человечеству потребовались тысячи лет, чтобы перейти от сельскохозяйственной эпохи к индустриальной.)) The industrial age came and went faster than any other age in history, starting about 1815 and officially ending in the last few years as we passed into the information age.((Индустриальная эпоха пришла и ушла быстрее, чем любая другая эпоха в истории, начавшись примерно в 1815 году и официально завершившись в последние несколько лет, когда мы перешли в эпоху информации.))

Throughout the developed world, we have moved from manpower to mind power.((Во всём развитом мире мы перешли от физической силы к силе ума.)) We have moved from the use of physical muscles to the use of mental muscles.((Мы перешли от использования физических мышц к использованию умственных.))

Today, the chief sources of value in our society are knowledge and the ability to apply that knowledge in a timely fashion.((Сегодня главными источниками ценности в нашем обществе являются знания и способность применять эти знания своевременно.))

In the information age, knowledge is king.((В эпоху информации знание — король.)) And those people who develop the ability to continuously acquire new and better forms of knowledge that they can apply to their work and to their lives will be the movers and shakers and leaders in our society for the indefinite future.((И те люди, которые развивают способность постоянно приобретать новые и лучшие формы знаний, которые они могут применять в своей работе и жизни, будут двигателями, преобразователями и лидерами в нашем обществе на неопределённое будущее.))`
      },



      // ===== ГЛАВА 11 =====
      {
        title: "What Experts Say ((Что говорят эксперты))",
        content: `• Peter Drucker: "The truly educated person today is a person who has learned how to learn continuously and throughout life."((• Питер Друкер: «По-настоящему образованный человек сегодня — это тот, кто научился учиться непрерывно и на протяжении всей жизни.»))

• John Nesbitt: "The only real skill that matters in the world's tomorrow is the ability to learn what you need to know on a regular basis."((• Джон Несбитт: «Единственный реальный навык, который имеет значение в мире завтрашнего дня — это способность регулярно узнавать то, что вам нужно знать.»))

• Tom Peters: "Continuous learning may be the only real source of sustainable competitive advantage for individuals and corporations."((• Том Питерс: «Непрерывное обучение может быть единственным реальным источником устойчивого конкурентного преимущества для отдельных людей и корпораций.»))

• Peter Senge - author of The Fifth Discipline: "Only learning organizations, those organizations that are capable of taking in new information, adapting it, and using it faster than their competitors, will survive in the fast-changing competitive world of tomorrow."((• Питер Сенге - автор «Пятой дисциплины»: «Только обучающиеся организации — те организации, которые способны воспринимать новую информацию, адаптировать её и использовать быстрее, чем их конкуренты — выживут в быстро меняющемся конкурентном мире завтрашнего дня.»))`
      },

      // ===== ГЛАВА 13 =====
      {
        title: "The New Source of Wealth ((Новый источник богатства))",
        content: `It used to be that the main difference between people in our society was between those who have more and those who have less.((Раньше главное различие между людьми в нашем обществе было между теми, у кого больше, и теми, у кого меньше.))

Today, however, the difference is between those who know more and those who know less.((Сегодня, однако, различие — между теми, кто знает больше, и теми, кто знает меньше.))

Wealth today is no longer contained in land, labor, capital, factories, fixtures, and raw materials.((Богатство сегодня больше не заключено в земле, труде, капитале, фабриках, оборудовании и сырье.))

Today, the greatest single source of wealth is between your ears.((Сегодня величайший единственный источник богатства — между вашими ушами.))

Today, wealth is contained in brain power, not brute power.((Сегодня богатство заключено в силе ума, а не в грубой силе.))`
      },

      // ===== ГЛАВА 14 =====
      {
        title: "The Power of Your Mind ((Сила вашего разума))",
        content: `The most sophisticated and expensive multi-million dollar factory can be rendered obsolete almost overnight with a change in technology.((Самый сложный и дорогой многомиллионный завод может устареть почти за одну ночь с изменением технологии.)) But this can never happen to your mind unless you allow it to happen.((Но этого никогда не может случиться с вашим разумом, если только вы сами этого не позволите.))

It is your ability to think that is your chief source of value.((Именно ваша способность мыслить является вашим главным источником ценности.))

In fact, you are a mind with a body to carry it around in.((Фактически, вы — это разум с телом, чтобы его носить.))

Your house could burn down, your car could be stolen, your bank account could be looted, and your job could disappear, but you could still walk across the street, and by using your brain power, you could begin immediately to pump thousands of dollars per year into your life.((Ваш дом может сгореть, ваша машина может быть украдена, ваш банковский счёт может быть опустошён, и ваша работа может исчезнуть, но вы всё равно можете перейти через улицу и, используя силу своего мозга, немедленно начать приносить в свою жизнь тысячи долларов в год.))`
      },

      // ===== ГЛАВА 15 =====
      {
        title: "The \"Nothing to Declare\" Story ((История «Нечего декларировать»))",
        content: `A computer expert with the ability to create a $100 million empire in his mind could walk up to customs in New York with only the clothes on his back and say:((Специалист по компьютерам, способный создать в своём уме империю на 100 миллионов долларов, мог бы подойти к таможне в Нью-Йорке в одной одежде, которая на нём, и сказать:))

"Nothing to declare."((«Нечего декларировать.»))

He could walk into this country or any country with a hundred million dollars worth of value between his ears and, in terms of capital or goods, have nothing to declare.((Он мог бы войти в эту страну или в любую страну со стоимостью в сто миллионов долларов между своими ушами и, с точки зрения капитала или товаров, не иметь ничего для декларации.))

This is an incredible thought.((Это невероятная мысль.)) This has never occurred before in human history and it will be the norm for the rest of our lives.((Этого никогда не случалось раньше в истории человечества, и это станет нормой до конца нашей жизни.))`
      },

      // ===== ГЛАВА 16 =====
      {
        title: "Your Most Valuable Asset ((Ваш самый ценный актив))",
        content: `Here's a question for you:((Вот вопрос для вас:))

What is your most valuable asset?((Что является вашим самым ценным активом?))

In terms of cash flow, what is the most valuable thing you have?((С точки зрения денежного потока, что является самой ценной вещью, которая у вас есть?))

Unless you're very rich or have a family trust account, your most valuable asset is your earning ability.((Если вы не очень богаты или у вас нет семейного трастового счёта, ваш самый ценный актив — это ваша способность зарабатывать.)) It is your ability to earn money.((Это ваша способность зарабатывать деньги.)) It's your ability to apply your knowledge and skill in a timely fashion to get results for which others will pay.((Это ваша способность своевременно применять свои знания и навыки для получения результатов, за которые другие будут платить.))

All your education, knowledge, experience, reading, training, and work has contributed toward building up your earning ability.((Всё ваше образование, знания, опыт, чтение, обучение и работа внесли свой вклад в развитие вашей способности зарабатывать.))`
      },

      // ===== ГЛАВА 17 =====
      {
        title: "The Future Belongs to the Competent ((Будущее принадлежит компетентным))",
        content: `The future belongs to the competent.((Будущее принадлежит компетентным.))

The future belongs to those people who stay ahead of the curve.((Будущее принадлежит тем, кто остаётся на шаг впереди.)) The future belongs to those people who are engaged in a lifelong process of learning what they need to learn to do what they need to do in an excellent fashion.((Будущее принадлежит тем, кто вовлечён в пожизненный процесс обучения тому, что им нужно узнать, чтобы делать то, что им нужно делать, отличным образом.))

And if you're not moving forward, you are actually moving backward.((И если вы не движетесь вперёд, вы на самом деле движетесь назад.)) No one is staying in the same place in the fastest-moving society in all of human history.((Никто не остаётся на месте в самом быстро меняющемся обществе за всю историю человечества.))`
      },

      // ===== ГЛАВА 18 =====
      {
        title: "MacArthur's Wisdom ((Мудрость Макартура))",
        content: `General Douglas MacArthur once said:((Генерал Дуглас Макартур однажды сказал:))

"There is no security in life, only opportunity."((«В жизни нет безопасности, есть только возможность.»))

And the great opportunity for you, an almost unlimited opportunity, comes from learning how to learn faster and easier and then by doing it throughout all the years of your life.((И великая возможность для вас, почти безграничная возможность, исходит от того, чтобы научиться учиться быстрее и легче, а затем делать это на протяжении всех лет вашей жизни.))`
      },

      // ===== ГЛАВА 19 =====
      {
        title: "What You Will Learn ((Что вы узнаете))",
        content: `In the coming sessions, you're going to learn:((В предстоящих сессиях вы узнаете:))

• The finest methods and techniques ever discovered on how to unlock the incredible powers of your brain((• Лучшие из когда-либо открытых методов и техник о том, как раскрыть невероятные силы вашего мозга))
• How to become smarter faster than ever before((• Как стать умнее быстрее, чем когда-либо прежде))
• How to become a master of your circumstances rather than a victim of your circumstances((• Как стать хозяином своих обстоятельств, а не их жертвой))
• How to take complete control of your present and future destiny so that you can accomplish and achieve anything you really want in life((• Как взять полный контроль над вашей настоящей и будущей судьбой, чтобы вы могли достичь и осуществить всё, что действительно хотите в жизни))`
      },

      // ===== ГЛАВА 20 =====
      {
        title: "The Old Paradigm vs. The New Paradigm ((Старая парадигма против новой парадигмы))",
        content: `The Old Paradigm of Learning:((Старая парадигма обучения:))

Life was divided into three parts:((Жизнь была разделена на три части:))

1. Learning Years (until about age 20) — you got your education((1. Годы обучения - примерно до 20 лет — вы получали образование))
2. Earning Years (until about age 65) — you worked((2. Годы заработка - примерно до 65 лет — вы работали))
3. Yearning Years (retirement) — paid for by social security, savings, and pensions((3. Годы тоски - пенсия — оплачиваемые социальным обеспечением, сбережениями и пенсиями))

In this old model, learning was something that you did during your formative years, and then you never had to do it again.((В этой старой модели обучение было тем, что вы делали в годы своего становления, а затем вам никогда не нужно было делать это снова.))

The New Paradigm:((Новая парадигма:))

A person starting work today can expect to have:((Человек, начинающий работать сегодня, может ожидать:))

• Five full careers and 14 full-time jobs lasting two years or more over the course of their working lifetime((• Пять полноценных карьер и 14 работ на полную ставку продолжительностью два года или более на протяжении своей трудовой жизни))
• As many as 50% of people working today are in the first year of employment in their current jobs((• До 50% людей, работающих сегодня, находятся на первом году работы на своей текущей должности))

With knowledge doubling every two to three years, jobs are becoming obsolete at the rate of 30 to 50% per year.((Поскольку знания удваиваются каждые два-три года, профессии устаревают со скоростью от 30 до 50% в год.))`
      },

      // ===== ГЛАВА 21 =====
      {
        title: "The Danger of Obsolescence ((Опасность устаревания))",
        content: `An engineer coming out of school today is better educated and more skilled with state-of-the-art tools and concepts than an engineer who graduated five years ago.((Инженер, выходящий из учебного заведения сегодня, лучше образован и более квалифицирован в использовании передовых инструментов и концепций, чем инженер, окончивший учёбу пять лет назад.)) Unless that engineer who graduated five years ago has kept current with the rapid changes in his profession, he can be replaced by a new graduate at perhaps half the salary he's receiving.((Если только тот инженер, который окончил учёбу пять лет назад, не следил за быстрыми изменениями в своей профессии, он может быть заменён новым выпускником, возможно, за половину зарплаты, которую он получает.))

There are many people today who are obsolete in their fields at 30 years of age.((Сегодня много людей, которые устарели в своих областях в возрасте 30 лет.))

They bought into the old paradigm and they've not read or kept current since they left school.((Они поверили в старую парадигму и не читали и не следили за актуальностью с тех пор, как покинули школу.))

Today, you must not only be asking:((Сегодня вы должны не только спрашивать:))

"What is my next job going to be?"((«Какой будет моя следующая работа?»))

But you must also be asking yourself:((Но вы также должны спрашивать себя:))

"What is my next career going to be?"((«Какой будет моя следующая карьера?»))`
      },

      // ===== ГЛАВА 22 =====
      {
        title: "A Critical Question ((Важный вопрос))",
        content: `Imagine for a moment that your entire industry vanished overnight and you had to start again in a completely new business doing an entirely different job.((Представьте на мгновение, что вся ваша отрасль исчезла за одну ночь, и вам пришлось начать заново в совершенно новом бизнесе, выполняя совершенно иную работу.)) What would it be?((Чем бы это было?))

And don't think this question is speculative or that it applies to someone else.((И не думайте, что этот вопрос умозрительный или что он относится к кому-то другому.)) It's a question that you will probably have to deal with and perhaps far sooner than you expect.((Это вопрос, с которым вам, вероятно, придётся столкнуться, и, возможно, гораздо раньше, чем вы ожидаете.))

In thinking about your new job and your new career, here are the most important questions of all:((Размышляя о своей новой работе и новой карьере, вот самые важные вопросы из всех:))

"What skills do I have to have?((«Какими навыками я должен обладать?)) What do I have to be absolutely, positively excellent at doing in order to earn an excellent living in my new job and my new career?"((В чём я должен быть абсолютно, безусловно превосходен, чтобы хорошо зарабатывать на своей новой работе и в новой карьере?»))

Remember:((Помните:))

Whatever got you to where you are today is not enough to keep you there.((Того, что привело вас туда, где вы сегодня, недостаточно, чтобы удержать вас там.))

Unless you are continuously upgrading your knowledge and skills, you are becoming more obsolete each day.((Если вы не обновляете свои знания и навыки постоянно, вы становитесь всё более устаревшим с каждым днём.)) And if you're not happy with the results you're getting today, you must remember that the more you do of what you're doing, the more you'll get of what you've got.((И если вы недовольны результатами, которые получаете сегодня, вы должны помнить: чем больше вы делаете то, что вы делаете, тем больше вы получаете того, что у вас уже есть.))`
      },

      // ===== ГЛАВА 23 =====
      {
        title: "Three Essential Paradigm Shifts ((Три важнейших сдвига парадигмы))",
        content: `Shift #1: From One-Time Learning to Lifelong Learning((Сдвиг №1: От разового обучения к обучению на протяжении всей жизни))

The first major paradigm shift that everyone must go through is shifting from getting an education when you are young to getting an education all the days of your life.((Первый крупный сдвиг парадигмы, через который должен пройти каждый, — это переход от получения образования в молодости к получению образования во все дни своей жизни.))

Shift #2: Recognize Your Most Valuable Asset((Сдвиг №2: Признайте свой самый ценный актив))

Your most valuable asset is your earning ability.((Ваш самый ценный актив — это ваша способность зарабатывать.)) Just as you would take excellent care of an extremely expensive piece of equipment or machinery, you must take exquisite care of your earning ability.((Точно так же, как вы бы отлично заботились о чрезвычайно дорогом оборудовании или механизме, вы должны проявлять исключительную заботу о своей способности зарабатывать.))

You must:((Вы должны:))

• Always look for ways to maintain it and preserve it((• Всегда искать способы поддерживать и сохранять её))
• Look for ways to enhance it and increase it((• Искать способы улучшать и увеличивать её))
• Always add to your earning ability to replace the inevitable 30 to 50% obsolescence occurring every year in your field((• Постоянно добавлять к своей способности зарабатывать, чтобы компенсировать неизбежное устаревание на 30-50%, происходящее каждый год в вашей области))
• Continually upgrade your skills and replace old skills with new ones((• Постоянно обновлять свои навыки и заменять старые навыки новыми))

Every day, every week, you should feel that you are making forward progress in preserving and upgrading your earning ability.((Каждый день, каждую неделю вы должны чувствовать, что делаете прогресс в сохранении и улучшении своей способности зарабатывать.))

Shift #3: From Lifelong Employment to Lifelong Employability((Сдвиг №3: От пожизненной занятости к пожизненной способности быть востребованным))

Today, no one can expect lifelong employment, but you can create lifelong employability.((Сегодня никто не может рассчитывать на пожизненную занятость, но вы можете создать пожизненную способность быть востребованным.))

This requires that you make an essential mind shift from seeing yourself as an employee to viewing yourself as self-employed.((Это требует, чтобы вы совершили важный сдвиг в сознании — от восприятия себя как наёмного работника к восприятию себя как самозанятого.))`
      },

      // ===== ГЛАВА 24 =====
      {
        title: "You Are Self-Employed ((Вы самозанятый))",
        content: `Earl Nightingale once said:((Эрл Найтингейл однажды сказал:))

"The biggest mistake you can ever make in life is to ever think that you work for anyone else but yourself."((«Самая большая ошибка, которую вы когда-либо можете совершить в жизни — это думать, что вы работаете на кого-то, кроме себя.»))

When I heard these words at the age of 28, I almost drove off the road.((Когда я услышал эти слова в возрасте 28 лет, я чуть не съехал с дороги.)) I was shocked.((Я был потрясён.)) It was an overwhelming idea.((Это была ошеломляющая идея.))

From that moment onward, I knew the truth.((С того момента я знал правду.)) I was self-employed.((Я был самозанятым.)) I was working for myself.((Я работал на себя.))

In fact:((Фактически:))

You are the president of your own personal services corporation.((Вы — президент своей собственной корпорации личных услуг.))

You are the president of an entrepreneurial organization of one, selling your services to your current employer, and receiving fees in the form of a salary or commission for the value and results of what you do.((Вы — президент предпринимательской организации из одного человека, продающей свои услуги вашему текущему работодателю и получающей вознаграждение в виде зарплаты или комиссионных за ценность и результаты того, что вы делаете.))

You are, in fact, on your own payroll.((Вы, по сути, в собственном платёжном ведомости.)) You are your own boss.((Вы сами себе начальник.))

Over the long term, you determine the size of your own paycheck.((В долгосрочной перспективе вы определяете размер своего собственного чека.)) If you're not happy with the amount you're earning, you can go and find a mirror and negotiate with your boss for an increase.((Если вы недовольны суммой, которую зарабатываете, вы можете пойти, найти зеркало и провести переговоры со своим начальником о повышении.))`
      },

      // ===== ГЛАВА 25 =====
      {
        title: "Your Responsibilities as President ((Ваши обязанности как президента))",
        content: `As the president of your own personal services corporation, you are in charge of:((Как президент своей собственной корпорации личных услуг, вы отвечаете за:))

• Finance((• Финансы))
• Production((• Производство))
• Marketing((• Маркетинг))
• Quality Control((• Контроль качества))
• Distribution((• Распределение))
• R&D — continually upgrading the quality and quantity of the products you are offering to your particular market((• НИОКР — постоянное повышение качества и количества продуктов, которые вы предлагаете на своём конкретном рынке))
• Your own Training Department((• Свой собственный отдел обучения))

As the president of your own company, you should have an ongoing personal and professional development program.((Как президент своей компании, вы должны иметь постоянную программу личного и профессионального развития.)) Each month, each quarter, each year, you should have a learning project.((Каждый месяц, каждый квартал, каждый год у вас должен быть учебный проект.)) You should have a plan for what you need to learn and how you're going to learn it.((У вас должен быть план того, что вам нужно узнать и как вы будете это учить.))

You should allocate a certain amount of money and a certain number of hours each day, each week, each month to learn what you need to learn so that you can achieve the goals that you want to achieve.((Вы должны выделять определённое количество денег и определённое количество часов каждый день, каждую неделю, каждый месяц, чтобы учиться тому, что вам нужно, чтобы достичь целей, которых вы хотите достичь.))`
      },

      // ===== ГЛАВА 26 =====
      {
        title: "How to Answer \"What Do You Do?\" ((Как отвечать на вопрос «Чем вы занимаетесь?»))",
        content: `From now on, when someone asks you what you do, you can tell them proudly:((Отныне, когда кто-то спрашивает вас, чем вы занимаетесь, вы можете с гордостью сказать им:))

"I'm the president of my own company."((«Я президент своей собственной компании.»))

When they say that they thought you worked for ABC Corporation, you can say confidently:((Когда они скажут, что думали, что вы работаете на корпорацию ABC, вы можете уверенно сказать:))

"Yes, they're my best client."((«Да, они мой лучший клиент.»))

Remember: Your current employer is merely your best client at the moment.((Помните: ваш текущий работодатель — всего лишь ваш лучший клиент на данный момент.)) You have not always worked for your existing client, and you will not always work for your existing client, but you will always work for yourself.((Вы не всегда работали на своего текущего клиента, и вы не всегда будете работать на него, но вы всегда будете работать на себя.))`
      },

      // ===== ГЛАВА 27 =====
      {
        title: "The Seven R's ((Семь «Р»))",
        content: `Today there are a series of buzzwords being used by companies everywhere.((Сегодня существует ряд модных слов, используемых компаниями повсюду.)) I call them The Seven R's:((Я называю их Семь «Р»:))

1. Reorganization — moving people and resources around to produce more and better products and services((1. Реорганизация — перемещение людей и ресурсов для производства большего количества и лучших продуктов и услуг))
2. Restructuring — moving more resources to areas where they contribute greater value and discontinuing activities that customers are not willing to pay for((2. Реструктуризация — перемещение большего количества ресурсов в области, где они приносят большую ценность, и прекращение деятельности, за которую клиенты не готовы платить))
3. Re-engineering — process analysis, downsizing, eliminating, or outsourcing lower-value activities so that it takes fewer inputs to achieve the same level of outputs((3. Реинжиниринг — анализ процессов, сокращение, устранение или аутсорсинг менее ценных видов деятельности, чтобы для достижения того же уровня результатов требовалось меньше затрат))
4. Reinventing — continually looking at what they would do if they were starting over again today((4. Переосмысление — постоянное рассмотрение того, что они бы делали, если бы начинали заново сегодня))
5. Re-evaluation — looking at everything they do to decide if this is the real business they want to be in((5. Переоценка — рассмотрение всего, что они делают, чтобы решить, является ли это тем бизнесом, которым они действительно хотят заниматься))
6. Refocusing — concentrating time, activities, and resources on the few things they can do in an excellent fashion((6. Перефокусировка — концентрация времени, деятельности и ресурсов на тех немногих вещах, которые они могут делать отличным образом))
7. Regaining Control — becoming proactive and making clear, specific decisions about what business they are really in and the direction in which they are going((7. Возвращение контроля — становление проактивными и принятие чётких, конкретных решений о том, каким бизнесом они на самом деле занимаются и в каком направлении движутся))`
      },

      // ===== ГЛАВА 28 =====
      {
        title: "The Seven R's Apply to YOU ((Семь «Р» применимы и к ВАМ))",
        content: `Whenever you hear about companies going through the seven big R's, you must remember that you are the president of your own company as well.((Всякий раз, когда вы слышите о компаниях, проходящих через семь больших «Р», вы должны помнить, что вы также являетесь президентом своей собственной компании.)) The seven R's apply to you personally just as they apply to corporations:((Семь «Р» применимы к вам лично так же, как и к корпорациям:))

• Reorganize yourself and your activities to focus on higher priority tasks((• Реорганизуйте себя и свои действия, чтобы сосредоточиться на более приоритетных задачах))
• Restructure what you do so that you are doing more things that contribute the greatest value to your current clients((• Реструктурируйте то, что вы делаете, чтобы выполнять больше дел, которые приносят наибольшую ценность вашим текущим клиентам))
• Re-engineer your activities, continuously outsourcing, downsizing, and eliminating certain activities so that you can spend more time producing more of the things that make more of a difference in your life((• Перепроектируйте свои действия, постоянно передавая на аутсорсинг, сокращая и устраняя определённые виды деятельности, чтобы вы могли проводить больше времени, производя больше того, что имеет большее значение в вашей жизни))
• Reinvent yourself every six months — continually think about what you want to do and be when you grow up((• Переосмысливайте себя каждые шесть месяцев — постоянно думайте о том, чем вы хотите заниматься и кем хотите быть, когда вырастете))
• Re-evaluate yourself and every part of your life, recognizing that whatever the future may hold, it will be radically different from the present((• Переоценивайте себя и каждую часть своей жизни, признавая, что каким бы ни было будущее, оно будет кардинально отличаться от настоящего))
• Refocus your mental, physical, and emotional energies on those parts of your life that are really important to you((• Перефокусируйте свои умственные, физические и эмоциональные энергии на те части вашей жизни, которые действительно важны для вас))
• As a result of applying the first six, you will Regain Control — you will feel more in charge of your life rather than being battered around by the storms of fate and destiny((• В результате применения первых шести вы Вернёте Контроль — вы будете чувствовать себя более ответственным за свою жизнь, а не быть избитым бурями судьбы и предназначения))`
      },

      // ===== ГЛАВА 29 =====
      {
        title: "The Deepest Human Need ((Глубочайшая человеческая потребность))",
        content: `The deepest human need, according to psychologists, is the need for security — for a feeling of being secure physically, financially, and emotionally.((Глубочайшая человеческая потребность, по мнению психологов, — это потребность в безопасности — в чувстве защищённости физически, финансово и эмоционально.)) Our greatest fear is to be deprived of our security.((Наш величайший страх — быть лишённым нашей безопасности.))

We fear failure, loss, criticism, embarrassment, disapproval, and so on, because they make us feel insecure and incapable of controlling our own lives and our own futures.((Мы боимся неудач, потерь, критики, смущения, неодобрения и так далее, потому что они заставляют нас чувствовать себя неуверенно и неспособными контролировать свою жизнь и своё будущее.))

In the world of rapid change that we're experiencing today, fears of insecurity are at an all-time high.((В мире быстрых перемен, который мы переживаем сегодня, страхи неуверенности находятся на рекордном уровне.))

This is the primary reason why we fear change.((Это главная причина, почему мы боимся перемен.)) We're afraid that we will be worse off after an unexpected and unpredicted change than we were before.((Мы боимся, что после неожиданных и непредвиденных изменений нам будет хуже, чем раньше.)) This is also why we resist change.((Это также причина, почему мы сопротивляемся переменам.)) We think that if we fight the change, we will somehow be safer and more secure doing things the old way.((Мы думаем, что если будем бороться с переменами, мы будем как-то безопаснее и защищённее, делая всё по-старому.))

But of course, this is a fool's game.((Но, конечно, это игра дурака.))

There's no security in adhering to the old ways.((Нет никакой безопасности в приверженности старым способам.))

The only security you can ever have is your ability to do a job uncommonly well.((Единственная безопасность, которую вы когда-либо можете иметь — это ваша способность выполнять работу исключительно хорошо.))`
      },

      // ===== ГЛАВА 30 =====
      {
        title: "Gap Analysis ((Анализ разрыва))",
        content: `Whenever you think about the things you want in life — in your personal life, your financial life, your career, your material accomplishments, your health, your family, your contribution to society — you realize that there's a gap between where you are and where you want to be.((Всякий раз, когда вы думаете о том, что хотите в жизни — в личной жизни, финансовой жизни, карьере, материальных достижениях, здоровье, семье, вкладе в общество — вы понимаете, что есть разрыв между тем, где вы находитесь, и тем, где вы хотите быть.))

In fact, with regard to achievement, you are in the business of what is called gap analysis:((Фактически, что касается достижений, вы занимаетесь тем, что называется анализом разрыва:))

1. Decide where you are((1. Решите, где вы находитесь))
2. Decide where you want to go((2. Решите, куда вы хотите прийти))
3. Analyze the gap between your current situation and your future desired situation((3. Проанализируйте разрыв между вашей текущей ситуацией и желаемой будущей ситуацией))
4. Decide how to fill that gap((4. Решите, как заполнить этот разрыв))

Once you've clearly defined a goal, ask yourself:((Как только вы чётко определили цель, спросите себя:))

"What is holding me back from achieving my goal right now?"((«Что сейчас удерживает меня от достижения моей цели?»))

In almost every case, you will find that your bridging materials are knowledge and skill.((Почти в каждом случае вы обнаружите, что вашим связующим материалом являются знания и навыки.)) In order to get from where you are to where you want to go, you have to learn and practice something new and different.((Чтобы перейти от того, где вы находитесь, к тому, где вы хотите оказаться, вам нужно изучить и попрактиковать что-то новое и другое.))

If you want to be a better parent, you must learn and practice better parenting skills.((Если вы хотите быть лучшим родителем, вы должны изучить и практиковать лучшие родительские навыки.))

If you want to be a better spouse, you must study and practice relationship skills.((Если вы хотите быть лучшим супругом, вы должны изучать и практиковать навыки отношений.))

If you want to earn more money, you have to determine what it is that people will pay more money for and then get busy learning and practicing those behaviors.((Если вы хотите зарабатывать больше денег, вы должны определить, за что люди готовы платить больше, а затем заняться изучением и практикой этих навыков.))`
      },

      // ===== ГЛАВА 31 =====
      {
        title: "Personal Growth as a Motivator ((Личностный рост как мотиватор))",
        content: `Harvard University studies on motivation some years ago found that:((Исследования Гарвардского университета по мотивации несколько лет назад показали, что:))

The experience of personal growth is one of the best of all motivators.((Переживание личностного роста — один из лучших мотиваторов из всех.))

When you feel yourself learning and growing and becoming more capable and competent, you get a natural high.((Когда вы чувствуете, что учитесь, растёте и становитесь более способными и компетентными, вы получаете естественный подъём.)) You feel happy and exhilarated.((Вы чувствуете себя счастливыми и воодушевлёнными.)) You feel positive and excited about your life and your future.((Вы чувствуете позитив и волнение по поводу своей жизни и будущего.))

On the other hand, when people stop growing as the result of no longer learning new things, they begin to stagnate mentally.((С другой стороны, когда люди перестают расти из-за того, что больше не учатся новому, они начинают умственно застаиваться.)) People who have stopped growing are far more prone to negativity, pessimism, fears, doubts, and anxiety.((Люди, которые перестали расти, гораздо более склонны к негативу, пессимизму, страхам, сомнениям и тревоге.))

And you can throw these all off by deciding what it is you need to learn and by putting your whole heart into learning those things you need in a rapid, enjoyable way.((И вы можете отбросить всё это, решив, что вам нужно изучить, и вложив всё своё сердце в изучение этих вещей быстрым и приятным способом.))`
      },

      // ===== ГЛАВА 32 =====
      {
        title: "You Are Already an Excellent Learner ((Вы уже отличный ученик))",
        content: `The good news is that you are already an excellent learner.((Хорошая новость в том, что вы уже отличный ученик.)) You have already learned thousands of things, starting from infancy:((Вы уже выучили тысячи вещей, начиная с младенчества:))

• By the time you were six years old, you had learned to recognize and use more than 5,000 words with ease((• К тому времени, когда вам исполнилось шесть лет, вы научились легко распознавать и использовать более 5000 слов))
• You've learned tremendous social skills((• Вы освоили огромные социальные навыки))
• You've learned how to play a variety of sports, to ride a bicycle, drive a car, be a husband or a wife, and how to sell, manage, negotiate, motivate, communicate, and interact with hundreds and even thousands of different people((• Вы научились играть в различные виды спорта, кататься на велосипеде, водить машину, быть мужем или женой, а также продавать, управлять, вести переговоры, мотивировать, общаться и взаимодействовать с сотнями и даже тысячами разных людей))

In fact, as you will learn in the next session, you are actually a brilliant human being.((Фактически, как вы узнаете в следующей сессии, вы на самом деле блестящий человек.)) You have mental capacities that are far beyond anything that you have ever imagined.((У вас есть умственные способности, которые далеко превосходят всё, что вы когда-либо могли себе представить.))

Accelerated learning does not require that you become something more or different than what you are.((Ускоренное обучение не требует, чтобы вы стали чем-то большим или иным, чем вы есть.)) It simply shows you how to become far more of what you are already capable of becoming.((Оно просто показывает вам, как стать гораздо большим из того, кем вы уже способны стать.))`
      },

      // ===== ГЛАВА 33 =====
      {
        title: "Negative School Experiences ((Негативный школьный опыт))",
        content: `Like myself, many people have had negative experiences going to school.((Как и я, многие люди имели негативный опыт посещения школы.)) Because the way of teaching was not consistent with your individual way of learning, you may have had difficulties with various subjects.((Поскольку способ преподавания не соответствовал вашему индивидуальному способу обучения, у вас могли возникнуть трудности с различными предметами.)) You may have experienced underachievement and even failure.((Вы могли испытывать недостаточную успеваемость и даже неудачи.)) You may have experienced negative comparisons with others.((Вы могли испытывать негативные сравнения с другими.))

You may have gone through:((Вы могли пройти через:))

• Poor report cards((• Плохие табели успеваемости))
• Failed tests and examinations((• Проваленные тесты и экзамены))
• Repetition of classes and courses((• Повторение классов и курсов))
• A general feeling of inferiority when it came to learning new subjects((• Общее чувство неполноценности, когда дело доходило до изучения новых предметов))

Well, you're not alone.((Что ж, вы не одиноки.)) This just happens to describe the school experiences of about 70 to 80% of the population.((Это как раз описывает школьный опыт примерно 70-80% населения.))

Fortunately, we've learned more in the last 15 years about how the brain functions and how to learn well than we have learned in all of human history.((К счастью, за последние 15 лет мы узнали о том, как работает мозг и как хорошо учиться, больше, чем мы узнали за всю историю человечества.)) What we know is that our current methods of teaching do not fit with what we know about how the brain really works.((Что мы знаем, так это то, что наши текущие методы преподавания не соответствуют тому, что мы знаем о том, как на самом деле работает мозг.)) They work for only a small number of students and leave the rest undereducated and undermotivated.((Они работают только для небольшого числа учеников и оставляют остальных недообразованными и немотивированными.))`
      },

      // ===== ГЛАВА 34 =====
      {
        title: "With Accelerated Learning, It's All Different ((С ускоренным обучением всё по-другому))",
        content: `When you practice accelerated learning techniques and learn the way you are uniquely designed to learn, you will be able to absorb and retain huge quantities of information.((Когда вы практикуете техники ускоренного обучения и учитесь так, как вы уникально созданы для обучения, вы сможете поглощать и удерживать огромные объёмы информации.)) You will amaze yourself and everyone around you.((Вы поразите себя и всех вокруг.))`
      },

      // ===== ГЛАВА 35 =====
      {
        title: "The Six Principles ((Шесть принципов))",
        content: `In closing this session, here are the six principles upon which this course, and perhaps the whole rest of your life, is built:((Завершая эту сессию, вот шесть принципов, на которых построен этот курс и, возможно, вся остальная ваша жизнь:))

1. No Limits((1. Нет ограничений))
You can learn anything you need to learn to accomplish any goal you want to accomplish, to become any person you want to become.((Вы можете научиться всему, что нужно, чтобы достичь любой цели, которую хотите достичь, стать любым человеком, которым хотите стать.)) There are no limits.((Нет ограничений.))

2. Learning How to Learn is the Key Ability((2. Умение учиться — ключевая способность))
Learning how to learn is the core competence that makes everything else possible for you for the rest of your life.((Умение учиться — это основная компетенция, которая делает всё остальное возможным для вас на всю оставшуюся жизнь.))

3. Anyone Can Learn Faster, Better, and Easier((3. Любой может учиться быстрее, лучше и легче))
Anyone can learn faster, better, and easier than ever before by discovering how their brain and their intelligences work, and then by structuring new information so that they can absorb it easily and well.((Любой может учиться быстрее, лучше и легче, чем когда-либо прежде, открыв, как работают его мозг и его интеллекты, а затем структурируя новую информацию так, чтобы он мог легко и хорошо её усваивать.))

4. Intelligence is Not Fixed((4. Интеллект не фиксирован))
Intelligence is like a muscle.((Интеллект похож на мышцу.)) It can be made to grow with use.((Его можно заставить расти с использованием.)) This means that you can become far smarter and more mentally acute than you are today simply by engaging in the mental exercises that you will learn in this course.((Это означает, что вы можете стать гораздо умнее и острее умственно, чем сегодня, просто занимаясь умственными упражнениями, которые вы изучите в этом курсе.))

5. To Earn More, You Must Learn More((5. Чтобы зарабатывать больше, вы должны учиться больше))
Since there's no limit on how much you can learn in your field or in any other field, there's virtually no limit on how much you can ultimately earn as well.((Поскольку нет ограничений на то, сколько вы можете узнать в своей области или в любой другой области, практически нет ограничений и на то, сколько вы в конечном итоге можете заработать.))

6. You Can Achieve Almost Any Goal((6. Вы можете достичь почти любой цели))
You can achieve almost any goal, solve almost any problem, and overcome almost any obstacle in your life by acquiring the necessary knowledge and skill required by that particular situation.((Вы можете достичь почти любой цели, решить почти любую проблему и преодолеть почти любое препятствие в своей жизни, приобретая необходимые знания и навыки, требуемые в конкретной ситуации.)) There are virtually no limits.((Практически нет ограничений.))`
      },

      // ===== ГЛАВА 36 =====
      {
        title: "Final Thoughts ((Заключительные мысли))",
        content: `The benefits you will enjoy in terms of greater income, greater security, greater prestige, more rapid advancement and promotability, greater self-confidence, and a greater feeling of power and control over your life are tremendous.((Преимущества, которые вы получите в виде более высокого дохода, большей безопасности, большего престижа, более быстрого продвижения и возможности повышения, большей уверенности в себе и большего чувства силы и контроля над своей жизнью — огромны.))

Learning how to learn rapidly and well is the key to accomplishing any goal you could ever set for yourself.((Умение учиться быстро и хорошо — это ключ к достижению любой цели, которую вы когда-либо могли поставить перед собой.))

Specific knowledge and skills will become obsolete with the passing of time, but learning how to learn is a permanent skill that you can use all the days of your life.((Конкретные знания и навыки устареют с течением времени, но умение учиться — это постоянный навык, который вы можете использовать во все дни своей жизни.))

The people who learn how to learn faster, earlier — like those people who learn how to operate the first computers or learn how to become excellent in their fields before others — will be able to earn more in one or two years of work than the average person earns in five or ten years.((Люди, которые учатся учиться быстрее и раньше — как те, кто научился работать на первых компьютерах или научился становиться отличными в своей области раньше других — смогут заработать за один-два года работы больше, чем средний человек зарабатывает за пять или десять лет.))

Accelerated learning techniques will enhance every area of your life:((Техники ускоренного обучения улучшат каждую область вашей жизни:))

• You'll be able to help your spouse and your children unlock and realize more of their individual potentials((• Вы сможете помочь своему супругу и своим детям раскрыть и реализовать больше их индивидуальных потенциалов))
• You'll be a better friend in helping your friends to utilize more of their abilities((• Вы будете лучшим другом, помогая своим друзьям использовать больше их способностей))
• You'll be a better manager and develop the skills to get far more out of other people than ever before((• Вы будете лучшим менеджером и разовьёте навыки, чтобы получать от других людей гораздо больше, чем когда-либо прежде))

Above all, in the sessions ahead, you will learn a new system for enhancing and enriching everything you do for all the years of your life.((Прежде всего, в предстоящих сессиях вы узнаете новую систему для улучшения и обогащения всего, что вы делаете, на все годы вашей жизни.))`
      },

      // ===== ГЛАВА 37 =====
      {
        title: "Conclusion: You Are a Potential Genius ((Заключение: Вы — потенциальный гений))",
        content: `Now you can send a short message to Vincent if you liked this part, and if you want to discuss it or share your thoughts or if you want to continue reading you can tell your teacherka about it. Vincent is always happy to make his students smile, happy and proud! Text me, and in the next session you will see why and how you are a potential genius.((А теперь напишите училочке своему что вы думаете и хотите ли дальше читать, болтать и учить Инглиш.))`
      }


    ]
  },

  acceleratedLearningInAction3: {
    mainTitleOfTheText: "YOU ARE A GENIOUS / джИ ни ус / гений",
    author: "(это не ИИ) -> this is one of Vincent's favorite books. Часть вторая.",
    audioUrl: new URL('../assets/audio/02-YouAreAGenius.mp3', import.meta.url).href,

    // audioUrl: new URL('../assets/audio/A2_giving_directions.mp3', import.meta.url).href,

    chapters: [

      // ===== ГЛАВА 38 =====
      {
        title: "The Bottom Line ((Суть))",
        content: `You are a <b><em>potential</b> /\u00A0потЭн\u00A0шиал\u00A0/</em> <b>genius</b><em>/\u00A0джи\u00A0ни\u00A0ус\u00A0/</em>.((Ты — потенциальный гений.)) You have the <b><em>mental capacity</em></b> to be, have and do anything you really want in life.((У тебя есть умственный потенциал-емкость, чтобы быть, иметь и делать всё, что ты действительно хочешь в жизни.)) By <b><em>harnessing</em></b> your amazing mental powers you can <b><em>accomplish</em></b> any goal, <em>overcome</em> any obstacle and <b><em>solve</em></b> any problem.((Обуздав свои удивительные умственные силы, ты можешь достичь любой цели, преодолеть любое препятствие и решить любую проблему.))

We are learning more today about the <b><em>incredible</b> /\u00A0ин\u00A0крЭ\u00A0дэ\u00A0бэл/ potential</em>  of your brain, than we ever learned before in human history.((Сегодня мы узнаём об невероятном потенциале твоего мозга больше, чем когда-либо прежде за всю историю человечества.)) And all of it is good.((И всё из этого — хорошие новости.))

The <b><em>bottom line</em></b> of the research, that is now <b><em>pouring in</b>/\u00A0пОрин\u00A0ин\u00A0/</em> from all sides, is that you have amazing powers that you have not yet begun to use.((Суть исследований, которые сейчас поступают со всех сторон, заключается в том, что у вас есть удивительные способности, которые вы еще не начали использовать.)) When you learn to use your brain power to its full <em>potential</em>, the things you will be able to <em>accomplish</em> will be far beyond anything you've ever done in the past.((Когда вы научитесь использовать силу своего мозга на полную мощность, то, чего вы сможете достичь, будет далеко за пределами всего, что вы делали в прошлом.))

According to the Stanford Brain Institute, the average person gets by with about two percent of their mental <em>potential</em>.((По данным Стэнфордского института мозга, средний человек обходится примерно двумя процентами своего умственного потенциала.)) For some reason, most of us are keeping our mental <em>capacities</em> in <em>reserve</em>, saving them up for some great need at a later time.((По какой-то причине большинство из нас держат свои умственные способности в резерве, приберегая их для какой-то великой нужды в будущем.))

Your goal in life, your <em>responsibility</em> to yourself, is to become everything you are <em>capable</em> of becoming.((Ваша цель в жизни, ваша ответственность перед собой — стать всем, кем вы способны стать.)) In the information age, this means that your <em>obligation</em> to yourself must be to develop your mental abilities to the highest degree possible.((В информационную эпоху это означает, что ваша обязанность перед собой — развивать свои умственные способности до максимально возможной степени.)) And wonderfully enough, much of the <em>pioneering</em> work and research has already been done.((И, что замечательно, большая часть пионерской работы и исследований уже проделана.)) What you will learn in this course is tested, proven, and <em>practical</em>.((То, что вы узнаете из этого курса, проверено, доказано и практично.)) It works for anyone, anywhere, and under any set of <em>circumstances</em>.((Это работает для любого человека, в любом месте и при любых обстоятельствах.)) You are now able to get the <em>bottom line</em> results of decades of trial and error, and you will be learning proven techniques that will work for you as soon as you <em>apply</em> them.((Теперь у вас есть возможность получить суть результатов десятилетий проб и ошибок, и вы будете изучать проверенные техники, которые начнут работать на вас, как только вы их примените.))`
      },

      // ===== ГЛАВА 39 =====
      {
        title: "Your Brain: A Supercomputer Without a Manual ((Ваш мозг: суперкомпьютер без инструкции))",
        content: `Your brain is an incredibly complex and capable piece of equipment, but it comes without an owner's manual.((Ваш мозг — это невероятно сложное и мощное устройство, но оно поставляется владельцу без инструкции по эксплуатации.)) It is only today that we are learning how it works and how to get the best out of it.((Только сегодня мы начинаем понимать, как он работает и как выжать из него максимум.)) Your brain is like a supercomputer that's been delivered to you fully installed, but with no instructions on how to operate it for maximum effectiveness.((Ваш мозг подобен суперкомпьютеру, который вам доставили уже установленным, но без инструкций по его эксплуатации для максимальной эффективности.)) This course will show you how.((Этот курс покажет вам, как это сделать.))

Here's the first breakthrough in our knowledge of the brain.((Вот первый прорыв в наших знаниях о мозге.)) It is a discovery that you actually have three brains rather than just one.((Это открытие, что у вас на самом деле три мозга, а не один.)) Each of these brains has evolved after the other.((Каждый из этих мозгов эволюционировал вслед за другим.))

At the base of your skull, you have a rather primitive brain, what is called the reptilian brain.((В основании вашего черепа находится довольно примитивный мозг, так называемый рептильный мозг.)) It keeps you breathing and it keeps your heart beating.((Он заставляет вас дышать и поддерживает биение вашего сердца.)) It tells you to fight or run when danger threatens.((Он говорит вам сражаться или бежать, когда угрожает опасность.)) It also controls some of your more primitive instincts, like your sense of territory, which is why you start feeling angry or uncomfortable when someone moves too close to you.((Он также контролирует некоторые из ваших более примитивных инстинктов, например, чувство территории, поэтому вы начинаете злиться или чувствовать дискомфорт, когда кто-то подходит слишком близко.))

The next to evolve was your middle brain, a type of brain that mammals also possess.((Следующим эволюционировал ваш средний мозг — тип мозга, которым также обладают млекопитающие.)) We call this the mammalian brain for this reason.((По этой причине мы называем его мозгом млекопитающих.)) Only recently have we realized how important this middle brain is to learning.((Только недавно мы осознали, насколько важен этот средний мозг для обучения.)) Your middle brain controls your hormonal system, your health and immune system, your sexuality, your emotions, and an important part of your long-term memory.((Ваш средний мозг контролирует вашу гормональную систему, здоровье и иммунную систему, сексуальность, эмоции и важную часть долговременной памяти.))

The fact that your emotions and your long-term memory are both controlled from the same middle brain explains something that we have all observed.((Тот факт, что ваши эмоции и долговременная память контролируются одним и тем же средним мозгом, объясняет то, что мы все наблюдали.)) When something involves strong emotions, it is usually very well remembered.((Когда что-то связано с сильными эмоциями, это обычно очень хорошо запоминается.)) You probably remember your first kiss, for example, or where you were when you heard someone <b>significant</b> had died.((Вы, вероятно, помните свой первый поцелуй или где вы были, когда услышали, что кто-то значимый умер.)) This also means that enjoyment and fun are important elements in learning because they involve positive emotions.((Это также означает, что удовольствие и веселье являются важными элементами обучения, поскольку они вовлекают положительные эмоции.))

Now make a fist with your hand.((Теперь сожмите руку в кулак.)) Wrap your hand over the top of this fist.((Обхватите этот кулак сверху другой рукой.)) If your wrist represents your primitive brain, then the fist is your middle brain and the hand wrapped over it represents your new brain.((Если ваше запястье представляет примитивный мозг, то кулак — это средний мозг, а рука, обхватывающая его, — ваш новый мозг.)) This third brain, your new brain or neocortex is truly extraordinary.((Этот третий мозг, ваш новый мозг или неокортекс, поистине необычаен.)) The good news is that this brain has all the capacity you will ever need to learn and remember anything you want, so long as you know how.((Хорошая новость в том, что этот мозг имеет всю необходимую вам емкость, чтобы учиться и запоминать всё, что вы захотите, при условии, что вы знаете, как это делать.))`
      },

      // ===== ГЛАВА 40 =====
      {
        title: "Brain Cells and Connections ((Клетки мозга и связи))",
        content: `The incredible capacity of your brain has only recently been realized.((О невероятной емкости вашего мозга узнали только недавно.)) You have about 100 billion brain cells.((У вас около 100 миллиардов клеток мозга.)) This is a number that is almost impossible to visualize.((Это число, которое почти невозможно визуализировать.)) It's 20 times the entire population of the world.((Это в 20 раз больше всего населения мира.))

A brain cell looks like a miniature octopus.((Клетка мозга похожа на миниатюрного осьминога.)) The cell is in the middle.((Клетка находится в центре.)) Branching out from that are tiny threads.((От нее отходят крошечные нити.)) Each time something touches or reaches one of your senses of sight, sound, or touch, it creates a thought or impression.((Каждый раз, когда что-то касается или достигает одного из ваших чувств — зрения, слуха или осязания — это создает мысль или впечатление.)) It travels out from a brain cell and along one of the little branch-like threads.((Оно перемещается от клетки мозга по одной из этих маленьких нитевидных веточек.)) These threads are called dendrites, from a Greek word meaning branch.((Эти нити называются дендритами, от греческого слова, означающего «ветвь».)) Then the thought crosses over to another brain cell along its branch.((Затем мысль переходит к другой клетке мозга по её ветви.)) The process continues with perhaps thousands or millions of brain cells being connected in sequence, like a string of Christmas lights, all lighting up one after the other.((Процесс продолжается, соединяя в последовательность тысячи или миллионы клеток мозга, подобно гирлянде рождественских огней, зажигающихся один за другим.))

This split-second mental chain reaction is conducted by electrical activity.((Эта мгновенная ментальная цепная реакция осуществляется благодаря электрической активности.)) Each time this chain reaction takes place, new connections form between brain cells.((Каждый раз, когда происходит эта цепная реакция, между клетками мозга образуются новые связи.)) Some of these connections become permanent.((Некоторые из этих связей становятся постоянными.)) That is why you can remember so many things without conscious effort, like riding a bicycle or driving a car.((Вот почему вы можете помнить так много вещей без сознательных усилий, например, как ездить на велосипеде или управлять автомобилем.))

Here's the key point.((Вот ключевой момент.)) It's not really the number of brain cells you have.((Дело не столько в количестве клеток мозга, которое у вас есть.)) It's the number of connections you make between those brain cells that determines how useful your brain becomes or how intelligent you really are.((Именно количество связей, которые вы устанавливаете между этими клетками, определяет, насколько полезным становится ваш мозг и насколько вы действительно умны.))

The big news from brain scientists over the last 10 or 15 years is that intelligence is not fixed.((Большая новость от ученых-мозговедов за последние 10–15 лет заключается в том, что интеллект не является фиксированной величиной.)) You become more intelligent the more you use your brain and the more stimulation you give your mind.((Вы становитесь умнее, чем больше используете свой мозг и чем больше стимуляции даете своему разуму.)) Because the more you use your brain, the more connections you make between your brain cells, the greater is your potential for intelligent thought.((Потому что чем больше вы используете свой мозг, тем больше связей образуется между клетками, и тем выше ваш потенциал для интеллектуального мышления.)) You literally expand your brain through use.((Вы буквально расширяете свой мозг через его использование.))

In a real sense, you are the architect of your own brain power.((В прямом смысле вы — архитектор собственной умственной силы.)) You can develop your own intelligence.((Вы можете развивать свой собственный интеллект.)) Except for an injury or major illness, you don't lose brain capacity as you grow older.((За исключением травмы или серьезной болезни, вы не теряете емкость мозга с возрастом.)) As long as you keep learning and seeking new experiences through hobbies, reading, work, sports, art, music, and so on, you continue to stay alive and alert.((Пока вы продолжаете учиться и искать новый опыт через хобби, чтение, работу, спорт, искусство, музыку и так далее, вы остаетесь живым и бдительным.)) Your brain thrives on novelty, and it only declines with a lack of stimulation.((Ваш мозг процветает на новизне и ухудшается только от недостатка стимуляции.)) The more you use your brain, the better it gets at virtually any age.((Чем больше вы используете свой мозг, тем лучше он становится практически в любом возрасте.)) On the other hand, the less you use it, the fewer brain cell connections you will make, and eventually your brain's capability will decline.((С другой стороны, чем меньше вы его используете, тем меньше связей между клетками образуется, и со временем возможности вашего мозга снизятся.)) The motto is, use it or lose it, and the choice is always yours.((Девиз таков: используй или потеряй, и выбор всегда за вами.))`
      },

      // ===== ГЛАВА 41 =====
      {
        title: "Two Halves of the Brain: Linear vs Global ((Два полушария мозга: линейное vs глобальное))",
        content: `Now, imagine that you're looking down on the top of your head and are able to see through your skull to the thinking brain within.((А теперь представьте, что вы смотрите на макушку своей головы и можете видеть сквозь череп мыслящий мозг внутри.)) What you would see is that the thinking brain, or neocortex, consists of two distinct halves.((Вы бы увидели, что мыслящий мозг, или неокортекс, состоит из двух отдельных половин.)) These are the cerebral hemispheres of your brain.((Это полушария вашего мозга.)) The two halves are connected by a rich bundle of nerves called the corpus callosum.((Две половины соединены богатым пучком нервов, называемым мозолистым телом.))

Each hemisphere, or half of the brain, tends to have its own style of processing information for learning.((Каждое полушарие имеет свой собственный стиль обработки информации для обучения.)) The left brain, for example, is the linear, logical, practical brain.((Левое полушарие, например, является линейным, логическим, практическим мозгом.)) It is responsible for speech, step-by-step logic and numbers.((Оно отвечает за речь, пошаговую логику и числа.)) Your right brain, on the other hand, is the creative, musical, emotional brain.((Ваше правое полушарие, с другой стороны, является творческим, музыкальным, эмоциональным мозгом.)) It's responsible for melodies, patterns and intuitions or feelings.((Оно отвечает за мелодии, паттерны и интуицию или чувства.))

Your left brain sees individual details.((Ваше левое полушарие видит отдельные детали.)) Your right brain sees the whole picture all at once.((Ваше правое полушарие видит всю картину целиком.)) People who are more left-brained or linear prefer a slow, step-by-step build-up of information.((Люди с более «левым» мышлением предпочитают медленное, пошаговое накопление информации.)) Others, more right-brained people, prefer and need to see the big picture of the subject and have an overview so they can see where it all leads to.((Другие, более «правополушарные» люди, предпочитают и нуждаются в том, чтобы видеть общую картину предмета и иметь обзор, чтобы понимать, к чему всё ведет.)) They need to see the picture of the jigsaw on the side of the box before they can begin assembling the pieces.((Им нужно увидеть картинку пазла на коробке, прежде чем они начнут собирать кусочки.)) This person is called a more global type of learner.((Такого человека называют более глобальным типом учащегося.))

When you listen to a song, the left brain will basically be attending to the words, while the right brain will be attending to the music.((Когда вы слушаете песню, левое полушарие в основном будет воспринимать слова, в то время как правое полушарие будет воспринимать музыку.)) In addition, the emotional center of your brain, your limbic system, will be engaged.((Кроме того, будет задействован эмоциональный центр вашего мозга — лимбическая система.)) In other words, when a song is playing and you're paying attention to it, your whole brain is actively involved.((Другими словами, когда играет песня и вы обращаете на неё внимание, весь ваш мозг активно вовлечен.))

Now think how comparatively easy it is to learn the words of a song.((Теперь подумайте, как сравнительно легко выучить слова песни.)) You probably already know dozens, maybe hundreds of songs from the past, yet you made very little conscious effort to learn them.((Вы, вероятно, уже знаете десятки, возможно, сотни песен из прошлого, но вы приложили очень мало сознательных усилий, чтобы их выучить.)) Sometimes you can hear the first chords of a song that was playing when you were a teenager, and you will immediately remember the time, the place, the person you were with and what was happening and a whole lot of other things.((Иногда вы можете услышать первые аккорды песни, которая играла, когда вы были подростком, и вы немедленно вспомните время, место, человека, с которым были, что происходило, и множество других вещей.)) This is because your brain was fully engaged when you were taking in the song and experiencing the emotions simultaneously.((Это потому, что ваш мозг был полностью задействован, когда вы воспринимали песню и одновременно испытывали эмоции.))

The conditions under which you easily learned song after song were that you were relaxed and stress-free.((Условия, в которых вы легко учили песню за песней, были таковы, что вы были расслаблены и свободны от стресса.)) In accelerated learning techniques, you will discover how to create the same kind of learning environment so that you learn other subjects at an equally rapid rate without stress or fatigue.((В техниках ускоренного обучения вы узнаете, как создать такую же учебную среду, чтобы изучать другие предметы с такой же скоростью, без стресса и усталости.))

A simple way to explain the difference between linear and global thinking would be to imagine someone you know.((Простой способ объяснить разницу между линейным и глобальным мышлением — представить кого-то, кого вы знаете.)) A total linear approach would be for you to build up the image of the person step by step.((Полностью линейный подход заключался бы в том, чтобы вы создавали образ человека шаг за шагом.)) You would first look at the hair, then the forehead, the eyebrows, the nose, the mouth, the chin, and so on one by one.((Вы бы сначала посмотрели на волосы, затем на лоб, брови, нос, рот, подбородок и так далее по порядку.)) It's a slow, logical buildup of information in sequence.((Это медленное, логическое накопление информации в последовательности.)) Of course you don't do that.((Конечно, вы так не делаете.)) You glance at the person and instantly your capacity for global thinking enables you to see the pattern that represents that person's appearance.((Вы смотрите на человека, и мгновенно ваша способность к глобальному мышлению позволяет вам увидеть тот паттерн, который представляет внешность этого человека.)) The result is that you immediately recognize the person.((В результате вы сразу узнаете человека.))

And here's the problem that arises in formal education.((И вот проблема, которая возникает в формальном образовании.)) Most traditional educational materials rely too heavily on the linear presentation or slow detailed buildup of information.((Большинство традиционных учебных материалов слишком сильно полагаются на линейное представление или медленное, детализированное накопление информации.)) The more global learners, most people get frustrated.((Более глобальные учащиеся, большинство людей, расстраиваются.)) They can't see where it's all leading to, so they get bored and switch off.((Они не видят, к чему всё это ведет, поэтому им становится скучно, и они отключаются.))

Most of your formal learning experiences have tended to be based on the type of instruction that linear learners most enjoy.((Большая часть вашего формального обучения была основана на том типе обучения, который больше всего нравится линейным учащимся.)) This is unfortunate for people who like intuitive right-brain thinking.((Это неудачно для людей, которым нравится интуитивное мышление правого полушария.)) School rarely enables them to achieve their full potential.((Школа редко позволяет им реализовать свой полный потенциал.)) It's also sad for those who rely on a linear type of thinking as well.((Это также печально для тех, кто полагается на линейный тип мышления.)) They have not been given the chance to develop more creative and intuitive styles of thinking.((Им не дали шанса развить более творческие и интуитивные стили мышления.))

Have you ever had a situation where you are absolutely stuck with something new you are reading?((Была ли у вас когда-нибудь ситуация, когда вы совершенно застряли с чем-то новым, что читаете?)) You are unable to retain it?((Вы не можете это запомнить?)) You are unable to maintain interest and concentration while you read?((Вы не можете поддерживать интерес и концентрацию во время чтения?)) Try looking at the way you are approaching it.((Попробуйте посмотреть на то, как вы к этому подходите.)) Can you identify your approach as linear or global?((Можете ли вы определить свой подход как линейный или глобальный?)) If you are a global learner, by using pictures, colored pens and pencils, a learning map or a poster, you will be able to represent the material to yourself and learn it far faster.((Если вы глобальный учащийся, используя картинки, цветные ручки и карандаши, интеллект-карту или плакат, вы сможете представить материал себе и выучить его гораздо быстрее.)) We'll cover this in subsequent sessions.((Мы рассмотрим это в следующих занятиях.))`
      },

      // ===== ГЛАВА 11 =====
      {
        title: "The Middle Brain and Emotions ((Средний мозг и эмоции))",
        content: `Understanding how your brain works is an absolutely essential part of accelerating your learning.((Понимание того, как работает ваш мозг, является абсолютно необходимой частью ускорения вашего обучения.)) Information entering your brain travels to the middle brain.((Информация, поступающая в ваш мозг, направляется в средний мозг.)) The middle brain acts as a sort of central switchboard.((Средний мозг действует как своего рода центральный коммутатор.)) It has a small appendage called the reticular cortex.((У него есть небольшой придаток, называемый ретикулярной корой.)) If it decides that incoming information is worthwhile or important, it switches that information up to your thinking brain where you notice it.((Если он решает, что входящая информация заслуживает внимания или важна, он переключает эту информацию в ваш мыслящий мозг, где вы её замечаете.))

This reticular cortex within your middle brain is not only a switchboard for incoming information, it's also the part of your brain that controls your emotions.((Эта ретикулярная кора в вашем среднем мозге — не только коммутатор для входящей информации, но и часть вашего мозга, которая контролирует ваши эмоции.)) When the new information is transmitted to you in ways that appeal positively to your emotions, you can learn well and remember easily.((Когда новая информация передается вам способами, которые положительно воздействуют на ваши эмоции, вы можете хорошо учиться и легко запоминать.)) When what you are learning includes color, picture, games, and musical accompaniment, your emotions become engaged positively and you learn faster and better.((Когда то, что вы изучаете, включает цвет, картинку, игры и музыкальное сопровождение, ваши эмоции вовлекаются положительно, и вы учитесь быстрее и лучше.)) The teachers and instructors that you remember the most were almost invariably the ones who were enthusiastic.((Учителя и инструкторы, которых вы помните больше всего, почти всегда были теми, кто был полон энтузиазма.)) Enthusiasm has emotional appeal.((Энтузиазм имеет эмоциональную привлекательность.))

However, when negative emotions of fear, doubt, worry, or anxiety are present, your middle brain may suppress incoming information.((Однако, когда присутствуют отрицательные эмоции — страх, сомнение, беспокойство или тревога, — ваш средний мозг может подавлять входящую информацию.)) If you're under stress, information may never even reach your thinking brain.((Если вы находитесь в состоянии стресса, информация может даже никогда не достигнуть вашего мыслящего мозга.)) It just gets filtered out.((Она просто отфильтровывается.)) This is what happens when your mind goes blank.((Это происходит, когда ваш мозг «отключается».))

Stress involves, however, not only the worries and concerns that you are conscious of.((Однако стресс включает в себя не только осознаваемые вами волнения и заботы.)) Very often, people with poor previous experiences of learning feel unconsciously threatened by new learning experiences.((Очень часто люди с неудачным прошлым опытом обучения бессознательно чувствуют угрозу от нового учебного опыта.)) This could happen to you.((Это может случиться и с вами.)) It becomes a vicious circle because when you feel you are poor at learning, you feel threatened.((Это становится порочным кругом, потому что когда вы чувствуете, что плохо учитесь, вы чувствуете угрозу.)) And because you feel under threat, your thinking brain receives less information and you do learn less effectively.((А потому, что вы чувствуете угрозу, ваш мыслящий мозг получает меньше информации, и вы действительно учитесь менее эффективно.)) If you feel insecure, less of your brain's potential is available.((Если вы чувствуете неуверенность, меньшая часть потенциала вашего мозга доступна.)) That's why when you're worried, you may suddenly come to realize that you've been staring at the page without taking it in.((Вот почему, когда вы обеспокоены, вы можете внезапно осознать, что смотрели на страницу, ничего не воспринимая.)) This is why you need to get into a calm, positive mood before you start learning.((Вот почему вам нужно войти в спокойное, позитивное настроение, прежде чем начать учиться.))

For you to function at your best, you must become actively involved in the entire learning process.((Чтобы вы функционировали наилучшим образом, вы должны активно участвовать во всем процессе обучения.)) Your entire brain, both left and right hemispheres, and your limbic, mammalian, and neocortex parts of your brain must all be involved in the way you approach and absorb new ideas.((Весь ваш мозг — и левое, и правое полушария, и лимбическая часть, и мозг млекопитающего, и неокортекс — должны быть вовлечены в то, как вы подходите к новым идеям и усваиваете их.))

Throughout your life, you've often been exposed to a single piece of information just once and have remembered it for many years, if not forever.((В течение вашей жизни вы часто сталкивались с какой-то информацией всего один раз и помнили её долгие годы, если не навсегда.)) This was a case when your whole brain was functioning at its best.((Это был случай, когда ваш мозг функционировал наилучшим образом.))

In the following sessions, you will learn method after method, each of which you can use to enhance your intelligence and accelerate your learning ability.((В следующих занятиях вы узнаете метод за методом, каждый из которых вы можете использовать, чтобы повысить свой интеллект и ускорить способность к обучению.)) By the time you are finished, not only will you be amazed at how good a student you are, but you will be delighted at the newfound pleasure that you derive from learning virtually anything you want, anytime you want to learn it.((К тому времени, когда вы закончите, вы не только будете поражены тем, какой вы хороший ученик, но и будете восхищены новообретенным удовольствием, которое вы будете получать от изучения практически всего, что захотите, когда захотите.))

Now let's look at some of the specific reasons why and how you can begin to function at exceptional levels.((Теперь давайте посмотрим на некоторые конкретные причины, почему и как вы можете начать функционировать на исключительном уровне.))`
      },

      // ===== ГЛАВА 12 =====
      {
        title: "Informal vs Formal Learning ((Неформальное vs Формальное обучение))",
        content: `Almost everything you've learned, you learn effortlessly and without trying.((Почти всему, чему вы научились, вы научились без усилий и не стараясь.)) You learned it through conversation, discussion, self-directed reading, fun, play, and interaction with others.((Вы узнали это через разговоры, обсуждения, самостоятельное чтение, веселье, игру и взаимодействие с другими.)) You learned many of your work-related skills on the job as a result of experience, feedback, self-analysis, and personal application.((Вы освоили многие рабочие навыки непосредственно на работе в результате опыта, обратной связи, самоанализа и личного применения.)) These are all examples of informal learning.((Это всё примеры неформального обучения.))

It's not uncommon for children playing on the street in multilingual neighborhoods to learn two, three, and four languages by the age of five or six without effort.((Нередко дети, играющие на улице в многоязычных районах, к пяти-шести годам без усилий учат два, три и четыре языка.)) They were so busy playing with their friends and involved in communicating with them that they never even thought that they were learning languages.((Они были так заняты играми с друзьями и общением с ними, что даже не думали, что учат языки.))

Think for a moment about the things that you feel you are really good at, both at home and at work.((Подумайте на мгновение о том, что, как вы считаете, вы умеете действительно хорошо делать, как дома, так и на работе.)) How did you become good at these things?((Как вы стали хороши в этом?)) What were the various things that you did that enabled you to advance so rapidly?((Какие различные вещи вы делали, которые позволили вам так быстро продвинуться?) How exactly did you learn to become competent, skilled, or proficient in each of these areas?((Как именно вы научились быть компетентным, квалифицированным или искусным в каждой из этих областей?))

One of the great secrets of success is to find out what works and do more of it.((Один из великих секретов успеха — найти то, что работает, и делать больше этого.)) The law of cause and effect says that there is a cause-effect relationship that explains everything that happens to you.((Закон причины и следствия гласит, что существует причинно-следственная связь, которая объясняет всё, что с вами происходит.)) When you begin to identify your dominant intelligences and your particular learning style, and you apply them to learning other skills and abilities, your learning will accelerate overnight.((Когда вы начнете определять свои доминирующие виды интеллекта и свой особый стиль обучения и примените их к изучению других навыков и способностей, ваше обучение ускорится в одночасье.))

The one thing you can conclude is that you are already a very good learner.((Единственное, что вы можете заключить, — вы уже очень хороший ученик.)) You have had to be throughout life.((Вы должны были быть таким на протяжении всей жизни.)) No one is born with the ability to walk, talk, function as a member of complex family relationships, create budgets, set schedules, count, sell, manage people, run a machine, use electric utensils, drive a car, read a paper, or anything else.((Никто не рождается с умением ходить, говорить, функционировать как член сложных семейных отношений, составлять бюджеты, устанавливать расписания, считать, продавать, управлять людьми, управлять станком, пользоваться электрическими приборами, водить машину, читать газету или чем-либо еще.)) These are all things that you had to learn by a process of trial and error.((Всему этому вам пришлось учиться методом проб и ошибок.)) And the remarkable thing is that you learn them almost effortlessly.((И замечательно то, что вы учитесь этому почти без усилий.)) In fact, you probably forget when and how you learn most of those things.((На самом деле, вы, вероятно, забываете, когда и как вы учились большинству из этих вещей.))

Now, you might say that that sort of learning isn't the problem.((Теперь вы можете сказать, что такой вид обучения — это не проблема.)) It's the sort of learning that involves textbooks, lectures, computers, and training rooms that is the challenge for you.((Проблема для вас — это тот вид обучения, который включает учебники, лекции, компьютеры и учебные классы.)) It is your experience with formal learning as opposed to informal learning that has caused you to question your ability.((Именно ваш опыт формального обучения, в отличие от неформального, заставил вас усомниться в своих способностях.)) This is the heart of the issue.((Это и есть суть проблемы.))

Most of your learning has been informal learning.((Большая часть вашего обучения была неформальным обучением.)) It's been based on exploration, and you've done it pretty successfully.((Оно было основано на исследовании, и вы справились с этим довольно успешно.)) In fact, most of the important things that you have learned in life, you have learned informally.((Фактически, большинству важных вещей в жизни вы научились неформально.))

To use a simple analogy, if you have the three numbers of a combination lock, having opened a combination lock once, you can open that or any other combination lock if you have the correct numbers.((Используя простую аналогию: если у вас есть три цифры кодового замка, открыв однажды такой замок, вы сможете открыть этот или любой другой кодовый замок, если у вас есть правильные цифры.)) But if you don't have the right numbers, or if you have the right numbers but they're in the wrong sequence, you can spin the dial of the lock indefinitely and not get it open.((Но если у вас нет правильных цифр или если они есть, но в неправильной последовательности, вы можете крутить диск замка бесконечно и не открыть его.)) This is the situation most people are in with regard to learning.((Вот в какой ситуации находятся большинство людей в отношении обучения.))

To go back to the example of informal learning, you will probably remember that this type of learning involves discussing things with others, asking lots of questions, a process of trial and error where you experiment with new information and ideas, getting other people's reactions, watching and practicing, getting some fun out of the process along the way.((Возвращаясь к примеру неформального обучения, вы, вероятно, вспомните, что этот тип обучения включает обсуждение с другими, задавание множества вопросов, метод проб и ошибок, когда вы экспериментируете с новой информацией и идеями, получаете реакцию других людей, смотрите и практикуете, получая некоторое удовольствие от процесса по ходу дела.)) The preschool child learns just like this.((Ребенок дошкольного возраста учится именно так.)) He uses all his senses.((Он использует все свои чувства.)) He is free of stress.((Он свободен от стресса.)) He has individual attention from the teacher.((У него есть индивидуальное внимание учителя.)) He's encouraged continuously, and he learns faster than at any other time of his life.((Его постоянно поощряют, и он учится быстрее, чем в любое другое время своей жизни.))

Many adult skills are also learned in a similar way through trial and error, talking to others and asking questions.((Многие взрослые навыки также осваиваются аналогичным образом через пробы и ошибки, общение с другими и задавание вопросов.))

It's the formal learning process that tends to give us problems.((Именно формальный процесс обучения доставляет нам проблемы.)) Why?((Почему?)) Because formal learning does not come naturally to most people.((Потому что формальное обучение не является естественным для большинства людей.)) It's largely based on textbooks, lectures, and study methods, and we need to be taught how to do it.((Оно в значительной степени основано на учебниках, лекциях и методах изучения, и нас нужно учить, как это делать.)) In a way, formal learning is a bit unnatural in terms of how we learn best and most effectively.((В некотором смысле, формальное обучение немного неестественно с точки зрения того, как мы учимся лучше и наиболее эффективно.)) It's natural, for example, to dance, but you need some training to be able to do a formal dance like a quick step or a waltz.((Например, танцевать естественно, но вам нужно некоторое обучение, чтобы уметь танцевать формальный танец, такой как квикстеп или вальс.))

Formal learning is necessary whenever you're confronted with the need to learn a large, complex subject with a structured body of information.((Формальное обучение необходимо всякий раз, когда вы сталкиваетесь с необходимостью изучить большую, сложную тему со структурированным массивом информации.)) You simply can't take it in in a random and haphazard way.((Вы просто не можете воспринимать это случайным и беспорядочным образом.))

In addition, preschool and primary school children usually learn with a lot of love and encouragement.((Кроме того, дети дошкольного и младшего школьного возраста обычно учатся с большой любовью и поощрением.)) They explore, they learn through games, and they work on cooperative projects involving lots of different activities.((Они исследуют, учатся через игры и работают над совместными проектами, включающими множество различных видов деятельности.)) It's fast, effective, and fun.((Это быстро, эффективно и весело.))

Then the rules change.((Затем правила меняются.)) They go off to primary school.((Они идут в школу.)) There's a sharp divide between the way they learned up till now and the way they're expected to learn in the future.((Существует резкий разрыв между тем, как они учились до сих пор, и тем, как от них ожидают учиться в будущем.)) Now they sit in rows.((Теперь они сидят по рядам.)) They are taught as a group and are expected to be quiet during the class.((Их учат как группу и ожидают, что они будут тихими во время урока.)) There is less group involvement.((Меньше группового взаимодействия.)) They are taught in more limited ways.((Их учат более ограниченными способами.)) And surprise, surprise, it doesn't seem to work as well as informal learning used to do.((И, что удивительно, это, кажется, не работает так же хорошо, как работало неформальное обучение.))

In one study, 95% of children tested between the ages of four and seven were found to be highly creative, intelligent, curious, and interested in the world around them.((В одном исследовании 95% детей в возрасте от 4 до 7 лет были признаны высокотворческими, интеллектуальными, любопытными и заинтересованными в окружающем мире.)) After several years of traditional schooling, only 7% of the same children at age 15 were found to still be highly creative and intelligent.((После нескольких лет традиционного школьного обучения только 7% тех же детей в возрасте 15 лет все еще считались высокотворческими и интеллектуальными.)) Those early years of schooling, using a model based on the Prussian system of 1830, turned the whole business of learning from an exciting, exhilarating experience to a boring, frustrating exercise that children only looked forward to getting out of as soon as possible.((Те ранние школьные годы, использующие модель, основанную на прусской системе 1830 года, превратили всё дело обучения из захватывающего, волнующего опыта в скучное, разочаровывающее занятие, из которого дети хотели вырваться как можно скорее.))

Why is formal learning more difficult?((Почему формальное обучение сложнее?))

First, formal learning concentrates on books and lectures.((Во-первых, формальное обучение сосредоточено на книгах и лекциях.)) These methods are effective and necessary, but by themselves, they're not enough for many people.((Эти методы эффективны и необходимы, но сами по себе они недостаточны для многих людей.)) You may remember being bored out of your head in school.((Вы, возможно, помните, как вам было смертельно скучно в школе.)) I certainly do.((Я точно помню.)) Many people, as we'll see, don't learn well unless they can add more natural ways to learn to the conventional and formal methods of teaching.((Многие люди, как мы увидим, учатся плохо, если они не могут добавить более естественные способы обучения к обычным и формальным методам преподавания.)) This course will teach you a variety of more natural ways for you to learn and to take in new information.((Этот курс научит вас различным более естественным способам обучения и восприятия новой информации.))

The second reason formal learning is more difficult for most people is that many books and lectures are written in a step-by-step academic style.((Вторая причина, по которой формальное обучение сложнее для большинства людей, заключается в том, что многие книги и лекции написаны пошаговым академическим стилем.)) This style often comes across as artificial and boring.((Этот стиль часто кажется искусственным и скучным.)) It's hard for you to concentrate because the material does not hold your attention.((Вам трудно сосредоточиться, потому что материал не удерживает ваше внимание.)) But fortunately, there are many ways you can restructure this type of formal learning situation so that it becomes more fun and enjoyable and far more effective.((Но, к счастью, есть много способов реструктурировать такую формальную учебную ситуацию, чтобы она стала более веселой, приятной и гораздо более эффективной.))

The third reason formal learning is more difficult than informal learning is because most of it requires you to work in large groups without much interaction or one-on-one teaching.((Третья причина, по которой формальное обучение сложнее неформального, заключается в том, что большая его часть требует от вас работы в больших группах без особого взаимодействия или индивидуального обучения.)) This reduces the amount of individual attention, which is such a successful feature of most informal learning.((Это уменьшает объем индивидуального внимания, что является такой успешной чертой большинства неформальных форм обучения.)) The preschool child usually has the individual attention of his parents or another caring adult.((Ребенок дошкольного возраста обычно имеет индивидуальное внимание своих родителей или другого заботливого взрослого.)) The person at work usually has the individual attention of his or her boss and colleagues as he or she trains to do the job.((Человек на работе обычно имеет индивидуальное внимание своего начальника и коллег, когда он учится выполнять работу.))`
      },

      // ===== ГЛАВА 13 =====
      {
        title: "The Law of Belief and the Power of Self-Concept ((Закон веры и сила самооценки))",
        content: `The big problem most people have today is that they equate learning with formal study-type learning.((Большая проблема, с которой сегодня сталкиваются большинство людей, заключается в том, что они отождествляют обучение с формальным учебным процессом.)) Because they were never taught to learn from books, lectures, and training sessions, many people lack confidence in their ability to learn formally.((Поскольку их никогда не учили учиться по книгам, лекциям и на тренингах, многие люди не уверены в своей способности учиться формально.)) They then conclude quite wrongly that they are poor learners.((Затем они совершенно ошибочно заключают, что они плохие ученики.))

The law of belief says that whatever you believe with feeling becomes your reality.((Закон веры гласит, что всё, во что вы верите с чувством, становится вашей реальностью.)) The starting point in becoming a genius is for you to believe that you have the capacity to learn anything you want and to learn it at a rapid rate.((Отправной точкой на пути к тому, чтобы стать гением, является ваша вера в то, что вы обладаете способностью учиться всему, чему захотите, и учиться этому с высокой скоростью.)) Your attitude toward your ability to learn will be more important than all the methods and techniques that you can possibly learn in this program.((Ваше отношение к своей способности учиться будет важнее всех методов и техник, которые вы можете изучить в этой программе.)) If you absolutely positively believe that you have unlimited capacity, that will become your reality.((Если вы абсолютно точно верите, что у вас неограниченный потенциал, это станет вашей реальностью.))

It's a shame that so many people left school with so many bad memories and experiences.((Жаль, что так много людей покинули школу с таким количеством плохих воспоминаний и переживаний.)) They started out into adult life wanting never to have to be exposed to education again.((Они вступили во взрослую жизнь, желая никогда больше не сталкиваться с образованием.)) But unless these people change their thinking about themselves and their capacities, they have no future in the information age.((Но если эти люди не изменят свое мышление о себе и своих способностях, у них нет будущего в информационную эпоху.)) According to the research, they will work at low-wage jobs marked by continued periods of unemployment and underemployment.((Согласно исследованиям, они будут работать на низкооплачиваемых работах, отмеченных периодами безработицы и неполной занятости.))

You have to become a positive, optimistic, enthusiastic learner if you want to achieve everything that is possible for you.((Вы должны стать позитивным, оптимистичным, увлеченным учеником, если хотите достичь всего, что для вас возможно.)) The power of positive expectations on your life and your future is quite incredible.((Сила позитивных ожиданий в вашей жизни и вашем будущем просто невероятна.)) If you expect to win, you most often will.((Если вы ожидаете победы, вы чаще всего побеждаете.)) If you expect to succeed, you will ultimately be a big success.((Если вы ожидаете успеха, вы в конечном итоге добьетесь большого успеха.)) If you expect to learn how to learn easily and well, then there is really nothing that can hold you back from doing it.((Если вы ожидаете научиться учиться легко и хорошо, то нет ничего, что могло бы вас остановить.))

The great breakthrough in psychology was the discovery that the amount of your potential that you use is largely determined by your self-concept, by the way you think and feel about yourself.((Великим прорывом в психологии стало открытие, что объем вашего потенциала, который вы используете, в значительной степени определяется вашей самооценкой, тем, как вы думаете и чувствуете о себе.)) If you believe yourself to be an outstanding person, capable of tremendous accomplishments, then that will become true for you.((Если вы считаете себя выдающимся человеком, способным на огромные достижения, это станет для вас правдой.)) You will walk, talk and act as if you had the qualities that you believe you have.((Вы будете ходить, говорить и действовать так, как будто у вас есть те качества, которые, как вы верите, у вас есть.)) On the other hand, if you're like most people and you are plagued by fears and doubts about your own abilities, these doubts will act as breaks on your potential.((С другой стороны, если вы, как и большинство людей, страдаете от страхов и сомнений в своих способностях, эти сомнения будут действовать как тормоза для вашего потенциала.)) They will hold you back and cause you to sell yourself short, to settle for far less than you're really capable of.((Они будут сдерживать вас и заставят вас недооценивать себя, довольствоваться гораздо меньшим, чем вы действительно способны достичь.)) Your levels of performance and personal effectiveness are determined by your self-image, your self-esteem and your self-concept.((Ваши уровни производительности и личной эффективности определяются вашим образом себя, вашей самооценкой и вашей самооценкой.)) As you begin to think about yourself in a more positive way, you begin to accomplish even more.((Когда вы начинаете думать о себе более позитивно, вы начинаете достигать еще большего.))

When we say that you can dramatically increase your intelligence so that you function at genius or exceptional levels, your first instinct may be to reject the notion.((Когда мы говорим, что вы можете значительно повысить свой интеллект, чтобы функционировать на гениальном или исключительном уровне, ваш первый инстинкт может быть отвергнуть эту идею.)) After all, you've been going on the same way for many years.((В конце концов, вы жили так много лет.)) The idea that you could increase your intelligence and your functional mental ability two, three, four times or more is too incredible for most people to even imagine.((Идея, что вы можете увеличить свой интеллект и функциональные умственные способности в два, три, четыре раза и более, слишком невероятна, чтобы большинство людей могли даже представить.)) But here's another analogy.((Но вот другая аналогия.))

If you decide you want to learn to type with a typewriter or keyboard, there are two ways that you can do it.((Если вы решите научиться печатать на пишущей машинке или клавиатуре, есть два способа это сделать.)) You can use the hunt-and-peck method, where you concentrate on the keyboard and you peck out the words with your four fingers one by one.((Вы можете использовать метод «тыка», когда вы сосредотачиваетесь на клавиатуре и выстукиваете слова четырьмя пальцами по одному.)) With this method and a little luck and persistence, you might get your typing speed up to around 8 to 10 words per minute.((С этим методом и небольшим везением и упорством вы можете довести скорость печати примерно до 8–10 слов в минуту.)) However, if you were serious about being an excellent typist, you could take one of the many touch typing courses that are available.((Однако, если вы серьезно настроены стать отличным машинистом, вы можете пройти один из многих курсов слепой печати.)) If you practiced one hour per day for 30 days, putting your fingers on the proper keys, and following the instructions in the course, you could get your typing speed up to 30, 40, and even 50 words per minute.((Если вы будете практиковаться по часу в день в течение 30 дней, ставя пальцы на правильные клавиши и следуя инструкциям курса, вы сможете довести скорость печати до 30, 40 и даже 50 слов в минуту.)) A good friend of mine took a typing course during the summer when he was 15 years old.((Один мой хороший друг прошел курс машинописи летом, когда ему было 15 лет.)) Ever since then, he's continued to practice typing and now types 120 words per minute.((С тех пор он продолжал практиковаться в печати и теперь печатает 120 слов в минуту.)) He can type virtually as fast as he can formulate words in his mind, and he can type with his eyes closed, and he types perfectly without mistakes.((Он может печатать практически так же быстро, как формулирует слова в уме, может печатать с закрытыми глазами и печатает идеально без ошибок.)) Most secretaries and typists can produce 50, 60, and 70 words per minute without mistakes as well.((Большинство секретарей и машинисток также могут печатать 50, 60 и 70 слов в минуту без ошибок.)) Does this mean that they are five or six or seven times as intelligent as the person using the hunt and peck method who is typing perhaps ten words per minute?((Означает ли это, что они в пять, шесть или семь раз умнее человека, использующего метод «тыка», который печатает, возможно, десять слов в минуту?)) Of course not.((Конечно нет.)) It simply means that they have learned how to type properly.((Это просто означает, что они научились правильно печатать.))

The same principle applies to using your intelligence.((Тот же принцип применим к использованию вашего интеллекта.)) By learning to learn and practicing accelerated learning techniques until they become habitual, you'll gradually increase your ability to learn, remember, and apply by hundreds of percents.((Изучая и практикуя техники ускоренного обучения, пока они не станут привычными, вы постепенно увеличите свою способность учиться, запоминать и применять на сотни процентов.))

Intelligence is not just a matter of IQ.((Интеллект — это не просто показатель IQ.)) although IQ is one way of measuring intelligence among large groups of people.((Хотя IQ — это один из способов измерения интеллекта среди больших групп людей.)) Intelligence is more a way of acting.((Интеллект — это скорее способ действий.)) If you act intelligently, you are intelligent.((Если вы действуете умно, вы умны.)) If you act stupidly, you are stupid, irrespective of your IQ.((Если вы действуете глупо, вы глупы, независимо от вашего IQ.))

Now, if you agree that a person who acts intelligently is intelligent, your next question might be, what then would be an intelligent way of acting?((Итак, если вы согласны, что человек, действующий умно, является умным, ваш следующий вопрос может быть: что тогда является умным способом действий?)) And the answer is simple.((И ответ прост.)) Every time that you do something that moves you toward a goal important to you, you are behaving intelligently.((Каждый раз, когда вы делаете что-то, что приближает вас к важной для вас цели, вы ведете себя умно.)) Every time that you do something that moves you away from a goal that is important to you or doesn't help you at all, you are acting stupidly.((Каждый раз, когда вы делаете что-то, что удаляет вас от важной цели или вообще вам не помогает, вы действуете глупо.)) Intelligence is relevant only to your own self-selected goals and ambitions.((Интеллект актуален только для ваших собственных, самостоятельно выбранных целей и амбиций.)) Your level of intelligence is determined by what you do relative to what you want to have and become.((Ваш уровень интеллекта определяется тем, что вы делаете по отношению к тому, что хотите иметь и кем хотите стать.))

What is an intelligent person?((Что такое умный человек?)) An intelligent person is one who works continuously and consistently on activities that move them ever closer to their goals.((Умный человек — это тот, кто постоянно и последовательно работает над действиями, которые приближают его к целям.)) On the other hand, a stupid person is a person who either has no goals or who engages in activities that are contrary to achieving those goals.((С другой стороны, глупый человек — это тот, у кого либо нет целей, либо кто занимается деятельностью, противоречащей достижению этих целей.)) A person who wants to be financially secure and respected in his or her profession is one who works steadily to become better and better at their job and who applies their talents and abilities in the very best way to get the job done fast.((Человек, который хочет быть финансово обеспеченным и уважаемым в своей профессии, — это тот, кто постоянно работает над тем, чтобы становиться лучше и лучше в своей работе, и кто применяет свои таланты и способности наилучшим образом, чтобы быстро выполнять работу.)) This is an intelligent person.((Это умный человек.)) Every time you learn and practice something new and different that you can use to achieve your goals faster, you are acting with the very highest of intelligence.((Каждый раз, когда вы учитесь и практикуете что-то новое и другое, что вы можете использовать для более быстрого достижения своих целей, вы действуете с самым высоким интеллектом.)) In fact, the more things that you do that are consistent with your goals, the smarter you become.((Фактически, чем больше вещей вы делаете, соответствующих вашим целям, тем умнее вы становитесь.))`
      },

      // ===== ГЛАВА 14 =====
      {
        title: "Seven Intelligences: The Gardner Model ((Семь видов интеллекта: модель Гарднера))",
        content: `Some of the most controversial scientific work being done today is in the area of intelligence and how intelligence is related to success.((Некоторая из самых противоречивых научных работ, ведущихся сегодня, находится в области интеллекта и того, как интеллект связан с успехом.)) Based on more than 50 years of independent testing and surveys, authors Richard Heronstein and Charles Murray have concluded in their book The Bell Curve that there is a strong correlation between the success that a person achieves in life and their level of intelligence.((Основываясь на более чем 50-летнем независимом тестировании и опросах, авторы Ричард Херонштейн и Чарльз Мюррей пришли к выводу в своей книге «Колоколообразная кривая», что существует сильная корреляция между успехом, которого человек достигает в жизни, и его уровнем интеллекта.)) The smarter you are, the more successful you will be.((Чем вы умнее, тем вы успешнее.)) If you increase your intelligence, you will increase your potential for success at whatever you do.((Если вы повысите свой интеллект, вы повысите свой потенциал успеха в любом деле.))

Of course, these findings are a restatement of the obvious.((Конечно, эти выводы являются переформулировкой очевидного.)) We've entered into the information age where knowledge is the primary source of value.((Мы вступили в информационную эпоху, где знания являются основным источником ценности.)) The person who develops the capacity to learn and apply more knowledge is going to be more valuable than the person who does not.((Человек, который развивает способность учиться и применять больше знаний, будет более ценным, чем тот, кто этого не делает.)) In the age of manpower, people with greater physical strength were able to accomplish greater physical feats.((В эпоху физической силы люди с большей физической силой могли совершать большие физические подвиги.)) In the age of mind power, however, people with greater mental strength are going to be able to accomplish greater mental feats and tasks.((Однако в эпоху силы ума люди с большей умственной силой смогут совершать большие умственные подвиги и задачи.)) What this means is that you must do everything possible to enhance your intelligence to become smarter and more competent at what you do.((Это означает, что вы должны делать всё возможное, чтобы повысить свой интеллект, стать умнее и компетентнее в том, что вы делаете.)) Fortunately, as I said in the last session, intelligence is not a fixed quantity.((К счастью, как я сказал в прошлом занятии, интеллект не является фиксированной величиной.)) It is like a muscle.((Он подобен мышце.)) Just as you can build your muscles by pumping physical iron, you can build your mental muscles by pumping mental iron.((Как вы можете наращивать мышцы, качая физическое железо, так вы можете наращивать свои умственные мышцы, качая умственное железо.)) By learning how your brain works and then by using your brain to its full capacity, you can become increasingly intelligent over time.((Изучая, как работает ваш мозг, а затем используя его на полную мощность, вы можете со временем становиться все более интеллектуальным.))

The most important breakthrough work in the field of intelligence has been done by Dr. Howard Gardner of Harvard University.((Самая важная прорывная работа в области интеллекта была проделана доктором Говардом Гарднером из Гарвардского университета.)) His research shows that you have not just one intelligence, but at least seven intelligences.((Его исследования показывают, что у вас есть не один, а как минимум семь видов интеллекта.)) Each of your intelligences is of similar importance in reaching your full human potential.((Каждый из ваших видов интеллекта имеет одинаковое значение для достижения вашего полного человеческого потенциала.)) Your intelligences are really your natural talents, which you have to a greater or lesser extent.((Ваши виды интеллекта на самом деле являются вашими природными талантами, которые у вас есть в большей или меньшей степени.))

The first of the seven intelligences, and the most common, is linguistic intelligence, or talent with language and words.((Первый из семи видов интеллекта и самый распространенный — лингвистический интеллект, или талант к языку и словам.)) This is the ability to speak or write well.((Это способность хорошо говорить или писать.)) Some people just have the gift of the gab, or they can write well.((У некоторых людей просто есть дар красноречия, или они хорошо пишут.)) Many people like to read good novels or even write poetry.((Многие люди любят читать хорошие романы или даже писать стихи.)) They have good linguistic intelligence.((У них хороший лингвистический интеллект.))

The second type is mathematical and logical intelligence, or talent with math, logic, and systems.((Второй тип — математико-логический интеллект, или талант к математике, логике и системам.)) This is the ability to deal well with numbers and to think logically.((Это способность хорошо обращаться с числами и мыслить логически.)) You probably know people who perhaps don't think of themselves as particularly intelligent, but who are razor sharp on adding up the odds on a bet or calculating percentages on sports scores.((Вы, вероятно, знаете людей, которые, возможно, не считают себя особенно умными, но которые очень остры в подсчете шансов на ставках или вычислении процентов в спортивных счетах.)) Engineers, scientists, and accountants would be very high in this intelligence.((Инженеры, ученые и бухгалтеры были бы очень высоки в этом виде интеллекта.))

The third type of intelligence is visual spatial intelligence or visual talent.((Третий тип интеллекта — визуально-пространственный интеллект или визуальный талант.)) This is the ability to visualize how things will eventually look in advance of them coming into reality or to imagine things in your mind's eye in advance of creating them.((Это способность визуализировать, как вещи будут в конечном итоге выглядеть до того, как они станут реальностью, или воображать вещи мысленным взором до их создания.)) Designers, architects, and artists would be examples of people with high levels of visual and spatial intelligence.((Дизайнеры, архитекторы и художники будут примерами людей с высоким уровнем визуального и пространственного интеллекта.)) You use this intelligence, by the way, whenever you use your sense of direction, or whenever you navigate or draw a picture.((Кстати, вы используете этот интеллект всякий раз, когда используете чувство направления, ориентируетесь или рисуете картинку.))

The fourth type of intelligence is musical intelligence, or talent with music.((Четвертый тип интеллекта — музыкальный интеллект, или талант к музыке.)) This is the ability to create and interpret music.((Это способность создавать и интерпретировать музыку.)) It's the ability to keep rhythm.((Это способность чувствовать ритм.)) Most of us have a good, basic musical intelligence, and we can all develop it to a higher extent.((У большинства из нас есть хороший базовый музыкальный интеллект, и мы все можем развить его в большей степени.)) Think how helpful it is for you to learn a jingle or a rhyme.((Подумайте, насколько полезно для вас учить песенку или рифму.)) For example, do you remember "30 days hath September, April, June, and November"?((Например, помните ли вы: «В сентябре, апреле, июне и ноябре по 30 дней»?)) Or the song for remembering the alphabet?((Или песенку для запоминания алфавита?))

The fifth type of intelligence is bodily or physical intelligence.((Пятый тип интеллекта — телесный или физический интеллект.)) You use this intelligence when you move well, run, dance, build, and construct something.((Вы используете этот интеллект, когда хорошо двигаетесь, бегаете, танцуете, строите и создаете что-то.)) All arts and crafts use this intelligence.((Все виды ремесел и искусств используют этот интеллект.)) Many people who are physically talented at sports or good with their hands, don't recognize that they are showing a very high form of intelligence.((Многие люди, которые физически талантливы в спорте или хорошо работают руками, не осознают, что они демонстрируют очень высокую форму интеллекта.)) This form of intelligence is of equal value to the other intelligences.((Эта форма интеллекта имеет равную ценность с другими видами интеллекта.)) Think of the kind of money earned by sports stars who are absolute geniuses in terms of physical and bodily intelligence.((Подумайте о деньгах, которые зарабатывают спортивные звезды, являющиеся абсолютными гениями с точки зрения физического и телесного интеллекта.))

The sixth form of intelligence you might have is interpersonal or social talent.((Шестая форма интеллекта, которая может быть у вас, — межличностный или социальный талант.)) This is the ability to communicate well and to get along with others.((Это способность хорошо общаться и ладить с другими.)) Many people have a superb ability to make people feel at ease, to read others' emotions, and to be sympathetic to the feelings of others.((Многие люди обладают превосходной способностью располагать к себе людей, считывать эмоции других и сочувствовать чувствам других.)) This is also a vital human intelligence.((Это также жизненно важный человеческий интеллект.)) This talent is used to the full when you are being a good parent, a supportive colleague, or a good teacher.((Этот талант используется в полной мере, когда вы хороший родитель, поддерживающий коллега или хороший учитель.)) And by the way, this is the highest paid intelligence in America.((И, кстати, это самый высокооплачиваемый вид интеллекта в Америке.)) It is used by salespeople, managers, entertainers, public speakers, courtroom lawyers and anyone who makes a living by influencing other people in any way, and it is very seldom ever measured or graded in school.((Его используют продавцы, менеджеры, артисты, публичные ораторы, адвокаты в судах и все, кто зарабатывает на жизнь, влияя на других людей так или иначе, и его очень редко измеряют или оценивают в школе.))

The seventh form of intelligence is intrapersonal intelligence or inner control.((Седьмая форма интеллекта — внутриличностный интеллект или внутренний контроль.)) This is an ability for quiet, objective self-analysis.((Это способность к спокойному, объективному самоанализу.)) This intelligence enables you to understand your own behavior and feelings.((Этот интеллект позволяет вам понимать свое собственное поведение и чувства.)) You use this intelligence to create your own goals and plans, and to study your own successes and mistakes as a guide to future improvement.((Вы используете этот интеллект, чтобы создавать свои собственные цели и планы, а также изучать свои успехи и ошибки как руководство для будущего улучшения.))

Dr. Howard Gardner has proposed that the definition of intelligence really should be the ability to create useful products and to solve everyday problems.((Доктор Говард Гарднер предложил, чтобы определение интеллекта на самом деле было способностью создавать полезные продукты и решать повседневные проблемы.)) Previously, intelligence was defined much more narrowly.((Ранее интеллект определялся гораздо более узко.)) It was mostly related to academic performance, yet academic subjects are largely taught through just two intelligences, the linguistic and mathematical logical.((В основном он был связан с академической успеваемостью, хотя академические предметы в значительной степени преподаются через использование всего двух видов интеллекта — лингвистического и математико-логического.)) Academic success is indeed one way of demonstrating intelligence.((Академический успех действительно является одним из способов проявления интеллекта.)) In the real world, however, it is far from the only way.((Однако в реальном мире это далеко не единственный способ.))

You become a genius by learning how to use all of your intelligences in the areas of your life that are important to you.((Вы становитесь гением, научившись использовать все свои виды интеллекта в важных для вас сферах жизни.)) People today are learning math through songs, chants, and jingles.((Сегодня люди изучают математику через песни, напевы и рекламные джинглы.)) They are learning by physically handling counters, by actually picturing the patterns that numbers make, or by working together in pairs through imagery, through colored charts and diagrams.((Они учатся, физически манипулируя счетными палочками, фактически представляя себе паттерны, которые образуют числа, или работая вместе в парах с помощью образов, цветных диаграмм и схем.)) and they are loving it.((и им это нравится.)) People are learning to write really creatively by using learning maps, which you will hear about later.((Люди учатся писать действительно креативно, используя интеллект-карты, о которых вы узнаете позже.)) They are making vivid mental pictures before they start writing.((Они создают яркие мысленные образы перед тем, как начать писать.)) They are acting parts of their stories, and they are seeing the value of working in pairs.((Они разыгрывают части своих историй и видят ценность работы в парах.)) In the sessions ahead, you will learn how to unlock more and more of your intelligences to ensure that you learn how to learn in ways that suit your unique mix of capabilities.((В следующих занятиях вы узнаете, как раскрывать все больше и больше своих видов интеллекта, чтобы гарантировать, что вы научитесь учиться способами, подходящими вашему уникальному сочетанию способностей.))`
      }
    ]
  },
  acceleratedLearningInAction4: {
    mainTitleOfTheText: "Six Stages of Learning",
    author: "(это не ИИ) -> this is one of Vincent's favorite books. Часть третья.",
    // audioUrl: new URL('../assets/audio/02-YouAreAGenius.mp3', import.meta.url).href,


    chapters: [
      // ===== ГЛАВА 1 =====
      {
        title: "Accelerated Learning Techniques ((Техники ускоренного обучения))",
        content: `Accelerated Learning Techniques is a complete learning-to-learn program.((Техники ускоренного обучения — это полная программа по обучению тому, как учиться.)) It shows you in detail how to tackle any learning task confidently and successfully.((Она показывает вам детально, как справляться с любой учебной задачей уверенно и успешно.)) Because the tools of learning are universal, this system works as well for adult learners as for students.((Поскольку инструменты обучения универсальны, эта система работает одинаково хорошо как для взрослых учащихся, так и для студентов.)) It will make life easier for anyone who is ever faced with a training session, a classroom, a lecture, a textbook, or a business course.((Она облегчит жизнь любому, кто сталкивается с тренингом, классом, лекцией, учебником или бизнес-курсом.))

Perhaps the most important single recommendation I can give you about this course is that you must practice what you learn continually until it becomes automatic.((Возможно, самая важная рекомендация, которую я могу дать вам об этом курсе, — вы должны постоянно практиковать то, что выучили, пока это не станет автоматическим.)) It's absolutely amazing how many people take extremely good courses in speed reading, memory, selling, management, and a variety of other subjects, but then fail to practice what they've learned often enough until it becomes second nature.((Удивительно, как много людей проходят отличные курсы по скорочтению, памяти, продажам, управлению и другим предметам, но затем не практикуют выученное достаточно часто, чтобы это стало второй натурой.)) As a result, they lose most of what they've learned and sometimes end up with only a happy memory of how much better things could have been if they had committed the new ideas and methods to heart.((В результате они теряют большую часть выученного и иногда остаются лишь с приятным воспоминанием о том, насколько лучше всё могло бы быть, если бы они приняли новые идеи и методы близко к сердцу.))

I've studied success for many years and in many areas.((Я изучал успех много лет и во многих областях.)) After failing to graduate from high school and laboring at odd jobs around the country and around the world, I finally got into sales and then into management and then into a variety of other businesses.((После того как я не смог окончить школу и работал на случайных работах по стране и миру, я наконец попал в продажи, затем в управление, а затем в различные другие бизнесы.)) In my 30s, I took an executive MBA program at the university and spent perhaps 3,000 hours learning the intricacies of modern management.((В свои 30 лет я поступил на программу MBA для руководителей в университете и потратил, возможно, 3000 часов на изучение тонкостей современного управления.)) Over the years, I read hundreds, perhaps thousands of books and articles on success and achievement in a variety of fields.((За годы я прочитал сотни, возможно тысячи, книг и статей об успехе и достижениях в различных областях.))`
      },

      // ===== ГЛАВА 2 =====
      {
        title: "The Success System ((Система успеха))",
        content: `One of the most important things I learned is that you need a success system to achieve anything worthwhile.((Одна из самых важных вещей, которые я узнал, — вам нужна система успеха, чтобы достичь чего-то стоящего.)) You cannot do it in a random, haphazard way.((Вы не можете делать это случайным, беспорядочным образом.)) The primary reason that people fail to achieve their full potential is because they're operating by gosh and by golly.((Основная причина, по которой люди не достигают своего полного потенциала, — они действуют наугад.)) They're making it up as they go along.((Они импровизируют на ходу.)) They're attempting to wing it, and they end up accomplishing very little.((Они пытаются действовать без подготовки и в итоге достигают очень малого.))

One of the great secrets of success is to study the experts.((Один из главных секретов успеха — изучать экспертов.)) Find out what other successful people have done and do the same thing over and over until you get the same results.((Узнайте, что делали другие успешные люди, и делайте то же самое снова и снова, пока не получите те же результаты.)) And any success system is better than no success system at all.((И любая система успеха лучше, чем отсутствие системы успеха вообще.))

The turning point in my life came when I sat down in my small one-bedroom apartment with my rented furniture, deeply in debt with everything I owned around me in boxes and hanging in the cupboard.((Поворотный момент в моей жизни наступил, когда я сидел в своей маленькой однокомнатной квартире с мебелью напрокат, глубоко в долгах, со всеми моими вещами в коробках и висящими в шкафу.)) I decided at that time to quit fooling myself and to develop a blueprint for success that I would then discipline myself to follow.((В тот момент я решил перестать обманывать себя и разработать план успеха, которому я затем дисциплинированно буду следовать.)) In the next year, I accomplished more than I had accomplished in the previous five years.((В следующем году я достиг большего, чем за предыдущие пять лет.)) In five more years, I had gone from being uneducated, unskilled, untrained, and unemployed to being the chief operating officer of a $275 million company.((Ещё через пять лет я прошёл путь от необразованного, неквалифицированного, необученного и безработного до главного операционного директора компании стоимостью 275 миллионов долларов.))`
      },

      // ===== ГЛАВА 3 =====
      {
        title: "The Six Stages of Learning ((Шесть стадий обучения))",
        content: `In this session, you're going to learn a system that I wish I had had many years ago.((В этой сессии вы узнаете систему, которую я бы хотел иметь много лет назад.)) It would have saved me hundreds of hours of study and hard work and maybe months and years of spinning my wheels trying to figure it out for myself.((Она сэкономила бы мне сотни часов учёбы и тяжёлой работы и, возможно, месяцы и годы бесплодных попыток разобраться во всём самостоятельно.)) This six-step system is simple and elegant and will be explained in detail in subsequent sessions.((Эта шестиступенчатая система проста и элегантна и будет подробно объяснена в следующих сессиях.)) Once you've learned it, memorized it, and practiced it over and over until it becomes a natural part of your learning behaviors, you'll find yourself advancing faster and further than you ever had before.((Как только вы выучите её, запомните и будете практиковать снова и снова, пока она не станет естественной частью вашего учебного поведения, вы обнаружите, что продвигаетесь быстрее и дальше, чем когда-либо прежде.))

Effective learning involves six definite stages.((Эффективное обучение включает шесть чётких стадий.)) I'll explain them briefly now and then go into them in greater depth in subsequent sessions.((Я кратко объясню их сейчас, а затем углублюсь в них в следующих сессиях.))

Number one is your state of mind.((Первая — ваше состояние ума.)) You need to be in what is called a resourceful state of mind.((Вам нужно быть в так называемом ресурсном состоянии ума.)) This is a state of mind that is relaxed, confident, and motivated.((Это состояние ума, которое расслаблено, уверенно и мотивированно.)) If you're under stress or if you lack confidence in your ability to learn, or you cannot see the point of what you're learning, you won't learn well.((Если вы находитесь в стрессе, или вам не хватает уверенности в вашей способности учиться, или вы не видите смысла в том, что изучаете, вы не будете учиться хорошо.))`
      },

      // ===== ГЛАВА 4 =====
      {
        title: "Stage One: Getting into the Right State of Mind ((Стадия первая: Вхождение в правильное состояние ума))",
        content: `Getting into the right state of mind is similar to getting physically and mentally prepared for playing a competitive sport.((Вхождение в правильное состояние ума похоже на физическую и ментальную подготовку к соревновательному виду спорта.)) The better you do it in advance, the better you will play when you get onto the field.((Чем лучше вы подготовитесь заранее, тем лучше вы сыграете, когда выйдете на поле.))

In stage one, getting into the resourceful state of mind, the first question you need to ask is, what's in it for me?((На первой стадии, входе в ресурсное состояние ума, первый вопрос, который вам нужно задать: что мне это даст?)) The more motivated you are to learn, the faster you will take in new information.((Чем более мотивированы вы учиться, тем быстрее вы будете усваивать новую информацию.)) The more intense your desire for the new knowledge and the more relevant that knowledge is to what you are doing at present, the easier it will be for you to learn.((Чем сильнее ваше желание новых знаний и чем более релевантны эти знания тому, что вы делаете в настоящем, тем легче вам будет учиться.))

And you can set up or prepare your mind in such a way that you are eager to absorb the new information.((И вы можете настроить или подготовить свой ум таким образом, чтобы быть готовым впитывать новую информацию.)) Here's some good questions for you.((Вот несколько хороших вопросов для вас.)) What are the advantages to you of improving your ability to learn?((Каковы преимущества для вас в улучшении вашей способности учиться?)) What is the payoff for you?((Какова для вас выгода?)) How will it improve your life for you to become a rapid learner in your work and in other subjects that interest you?((Как это улучшит вашу жизнь, если вы станете быстро учиться в своей работе и в других предметах, которые вас интересуют?))

You see, learning is a set of skills.((Видите ли, обучение — это набор навыков.)) Once you acquire those skills, you will find yourself working smarter, not harder.((Как только вы приобретёте эти навыки, вы обнаружите, что работаете умнее, а не усерднее.))`
      },

      // ===== ГЛАВА 5 =====
      {
        title: "Benefits of Rapid Learning ((Преимущества быстрого обучения))",
        content: `Here's some of the key benefits that others feel that learning to learn rapidly can offer them.((Вот некоторые из ключевых преимуществ, которые, как считают другие, может дать им умение быстро учиться.))

First, learning helps in every job and career.((Во-первых, обучение помогает в любой работе и карьере.)) Every advance forward in your work will come as a result of learning and applying something new and different.((Каждый шаг вперёд в вашей работе будет результатом изучения и применения чего-то нового и другого.)) The more and faster you learn, the more rapidly you advance.((Чем больше и быстрее вы учитесь, тем быстрее вы продвигаетесь.))

Second, knowledge and skills can become obsolete with changes in information and technology, but learning how to learn is something that you can have for life.((Во-вторых, знания и навыки могут устаревать с изменениями в информации и технологиях, но умение учиться — это то, что вы можете иметь на всю жизнь.)) When you become skillful at the process of learning, you can continually improve every part of your life.((Когда вы становитесь искусным в процессе обучения, вы можете постоянно улучшать каждую часть своей жизни.))

Third, good learners earn more money for two reasons.((В-третьих, хорошие ученики зарабатывают больше денег по двум причинам.)) First, they can tackle many different jobs, and they can usually get more done in less time.((Во-первых, они могут справляться со многими разными работами и обычно успевают сделать больше за меньшее время.)) Because they're more flexible and more productive, they can justify higher pay by giving greater value to their employers.((Поскольку они более гибкие и более продуктивные, они могут оправдать более высокую оплату, давая большую ценность своим работодателям.))

Fourth, learning how to learn effectively is an important skill to pass on to children and partners.((В-четвёртых, умение эффективно учиться — это важный навык, который стоит передать детям и партнёрам.)) Your whole family benefits.((От этого выигрывает вся ваша семья.)) Teaching your children how to become excellent learners can do more to assure their lifelong success than perhaps anything else they can get from you.((Обучение ваших детей тому, как стать отличными учениками, может сделать больше для обеспечения их пожизненного успеха, чем, возможно, всё остальное, что они могут получить от вас.))

Fifth, training and retraining is an ongoing fact of life.((В-пятых, обучение и переобучение — это постоянный факт жизни.)) This will increasingly demand the ability to master textbooks and training sessions, and it'll never end.((Это будет всё больше требовать способности осваивать учебники и тренинги, и это никогда не закончится.))`
      },

      // ===== ГЛАВА 6 =====
      {
        title: "Relaxation and Visualization ((Расслабление и визуализация))",
        content: `Getting yourself properly motivated by thinking of how you will benefit from learning new subjects is the starting point of creating the right state of mind.((Правильно мотивировать себя, думая о том, как вы выиграете от изучения новых предметов, — это отправная точка создания правильного состояния ума.))

The second part of creating a resourceful mental state is for you to relax and visualize a successful outcome to the learning experience.((Вторая часть создания ресурсного ментального состояния — это расслабиться и визуализировать успешный результат учебного опыта.)) When you're tense, your brain doesn't work well.((Когда вы напряжены, ваш мозг работает плохо.)) In fact, in some cases, tension or fear can literally make your mind go blank.((Фактически, в некоторых случаях напряжение или страх могут буквально вызвать у вас пустоту в голове.)) So before you turn your mind to anything, take a few deep breaths and consciously let your jaw and neck muscles go slack.((Поэтому прежде чем направить своё внимание на что-либо, сделайте несколько глубоких вдохов и сознательно расслабьте мышцы челюсти и шеи.)) Breathe from your lower stomach rather than from your upper chest.((Дышите нижней частью живота, а не верхней грудью.)) Take a couple of deep breaths and just rotate your head and neck before you begin again.((Сделайте пару глубоких вдохов и просто повращайте головой и шеей, прежде чем начать снова.)) You'll notice the difference immediately.((Вы заметите разницу сразу.))

Now, having calmed yourself, spend a few moments to create a really clear vision of what it will be like to succeed at what you are learning.((Теперь, успокоившись, потратьте несколько минут, чтобы создать действительно чёткое видение того, как это будет — преуспеть в том, что вы изучаете.)) See yourself confidently tackling new learning tasks.((Представьте себя уверенно справляющимся с новыми учебными задачами.)) Feel a sense of pride in knowing that you can master the subject.((Почувствуйте гордость от осознания того, что вы можете освоить предмет.)) Hear the sort of approving comments people will make when they recognize your new level of mastery.((Услышьте одобрительные комментарии людей, когда они узнают о вашем новом уровне мастерства.))`
      },

      // ===== ГЛАВА 7 =====
      {
        title: "Stage Two: Intake of New Information ((Стадия вторая: Восприятие новой информации))",
        content: `The second stage of learning is the intake of new information.((Вторая стадия обучения — восприятие новой информации.)) You need to take in the facts to suit your particular learning preferences.((Вам нужно воспринимать факты в соответствии с вашими предпочтениями в обучении.)) There are differences in the extent to which you need to see, hear, or get physically involved in what you're learning.((Существуют различия в том, насколько вам нужно видеть, слышать или физически участвовать в том, что вы изучаете.))

When you first start to read or listen to something new, you need to do something to make that information more memorable to yourself.((Когда вы только начинаете читать или слушать что-то новое, вам нужно сделать что-то, чтобы сделать эту информацию более запоминающейся для себя.)) What you will do depends on your preference for visual, auditory, or physical learning, or whether a deliberate combination of all three works best for you.((То, что вы будете делать, зависит от вашего предпочтения визуального, аудиального или физического обучения, или от того, работает ли для вас лучше всего осознанная комбинация всех трёх.))

Here's a simple exercise to illustrate the importance of learning to learn in your preferred style using your dominant intelligence.((Вот простое упражнение, чтобы проиллюстрировать важность обучения в вашем предпочтительном стиле с использованием вашего доминирующего интеллекта.)) Take a sheet of paper and sign your name.((Возьмите лист бумаги и подпишите своё имя.)) Then, below that on the same sheet of paper, sign your name again with your other hand.((Затем ниже на том же листе подпишите своё имя снова другой рукой.)) Stop the tape and do this now.((Остановите запись и сделайте это сейчас.))

What did you think and feel as you signed with your non-preferred hand?((Что вы думали и чувствовали, когда подписывали не предпочитаемой рукой?)) You probably found that the task was rather awkward.((Вы, вероятно, обнаружили, что задача была довольно неловкой.)) It probably took longer and required more effort and concentration.((Это, вероятно, заняло больше времени и потребовало больше усилий и концентрации.)) In addition, the result was not as good.((Кроме того, результат был не таким хорошим.)) Your signature was not as smooth or as attractive.((Ваша подпись была не такой плавной или привлекательной.))`
      },

      // ===== ГЛАВА 8 =====
      {
        title: "Discovering Your Learning Style ((Обнаружение вашего стиля обучения))",
        content: `When you learn how to learn in your preferred style, the way that best suits your individual brain, it will be like writing with your preferred hand.((Когда вы научитесь учиться в своём предпочтительном стиле — способе, который лучше всего подходит вашему индивидуальному мозгу, — это будет как писать предпочитаемой рукой.)) The results will be much better, easier, and quicker.((Результаты будут намного лучше, легче и быстрее.)) This program will show you how to discover and use your preferred way of learning.((Эта программа покажет вам, как обнаружить и использовать свой предпочтительный способ обучения.)) As a result, it promises not only to accelerate your learning, but to make it easier, more effective, and above all, more enjoyable.((В результате она обещает не только ускорить ваше обучение, но и сделать его более лёгким, эффективным и, прежде всего, более приятным.))

What you do to take in information better depends upon which of your senses help you to learn best.((То, что вы делаете для лучшего восприятия информации, зависит от того, какие из ваших чувств помогают вам учиться лучше всего.)) People are different in the way they like to use their various senses as they learn.((Люди различаются по тому, как они любят использовать свои различные чувства при обучении.)) In other words, some people prefer large amounts of visual material.((Другими словами, некоторые люди предпочитают большое количество визуального материала.)) Some people like to listen as they learn, and many need a fair amount of physical involvement to learn well.((Некоторые любят слушать, когда учатся, а многим нужно значительное физическое вовлечение, чтобы учиться хорошо.))

I know a couple, for example, who are very successful in their professions.((Я знаю одну пару, например, которая очень успешна в своей профессии.)) She learns visually by reading and writing.((Она учится визуально через чтение и письмо.)) He learns in an auditory way by listening to people talk and to audio cassettes.((Он учится аудиальным способом, слушая, как говорят люди, и аудиокассеты.)) On a regular basis, they take time to sit down together and to explain to each other what they have learned using their different modalities.((На регулярной основе они находят время, чтобы сесть вместе и объяснить друг другу, что они узнали, используя свои разные модальности.)) In this way, together, they go through an enormous amount of new information.((Таким образом, вместе они проходят через огромное количество новой информации.))`
      },

      // ===== ГЛАВА 9 =====
      {
        title: "Combining Learning Modalities ((Комбинирование модальностей обучения))",
        content: `Most people learn best with a deliberate combination of visual, auditory, and kinesthetic.((Большинство людей учатся лучше всего при осознанном сочетании визуального, аудиального и кинестетического.)) If they can see it, hear it, and do it, they learn extremely well.((Если они могут это увидеть, услышать и сделать, они учатся чрезвычайно хорошо.))

Once you have an overall idea of what it is you are learning, make some brief notes for yourself.((Как только у вас появится общее представление о том, что вы изучаете, сделайте для себя краткие заметки.)) When you write, you activate your visual, auditory, and kinesthetic senses simultaneously.((Когда вы пишете, вы активируете свои визуальные, аудиальные и кинестетические чувства одновременно.)) You see what you are writing, you sub-vocalize or say the words to yourself, and you physically move your hand in forming the words on paper.((Вы видите, что пишете, вы проговариваете или произносите слова про себя, и вы физически двигаете рукой, формируя слова на бумаге.))

Write down what you already know about the subject.((Запишите, что вы уже знаете о предмете.)) Write out the most important principles that you're familiar with.((Выпишите наиболее важные принципы, с которыми вы знакомы.)) Jot down what looks new and worth paying attention to from what you've seen in your brief overview.((Запишите то, что выглядит новым и заслуживающим внимания из того, что вы увидели в своём кратком обзоре.)) Also, jot down what you need to find out more about.((Также запишите, что вам нужно узнать подробнее.))

Why should you do this?((Почему вы должны это делать?)) Because you rarely start with zero knowledge.((Потому что вы редко начинаете с нулевым знанием.)) If you give some thought to your general knowledge and experience, it's not only a great starting point, but it builds self-confidence for additional material.((Если вы немного подумаете о своих общих знаниях и опыте, это не только отличная отправная точка, но и укрепляет уверенность в себе для дополнительного материала.))`
      },

      // ===== ГЛАВА 10 =====
      {
        title: "The Power of Questions ((Сила вопросов))",
        content: `Making a few brief notes about the subject before you begin highlights important gaps in your knowledge and gets you into an alert state of mind.((Сделав несколько кратких заметок о предмете перед началом, вы выделяете важные пробелы в своих знаниях и входите в состояние настороженности.)) Your brain likes novelty and stimulation, and it's therefore set up to look for what is new to you in the coming material.((Ваш мозг любит новизну и стимуляцию, и поэтому он настроен искать то, что ново для вас в предстоящем материале.)) Writing a few notes about what you already know helps you to start making up questions.((Запись нескольких заметок о том, что вы уже знаете, помогает вам начать формулировать вопросы.)) Forming questions and looking for the answers to your own questions as you learn is a vital way to keep yourself interested in the process.((Формулирование вопросов и поиск ответов на ваши собственные вопросы в процессе обучения — это жизненно важный способ поддерживать интерес к процессу.))

All knowledge is just the answer to a question.((Все знания — это просто ответ на вопрос.)) Knowledge in and of itself is inert and has no value.((Знание само по себе инертно и не имеет ценности.)) It is only when you ask a question that the knowledge comes to life.((Только когда вы задаёте вопрос, знание оживает.))

Remember Rudyard Kipling's little poem, I keep six honest serving men.((Помните маленькое стихотворение Редьярда Киплинга: "Я держу шесть честных слуг".)) They taught me all I knew.((Они научили меня всему, что я знаю.)) Their names are what and why and when, and how and where and who.((Их имена: что и почему и когда, и как и где и кто.))

Some good questions for you to ask in approaching any subject might be, how can I use this information to improve my work or life?((Некоторые хорошие вопросы, которые вы можете задать, подходя к любому предмету: как я могу использовать эту информацию, чтобы улучшить свою работу или жизнь?)) How can I put this into my own words?((Как я могу перефразировать это своими словами?)) Paraphrasing new material is a powerful way to learn it more rapidly.((Перефразирование нового материала — это мощный способ выучить его быстрее.)) What is the writer or speaker trying to tell me?((Что пытается сказать мне писатель или оратор?)) What is his main idea or position?((Какова его главная мысль или позиция?)) Why is this true?((Почему это правда?)) If it's not true, what parts of it are false?((Если это не правда, какие её части ложны?)) How does this new information relate to what I already know?((Как эта новая информация соотносится с тем, что я уже знаю?)) Is it consistent with or contradictory with my existing knowledge and experience?((Согласуется ли это или противоречит моим существующим знаниям и опыту?))`
      },

      // ===== ГЛАВА 11 =====
      {
        title: "Active Learning Strategies ((Активные стратегии обучения))",
        content: `Simply reading a book or listening to a talk by itself is never enough.((Просто чтение книги или прослушивание выступления само по себе никогда не достаточно.)) It's too passive.((Это слишком пассивно.)) Your mind has a tendency to wander and you stop paying attention.((У вашего ума есть тенденция отвлекаться, и вы перестаёте обращать внимание.)) You need to do something extra in order to remember other people's words and to make them really mean something personal to you.((Вам нужно сделать что-то дополнительное, чтобы запомнить чужие слова и сделать их действительно лично значимыми для вас.)) You should always be doing something extra while you are listening, reading, or watching to make sure that more of your learning modalities are being activated and that you are internalizing more of the information.((Вы всегда должны делать что-то дополнительное, пока слушаете, читаете или смотрите, чтобы быть уверенным, что активируется больше ваших модальностей обучения и вы усваиваете больше информации.))

So, if you're a visual learner, stop and draw a diagram, a chart, or a picture of what you're learning.((Итак, если вы визуальный ученик, остановитесь и нарисуйте диаграмму, схему или картинку того, что вы изучаете.)) If you're reading, underline or highlight the new points.((Если вы читаете, подчеркните или выделите новые пункты.)) As a visual learner, you should stop occasionally and take the time to create a mental picture of what you're learning.((Как визуальный ученик, вы должны периодически останавливаться и находить время, чтобы создать мысленный образ того, что вы изучаете.)) Visualize the subject to yourself so that you can see it in your mind's eye.((Визуализируйте предмет для себя, чтобы вы могли увидеть его мысленным взором.))

If you're an auditory learner, you can increase the speed at which you learn by reading important sections or ideas out loud.((Если вы аудиальный ученик, вы можете увеличить скорость обучения, читая важные разделы или идеи вслух.)) Anything that you read out loud has almost double the impact on your brain as something that you simply read to yourself, because now you have not only seen it, but you have heard it as well.((Всё, что вы читаете вслух, оказывает почти вдвое большее влияние на ваш мозг, чем то, что вы просто читаете про себя, потому что теперь вы это не только увидели, но и услышали.)) As an auditory learner, you can increase the speed at which you learn by explaining what you have just learned to someone else.((Как аудиальный ученик, вы можете увеличить скорость обучения, объясняя то, что вы только что выучили, кому-то другому.))`
      },

      // ===== ГЛАВА 12 =====
      {
        title: "Physical Learning and Breaking Down Material ((Физическое обучение и разбивка материала))",
        content: `If you're a physical learner, make notes on index cards and then arrange the cards in a sequence that make sense to you.((Если вы физический ученик, делайте заметки на карточках, а затем расположите карточки в последовательности, которая имеет смысл для вас.)) You are then using your hands to rearrange your thoughts.((Затем вы используете свои руки, чтобы перестроить свои мысли.)) Also as a physical learner, you should feel free to move around as you learn.((Также как физический ученик, вы должны чувствовать свободу двигаться во время обучения.)) If you try out all these techniques, you will begin to find the ones that really help.((Если вы попробуете все эти техники, вы начнёте находить те, которые действительно помогают.)) Your main job is to experiment and find out the ways that you are most comfortable using to increase the speed and enjoyment of the learning process.((Ваша главная задача — экспериментировать и находить способы, которые вам наиболее комфортны для увеличения скорости и удовольствия от процесса обучения.))

The next part of getting the information to suit yourself is to break it down into small steps.((Следующая часть адаптации информации под себя — разбить её на небольшие шаги.)) Tackling a new subject can sometimes be overwhelming.((Освоение нового предмета иногда может быть ошеломляющим.)) Many learners fail, not because they lack the ability to learn, but because they become discouraged with the size of the apparent difficulty of what they're attempting.((Многие ученики терпят неудачу не потому, что им не хватает способности учиться, а потому что они падают духом перед очевидной сложностью и объёмом того, что они пытаются освоить.)) You deal with this by deliberately breaking down what you're trying to learn into small, easily mastered bits.((Вы справляетесь с этим, сознательно разбивая то, что пытаетесь выучить, на небольшие, легко усваиваемые части.)) By approaching your learning one step at a time, and by experiencing a number of small successes, your motivation and confidence increases and drives you forward.((Подходя к обучению шаг за шагом и переживая множество маленьких успехов, ваша мотивация и уверенность растут и двигают вас вперёд.))`
      },

      // ===== ГЛАВА 13 =====
      {
        title: "One Step at a Time Strategy ((Стратегия шаг за шагом))",
        content: `For example, you might start on something as simple as reading the chapter headings of a textbook you have to read.((Например, вы можете начать с чего-то такого простого, как чтение заголовков глав учебника, который вам нужно прочитать.)) Or, you might start on a single section that really interests you and master that.((Или вы можете начать с одного раздела, который вас действительно интересует, и освоить его.)) Or you could proceed one page at a time.((Или вы можете продвигаться по одной странице за раз.)) Stop at the end of each page to put a check mark to show that you really understand what you've read.((Останавливайтесь в конце каждой страницы, чтобы поставить галочку, показывающую, что вы действительно поняли прочитанное.))

A good example of this strategy of taking one small step at a time is learning the vocabulary for a foreign language.((Хороший пример этой стратегии — делать по одному маленькому шагу за раз — это изучение лексики иностранного языка.)) Anyone can learn ten new words a day of a new language.((Любой может выучить десять новых слов в день на новом языке.)) Yet, if you did this over the course of a year, you would have learned more than 3,000 words, which is the basis of an entire language.((Однако, если бы вы делали это в течение года, вы бы выучили более 3000 слов, что является основой целого языка.)) This was the learning plan that I stumbled into and taught myself many years ago.((Это был план обучения, на который я наткнулся и которому научил себя много лет назад.))

Many of us would like to be more educated and more refined.((Многие из нас хотели бы быть более образованными и более утончёнными.)) Perhaps we didn't get university educations, or perhaps we didn't study as hard as we could have.((Возможно, мы не получили университетского образования, или, возможно, мы не учились так усердно, как могли бы.)) Well, using this one-step-at-a-time approach, you can become one of the best educated people in our society in three years.((Что ж, используя этот подход — шаг за шагом, — вы можете стать одним из самых образованных людей в нашем обществе за три года.)) The method is simple.((Метод прост.)) Each evening, in the final hour before you go to bed, turn off the television, and instead read one essay, one poem, and one short story.((Каждый вечер, в последний час перед сном, выключите телевизор и вместо этого прочитайте одно эссе, одно стихотворение и один рассказ.)) Read them slowly and carefully, underlining key ideas, and make notes in the margin.((Читайте их медленно и внимательно, подчёркивая ключевые идеи, и делайте заметки на полях.)) Then take a few minutes afterwards to think about the important points in what you have read.((Затем уделите несколько минут, чтобы подумать о важных моментах в прочитанном.)) Over the course of three years, you will have read more than 1,000 essays, poems, and short stories.((За три года вы прочитаете более 1000 эссе, стихотворений и рассказов.)) You will have accomplished the equivalent of a graduate of literature from one of the finest universities in the country.((Вы достигнете уровня выпускника литературного факультета одного из лучших университетов страны.))`
      },

      // ===== ГЛАВА 14 =====
      {
        title: "Stage Three: Explore the Subject ((Стадия третья: Исследование предмета))",
        content: `The third stage of effective learning is to explore the subject.((Третья стадия эффективного обучения — исследовать предмет.)) You need to explore what you are learning.((Вам нужно исследовать то, что вы изучаете.)) You need to play with it.((Вам нужно играть с этим.)) Like a seashell on the beach, you need to pick it up and turn it over and look at it and in it to fully comprehend it.((Как морская ракушка на пляже, вы должны поднять её, перевернуть, посмотреть на неё и внутрь неё, чтобы полностью понять её.)) There's a difference between knowing about something and truly understanding it.((Есть разница между знанием о чём-то и истинным пониманием этого.)) When you thoroughly explore a subject, you turn surface knowledge into deep understanding.((Когда вы тщательно исследуете предмет, вы превращаете поверхностное знание в глубокое понимание.))

How you achieve this deeper understanding depends on other important learning preferences, preferences that depend on the unique way that you use your range of intelligences.((То, как вы достигаете этого более глубокого понимания, зависит от других важных предпочтений в обучении — предпочтений, которые зависят от уникального способа, которым вы используете свой спектр интеллектов.)) Unfortunately, we've all had the experience of something going in one ear and out the other.((К сожалению, у всех у нас был опыт, когда что-то влетает в одно ухо и вылетает в другое.)) That's because getting the basic facts is only the starting point of learning.((Это потому, что получение основных фактов — это только отправная точка обучения.)) You can compare learning with a plant.((Вы можете сравнить обучение с растением.)) When you first go over the subject, your knowledge is like a seedling, clinging precariously to the surface of the ground.((Когда вы только проходите предмет, ваше знание похоже на саженец, который неустойчиво держится на поверхности земли.)) Unless that seedling becomes a fully flowering plant with strong, deep roots, it's all too easy for it to wither away.((Если этот саженец не станет полностью цветущим растением с сильными, глубокими корнями, он слишком легко может засохнуть.)) So to convert surface knowledge to deep learning, you have to do something to make it take root.((Итак, чтобы превратить поверхностное знание в глубокое обучение, вы должны сделать что-то, чтобы оно пустило корни.))`
      },

      // ===== ГЛАВА 15 =====
      {
        title: "Seven Ways to Explore a Subject ((Семь способов исследовать предмет))",
        content: `Once you've got the basic facts, you have to stop and explore the subject.((Как только вы получили основные факты, вы должны остановиться и исследовать предмет.)) You have to play with the new information.((Вы должны играть с новой информацией.)) This is where you can begin to use the full range of your seven different intelligences.((Здесь вы можете начать использовать весь спектр ваших семи различных интеллектов.)) When the way in which your brain naturally likes to learn matches the way which you feed it new information, you will achieve fast, easy, stress-free learning.((Когда способ, которым ваш мозг естественно любит учиться, совпадает со способом, которым вы подаёте ему новую информацию, вы достигнете быстрого, лёгкого, свободного от стресса обучения.))

Here, then, are seven ways for you to explore a new subject in depth.((Итак, вот семь способов для вас глубже исследовать новый предмет.))

First, put it into your own words.((Первое: перефразируйте своими словами.)) Other people's words are never as memorable as your own, and it is only when you can express an idea fluently in your own words that you know that you've really understood it.((Чужие слова никогда не так запоминаются, как свои собственные, и только когда вы можете бегло выразить идею своими словами, вы знаете, что действительно поняли её.))

Two, create a learning map about it.((Второе: создайте карту обучения об этом.)) This is a highly effective, memorable, and concise form of notes.((Это очень эффективная, запоминающаяся и лаконичная форма заметок.)) We'll go into the steps in the creation of learning maps in greater depth later.((Мы подробнее рассмотрим шаги по созданию карт обучения позже.))

Third, discuss the new subject with someone else.((Третье: обсудите новый предмет с кем-то ещё.)) When you have to explain or defend a new subject to someone else, it clears your mind wondrously.((Когда вам приходится объяснять или защищать новый предмет перед кем-то ещё, это чудесным образом проясняет ваш ум.)) And besides, learning with others is usually more enjoyable.((И кроме того, учиться с другими обычно приятнее.)) Their questions and insights on the subject help you to think better about what it is you are learning.((Их вопросы и идеи по предмету помогают вам лучше думать о том, что вы изучаете.))`
      },

      // ===== ГЛАВА 16 =====
      {
        title: "More Ways to Explore a Subject ((Ещё способы исследовать предмет))",
        content: `Fourth, to explore the subject more fully, list out the main points in a logical order of importance.((Четвёртое: чтобы более полно исследовать предмет, выпишите основные пункты в логическом порядке важности.)) When you have to decide the most important points about a subject and how they relate to each other, it forces you to think more deeply about it.((Когда вам нужно определить самые важные пункты о предмете и то, как они соотносятся друг с другом, это заставляет вас думать о нём более глубоко.))

Fifth, explore the subject in a way that is physical.((Пятое: исследуйте предмет физическим способом.)) Sometimes you can make a simple model to understand a subject better or even act it out.((Иногда вы можете сделать простую модель, чтобы лучше понять предмет, или даже разыграть его по ролям.)) For other subjects, it may be more appropriate to write brief notes on cards and then put them into a sequence that feels right.((Для других предметов может быть более уместным написать краткие заметки на карточках, а затем расположить их в последовательности, которая кажется правильной.)) It's a way to sort out your thoughts physically.((Это способ физически упорядочить свои мысли.)) You could even make a card for each of these tools or steps of the learning process.((Вы даже можете сделать карточку для каждого из этих инструментов или шагов процесса обучения.))

Sixth, decide how the subject fits in to what you already know.((Шестое: определите, как предмет вписывается в то, что вы уже знаете.)) By relating and comparing what is new to things you already know, you build on existing knowledge.((Соотнося и сравнивая новое с тем, что вы уже знаете, вы надстраиваете существующие знания.)) It helps you to make sense of the subject.((Это помогает вам осмыслить предмет.))

And seven, write a song, jingle, or rap to summarize what you are learning.((И седьмое: напишите песню, джингл или рэп, чтобы обобщить то, что вы изучаете.)) You already know the words to dozens of songs without consciously trying to learn them.((Вы уже знаете слова дюжин песен, не прилагая сознательных усилий к их заучиванию.)) You may take the key points of a subject and create a rhyme or song that summarizes them so that you can remember them easily in the future.((Вы можете взять ключевые пункты предмета и создать рифму или песню, которая обобщает их, чтобы вы могли легко запомнить их в будущем.)) These are all different ways for you to play with the material and learn it faster.((Это всё разные способы для вас играть с материалом и учить его быстрее.))`
      },

      // ===== ГЛАВА 17 =====
      {
        title: "Stage Four: Memorize the Key Facts ((Стадия четвёртая: Запоминание ключевых фактов))",
        content: `The fourth stage of learning is for you to memorize the key facts.((Четвёртая стадия обучения — запомнить ключевые факты.)) If you have conscientiously practiced the first three stages, you can be sure that you have begun learning very efficiently already.((Если вы добросовестно практиковали первые три стадии, вы можете быть уверены, что уже начали учиться очень эффективно.)) It always helps, however, to lock it all down by making an attempt to memorize the key points.((Тем не менее, всегда помогает закрепить всё это, попытавшись запомнить ключевые пункты.)) Later, when you recall these key points, they will trigger your memory for the whole subject.((Позже, когда вы вспомните эти ключевые пункты, они запустят вашу память на весь предмет.)) These key points can be in the form, again, of a learning map, or a list, or on flashcards, or in some other way.((Эти ключевые пункты могут быть снова в виде карты обучения, списка, флеш-карточек или каким-либо другим способом.))

Research and follow-up testing indicates that, on average, you remember perhaps 20% of what you read.((Исследования и последующие тесты показывают, что в среднем вы запоминаете, возможно, 20% прочитанного.)) You remember 30% of what you hear.((Вы запоминаете 30% услышанного.)) You remember 40% of what you see.((Вы запоминаете 40% увиденного.)) You remember 50% of what you say.((Вы запоминаете 50% сказанного.)) You remember 60% of what you do.((Вы запоминаете 60% сделанного.)) And you remember 90% of what you see, hear, say, and do.((И вы запоминаете 90% того, что вы видите, слышите, говорите и делаете.))

To really memorize your notes, here's an idea.((Чтобы действительно запомнить ваши заметки, вот идея.)) Read them over and then look away and recreate the notes again from memory.((Прочитайте их, затем отведите взгляд и воссоздайте заметки снова по памяти.)) Initially, this is quite difficult, but it becomes easier with practice.((Сначала это довольно сложно, но становится легче с практикой.)) When you compare the original notes with the ones you've just made, you will soon see any gaps in your knowledge.((Когда вы сравните оригинальные заметки с теми, которые вы только что сделали, вы скоро увидите любые пробелы в ваших знаниях.)) Do this once or twice more and you can be certain that it will all be stored away permanently in your memory.((Сделайте это ещё один или два раза, и вы можете быть уверены, что всё это навсегда сохранится в вашей памяти.))`
      },

      // ===== ГЛАВА 18 =====
      {
        title: "The Power of Review and Taking Breaks ((Сила повторения и перерывов))",
        content: `Reviewing your notes is an extremely powerful way to learn effectively.((Повторение ваших заметок — чрезвычайно мощный способ эффективного обучения.)) It's been proven that when you look over your notes for just a few moments after one hour, after one day, after one week, and after one month, your likelihood of remembering the subject is increased 400%.((Доказано, что когда вы просматриваете свои заметки всего несколько мгновений через час, через день, через неделю и через месяц, ваша вероятность запомнить предмет увеличивается на 400%.))

An important part of accelerated learning is for you to take regular breaks.((Важная часть ускоренного обучения — делать регулярные перерывы.)) Most people's attention span is quite short.((У большинства людей концентрация внимания довольно короткая.)) After about 30 minutes, your attention begins to flag.((Примерно через 30 минут ваше внимание начинает ослабевать.)) Don't resent it, though.((Не обижайтесь на это, однако.)) Make a virtue of it.((Сделайте из этого добродетель.)) Research shows that we remember more of what occurs at the beginning and end of a learning session than at any other time.((Исследования показывают, что мы запоминаем больше из того, что происходит в начале и в конце учебной сессии, чем в любое другое время.)) One long learning session obviously has only one beginning and one end.((Одна длинная учебная сессия, очевидно, имеет только одно начало и один конец.)) But if you divide the session up into, say, four separate smaller sessions of half an hour each, you have eight beginnings and eight endings.((Но если вы разделите сессию на, скажем, четыре отдельные меньшие сессии по полчаса каждая, у вас будет восемь начал и восемь концов.)) So your overall concentration and learning is increased.((Таким образом, ваша общая концентрация и обучение увеличиваются.)) If you start each new half-hour session with a brief review of what you've just learned, you will begin to really maximize your learning.((Если вы начнёте каждую новую получасовую сессию с краткого повторения того, что вы только что выучили, вы начнёте действительно максимизировать своё обучение.))`
      },

      // ===== ГЛАВА 19 =====
      {
        title: "Stage Five: Show You Know ((Стадия пятая: Покажите, что вы знаете))",
        content: `The fifth stage of effective learning is to show you know what you have learned.((Пятая стадия эффективного обучения — показать, что вы знаете то, что выучили.)) You need to demonstrate to yourself and to others that you've actually got the critical parts of the information.((Вам нужно продемонстрировать себе и другим, что вы действительно усвоили критические части информации.)) Unless you test your understanding of what you've learned, you can't be sure that you've really understood it.((Если вы не проверите своё понимание того, что выучили, вы не можете быть уверены, что действительно поняли это.)) There's little point in learning something unless you can use that knowledge or skill and understand what you have learned.((Мало смысла учить что-то, если вы не можете использовать это знание или навык и понимать то, что выучили.)) So, as you near the end of your learning task, you should first test yourself to check if you have really understood it.((Итак, приближаясь к концу вашей учебной задачи, вы должны сначала проверить себя, чтобы убедиться, что действительно поняли её.))

See if you can remember the key points on your flashcards, your notes, or your learning map and what they mean.((Посмотрите, можете ли вы вспомнить ключевые пункты на ваших флеш-карточках, заметках или карте обучения и что они означают.)) Or, see how well you can explain the subject to someone else.((Или посмотрите, как хорошо вы можете объяснить предмет кому-то ещё.)) Paraphrase what you've learned in your own words, as if you were already teaching it to someone else who was very interested in knowing about it.((Перефразируйте то, что вы выучили, своими словами, как если бы вы уже преподавали это кому-то, кто очень заинтересован в этом.))

Second, practice what you've learned in a real-life situation.((Второе: практикуйте то, что вы выучили, в реальной жизненной ситуации.)) Actually, try out your new knowledge.((Фактически, попробуйте применить ваши новые знания.)) Go over the sequence several times in your head using mental rehearsal.((Прокрутите последовательность несколько раз в голове, используя мысленную репетицию.)) Remember, the sooner you actually practice new knowledge, the more likely it is that you will retain the information permanently.((Помните: чем скорее вы начнёте применять новые знания на практике, тем вероятнее, что вы сохраните информацию навсегда.))`
      },

      // ===== ГЛАВА 20 =====
      {
        title: "Stage Six: Reflect on How You Learn ((Стадия шестая: Рефлексия о том, как вы учитесь))",
        content: `The sixth and final stage of effective learning is reflecting on how you actually learn.((Шестая и последняя стадия эффективного обучения — рефлексия о том, как вы на самом деле учитесь.)) You need to think about how well the learning went.((Вам нужно подумать о том, насколько хорошо прошло обучение.)) The aim of this is to improve not just what you know, but how you learn.((Цель этого — улучшить не только то, что вы знаете, но и то, как вы учитесь.)) That way you become a better and better learner.((Таким образом, вы становитесь всё лучшим и лучшим учеником.)) It's been said that feedback is the breakfast of champions.((Говорят, что обратная связь — это завтрак чемпионов.)) When you structure your learning experiences and then give yourself organized feedback, you become better and better at learning subsequent materials.((Когда вы структурируете свой учебный опыт, а затем даёте себе организованную обратную связь, вы становитесь всё лучше и лучше в изучении последующих материалов.))

One of the highest skills you possess is the ability to stop and think about how things have gone, to give yourself feedback, and to work out how to improve them in the future.((Один из ваших высших навыков — это способность остановиться и подумать о том, как всё прошло, дать себе обратную связь и выработать способы улучшения в будущем.)) In this way, stumbling blocks can be converted to stepping stones to success.((Таким образом, препятствия могут быть превращены в ступеньки к успеху.)) You come to see errors as helpful pointers to future progress.((Вы начинаете видеть ошибки как полезные указатели к будущему прогрессу.))

The final stage in your learning plan, therefore, is to stop every now and then and ask two simple questions.((Таким образом, последняя стадия в вашем плане обучения — останавливаться время от времени и задавать два простых вопроса.)) First, how is the learning going?((Первый: как проходит обучение?)) And second, how could it have gone better?((И второй: как оно могло бы пройти лучше?)) These questions force you to think continually of the strong points of what you are doing and how you can improve them during future learning experiences.((Эти вопросы заставляют вас постоянно думать о сильных сторонах того, что вы делаете, и о том, как вы можете улучшить их в будущем учебном опыте.)) This helps you to drop ideas that don't work and to try new ones.((Это помогает вам отбросить идеи, которые не работают, и пробовать новые.))`
      },

      // ===== ГЛАВА 21 =====
      {
        title: "Personalizing Your Learning System ((Персонализация вашей системы обучения))",
        content: `Asking these questions helps you to personalize the way you use these learning steps in order to suit your own individual learning style.((Задавание этих вопросов помогает вам персонализировать способ использования этих учебных шагов, чтобы они соответствовали вашему индивидуальному стилю обучения.)) Eventually, learning becomes a way of taking in information that is ideal for your own brain.((В конечном итоге обучение становится способом восприятия информации, который идеален для вашего собственного мозга.)) Think of your true potential like a combination lock.((Представьте ваш истинный потенциал как кодовый замок.)) It's the unique combination of how you'd like to use your senses and seven intelligences that accounts for your own natural and individual approach to learning.((Это уникальная комбинация того, как вы хотите использовать свои чувства и семь интеллектов, которая определяет ваш собственный естественный и индивидуальный подход к обучению.)) When you understand how your brain works and when you develop a customized way of learning that matches your unique brain, the combination lock to your learning potential springs open.((Когда вы понимаете, как работает ваш мозг, и когда вы разрабатываете персонализированный способ обучения, соответствующий вашему уникальному мозгу, кодовый замок к вашему учебному потенциалу открывается.))

Let me repeat the six stages of learning.((Позвольте мне повторить шесть стадий обучения.))

First, get yourself into the right state of mind.((Первая: войдите в правильное состояние ума.)) You will learn a whole series of different ways to prepare yourself for maximum absorption of new information in the coming session.((Вы изучите целый ряд различных способов подготовки к максимальному усвоению новой информации в предстоящей сессии.))

Second, take in the new information in a variety of ways that are consistent with how you prefer to learn.((Вторая: воспринимайте новую информацию различными способами, согласующимися с вашими предпочтениями в обучении.))

Third, explore the information from a variety of different angles using your different intelligences until you make it your own.((Третья: исследуйте информацию с разных точек зрения, используя ваши различные интеллекты, пока вы не сделаете её своей.))

Fourth, memorize the information using the memory techniques that you will learn on subsequent tapes.((Четвёртая: запомните информацию, используя техники запоминания, которые вы выучите на следующих записях.))

Fifth, show you know and demonstrate your new knowledge in a variety of ways to make sure that you really have it.((Пятая: покажите, что вы знаете, и продемонстрируйте ваши новые знания различными способами, чтобы убедиться, что вы действительно ими обладаете.))

And sixth, review and reflect on the process of learning, looking for ways for you to do it better and more efficiently next time.((И шестая: обзорывайте и рефлексируйте над процессом обучения, ища способы сделать это лучше и эффективнее в следующий раз.))`
      },

      // ===== ГЛАВА 22 =====
      {
        title: "The Story of an Elephant ((История о слоне))",
        content: `Let me finish this session with a brief story.((Позвольте мне закончить эту сессию краткой историей.)) This is also true.((Это тоже правда.)) I saw it in my travels in India many years ago.((Я видел это во время своих путешествий по Индии много лет назад.))

When elephant <b><em>trainers</b> /\u00A0трЭй\u00A0нэз\u00A0/</em> in India catch a baby elephant, they tie one of its legs to a post with a rope.((Когда дрессировщики слонов в Индии ловят слонёнка, они привязывают одну из его ног к столбу верёвкой.)) The baby elephant <b><em>struggles</b> /\u00A0стрА\u00A0глз\u00A0/</em> and <em>struggles</em>, but it can't get free.((Слонёнок борется и борется, но не может освободиться.)) For days, the baby elephant <b><em>pulls</em></b> and <b><em>strains</b> /\u00A0стрЭйнз\u00A0/</em> at the rope.((В течение нескольких дней слонёнок тянет и напрягает верёвку.)) <b><em>Gradually</b> /\u00A0грА\u00A0джу\u00A0э\u00A0ли\u00A0/</em>, however, it learns that struggle is <b><em>useless</b> /\u00A0йЮс\u00A0лэс\u00A0/</em>, and <b><em>eventually</b> /\u00A0и\u00A0вЭн\u00A0чу\u00A0э\u00A0ли\u00A0/</em> it gives up.((Однако постепенно он понимает, что борьба бесполезна, и в конце концов сдаётся.))

When the elephant grows up, the <em>trainer</em> keeps it tied to the same rope in the same way.((Когда слон вырастает, дрессировщик продолжает привязывать его той же верёвкой тем же способом.)) And even though it could now easily break the rope and get away, it stands <b><em>passively</b> /\u00A0пА\u00A0сив\u00A0ли\u00A0/</em> and waits for the trainer to come and get it.((И хотя теперь он мог бы легко порвать верёвку и убежать, он стоит пассивно и ждёт, когда дрессировщик придёт и заберёт его.)) It has developed what is called <b><em>learned helplessness</b> /\u00A0лё\u00A0нд хЭлп\u00A0лэс\u00A0нэс\u00A0/</em>.((У него развилось то, что называется выученной беспомощностью.)) It has learned that the struggle is useless.((Он узнал, что борьба бесполезна.)) As the result of repeated <b><em>failure</b> /\u00A0фЭй\u00A0ль\u00A0э\u00A0/</em> experiences early in life, the elephant has learned a <b><em>self-imposed limitation</b> /\u00A0сэлф\u00A0им\u00A0пО\u00A0зд л\u00A0им\u00A0и\u00A0тЭй\u00A0шн\u00A0/</em>.((В результате повторных неудач в раннем возрасте слон усвоил самоналоженное ограничение.))

Now, there's not one of us who is totally free from the <b><em>trap</b> /\u00A0трЭп\u00A0/</em> of <em>learned helplessness</em>.((Сейчас нет ни одного из нас, кто был бы полностью свободен от ловушки выученной беспомощности.)) We let our past experiences <b><em>limit</b> /\u00A0лИ\u00A0мит\u00A0/</em> our future.((Мы позволяем нашему прошлому опыту ограничивать наше будущее.)) Yet the truth is that there are no real <b><em>limits</b> /\u00A0лИ\u00A0митс\u00A0/</em> on what you can learn when you have a <b><em>systematic</b> /\u00A0сис\u00A0тэ\u00A0мА\u00A0тик\u00A0/</em> plan of action and you understand how you learn best.((Но правда в том, что нет реальных ограничений на то, что вы можете выучить, когда у вас есть систематический план действий и вы понимаете, как вы учитесь лучше всего.))

In the coming sessions, you will discover your most <b><em>efficient</b> /\u00A0и\u00A0фИ\u00A0шнт\u00A0/</em> learning style and develop a proven plan of action to <b><em>tackle</b> /\u00A0тА\u00A0кл\u00A0/</em> any learning task, however <b><em>complex</b> /\u00A0кОм\u00A0плэкс\u00A0/</em> it may seem at first.((В следующих сессиях вы откроете для себя свой самый эффективный стиль обучения и разработаете проверенный план действий для решения любой учебной задачи, какой бы сложной она ни казалась на первый взгляд.)) And the more you learn, the more you'll be able to learn.((И чем больше вы учитесь, тем больше вы сможете учиться.)) Soon you'll be performing at levels of <b><em>accomplishment</b> /\u00A0э\u00A0кОм\u00A0пл\u00A0иш\u00A0мэнт\u00A0/</em> that you never imagined possible.((Скоро вы будете работать на уровнях достижений, которые вы никогда не считали возможными.))`
      }
    ]
  },
  jokes: {
    mainTitleOfTheText: "Jokes [\u00A0джОУкс\u00A0] in Инглиш",
    author: "Нажимай на предложения, чтобы увидеть перевод если затупил и не понимаешь ;-)",
    description: "Here are some funny jokes in English for Russian learners. Read, laugh, and learn! / Здесь собраны смешные шутки на английском для русских изучающих. Читай, смейся и учись!",
    chapters: [

      // ===== НА СОБЕСЕДОВАНИИ =====
      {
        title: "At a job Interview / На собеседовании",
        content: `<i>/ 'ин тэ вью ер аскс /</i> ((тот, кто проводит собеседование задает вопрос))

Interviewer asks: ((тот, кто проводит собеседование спрашивает))

"What is your greatest weakness?"
<i>/\u00A0уик\u00A0нэс\u00A0/</i> ((Интервьюер спрашивает: "Какой ваш главный недостаток?"))

The candidate answers: "Honesty." <i>/\u00A0о\u00A0нэс\u00A0ти\u00A0/</i>((Кандидат отвечает: "Честность."))

Interviewer says: "I don't think honesty is a weakness." ((Интервьюер говорит: "Я не думаю, что честность - это недостаток."))

The candidate says: "I don't give a f#@k what you think." ((Кандидат говорит: "Мне плевать, что вы думаете."))`,
        picture: new URL("../assets/images/honestyTPNG.png", import.meta.url).href,

      },

      // ===== ШУТКА ПРО БАНК =====
      {
        title: "Bank customer / Клиент банка",
        content: `Today was my first day of work at the bank. ((Сегодня был мой первый рабочий день в банке))

        And an old lady asked me to check her balance... ((Одна пожилая женщина попросила меня проверить её баланс...))

        So I pushed her! ((Так что я её толкнул.))

        She fell on the floor, ((Она упала на пол))

        She had ZERO balance! ((У нее баланс на нуле))

        I don't understand why everybody was shouting at me... ((Не понимаю почему на меня все орали!))`



      },
      // ===== ШУТКА ПРО ЯЙЦО =====
      {
        title: "A Day Off / Выходной",
        content: `Why did the chicken egg not go to the work yesterday? ((Почему куринное яйцо не вышло на работу вчера?))

Because it was FRY day. ((Потому что была Пятница - FRIDAY - созвучно с день жарки яиц))`
      },

      // ===== ШУТКА ПРО БОГА В ВАННОЙ =====
      {
        title: "[ уЭэ даз гАд лив ] - Где живет Бог?",
        picture: new URL("../assets/images/godTPNG.png", import.meta.url).href,
        content: `A teacher of young children asks his class: "Where does God live?" ((Учитель спрашивает детей: "Где живет Бог?"))

One little boy answers: "I think God lives in our bathroom!" ((Маленький мальчик отвечает: "Я думаю, он живет в нашей ванной!"))

Teacher is surprised: "Why do you say so?" ((Учитель удивлен: "Почему ты так говоришь?"))

The boy says: "Because every morning my dad knocks on the door and shouts: 'God, are you still in there?!'" ((Мальчик говорит: "Потому что каждое утро мой папа колотит в дверь и кричит: 'Господи, ты ещё здесь?!'"))`
      },

      // ===== ШУТКА ПРО ИЗУЧЕНИЕ ЯЗЫКОВ =====
      {
        title: "How vincent was learning languages",
        content: `I started to learn English by telling jokes to people in my awful\u00A0/\u00A0оу\u00A0фул\u00A0/\u00A0English. ((Я начал учить английский, рассказывая анекдоты людям на моем ужасном английском.))

Now I speak English very well, and I understand why people didn't smile at my jokes... I made so many mistakes... for example: i helped grandmother - i TRANSLATED her across road. ((Теперь я хорошо говорю на английском и понимаю почему люди не смеялись над моими шутками, ведь я говорил дичь вроде: я ПЕРЕВЁЛ бабушку через дорогу.))`
      },

      // ===== ШУТКА ПРО КОШКУ И СОБАКУ =====
      {
        title: "Tell the difference / дИ фе ренс /",
        content: `Can you tell the difference <b>between dogs and cats</b>? ((Можете сказать разницу между собаками и кошками?))

A dog says: "A man feeds me, loves me, <b>looks after me</b>... He must be a GOD!" ((Собака думает: "Человек кормит меня, любит меня, заботится обо мне... Должно быть, он БОГ!"))

A cat says: "A man feeds me, loves me, <b>looks after me</b>... I must be a GOD!" ((Кошка думает: "Человек кормит меня, любит меня, заботится обо мне... Должно быть, я БОГ!"))`
      },

// ===== ШУТКА ПРО СОБАКУ =====
      {
        title: "Lost Dog / Потерянная собака",
        content: `A man lost his dog. ((Мужчина потерял свою собаку.)) And he tells his friend: "I've lost my dog!!!" /\u00A0АЙВ\u00A0лост\u00A0май\u00A0дог\u00A0/ ((Он говорит его другу: "Я потерял свою собаку!!!"))

His friend says:

"You should make a post in <b>social media</b>, and <b>ads /эдс/</b> in the newspaper." ((Его друг говорит: "Тебе следует разместит пост в соц сетях и объявления в газете."))

The man says:

"That's a stupid idea! <b>Cuz\u00A0/\u00A0коз\u00A0/ </b> My dog can't read!" ((Мужчина отвечает: "Это наитупейшая идея! Потому что моя собака не умеет читать!"))`
      },
      // ===== ПРО СТАРИКА И ВРАЧА =====
      {
        title: "80-ty and 18-teen /\u00A0эй\u00A0ти\u00A0ЭНД\u00A0эйти-и-и-н /",
        content: `An 80-year-old man comes to his doctor. ((Восьмидесятилетний мужчина приходит к своему врачу.))

The old man says: "I'm getting married next week, Doc." ((Мужчина говорит: "Я собираюсь жениться на следующей неделе, доктор."))

The doctor says: "That's great! How old is your bride? / брайд /" ((Врач говорит: "Очень хорошо! Сколько лет вашей невесте?"))

The man answers: "Eighteen." ((Мужчина отвечает: "Восемнадцать."))

The doctor is shocked: "Oh My God! I must warn you: any sexual activity could be fatal!" ((Врач в шоке: "Господи! Я должен предупредить вас, любая активность в постели может стать смертельной!"))

The old man calmly says: "Well... if she dies, she dies..." ((Старик спокойно говорит: "Ну что же... если она умрет, значит, она умрет..."))`
      },





      // ===== ПРО ВРАЧА И ПАЦИЕНТА =====
      {
        title: "/ синс / Since I was a puppy",
        content: `A man visits his doctor. ((Мужчина приходит к врачу.))

The doctor asks: "What seems to be the problem?" ((Врач спрашивает: "На что жалуетесь?"))

The man says: "I think I'm a dog!" ((Мужчина говорит: "Я думаю, я собака!"))

The doctor is confused: "A dog? How long have you felt this way?" ((Врач в замешательстве: "Собака? И как долго вы так себя чувствуете?"))

The man answers: "Ever since I was a puppy!" ((Мужчина отвечает: "Прямо с самого детства, когда я был щенком!"))`
      },
      // ===== ШУТКА ПРО ВЕТРЯКИ =====
      {
        title: "Windmill / ветряная мельница",
        content: `Two windmills were standing on a hill. ((Две ветряные мельницы стояли на холме.))

One asks the other: "Do you have a favorite music genre?" ((Одна спрашивает другую: "У тебя есть любимый жанр музыки?"))

The other replies: "Well... all my life I have been a heavy metal fan." ((Другая отвечает: "Ну... всю свою жизнь я была фанаткой хэви-метала. - игра слов FAN вентилятор, пропеллер"))`
      },

      // ===== ШУТКА ПРО СТАРИКА И КОЛОДЕЦ =====
      {
        title: "A wish well / Колодец с желаниями",
        content: `Why did the old man fall down the well? ((Почему старик упал в колодец?))

He couldn't see that well. ((Он не очень хорошо видел. - Игра слов: "well" - это и "колодец", и "хорошо"))
`
      },


      // ===== ШУТКА ПРО ШТУРМОВИКОВ =====
      {
        title: "Storm Troopers / Штурмовики из Звездных войн",
        content: `How many storm troopers does it take to change a lightbulb? ((Сколько штурмовиков нужно, чтобы заменить лампочку?))

None, because they are all on the dark side. ((Ни одного, потому что они служат на темной стороне. Отсылка к легендарному фильму))`
      },

      // ===== ШУТКА ПРО ХОЛОДНЫЙ ДОМ =====
      {
        title: "Cold House / Холодный дом",
        content: `If your house is cold, just stand in the corner. ((Если в твоем доме холодно, просто встань в углу.))

It's always 90 degrees there. ((Там всегда 90 градусов.))`
      },



      // ===== ШУТКА ПРО APPLE STORE =====
      {
        title: "Apple Store / Магазин Apple",
        content: `What must you never do in Apple store? ((Что нельзя делать в магазине Apple?))

You mustn't fart, because they don't have windows. ((Нельзя пукать, потому что у них нет окон. - Игра слов: "Windows" - это и "окна", и операционная система Windows - конкурент Apple))`
      },
    ]
  },
  readAndDraw: {
    mainTitleOfTheText: "Read and draw",
    author: "Нажимай на предложения, чтобы увидеть перевод",
    description: "This is a story about 7 people in one family. Read and draw a family tree in your notebook! / Это история о 7 людях в одной семье. Читай и рисуй семейное дерево в тетради!",
    chapters: [
      // ===== ВВЕДЕНИЕ =====
      {
        content: `Эта книга настраивает на правильное произношение английских звуков.
Чтобы вы могли звучать красиво и быть <b>понятным</b> и <b>приятным</b> собеседником тренируйте произношение.

Произнесите вслух уверенно и быстро: <b>[\u00A0рид\u00A0эн\u00A0дро\u00A0]</b> переводится: Читайте\u00A0и\u00A0рисуйте. Read and draw. <i>(заметили, что в произношении ДВА звука Д, а не три)</i>

--

Дальше в книге можно нажимать на английский текст, чтобы увидеть перевод и проверить себя, правильно ли вы догадались как переводится данное предложение. Читайте целиком предложение вслух на английском, затем пробуйте перевести целиком предложение, не по словам отдельным, а смысл предложения передавайте. А после можно кликнуть и сравнить перевод.
`
      },
      {
        title: "Beginning / бе гИ нин / ((Начало. Ударение на второй слог))",
        content: `<b>/ ит из э стори эбАУт уАн фЭмили /</b>

<b>It is a story about one family. </b>(( Это история про одну семью ))

The family name is Special. / спэшл / (( Фамилия этой семьи "Особенные" ))

<b>7</b> persons / пЁр сонс / live in this family. (( 7 человек живет в этой семье  ))

We can draw / дро / all persons. ((Мы можем нарисовать всех персон - членов семьи.))

If we have a pen or a pencil. ((Если у нас есть ручка или карандаш.))

If we don't have a pen, we can't draw / дро /. ((Но если у нас нет ручки, мы не сможем нарисовать.))

Do you have a pen or a pencil ? ((У тебя есть ручка или карандаш?))

<i>Читаем уверенно :</i>

Who is who / Ху из ху / ? <i>пробуйте сами переводить, а затем нажимайте на предложения чтобы проверить себя</i> (( Кто есть кто ))`
      },

      // ===== SALLY =====
      {
        title: "My grandmother Sally ((Моя бабушка сЭлли))",
        content: `Sally is my granny. ((cЭлли - моя бабуля.))
She is very good, and she is very friendly. ((Она очень добрая и очень дружелюбная))
Sally has a big round belly. ((У Салли большой круглый животик))
Her belly is big and round. ((Её животик большой и круглый))
But Sally is happy with her belly. ((Но Салли счастлива со своим животиком))
She smiles every day. ((Она улыбается каждый день))

🎨 В тетради:

нарисуй сЭлли большим круглым кружочком!
Write her name: SALLY`
      },

// ===== PATRICK =====
      {
        title: "My grandfather Patrick ((Мой дедушка Пэтрик))",
        content: `Patrick is my grandpa. ((Пэтрик - мой дедуля))
He loves Sally very much. ((Он очень сильно любит сЭлли.))
I love my grandpa and my granny. ((Я люблю своего дедулю и свою бабулю.))
Patrick has yellow pants /пЭнтс/. ((У Патрика жёлтые штаны.))
His pants are old. ((Его штаны старые.))
And his pants are square\u00A0/\u00A0с\u00A0ку\u00A0Ээ\u00A0/. ((И его штаны квадратные.))
Patrick is very strong. ((Патрик очень сильный.))
All his body is square\u00A0/\u00A0с\u00A0ку\u00A0Ээ\u00A0/. ((Всё его тело квадратное:))
He has a square head, ((у него квадратная голова,))
a square nose, ((квадратный нос,))
and square arms. ((и квадратные руки.))
Patrick is a builder /бИлдэр/. ((Патрик - строитель.))
He loves playing Minecraft and Roblox. ((Он любит играть в Майнкрафт и Роблокс))

💙 В тетради:

нарисуй Пэтрика рядом с сЭлли и сделай его максимально квадратным!
Напиши его имя и нарисуй сердечко heart\u00A0/\u00A0харт\u00A0/ между ним и сЭлли.`
      },

// ===== Elon =====
      {
        title: "My father Elon / Илон / ((Мой отец Илон))",
        content: `<i> ударение на букву <b>И</b> </i>- Elon is my dad. ((Илон - мой папа.))
Elon is cool. ((Илон крутой.))
He is rich. ((Он богат.))
Elon is a big boss in a big company. ((Илон является большим боссом в большой компании.))
Elon has green eyes /айз/ ((У Илона зелёные глаза.))
Elon is tall and skinny. ((Илон высокий и тощий.))
Elon loves Hip-Hop music very much. ((Илон очень любит Хип-Хоп музыку.))
He is a very good father. ((Он очень хороший отец.))
Letter E is the first letter in his name ((Буква И - первая буква в его имени))

🔺 В тетради:

нарисуй высокий треугольник! А внутри треугольника напиши букву которая произносится <i><u>И-И-И-И</u></i> -> <b>E</b>.
Write his name: <u>E</u>lon`
      },

// ===== CARL =====
      {
        title: "Who is Carl ? ((Кто такой Карл?))",
        content: `Carl is my uncle <b>/анкл/.</b> ((Карл - мой дядя.))
Uncle Carl is very short. ((Дядя Карл очень низкий))
Carl has dark hair / хЭа /. ((У Карла темные волосы))
My uncle Carl has a black car. ((У моего дяди Карла черная тачка.))
Carl's car is old.((Машина Карла старая))
And his car has a scar on right door. ((Машина Карла имеет шрам - царапину на правой двери))
Uncle Carl always drives his car. ((Дядя Карл всегда водит его машину))
Carl's car is not fast.((Машина Карла не быстрая))
Now my uncle Carl is sitting in his car. ((Сейчас мой дядя Карл сидит в его машине))

🚓 В тетради:

6 клеток в длинну и две в высоту нарисуй машину Карла! И царапину на двери.
Подпиши:  <b><u>Carl's</u> car</b> - принадлежащая Карлу Машина`
      },

// ===== IREEN =====
      {
        title: "iPhone and Ireen ((Айфон и Айрин))",
        content: `iPhone and Android are phones. ((Айфон и Андроид - это телефоны)) Ireen is my aunt /ант/. ((Айрин - моя тётя.))
Ireen likes iPhones, but I like Androids. ((Айрин нравятся айфоны, а мне нравятся Андроиды))
And I like my aunt Ireen. ((И мне нравится моя тётя Айрин))
And my aunt Ireen likes me too. ((И я нравлюсь своей тёте Айрин))
Ireen has green eyes /айз/. ((У Айрин зелёные глаза.))
But Ireen doesn't like green color. ((Но Айрин не нравится зелёный цвет))
It is strange! ((Это странно)) Why is it strange? ((Почему это странно?))
Because Ireen's iphone is green! ((Потому что Айринов Айфон зеленого цвета!))

📱 В тетради:

нарисуй прямоугольник с антенной или современный телефон. И напиши : It is Ireen's iphone`
      },

// ===== ACE =====
      {
        title: "Ace /Эйс/ ((переводится как Ас - профессионал - туз - мастер своего дела))",
        content: `Ace is my sister. ((Эйс - моя сестра.))
But she is not a real sister. ((Но он не настоящяя сестра.))
She is imaginary / имэ джэ нэ ри /. ((Она - воображаемая.))
Ace is very lazy. ((Эйс очень ленивая.))
We always fight. ((Мы всегда деремся.))
When I beat my Lazy Ace - I am happy. ((Когда я побеждаю свою Ленивую Асю я счастлив.))
Lazy Ace doesn't help me! ((Ленивая Ася не помогает мне!))
She never helps! And she never works! ((Она никогда не помогает и она никогда не работает!))
I blame Lazy Ace in all situations. ((Я во всех ситуациях виню Ленивую Асю))
My imaginary sister has a big bottom. ((У моей воображаемой сестры большая попа))

🍑 В тетради:

Докажи, что ты не <b>лЭйзи Эйс</b> - <i>Ленивая Ася</i>! Нарисуй два круга рядом. В одном напиши <b>Lazy</b> в другом <b>Ace</b>!`
      },

// ===== LOVE =====
      {
        title: "Love /лав/ ((Любовь))",
        content: `Love is very, very, very extra ordinary. ((Лав - очень очень необычная - экстраординарная.))
She is my real cousin /кАзин/. ((Она моя настоящая двоюродная сестра))
She is a daughter\u00A0/\u00A0дО\u00A0тэр\u00A0/ of Elon and Ireen. ((Она дочь Илона и Айрин.))
She has a big <b>heart\u00A0/\u00A0харт\u00A0/.<b> ((У неё большое сердце.))
Her heart is <b>kind\u00A0/\u00A0кАйнд\u00A0/.<b> ((Её сердце доброе))
Love is very smart. ((Лав очень умная.))
She has many books. ((У неё много книг.))
She doesn't have problems. ((У неё нет проблем.))
She loves pelmenis very much! ((Она очень любит пельмени))
She doesn't love mayo! ((Она не любит майонез))
She can eat many pelmenis! ((Она может съесть много пельменей!))
She is funny. ((Она смешная - забавная))
Love helps everybody in our family. ((Лав помогает всем в нашей семье.))
Everybody needs love. ((Всем нужна любовь.))

💜 В тетради:

нарисуй Лав! Ты догадаешься как ее нарисовать ;-)`
      },

      // ===== FAMILY TREE =====
      {
        title: "S.P.E.C.I.A.L.",
        content: `Назови имена всех членов семьи СПЭШЛ. А если сложить первые буквы всех в твоей семье, то какие буквы получатся?`
      },


      // ===== FUN FACTS =====
      {
        picture: new URL("../assets/images/special_family_TJPEG.jpg", import.meta.url).href,
        title: "Fun Facts / Забавные Факты",
        content: `

⭕ _ _ _ _ _ has a big belly!

🟩 _ _ _ _ _ _ _ has a square body!

🔺 _ _ _ _ doesn't have "i" in his name!

🚓 _ _ _ _ has a scar on his car.

🎨 _ _ _ _ _ doesn't have an android. She has an iphone. Her eyes /айз/ are green.

🍑 _ _ _ is lazy.

🎵 _ _ _ _ is very very extra ordinary

Who is your favorite? - Кто тебе нравится больше всех?

<b>ПОЗДРАВЛЯЮ !!!</b>

Вы закончили одну из первых английских книг! Ура ура ура!

<b>You are a super agent! /Эйджэнт/ ((вы супер агент))</b>

<i>На экзамене нужно будет прочитать без подсказок, без ошибок, без запинок про одного или двух из персонажей из спЭшд фЭмили, случайно выбранных училкой</i>`
      }
    ]
  },

  littleRedRidingHood: {
    mainTitleOfTheText: "Little Red Riding Hood",
    author: "Brothers Grimm",
    chapters: [
      // ===== ВВЕДЕНИЕ =====
      {
        picture: new URL("../assets/images/littleRedRidingHood_TJPEG.jpeg", import.meta.url).href,

        title: "A hood - капюшон / худ / ((Riding hood - у наездников обычно накидка))",
        content: `В английской версии этого рассказа девочку рисуют не в шапочке, а в накидке с капюшоном (в таких обычно на конях скакали). Поэтому и сказку называют по-английски Red Hood, а не Red Hat.`
      },
      // ===== ГЛАВА 1 =====
      {

        title: "The Little Red Hood ((Красная шапочка))",
        content: `Однажды... /уанс апон э тайм.../ Once upon a time... A little girl lived in a village. (("Маленькая девочка жила в деревне". {Не нужно переводить каждое слово по отдельности - запоминайте фразу целиком как она есть, а не отдельные слова. Именно с такой фразы - начинаются почти все сказки и смысл его такой - УАНС АПОН Э ТАЙМ - вы справитесь! Винсент в Вас верит!} )) Everybody who saw her liked her. ((Все, кто её видел, любили её)) But most of all her grandmother, who didn't know what to give her as a present. ((Но больше всех — её бабушка, которая не знала, что ещё ей подарить.)) Once she gave her as a present - a little hat. ((Однажды она подарила ей маленькую шапочку)) That hat looked like a hood, and it was made of red velvet. (( Та шапочка была похожа на капюшон-накидку и сделана она была из красного бархата.)) Because this hat looked like a hood, and because it suited her so well - she wanted to wear it all the time. ((Из-за того что шапка была похожа на капюшон и так как она хорошо ей подошла, она хотела носить её всё время.)) And everybody started calling her Little Red Riding Hood. (( Каждый стал называть её Красной Шапочкой или Красным Капюшончиком.))

One day her mother said to her: ((Однажды её мама сказала ей:)) "Come Little Red Riding Hood. ((«Иди, Красная Шапочка.)) I have a piece of cake and a bottle of wine. ((Вот у меня кусок пирога и бутылка вина.)) Take them and go to your grandmother. ((Возьми их и отнеси своей бабушке.)) She is sick and weak, and they will do her well. ((Она больна и слаба, и это поможет ей.)) Mind your manners and give her my greetings. ((Веди себя прилично и передай ей мой привет.)) Behave yourself on the way, and do not leave the path, or you might fall down and break the glass, and then there will be nothing for your sick grandmother." ((Веди себя хорошо в дороге и не сходи с тропинки, иначе ты можешь упасть и разбить бутылку, и тогда твоей больной бабушке ничего не достанется.»))

Little Red Riding Hood promised to obey her mother. ((Красная Шапочка пообещала слушаться свою маму.))`
      },

      // ===== ГЛАВА 2 =====
      {
        title: "The Wolf ((Волк Волчара - перевод от Винсента))",
        content: `The grandmother lived deep in the woods, a half hour from the village. ((Бабушка жила глубоко в лесу, в получасе ходьбы от деревни.)) When Little Red Riding Hood entered the woods a wolf came to her. ((Когда Красная Шапочка вошла в лес, к ней подошёл волк.)) She didn't know what a tricky animal he was.((Она не знала, какой он хитрый зверь)) And she was not afraid of him. ((И она не боялась его.))

        - "Good day to you, Little Red Riding Hood." ((«Добрый день тебе, Красная Шапочка.»))

        - "Thank you, wolf." ((«Спасибо, волк.»))

        - "Where are you going so early, Little Red Riding Hood?" ((«Куда ты так рано идёшь, Красная Шапочка?»))

        - "To grandmother's." ((«К бабушке.»))

        - "And what are you carrying under your apron?" ((«А что ты несёшь под фартуком?»))

        - "Grandmother is sick and weak, and I have some cake and wine for her. ((«Бабушка больна и слаба, и у меня для нее пирог и вино.)) We baked yesterday, and they should give her strength." ((Мы испекли вчера, и это должно придать ей сил.»))

        - "Little Red Riding Hood, where does your grandmother live?" ((«Красная Шапочка, а где именно живёт твоя бабушка?»))

        - "Her house is a quarter of an hour from here, in the woods, under the three large oak trees. ((«Её дом в четверти часа ходьбы отсюда в лесу, под тремя большими дубами.)) There's a fence of bushes there. ((Там есть забор изгородь из кустов.)) You must know the place," said Little Red Riding Hood. ((Ты должен знать это место,» — сказала Красная Шапочка.))

        The wolf thought to himself: ((Волк подумал про себя:)) "It sounds tasty... ((«Звучит вкусно и прям деликатесно!)) Then he said: ((Затем он сказал:))

        - "Listen, Little Red Riding Hood, haven't you seen the beautiful flowers that are blossoming in the woods? ((«Послушай, Красная Шапочка, разве ты не видела красивые цветы, которые цветут в лесу?)) Why don't you go and take a look? ((Почему бы тебе не пойти и не посмотреть?)) And I don't believe you can hear how beautifully the birds are singing. ((И я не верю, что ты слышишь, как красиво поют птицы.)) This road is a little longer, but you can pick flowers for your granny. ((Эта дорога немного длиннее, но ты сможешь набрать цветочков для бабули.)) It is very beautiful in the woods." ((В лесу очень красиво.»))`
      },

      // ===== ГЛАВА 3 =====
      {
        title: "A trap ((Ловушка))",
        content: `Little Red Riding Hood opened her eyes and saw the sunlight breaking through the trees, and how the ground was covered with beautiful flowers. ((Красная Шапочка открыла глаза и увидела, как солнечный свет пробивается сквозь деревья и как земля покрыта красивыми цветами.)) She thought: ((Она подумала:)) "If a take a bouquet to grandmother, she will be very pleased. ((«Если я отнесу букет бабушке, она будет очень довольна.)) Anyway, it is still early, and I'll be home on time." ((В любом случае, ещё рано, и я вернусь домой вовремя.»)) And she ran off into the woods looking for flowers. ((И она побежала в лес искать цветы.)) Each time she picked one she thought that she could see an even more beautiful one a little way off, and she ran after it, going further and further into the woods. ((Каждый раз, когда она срывала один, ей казалось, что она видит ещё более красивый чуть поодаль, и она бежала за ним, заходя всё дальше и дальше в лес.))

        But the wolf ran straight to the grandmother's house and knocked on the door. ((Но волк побежал прямо к дому бабушки и постучал в дверь.))

        - "Who's there?" ((«Кто там?»))

        - "Little Red Riding Hood. ((«Красная Шапочка.)) I'm bringing you some cake and wine. ((Я несу тебе пирог и вино.)) Open the door for me." ((Открой мне дверь.»))

        - "Just pull the rope," called out the grandmother. ((«Просто потяни за веревочку,» — крикнула бабушка.)) "I'm too weak to get up." ((«Я слишком слаба, чтобы встать.»))

        The wolf pulled the rope, and the door opened. ((Волк нажал на засов, и дверь открылась.)) He stepped inside, went straight to the grandmother's bed, and ate her! ((Он вошёл внутрь, подошёл прямо к бабушкиной кровати и сожрал её.)) He swallowed her without chewing! ((Он проглатил ее не жуя!)) Then he took her clothes, put them on, and put her hat on his head. ((Затем он взял её одежду, надел её и надел её шапочку себе на голову.)) He got into her bed and pulled the curtains shut. ((Он лёг в её кровать и задёрнул занавески.))`
      },

      // ===== ГЛАВА 4 =====
      {
        title: "Walking into a trap ((Заход в ловушку))",
        content: `Little Red Riding Hood was running and picking flowers, and she did not continue her way to grandmother's until she collected all that she could carry. ((Красная Шапочка бегала за цветами и не продолжила путь к бабушке, пока не набрала столько, сколько могла унести.)) When she arrived, she found, to her surprise, that the door was open. ((Когда она пришла, она с удивлением обнаружила, что дверь открыта.)) She walked into the living room, and everything looked so strange that she thought: ((Она вошла в гостиную, и всё выглядело так странно, что она подумала:))
        - "Oh, my God, why am I so afraid? ((«О, Боже, почему мне так страшно?)) I usually like it at grandmother's." ((Обычно мне нравится у бабушки.»)) Then she went to the bed and pulled back the curtains. ((Затем она подошла к кровати и отдёрнула занавески.)) Grandmother was lying there with her hat pulled down over her face and looking very strange. ((Бабушка лежала там с шапочкой, надвинутой на лицо, и выглядела очень странно.))

        - "Oh, grandmother, why do you have such big ears?" - she asked. ((«О, бабушка, какие у тебя большие уши!»))

        - "It is to hear you better." - the wolf answered. ((«Чтобы лучше слышать тебя.»))

        - "Oh, grandmother, why do you have such big eyes?" ((«О, бабушка, какие у тебя большие глаза!»))

        - "It is to see you better." ((«Чтобы лучше видеть тебя.»))

        - "Oh, grandmother, what big hands you have!" ((«О, бабушка, какие у тебя большие руки!»))

        - "Because I want to hug you!" ((«Потому что я хочу тебя обнять!»))

        - "Oh, grandmother, what a horribly big mouth you have!" ((«О, бабушка, какой у тебя ужасно большой рот!»))

        - "That is because I wanna eat you!!!" ((«Чтобы лучше съесть тебя!»))

        And with that he jumped out of bed, jumped on top of poor Little Red Riding Hood, and ate her as he ate her granny! ((И с этими словами он выпрыгнул из кровати, прыгнул на бедную Красную Шапочку и съел её как и ее бабулю.)) The wolf didn't even chew... ((Волк даже не пережевал))`
      },


      {
        title: "A hunter ((Охотник))",
        content: `As soon as the wolf ate them, he climbed back into bed, fell asleep, and began to snore very loudly. ((Как только волк закончил этот вкусный обед, он забрался обратно в кровать, заснул и начал очень громко храпеть.)) A hunter was just passing by. ((Охотник как раз проходил мимо.)) He thought it strange that the old woman was snoring so loudly, so he decided to take a look. ((Он подумал, что странно, что старушка так громко храпит, и решил заглянуть.)) He stepped inside, and in the bed there lay the wolf that he had been hunting for such a long time. ((Он вошёл внутрь, и в кровати лежал тот самый волк, на которого он так долго охотился.)) "He has eaten the grandmother, but perhaps she still can be saved. ((«Он съел бабушку, но, возможно, её ещё можно спасти.)) I won't shoot him," thought the hunter. ((«Я не буду в него стрелять,» — подумал охотник.)) So he took a pair of scissors and slowly, without making sounds, cut open his belly. ((Поэтому он взял ножницы и тихо, без звука, разрезал волку живот.)) He didn't kill the wolf, and he didn't wake him up! ((Он не убил волка и даже не разбудил его)) And inside wolf's belly he saw the red hat shining through. ((И внутри волчьего пуза он увидел как блестит красная шапочка.)) He cut a little more, and the girl jumped out and cried: ((Он разрезал ещё немного, и девочка выпрыгнула и закричала:)) "Oh, I was so frightened! ((«О, как же мне было страшно!)) It was so dark inside the wolf's body!" ((«Так темно было внутри волчьего тела!»)) And then the grandmother came out alive as well. ((А затем вышла живой и бабушка.)) Then Little Red Riding Hood took some large heavy stones from the street. ((Затем Красная Шапочка взяла большие тяжёлые камни с улицы.)) They filled the wolf's body with them, and stitched up the sleeping wolf ((они наполнили пузо волка камнями и зашили его аккуратно наложив швы на спящего волчару)) When he woke up, he tried to run away, the stones were so heavy that he fell down and died / дайд /. ((Когда он проснулся и попытался убежать, камни были такими тяжёлыми, что он упал замертво.))

People were happy. ((Все трое людей были счастливы.))

The hunter took the wolf's pelt. ((Охотник снял с волка шкуру.)) The grandmother ate the cake and drank the wine that Little Red Riding Hood had brought. ((Бабушка съела пирог и выпила вино, которое принесла Красная Шапочка.)) And Little Red Riding Hood thought to herself: ((И Красная Шапочка подумала про себя:))

- "As long as I live, I will never leave the path and run off into the woods by myself if mother tells me not to." ((«Пока я жива, я никогда не сойду с тропинки и не убегу в лес одна, если мама запретит мне.»))`
      },

      // ===== ГЛАВА 6 =====
      {
        title: "The Lesson ((Урок))",
        content: `Another time, when Little Red Riding Hood went to granny and met another wolf in the forest, the wolf told her to leave the path. ((В другой раз Красная Шапочка снова встретила уже другого волка, который заговорил с ней и хотел, чтобы она сошла с тропинки.)) But Little Red Riding Hood didn't listen to the wolf and went straight to grandmother's. ((Но Красная Шапочка не стала слушать его и пошла прямо к бабушке.)) Everybody was happy, nobody was eaten. ((Все были счастливы и никого не был съеден))`
      }
    ]
  },
  test: {
    mainTitleOfTheText: "📖 Test",
    author: "Vincent",
    chapters: [
      {
        title: "From test to test ((От теста к тесту))",
        picture: new URL("../assets/images/ielts_listening_7.png", import.meta.url).href,
        content: `It is a test of a new unknown word. And this is a test of the translated sentence. Everything is here. It is hilarious, but yet very useful`
      },
      {
        title: "From test to test ((От теста к тесту))",
        picture: new URL("../assets/images/ielts_listening_2.png", import.meta.url).href,
        content: `It is a test of a new unknown word. And this is a test of the translated sentence. Everything is here. It is hilarious, but yet very useful`
      },
    ]
  },


};

export default engBooksData;
