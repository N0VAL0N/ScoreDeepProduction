# План интеграции: китайский блок `hsk-trainer` → `scoreDeep` + переход на DeepSeek

**Версия:** 1.2
**Дата:** 12.08.2026
**Область:** `c:\Projects\progect-Integration-ScoreDeep\scoreDeep` (целевой проект — теперь единственная рабочая папка), `hsk-trainer` — только справочник (нужные данные и исходники уже скопированы в `scoreDeep`)
**Статус:** M0a выполнен (код в `scoreDeep`), дальше — M0b → M6

**Что изменилось в v1.2:** добавлен языковой слой (`features/language/**`) с переключателем языков обучения (中文 / EN) и единая дизайн-система (`components/ui/**`); экраны переведены на общие примитивы и на данные трека; всё необходимое из `hsk-trainer` перенесено внутрь `scoreDeep` (`data-src/`, `reference/hsk-trainer-core/`, `docs/`); вопрос 3 из раздела 8 закрыт.

**Что изменилось в v1.1:** сверен контракт DeepSeek с официальной документацией (актуальные модели — `deepseek-flash`/`deepseek-v4-pro`, thinking-режим включён по умолчанию, vision у `deepseek-flash` есть); исправлена библиотека IndexedDB (в проекте `idb@8`, а не Dexie); уточнены имена хранилищ и версии зависимостей по факту `package.json`.

---

## 0. TL;DR (English)

* `scoreDeep` is a Next.js 16 / React 19 / Tailwind v4 mobile-first shell whose learning screens are **static mock-ups** (hardcoded lessons, hardcoded 87 % / 68 % progress, `USE_CLIENT_MOCK = true` in `EssayChecker`).
* `hsk-trainer` is a working Vue 3 + Pinia + IndexedDB (`idb`) HSK app with **real content** (4 314 words, 161 grammar points, 200 lessons, 15 reading texts, 214 radicals) and a **framework-agnostic TypeScript core** (SM-2 SRS, exercise generator, HSK exam generator, assistant engine, TTS service).
* Decision: **port the engine, rebuild the UI** inside ScoreDeep (no iframe / no dual runtime). Pure-TS services are copied almost verbatim; Pinia stores become React context + hooks; IndexedDB stays (via `idb`); big JSON datasets move to `public/chinese-data/*` and are split/loaded lazily.
* AI provider switches from Yandex Cloud to **DeepSeek** (`DEEPSEEK_API_KEY`, `DEEPSEEK_BASE_URL=https://api.deepseek.com`, `DEEPSEEK_MODEL=deepseek-flash`) through the existing `openai` SDK (OpenAI-compatible `/chat/completions`). Three runtime modes: `server` (Next route handlers, key on server), `local` (browser → DeepSeek, user-supplied key, needed for static APK build), `mock` (offline demo).
* Delivery in **7 milestones (M0–M6)**, each independently shippable; the DeepSeek key can be plugged in at any point after M1 because all AI access goes through one `lib/ai` abstraction.

---

## 0.1 Что уже сделано (v1.2, код в `scoreDeep`)

| # | Сделано | Файлы | Проверка |
| --- | --- | --- | --- |
| 1 | **Переключатель языков обучения** (中文 / EN), сохранение выбора в `localStorage["scoredeep_language"]`, синхронизация между вкладками, `html[data-language]` для CSS-хуков | `src/features/language/{languages.ts,LanguageProvider.tsx,curriculum.ts,index.ts}`, `src/components/layout/LanguageSwitcher.tsx` | `tsc` + `lint` + `build` зелёные |
| 2 | **Контент трека по языку**: уроки, навыки, лексика (реальные слова HSK 1), миссия, план на день, прогресс по навыкам | `src/features/language/curriculum.ts` | переключение 中/EN меняет все пять экранов |
| 3 | **Единая дизайн-система ScoreDeep**: `Card`, `ProgressBar`, `Segmented`, `Toggle`, `Pill`, `SectionLabel` — вместо разрозненных `bg-white p-5 rounded-[24px] border … shadow-sm` | `src/components/ui/*` | использованы на всех экранах приложения |
| 4 | **Экраны переведены на общие примитивы и данные трека** | `(app)/{home,learn,practice,library,settings,dashboard,profile}/page.tsx`, `components/layout/Header.tsx`, `app/layout.tsx` | `npm run build` — 16 маршрутов, `/home` отдаёт 200 и содержит переключатель |
| 5 | **Консолидация в одну папку** — дальше работаем только в `scoreDeep` | `data-src/` (5 JSON, 1,5 МБ), `reference/hsk-trainer-core/` (types/constants/db/services/stores + `main.css`), `docs/INTEGRATION_PLAN.md`, `node_modules` установлен | `tsc`/`eslint` не видят `reference`/`data-src` (исключены в `tsconfig.json`, `eslint.config.mjs`) |
| 6 | **Реактивное чтение `localStorage` без `setState` в эффектах** — хук `useStoredValue` на `useSyncExternalStore`, `notifyStoredChange()` в `login`/`logout`; переведены `Header`, `(app)/layout`, `app/page`, `profile` | `src/lib/{useStoredValue.ts,auth.ts}` | `eslint` — 0 замечаний по этим файлам (было 4 ошибки правила `react-hooks/set-state-in-effect`) |

Решения по умолчанию, принятые при реализации (легко поменять):

* **язык по умолчанию — английский**, чтобы не ломать текущий опыт IELTS-пользователей (`DEFAULT_LANGUAGE = "en"`);
* переключатель живёт в **шапке** (компактный `中 / EN`) и **в настройках** (карточки с названием и экзаменом), на главной — блок «Язык обучения»;
* китайские модули, которых ещё нет в UI, помечены бейджами `M1…M3` и не ведут в пустые маршруты;
* `hsk-trainer` больше не источник для сборки: скрипт `build-data.mjs` будет читать `data-src/`, а не `../hsk-trainer/src/data`.

---

## 1. Исходное состояние проектов

### 1.1 `scoreDeep` — что есть сейчас

| Область | Факты |
| --- | --- |
| Стек | Next.js `16.4.3` (App Router, Turbopack-правило для CSS), React `19.3.0`, TypeScript 5, Tailwind CSS 4 (через `@tailwindcss/turbopack` в `next.config.ts`), `lucide-react`, `openai@7.45.1`, `react-markdown` + `remark-gfm`, Capacitor 8 (`webDir: 'out'`) |
| Роутинг | `src/app/page.tsx` (лендинг: `Hero`, `HowItWorks`, `ExpressTest`, `EssayChecker`, `Faq` + mobile-варианты; `LeadForm` удалён в M0b), `src/app/login/page.tsx`, группа `(app)` с `home`, `dashboard`, `learn`, `library`, `practice` (+ `listening`, `reading`, `speaking`, `writing`), `profile`, `settings` |
| Оболочка | `src/app/(app)/layout.tsx` — клиентская проверка `localStorage.scoredeep_auth`, редирект на `/login`, `MobileNav` внизу (`/home`, `/learn`, `/practice`, `/library`, `/settings`) |
| Состояние | Только `useState` на страницах + `localStorage` (`scoredeep_auth`, `scoredeep_user`, `scoredeep_essay`, `scoredeep_email`). Глобального стора нет |
| Данные | `src/data/tasks.ts` — статический список IELTS-заданий |
| API | нет: мок-роут `src/app/api_backup/check-essay-mock` удалён в M0b (реальные handlers появятся в M6 в `src/app/api/**`) |
| Env | `.env.local` содержит устаревшие `YANDEX_*` (нигде не читаются, файл в `.gitignore`); шаблон `.env.example` с переменными DeepSeek добавлен в M0b |
| Тесты | Фреймворка нет, есть только `npm run lint` (`eslint` + `eslint-config-next`) |
| Зависимости | `node_modules` отсутствует → `npm install` обязателен перед любой сборкой |

**Выявленные проблемы ScoreDeep (важно для «улучшения»):**

1. **Весь обучающий контент — заглушка.** `learn/page.tsx` содержит 4 захардкоженных IELTS-урока; `home/page.tsx` — фиксированные 87 % и 68 %; график на `/dashboard` и `/home` — статичный SVG-путь.
2. **`EssayChecker` никогда не обращается к серверу:** `USE_CLIENT_MOCK = true` (строка 9), ветка `fetch("/api/check-essay")` мертва, самого роута `/api/check-essay` не существует.
3. **APK-сборка не работает:** `capacitor.config.ts` ждёт `out`, но в `next.config.ts` нет `output: "export"`.
4. **Мёртвый код (снято в M0b):** удалены `api_backup/`, неиспользуемая секция `components/sections/LeadForm.tsx` и `src/data/reminders.json`; остаётся путаница в навигации: `/profile` не в меню, `Header/Footer/FooterMobile/PracticeHeader` используются частично.
5. **Yandex-переменные нигде не читаются** — интеграции как таковой нет (поиск по `YANDEX|process.env|NEXT_PUBLIC_` дал только `.env.local`).
6. `.env.example` добавлен в M0b; валидации env при старте пока нет (появится в M6).

### 1.2 `hsk-trainer` — что переносим

| Область | Факты |
| --- | --- |
| Стек | Vue `3.5`, Vite 7, Pinia 3, vue-router 5 (**hash history**), IndexedDB через `idb@8` (`openDB`), `uuid`, `fuse.js`, `hanzi-writer`, `@capacitor-community/text-to-speech`, `vue-virtual-scroller`, `vue-advanced-cropper`, `lucide-vue-next` |
| Роутинг | `/main` (уроки), `/lesson/:id`, `/practice` (табы «Повторение / Тексты / Экзамены»), `/review-session`, `/exam/:id`, `/glossary`, `/radicals`, `/main/packs`, `/pack/new`, `/pack/:id/edit`, `/pack/:id/study`, `/pack/select-words`, `/profile`, `/settings`, `/assistant`, `/` (splash) |
| Состояние | 9 Pinia-сторов: `appStore` (тема, акцент, размер шрифта, HSK-уровень), `userStore` (XP, streak, прогресс уроков, цели, достижения, активность), `lessonsStore`, `vocabularyStore`, `grammarStore`, `readingStore`, `reviewStore` (SM-2), `examStore`, `packsStore` (свои колоды + SM-2) |
| Данные | IndexedDB через `idb` (`db.ts`: БД `HSK_Trainer`, версия 12, 16 хранилищ) + 5 JSON-файлов в `src/data` |
| Сервисы | `services/generators/index.ts` (8 типов упражнений), `services/exam-generator/{blueprints,generators,question-bank,index,types}.ts`, `services/assistantEngine.ts`, `services/tts.ts` |
| UI | 22 компонента (`ExerciseCard`, `CardExercise`, `LessonScreen`, `LessonPage`, `LessonCard`, `StrokeOrder`, `CharacterDrawing`, `GrammarLegend`, `GoalModal`, `ActivityModal`, `CircleProgress`, `SkeletonCard`, `Toast`, `Hotbar`, `Footbar`, `BurgerMenu`, `SectionHeader`, `SettingsModal`, `ConfirmModal`), 18 view-файлов |

**Объём контента (посчитано по факту):**

| Файл | Размер | Записей | Состав |
| --- | --- | --- | --- |
| `src/data/hsk_all.json` | 1 078 233 B (~1,03 МБ) | **4 314 слов** | HSK1 500, HSK2 772, HSK3 973, HSK4 999, HSK5 1 070; поля `id, simplified, pinyin, level, topics[], translations.ru` |
| `src/data/grammar_all.json` | 132 544 B | **161 правило** | HSK1 60, HSK2 30, HSK3 20, HSK4 28, HSK5 23; `pattern, explanation, examples[{chinese,pinyin,translation}], topics[]` |
| `src/data/lessonTopics.json` | 272 492 B | **200 уроков** | по 40 на уровень; `title, topics[], grammarTopics[], dialogues[], trueFalseStatements[]` |
| `src/data/hsk-reading.json` | 72 259 B | **15 текстов** | `title(_pinyin/_ru), content, pinyin, translation, questions[{question{chinese,pinyin,ru}, options[], answer}]` |
| `src/data/radicals.json` | 38 406 B | **214 радикалов** | `character, pinyin, meaning, examples[], strokes, variant?` |

Файлы в UTF-8; искажения кириллицы/иероглифов в выводе PowerShell — это кодировка консоли, а не порча данных (`ConvertFrom-Json` их читает корректно).

Экзаменационные блюпринты (`exam-generator/blueprints.ts`) — симуляция HSK 1–5:

| Уровень | Время | Аудирование | Чтение | Письмо |
| --- | --- | --- | --- | --- |
| HSK 1 | 40 мин | 20 | 20 | — |
| HSK 2 | 55 мин | 25 | 25 | — |
| HSK 3 | 90 мин | 40 | 30 | 10 |
| HSK 4 | 105 мин | 45 | 40 | 15 |
| HSK 5 | 125 мин | 45 | 45 | 10 |

**Дефекты hsk-trainer, которые нельзя переносить «как есть»:**

1. **Нет каталога `public/`**, хотя код грузит `/intents.json` (fallback `/knowledge_base.json`) в `assistantEngine.ts`, `/avatars/cat.svg` и т.п. → ассистент уходит в офлайн-ответ, аватары ломаются.
2. **`npm run build` = `python scripts/build_knowledge.py && vue-tsc -b && vite build`**, но каталога `scripts/` нет → сборка падает на первом шаге.
3. `node_modules` отсутствует.
4. **SM-2 реализован дважды** — в `reviewStore` и в `packsStore.applySM2` (разные поля) → нужен единый модуль `services/srs.ts`.
5. Генераторы используют `Math.random()` без seed → экзамен нельзя воспроизвести/пересдать тем же набором.
6. `ExamsView` / `TextsView` / `ReviewView` дублируют разметку через флаг `embedded` — при порте это упрощается до вложенных компонентов.
7. `ProfileView`/`SettingsView` содержат инлайн-стили с жёсткими `#333` и `white` — не совместимы с дизайн-системой ScoreDeep.

### 1.3 Технические разрывы, которые надо закрыть при порте

| hsk-trainer (Vue) | scoreDeep (React/Next) | Решение |
| --- | --- | --- |
| `vue-router` + hash history, `$router.push` | App Router, файловые роуты, `next/link` | Каждый view → `page.tsx` в `src/app/(app)/chinese/**`; параметры через `params` (`/chinese/lessons/[lessonId]`) |
| Pinia `defineStore` | нет глобального стора | `ChineseProvider` (client) + доменные хуки `useProgress()`, `useVocabulary()`, `useReview()`, `useExam()`, `usePacks()`, `useAppSettings()` |
| `<script setup>` + `ref/computed` | Server/Client Components + `useState/useMemo` | Все интерактивные экраны — `"use client"`; производные значения — `useMemo` |
| `v-model` | контролируемые `value/onChange` | Ручной порт, без новых зависимостей |
| scoped CSS + переменные темы (`--accent-color: #2e7d32`) | Tailwind 4 + палитра `#8B77E8` | Переменные в `.chinese-scope`, новые компоненты — на Tailwind |
| `TransitionGroup`, `@keyframes` из `main.css` | анимационной библиотеки нет | CSS-переходы (`transition`, `animate-in` уже используется в `EssayChecker`) |
| `lucide-vue-next` | `lucide-react` (уже есть) | Замена иконок 1:1 по имени |
| `uuid` (`v4`) | — | `crypto.randomUUID()` — без новой зависимости |
| `vue-virtual-scroller` / `vue-virtual-scroll-grid` | — | Постраничный рендер («показать ещё» по 50) + предвычисленный поисковый индекс; при необходимости `@tanstack/react-virtual` (обсуждаемо) |
| `fuse.js` (поиск по глоссарию) | — | Опционально `fuse.js@7` (та же версия) либо собственный фильтр по `searchKey` |
| `hanzi-writer` (порядок черт) | — | **Новая зависимость** `hanzi-writer@3.7.3` — нужна для HSK-блока (черты + рисование иероглифа) |
| `@capacitor-community/text-to-speech` | — | Опционально; базовый TTS — Web Speech API (`speechSynthesis`, `lang: zh-CN`), плагин — как усиление в APK |
| `vue-advanced-cropper` (кроп аватара) | — | Отказаться: пресеты аватаров + `URL.createObjectURL` |
| `index.html` + Vite | Next App Router, `layout.tsx` | `lang="ru"`, метаданные через `metadata` |

---

## 2. Целевая архитектура

### 2.1 Выбранный подход и альтернативы

**Выбрано: «порт движка + новый UI»** — бизнес-логика (`services/**`) переносится почти дословно (это чистый TypeScript без Vue-зависимостей), UI переписывается на React/Tailwind в стиле ScoreDeep, состояние — React-context + хуки поверх IndexedDB (`idb`, как в hsk-trainer — без смены библиотеки).

| Альтернатива | Почему нет |
| --- | --- |
| `<iframe>` с собранным `hsk-trainer` | Двойной рантайм, два `node_modules`, невозможен единый Capacitor-билд, ломается авторизация и общая навигация, тема не переопределяется |
| Module Federation / микросервис на Vue | Нет инфраструктуры, лишняя сложность, тот же дубль зависимостей |
| Оставить Vue и переписать ScoreDeep на Vue | Противоречит задаче («улучшить ScoreDeep»), теряется лендинг/Next-оптимизация |
| Полный перенос данных в SQLite/сервер | Нет бэкенда; офлайн-приложение на Capacitor всё равно требует локального хранилища |

### 2.2 Структура каталогов (что появится в scoreDeep)

```
scoreDeep/
├─ data-src/                       # СДЕЛАНО: исходные JSON hsk-trainer (источник build-data.mjs)
│  ├─ hsk_all.json                 # 4 314 слов (id, simplified, pinyin, level, topics, translations.ru)
│  ├─ grammar_all.json             # 161 правило
│  ├─ lessonTopics.json            # 200 уроков
│  ├─ hsk-reading.json             # 15 текстов
│  └─ radicals.json                # 214 радикалов
├─ reference/hsk-trainer-core/     # СДЕЛАНО: TS-ядро hsk-trainer для портирования (не компилируется)
│  ├─ types/ constants/ db/ services/ stores/
│  └─ main.css                     # исходная тема hsk-trainer (справочник по токенам)
├─ docs/
│  └─ INTEGRATION_PLAN.md          # этот документ
├─ public/
│  └─ chinese-data/
│     ├─ meta.json                 # версия данных, счётчики, хэши
│     ├─ words-1.json … words-5.json
│     ├─ word-index.json           # id → {searchKey, level, topics} для поиска
│     ├─ grammar.json
│     ├─ lessons.json              # 200 уроков (список + грамматика + диалоги)
│     ├─ lesson-exercises.json     # сгенерированные упражнения по урокам (опц., кэш)
│     ├─ readings.json
│     ├─ radicals.json
│     └─ assistant-knowledge.json  # «интенты» для офлайн-ассистента
├─ scripts/chinese/
│  ├─ build-data.mjs               # split + normalize + index (node 24)
│  └─ build-assistant-knowledge.mjs
└─ src/
   ├─ app/
   │  ├─ api/
   │  │  ├─ ai/chat/route.ts
   │  │  ├─ ai/check-essay/route.ts
   │  │  ├─ ai/translate/route.ts
   │  │  └─ ai/health/route.ts
   │  └─ (app)/chinese/
   │     ├─ layout.tsx             # ChineseProvider + .chinese-scope
   │     ├─ page.tsx               # хаб: уровень, прогресс, быстрые входы
   │     ├─ lessons/page.tsx
   │     ├─ lessons/[lessonId]/page.tsx
   │     ├─ review/page.tsx        # настройка сессии
   │     ├─ review/session/page.tsx
   │     ├─ glossary/page.tsx
   │     ├─ grammar/page.tsx
   │     ├─ reading/page.tsx
   │     ├─ radicals/page.tsx
   │     ├─ exams/page.tsx
   │     ├─ exams/[examId]/page.tsx
   │     ├─ packs/page.tsx
   │     ├─ packs/[packId]/page.tsx
   │     ├─ assistant/page.tsx
   │     └─ progress/page.tsx
   ├─ features/language/          # СДЕЛАНО: переключатель языков обучения (zh/en)
   │  ├─ languages.ts             # каталог языков, localStorage-ключ, meta
   │  ├─ LanguageProvider.tsx     # контекст + useSyncExternalStore + html[data-language]
   │  ├─ curriculum.ts            # контент трека: уроки, навыки, лексика, миссия, план
   │  └─ index.ts
   ├─ features/chinese/
   │  ├─ types.ts
   │  ├─ constants.ts
   │  ├─ db/{db.ts,helpers.ts,repository.ts}
   │  ├─ data/{loader.ts,index.ts}
   │  ├─ state/{ChineseProvider.tsx,useAppSettings.ts,useProgress.ts,useVocabulary.ts,
   │  │        useLessons.ts,useGrammar.ts,useReading.ts,useReview.ts,useExam.ts,usePacks.ts,useToasts.ts}
   │  ├─ services/{srs.ts,generators.ts,tts.ts,assistant.ts}
   │  ├─ services/exam-generator/{blueprints.ts,generators.ts,question-bank.ts,types.ts,index.ts}
   │  └─ components/
   │     ├─ exercises/{ExerciseCard.tsx,FillBlank.tsx,MultipleChoice.tsx,Listening.tsx,
   │     │              Translate.tsx,MatchPinyin.tsx,MatchTranslation.tsx,
   │     │              SentenceOrder.tsx,DialogueTrueFalse.tsx}
   │     ├─ lesson/{LessonCard.tsx,LessonScreen.tsx,LessonPage.tsx,WordPage.tsx,GrammarPage.tsx}
   │     ├─ ui/{SkeletonCard.tsx,Toast.tsx,ProgressRing.tsx,GrammarLegend.tsx,
   │     │      StrokeOrder.tsx,CharacterDrawing.tsx,SegmentedTabs.tsx,Sheet.tsx}
   │     └─ {LevelPicker,GoalSheet,ActivityHeatmap,ExamRunner,ReadingModal,PackEditor}.tsx
   ├─ components/ui/              # СДЕЛАНО: примитивы дизайн-системы ScoreDeep
   │  └─ {Card,ProgressBar,Segmented,Toggle,Pill,SectionLabel}.tsx
   └─ lib/ai/{config.ts,client.ts,prompts.ts,errors.ts}
```

### 2.3 Слой состояния

* `ChineseProvider` (client component в `chinese/layout.tsx`):
  1. читает настройки (`localStorage["scoredeep_chinese_settings"]`),
  2. открывает IndexedDB через `idb` (БД `scoredeep-chinese`, версия 1 с продуманной схемой),
  3. проверяет `meta.version` и, при расхождении, перезаливает данные из `public/chinese-data`,
  4. отдаёт контекст `{ db, dataVersion, ready, settings, toast }`.
* Доменные хуки — тонкие обёртки: читают/пишут через `repository.ts`, держат локальный кэш в `useState` + `useSyncExternalStore`-подобный паттерн (без внешних библиотек).
* Запись в БД всегда через `repository.ts` (единственное место с `db.put`), чтобы не размазать логику, как это случилось в `packsStore`.
* Хранилища (имена сохраняем как в hsk-trainer, чтобы порт `db.ts` был дословным): данные — `vocabulary`, `grammar`, `lessons`, `readings`, `radicals`, `exercises`, `exams`; прогресс — `progress`, `reviews`, `reviewBank`, `mistakes`, `completedExams`, `userWords`; колоды — `packs`, `cards`; служебные — `ai_cache`, `meta`. Итого 17 хранилищ + индексы из исходного `db.ts` (`by_level`, `by_nextReview`, `by_mistakeCount`, `by_mastered`, `by_packId`, `by_dueDate`, `by_source` и т.д.).
* Миграция версий БД — по образцу `hsk-trainer/src/db/db.ts` (у него уже есть `upgrade`), но с префиксом версий ScoreDeep, чтобы не конфликтовать с отдельным приложением при установке на одно устройство (разные `appId`, разные origin в APK — конфликта нет; в вебе — разные домены/пути, БД именуется `scoredeep-chinese`).

### 2.4 Данные: почему не `import` и как грузить

`hsk_all.json` — 1,03 МБ. Прямой `import data from "./hsk_all.json"` в клиентском компоненте Next:
* попадёт в JS-чанк (плохо для TTFB и для APK),
* не даст tree-shaking (массив JSON — одна единица),
* усложнит обновление контента без пересборки.

Поэтому:

1. Одноразовый скрипт `scripts/chinese/build-data.mjs` (Node 24, без зависимостей):
   * читает `data-src/*.json` (копия `hsk-trainer/src/data`, уже лежит в репозитории — внешний проект не нужен),
   * нормализует (`level` → строка `"1"…"5"`, добавляет `searchKey = simplified + pinyin(без тонов) + ru`),
   * пишет `public/chinese-data/words-{level}.json` + `word-index.json` + `meta.json` (`{version, counts, generatedAt}`),
   * копирует `grammar/lessons/readings/radicals` с нормализованной структурой.
   * Скрипт запускается вручную (`node scripts/chinese/build-data.mjs`) и в `prebuild`, если источник данных изменился.
2. `data/loader.ts` — `fetch("/chinese-data/words-1.json")` c `cache: "force-cache"`, результат кладётся в IndexedDB (хранилище `vocabulary`), повторно из сети не тянется, пока `meta.version` в `localStorage` не изменится.
3. Поиск по глоссарию идёт по `word-index.json` (лёгкий, ~200 КБ), полные карточки подгружаются по требованию.
4. `lesson-exercises.json` не обязателен: упражнения генерируются на клиенте (`services/generators.ts`) — это дешевле по размеру и даёт вариативность; кэш имеет смысл только если понадобится офлайн-фиксированный набор.

### 2.5 Дизайн-система: как совместить две темы

ScoreDeep — светлый фон `#f8f9fc`, акцент `#8B77E8`, скругления `rounded-[24px]…[32px]`, «капсульные» кнопки, шрифтовые веса `font-black`. hsk-trainer — тема на CSS-переменных с акцентом `#2e7d32`, `--bg-primary` как `--accent-light`, тёмная тема через класс `.dark`.

Решение: **UI пишем на Tailwind в стиле ScoreDeep**, а перенесённую CSS-переменную логику оставляем только внутри `.chinese-scope` для компонентов, где это оправдано (карточки уроков, прогресс-бары с уровнями).

| Токен hsk-trainer | Значение | Аналог в ScoreDeep |
| --- | --- | --- |
| `--accent-color` | `#2e7d32` (+ `.accent-teal/purple/pink/orange`) | `#8B77E8` (единый акцент) |
| `--accent-light` | `#e8f5e9` | `bg-[#8B77E8]/10` |
| `--accent-dark` | `#1b3b1f` | `text-gray-900` / `bg-[#1a1a2e]` |
| `--bg-primary` | `var(--accent-light)` | `bg-[#f8f9fc]` |
| `--surface` | `#f5f5f5` | `bg-white` / `bg-gray-50` |
| `--border` | `#e0e0e0` | `border-gray-100` |
| `HSK_LEVEL_COLORS[1..5]` | `#4caf50 #319795 #7e57c2 #d46b7a #ff9800` | **оставляем как есть** — это смысловая шкала уровней |
| `--font-scale` (small/default/large) | `0.875 / 1 / 1.125` | оставляем: масштаб корневого `html` только внутри `.chinese-scope` |

Тёмная тема ScoreDeep сейчас отсутствует (`settings/page.tsx` хранит `isDark` только в `useState`). Предложение: в M6 включить реальную тёмную тему для всего приложения (класс `dark` на `<html>` + `@custom-variant dark` Tailwind 4), и тогда перенесённые стили hsk-trainer заработают без переделки. До этого — только светлая.

---

## 3. Карта переноса: файл → файл

Легенда: **COPY** — переносится почти дословно (правятся только импорты/типы); **PORT** — логика сохраняется, разметка/стили переписываются; **REWRITE** — переписывается по смыслу; **DROP** — не переносится.

### 3.1 Ядро (без UI)

| hsk-trainer | Что делает | scoreDeep | Тип | Этап |
| --- | --- | --- | --- | --- |
| `src/types/index.ts` | Все доменные типы (слова, упражнения, уроки, чтение, экзамены, SRS, паки, прогресс) | `src/features/chinese/types.ts` | COPY (+ убрать импорт из `@/constants`, положить enum в тот же файл/constants) | M1 |
| `src/constants/index.ts` | `HSKLevel`, `ExerciseType`, `HSK_LEVEL_COLORS`, `REVIEW_MODES`, `WORD_COUNT_OPTIONS`, `STROKE_FILTERS`, `LESSON_PAGE_TYPES`, `PRESET_GOALS`, `THEMES`, `FONT_SIZES` | `src/features/chinese/constants.ts` | COPY (иконки `lucide-vue-next` → имена, сами иконки в компонентах) | M1 |
| `src/constants/shuffle.ts` | Перемешивание | `features/chinese/constants.ts` (или `services/random.ts` + seeded PRNG) | COPY + добавить `mulberry32(seed)` | M1 |
| `src/db/db.ts` | Схема IndexedDB на `idb` (`openDB`): БД `HSK_Trainer`, версия 12, 16 хранилищ, миграции v11 (`permanentlyUnlockedLessons`) и v12 (`packs`, `cards`) | `features/chinese/db/db.ts` | COPY (имя БД `scoredeep-chinese`, версия 1) | M1 |
| `src/db/helpers.ts` | CRUD-хелперы, прогресс, достижения | `features/chinese/db/repository.ts` | PORT + слить с логикой сторов | M1 |
| `src/services/generators/index.ts` | Генерация 8 типов упражнений из слов/грамматики | `features/chinese/services/generators.ts` | COPY (добавить `seed`) | M3 |
| `src/services/exam-generator/blueprints.ts` | Структура экзаменов HSK1–5 | `features/chinese/services/exam-generator/blueprints.ts` | COPY | M5 |
| `src/services/exam-generator/question-bank.ts` | Банк вопросов из данных | `…/question-bank.ts` | COPY | M5 |
| `src/services/exam-generator/generators.ts` | Сборка секций listening/reading/grammar/writing | `…/generators.ts` | COPY (+seed) | M5 |
| `src/services/exam-generator/index.ts`, `types.ts` | Публичный API и типы | `…/index.ts`, `…/types.ts` | COPY | M5 |
| `src/services/assistantEngine.ts` | Локальный ассистент: интенты, поиск по базе, ответы | `features/chinese/services/assistant.ts` | REWRITE (DeepSeek + локальный fallback) | M6 |
| `src/services/tts.ts` | Озвучка через Capacitor TTS + веб-фолбэк | `features/chinese/services/tts.ts` | PORT (Web Speech API как основной) | M3 |
| `src/stores/appStore.ts` | Тема/акцент/шрифт/HSK-уровень | `state/useAppSettings.ts` | PORT | M1 |
| `src/stores/userStore.ts` | XP, streak, прогресс, цели, достижения, активность | `state/useProgress.ts` + `db/repository.ts` | PORT | M2 |
| `src/stores/vocabularyStore.ts` | Словарь: слова по уровню, статусы, «изучено» | `state/useVocabulary.ts` | PORT | M1 |
| `src/stores/lessonsStore.ts` | Уроки по уровню, разблокировки | `state/useLessons.ts` | PORT | M2 |
| `src/stores/grammarStore.ts` | Грамматика по уровню | `state/useGrammar.ts` | PORT | M4 |
| `src/stores/readingStore.ts` | Тексты и вопросы | `state/useReading.ts` | PORT | M4 |
| `src/stores/reviewStore.ts` | SRS-сессии, статистика ошибок | `state/useReview.ts` + `services/srs.ts` | PORT (SM-2 вынести в один модуль) | M3 |
| `src/stores/examStore.ts` | Генерация/сохранение/проверка экзаменов | `state/useExam.ts` | PORT | M5 |
| `src/stores/packsStore.ts` | Пользовательские колоды и карточки | `state/usePacks.ts` | PORT (SM-2 → `services/srs.ts`) | M4 |
| `src/layouts/MainLayout.vue` | Hotbar/Footbar/бургер | `src/app/(app)/layout.tsx` + `MobileNav` | REWRITE (навигация ScoreDeep) | M2 |

### 3.2 Экраны и компоненты

| hsk-trainer | Функциональность | scoreDeep | Тип | Этап |
| --- | --- | --- | --- | --- |
| `views/HomeView.vue` | Путь обучения: карточки уроков, разблокировка по предыдущему уроку/уровню, прогресс теории (70 %) + практики (30 %) | `app/(app)/chinese/lessons/page.tsx` + `components/lesson/LessonCard.tsx` | PORT | M2 |
| `views/StudyView.vue` | Режим изучения слов | `chinese/glossary` (вкладка «Учить») | PORT | M4 |
| `components/ui/LessonScreen.vue` (~42 КБ) | Постраничный урок: title → слова → грамматика → диалог → true/false → упражнения → завершение | `components/lesson/LessonScreen.tsx` + подкомпоненты страниц | PORT (разбить на 6 файлов) | M2 |
| `components/ui/LessonPage.vue` | Каркас страницы урока | `components/lesson/LessonPage.tsx` | PORT | M2 |
| `views/ReviewView.vue` | Настройка повторения: уровни, типы упражнений, темы, количество, режим (ошибки/SRS) | `chinese/review/page.tsx` | PORT | M3 |
| `views/ReviewSession.vue` | Сессия: прогресс, карточки, навигация, результаты, повтор ошибок | `chinese/review/session/page.tsx` | PORT | M3 |
| `components/review/ExerciseCard.vue` (~33 КБ) | Рендер 8 типов упражнений + проверка ответа + озвучка | `components/exercises/*` (по файлу на тип) + `ExerciseCard.tsx` (диспетчер) | PORT (декомпозиция) | M3 |
| `components/ui/CardExercise.vue` | Флеш-карточка | `components/exercises/Flashcard.tsx` | PORT | M4 |
| `views/ExamsView.vue` | Список/создание/завершённые экзамены | `chinese/exams/page.tsx` | PORT | M5 |
| `views/ExamSession.vue` | Прохождение экзамена, таймер, сохранение ответов, результат/разбор | `chinese/exams/[examId]/page.tsx` | PORT | M5 |
| `views/TextsView.vue` | Тексты с вопросами, режимы «все/прочитанные» | `chinese/reading/page.tsx` | PORT | M4 |
| `views/GlossaryView.vue` (~22 КБ) | Глоссарий 4 314 слов: фильтры по уровню/теме/статусу, поиск, озвучка, добавление в паки | `chinese/glossary/page.tsx` | PORT | M4 |
| `views/RadicalsView.vue` | 214 радикалов, фильтр по количеству черт | `chinese/radicals/page.tsx` | PORT | M4 |
| `views/PacksView.vue`, `PackEdit.vue`, `PackStudy.vue`, `SelectWordsView.vue` | Свои колоды: создание, редактирование, изучение, выбор слов из HSK | `chinese/packs/**` + `PackEditor.tsx` | PORT | M4 (edit/study — M6 при нехватке времени) |
| `views/ProfileView.vue` | Профиль: аватар, XP, streak, цели, достижения, активность, круговая статистика | `chinese/progress/page.tsx` + частично `/profile` | PORT | M2/M6 |
| `views/SettingsView.vue` | Тема, размер шрифта, цвет уровня | `/settings` (раздел «Китайский») | PORT | M6 |
| `views/AssistantView.vue` | Чат «Саша» + «сохранить в словарь» | `chinese/assistant/page.tsx` | REWRITE (DeepSeek, стриминг) | M6 |
| `components/ui/Hotbar.vue`, `Footbar.vue`, `BurgerMenu.vue` | Верхняя/нижняя навигация, выбор уровня | `MobileNav` (уже есть) + `LevelPicker.tsx` (шит) | REWRITE | M2 |
| `components/ui/SectionHeader.vue` | Заголовок секции + аватар | Tailwind-заголовки страниц | DROP | — |
| `components/ui/Toast.vue`, `ToastContainer.vue` | Уведомления | `ui/Toast.tsx` + `useToasts()` | PORT | M1 |
| `components/ui/SkeletonCard.vue` | Скелетоны загрузки | `ui/SkeletonCard.tsx` | PORT | M2 |
| `components/ui/CircleProgress.vue` | Круговой прогресс | `ui/ProgressRing.tsx` | PORT | M2 |
| `components/ui/GoalModal.vue` | Выбор целей обучения | `GoalSheet.tsx` | PORT | M6 |
| `components/ui/ActivityModal.vue` | Лог активности (heatmap) | `ActivityHeatmap.tsx` | PORT | M6 |
| `components/ui/StrokeOrder.vue`, `CharacterDrawing.vue` | Порядок черт, рисование иероглифа (`hanzi-writer`) | `ui/StrokeOrder.tsx`, `ui/CharacterDrawing.tsx` | PORT (`hanzi-writer` как `next/dynamic`, `ssr: false`) | M4 |
| `components/ui/GrammarLegend.vue` | Легенда цветов частей речи | `ui/GrammarLegend.tsx` | PORT | M4 |
| `components/ui/ConfirmModal.vue` | Подтверждение | `ui/Sheet.tsx` / `ConfirmDialog.tsx` | PORT | M2 |
| `components/ui/SettingsModal.vue` | Быстрые настройки | `/settings` | DROP (дубль) | — |
| `views/SplashScreen.vue` | Сплэш | — | DROP | — |
| `directives/ripple.ts`, `selectable.ts` | Ripple-эффект, «выдели текст → спросить Сашу» | `ui/ripple.css` (или Tailwind `active:scale`), хук `useTextSelection` | PORT частично | M6 |

**Важное уточнение по «выдели текст → ассистент»:** в hsk-trainer это `sessionStorage["assistantSelectedText"]` + переход на `/assistant` (`HomeView.handleSelectText`). В ScoreDeep аналог — `sessionStorage`/`useSearchParams` (`?q=...`). Рекомендуется `?q=` — ссылку можно шарить и она переживает перезагрузку.

---

## 4. Что улучшаем в самом ScoreDeep (замена заглушек реальными данными)

| Экран | Сейчас | Станет |
| --- | --- | --- |
| `/home` | Hero + статичный график «87 %», миссия «68 %» | Реальный streak/XP/минимальная дневная цель из `useProgress()`, график за 7 дней по `activityLog`, карточка-вход «Китайский» (уровень HSK, следующий урок, «повторить N слов») |
| `/dashboard` | Статичный SVG-график | График по фактическим данным (`progress.activityLog`, `completedExams`, `reviews`), разбивка по навыкам, точность ответов, тепловая карта активности |
| `/learn` | 4 хардкод-урока IELTS | Переключатель треков (Китайский / IELTS). Для китайского — реальный путь уроков `HomeView`-логики: 200 уроков, замки по уровням, прогресс теории+практики |
| `/practice` | 4 статические карточки навыков | Табы как в `PracticeView`: «Повторение» (SRS-настройка), «Тексты», «Экзамены» + существующие IELTS-разделы как отдельный трек |
| `/library` | Заглушка | Глоссарий (4 314 слов), грамматика (161), радикалы (214), свои колоды |
| `/profile` | Статичные поля | XP, streak, достижения, цели, активность, время в приложении, разбивка по уровням |
| `/settings` | Переключатели без эффекта | Реальные: тема (светлая/тёмная), размер шрифта, уровень HSK, акцент по уровню, уведомления, режим ИИ (`server/local/mock`), ключ DeepSeek (в режиме `local`), очистка локальных данных, экспорт/импорт прогресса (JSON) |
| `EssayChecker` | `USE_CLIENT_MOCK = true` | `NEXT_PUBLIC_USE_CLIENT_MOCK` из env; реальный вызов `/api/ai/check-essay` (DeepSeek), стриминг не нужен — JSON-ответ; локальный мок сохраняется как офлайн-режим |
| `MobileNav` | 5 табов, китайского нет | 5 табов сохраняем; вход в китайский блок — карточки на `/home` и `/learn` + `LevelPicker` в шапке хаба. Альтернатива (если нужен отдельный таб) — заменить «Библиотека» на «Китайский», а библиотеку перенести внутрь |
| `api_backup/` | ~~Мёртвый каталог~~ удалён в M0b; мок-логику переносим в `lib/ai/mock.ts` на этапе M6 |

**Дополнительные улучшения относительно hsk-trainer (не просто паритет):**

1. **Единый SM-2** (`services/srs.ts`) вместо двух реализаций.
2. **Детерминированные генераторы** (seed) — можно пересдать «тот же экзамен» и воспроизвести баг.
3. **Полнотекстовый поиск** по словам с нормализацией пиньиня (без тонов), латиницы и иероглифов.
4. **Прогресс-синк**: экспорт/импорт JSON, чтобы переносить прогресс между устройствами без бэкенда.
5. **Серверный ИИ** (у DeepSeek-ключа нет риска утечки в бандл) — то, чего в hsk-trainer не было вообще.
6. **Кэш данных версионирован** (`meta.json`), обновление контента без переустановки APK.
7. **Доступность**: `aria-label` на иконочных кнопках, фокус-ловушки в модалках, контраст текста (в hsk-trainer много `#666` на `#f5f5f5`).

---

## 5. Переход на DeepSeek (env + API)

> Контракт сверен с официальной документацией DeepSeek 12.08.2026: `base_url = https://api.deepseek.com`, эндпоинт `POST /chat/completions`, актуальные модели — `deepseek-flash` (DeepSeek-V4.1-Flash-1017, поддерживает тексты + vision) и `deepseek-v4-pro`; старые имена `deepseek-chat`/`deepseek-reasoner` в актуальной документации **отсутствуют** (легаси-алиасы `deepseek-v4-flash`, `deepseek-v4-flash-vision-exp` принимаются). Перед M6 контракт перепроверить — имена моделей у провайдера меняются чаще, чем что-либо ещё.

### 5.1 Контракт окружения

`.env.local` (не в git) + `.env.example` (в git, без значений):

```dotenv
# DeepSeek (OpenAI-совместимый API)
DEEPSEEK_API_KEY=
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-flash
DEEPSEEK_MODEL_SMART=deepseek-v4-pro
# thinking включён у DeepSeek по умолчанию; для репетитора/проверки эссе он не нужен:
# disabled экономит токены и делает temperature предсказуемой
DEEPSEEK_THINKING=disabled

# server = запросы идут через Next route handlers (ключ на сервере)
# local  = браузер вызывает DeepSeek напрямую (ключ вводит пользователь, нужен для static APK)
# mock   = офлайн-заглушки (демо, тесты, сборка без сети)
AI_MODE=server
NEXT_PUBLIC_AI_MODE=server

# временный флаг совместимости для EssayChecker (пока не переедет на lib/ai)
NEXT_PUBLIC_USE_CLIENT_MOCK=false
```

Правила:
* `YANDEX_API_KEY`, `YANDEX_FOLDER_ID`, `YANDEX_AGENT_ID` — **удалить** из `.env.local` (в коде они не используются, но ключ лежит в открытом виде — рекомендуется отозвать в консоли Yandex Cloud).
* Валидация: `lib/ai/config.ts` бросает понятную ошибку `DEEPSEEK_API_KEY is not set` только при `AI_MODE=server`; при `AI_MODE=mock` работает без ключа.
* Ключ никогда не попадает в клиентские компоненты: `DEEPSEEK_*` читаются только в `route.ts` (server). Для клиента — только `NEXT_PUBLIC_AI_MODE`.

### 5.2 Серверные роуты

ScoreDeep уже зависит от `openai@7.45.1` — DeepSeek OpenAI-совместим, поэтому **новых зависимостей для ИИ не нужно**.

`src/lib/ai/client.ts` (server-only):

```ts
import OpenAI from "openai";

export function deepseek() {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) throw new Error("DEEPSEEK_API_KEY is not set");
  return new OpenAI({
    apiKey,
    baseURL: process.env.DEEPSEEK_BASE_URL ?? "https://api.deepseek.com",
  });
}

export const MODEL = process.env.DEEPSEEK_MODEL ?? "deepseek-flash";
export const MODEL_SMART = process.env.DEEPSEEK_MODEL_SMART ?? "deepseek-v4-pro";

// thinking у DeepSeek включён по умолчанию (effort = high) и отключает temperature.
// Для репетитора/проверки эссе нужен быстрый детерминированный ответ → disabled.
export const thinking = {
  thinking: { type: process.env.DEEPSEEK_THINKING ?? "disabled" },
} as Record<string, unknown>;
```

| Роут | Метод | Тело | Ответ | Назначение |
| --- | --- | --- | --- | --- |
| `/api/ai/chat` | POST | `{ messages: {role,content}[], context?: {level?, word?, grammarId?, lessonId?} }` | `text/plain` (поток дельт) | Чат «Саша» |
| `/api/ai/check-essay` | POST | `{ essay, email?, examType?: "hsk" \| "ielts", taskPrompt? }` | `{ result: string, scores?: Record<string, number> }` | Проверка эссе (совместимо с текущим `EssayChecker`) |
| `/api/ai/translate` | POST | `{ text, from?: "zh" \| "ru" \| "en", to }` | `{ translation, pinyin? }` | Кнопка «перевести» в глоссарии/чтении |
| `/api/ai/health` | GET | — | `{ ok, mode, model }` | Диагностика ключа в настройках |

Пример потокового чата (Next 16, App Router):

```ts
// src/app/api/ai/chat/route.ts
import { deepseek, MODEL, thinking } from "@/lib/ai/client";
import { buildChatMessages } from "@/lib/ai/prompts";

export async function POST(req: Request) {
  const { messages, context } = await req.json();
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "messages is required" }, { status: 400 });
  }

  const stream = await deepseek().chat.completions.create({
    model: MODEL,
    temperature: 0.4, // действует только при thinking: disabled
    max_tokens: 1200,
    stream: true,
    messages: buildChatMessages(messages, context),
    ...thinking, // { thinking: { type: "disabled" } } — в типах SDK поля нет, поэтому spread
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const delta = chunk.choices[0]?.delta?.content;
          if (delta) controller.enqueue(encoder.encode(delta));
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
```

Обработка ошибок (`lib/ai/errors.ts`) — единая карта по официальным кодам DeepSeek:

| HTTP | Смысл у DeepSeek | Текст для пользователя |
| --- | --- | --- |
| `400` | неверный формат тела запроса | «Внутренняя ошибка запроса» (лог в консоль) |
| `401` | неверный API-ключ | «Ключ DeepSeek неверный или отозван» |
| `402` | **закончился баланс** | «На балансе DeepSeek нет средств» |
| `422` | неверные параметры запроса | «Модель отклонила параметры» |
| `429` | слишком много запросов / превышен конкурентный лимит | «Слишком часто, попробуйте через минуту» |
| `500`/`503`/`504` | сбой/перегрузка на стороне DeepSeek | «Сервис ИИ недоступен, попробуйте позже» |
| таймаут клиента (30–60 с) | — | «Ответ не пришёл, повторить?» |

Клиент показывает текст из `error`, а не «Ошибка сервера»; при `401/402` в режиме `local` — ссылка на ввод ключа в настройках.

### 5.3 Клиентская абстракция и три режима

`lib/ai/transport.ts` (client) — один интерфейс `sendChat()`, `checkEssay()`, `translate()`, реализация выбирается по `NEXT_PUBLIC_AI_MODE`:

| Режим | Как работает | Ключ | Когда |
| --- | --- | --- | --- |
| `server` | `fetch("/api/ai/...")` | на сервере | веб/VPS — **рекомендуемый** |
| `local` | прямой `fetch("https://api.deepseek.com/chat/completions")` из браузера, ключ пользователя из `localStorage["scoredeep_deepseek_key"]` | у пользователя | static APK, локальная разработка без сервера |
| `mock` | локальные ответы (`lib/ai/mock.ts`), офлайн-база знаний | — | демо, отсутствие сети/ключа |

Риски `local`: ключ виден в DevTools и хранится в открытом виде на устройстве; возможны CORS-ограничения DeepSeek при вызове из браузера. Поэтому `local` — только для персонального APK-использования, и это нужно явно написать в настройках. Для продакшена — `server`.

### 5.4 Capacitor / APK: три варианта и рекомендация

Сейчас `capacitor.config.ts` ждёт `out`, но Next собирается в `.next` — APK «пустой». При включении `output: "export"` в Next 16 **route handlers и серверные функции не работают**, значит `/api/ai/*` в APK недоступен.

| Вариант | Как | Плюсы | Минусы |
| --- | --- | --- | --- |
| **A. `server.url` (рекомендуется)** | `output: "export"` + Capacitor `server: { url: "https://<домен>" }` — APK открывает хостед-версию | ключ DeepSeek на сервере, обновления без переустановки, всё работает | нужен интернет и хостинг |
| **B. Static + `AI_MODE=local`** | `output: "export"`, ИИ вызывается из браузера с ключом пользователя | полностью автономно, без хостинга | ключ на устройстве, возможный CORS, ИИ недоступен без ключа |
| **C. Static + `AI_MODE=mock`** | всё офлайн, ИИ — заглушки + офлайн-база знаний | работает всегда | нет реального ИИ |

План: реализовать A как основной сценарий, B — как «режим эксперта» в настройках, C — как fallback. В `next.config.ts` решение об `output: "export"` должно приниматься по env (`next build` для веба без export, `NEXT_OUTPUT=export next build` для APK) — иначе теряются API-роуты на сервере.

### 5.5 Миграция с Yandex и честные ограничения

* Yandex-переменные в коде не используются → миграция сводится к удалению строк из `.env.local` и добавлению DeepSeek-переменных.
* **Vision у DeepSeek есть, но не у всех моделей.** По документации `deepseek-flash` поддерживает изображения, а `deepseek-v4-pro` — нет; отдельно продаются OCR/File-parsing API (~$0.225 за 1 000 страниц) и TTS/ASR API. Значит сценарии «камера → карточка» (`Card.source: 'camera'`) и «фото эссе» **технически реализуемы** без Yandex. В M0–M6 они не входят (сначала паритет с hsk-trainer), но это опциональная веха **M7**, а не «невозможно» — это лучший новостной пункт относительно исходного плана.
* **Модели и режим мышления (сверено 12.08.2026).** Актуальные имена — `deepseek-flash` (по умолчанию: контекст 1M, до 384K выхода, JSON output, tool calls, vision) и `deepseek-v4-pro` (умнее, дороже, без vision). Thinking mode **включён по умолчанию** с `effort=high`: модель сначала отдаёт CoT в поле `reasoning_content`, а `temperature`/`presence_penalty`/`frequency_penalty` в этом режиме **игнорируются**. Для репетитора и проверки эссе это лишние токены и задержка → передаём `thinking: { type: "disabled" }` (в OpenAI-формате; в JS SDK — spread поверх параметров, т.к. в типах поля нет). Если понадобится «глубокий разбор ошибок» — включаем thinking точечно для `deepseek-v4-pro`.
* **Бюджет.** Цены за 1M токенов: `deepseek-flash` $0,15/$0,60 (cache-miss/out, off-peak) и $0,30/$1,20 (peak), `deepseek-v4-pro` — в 4,4/3,3 раза дороже; peak = 01–04 и 06–10 UTC по будням, иначе off-peak (вдвое дешевле). Для оценки: одно сообщение ассистента ≈ 1–3 тыс. токенов → сотни сообщений за центы. Кэш-хиты в 50 раз дешевле входа → стабильный системный промпт стоит держать префиксом (DeepSeek кэширует по префиксу).
* Перед M6 нужен шаг «верификация контракта»: `/api/ai/health` реальным ключом, проверка **актуальных имён моделей**, поведения `thinking`, поля `choices[0].delta.content` при стриминге (`reasoning_content` при включённом thinking), лимитов и текстов ошибок.

### 5.6 Ассистент «Саша» (DeepSeek + локальная база)

Порт `assistantEngine.ts` не «как есть», а как двухступенчатая схема:

1. **Локальный слой (офлайн, без ключа):** `assistant-knowledge.json` — интенты, собранные скриптом `build-assistant-knowledge.mjs` из `grammar_all.json` (161 правило), `lessonTopics.json` (200 уроков), `hsk-reading.json`, `radicals.json` + соответствие «тема → слова». Отвечает мгновенно на типовые вопросы: «что значит 爱», «объясни 是», «дай пример HSK2 про путешествия».
2. **ИИ-слой (DeepSeek):** системный промпт (RU-ответ + 中文 примеры, уровень HSK пользователя, формат markdown) + RAG-контекст: найденные локальным слоем карточки слов/правил/уроков передаются в `context`, чтобы модель не выдумывала.
3. **Fallback:** ошибка/нет ключа → ответ локального слоя + плашка «офлайн-ответ».

Промпт-каркас (`lib/ai/prompts.ts`):

```
Ты — Саша (萨莎), преподаватель китайского. Отвечай по-русски, примеры — иероглифы + пиньинь + перевод.
Уровень ученика: HSK {level}. Не используй лексику выше уровня, если не попросят.
Если в контексте есть слова/правила/уроки — опирайся на них, не противоречь.
Структура ответа: короткое объяснение → 2–3 примера → мини-упражнение.
```

Кнопка «Сохранить» в чате (`AssistantView.saveItem` сейчас просто тост) должна стать реальной: извлечь слово → добавить в колоду `packs` c `source: 'ai'`.

### 5.7 Проверка эссе

* Контракт `/api/ai/check-essay` сохраняется (`{essay,...}` → `{result}` markdown), поэтому `EssayChecker` правится минимально: `USE_CLIENT_MOCK` → из env, URL → `/api/ai/check-essay`, `email` больше не обязателен (оставляем в форме как есть, чтобы не ломать UX лендинга).
* Промпт: критерии зависят от `examType`. Для `ielts`: Task Response / Coherence / Lexical / Grammar + итоговый балл (как в текущем моке). Для `hsk`: 词汇 / 语法 / 结构 / 内容 + рекомендации, ответ по-русски с 中文-примерами.
* Так как проверка эссе должна быть стабильной, запрос идёт с `thinking: { type: "disabled" }` и `temperature: 0.2`; баллы можно просить в структурированном виде через `response_format: { type: "json_object" }` (DeepSeek поддерживает JSON output) — тогда `scores` не придётся парсить регулярками.
* Ограничения: 280 слов на лендинге — оставить клиентскую валидацию + серверную (`essay.length` ≤ ~8 000 символов), чтобы не жечь токены.
* Ответ — markdown, рендерится уже подключённым `react-markdown` + `remark-gfm`.
* Если ответ обрывается по `max_tokens` (`finish_reason: "length"`), сервер возвращает `{ result, truncated: true }`, а UI показывает «разбор сокращён».

---

## 6. Вехи (M0–M6)

Каждая веха заканчивается работающим `npm run build` и ручным прогоном чек-листа. Коммит — после вехи; ветка `feat/chinese-<Mx>`.

Вне текущего объёма: **M7 (опционально)** — vision/OCR («камера → карточка», фото эссе) на `deepseek-flash` или OCR-API, и серверный TTS вместо браузерного.

### 6.0 Фактический статус вех (обновлено 12.08.2026)

| Веха | Статус | Что реально сделано / осталось |
| --- | --- | --- |
| **M0a. Языковой режим + дизайн-система + консолидация** | ✅ **сделано** | переключатель 中文/EN (`features/language/**`, `LanguageSwitcher`), единые примитивы (`components/ui/*`), экраны на данных трека, `data-src/` + `reference/hsk-trainer-core/` + `docs/` внутри `scoreDeep`, `npm install` выполнен |
| **M0b. Гигиена репозитория и данные** | 🟡 почти готово | Сделано: `api_backup` удалён, `.env.example` без Yandex, `next.config.ts` (`output` по env, `images.unoptimized`), линт и типы чистые. Осталось: `scripts/chinese/build-data.mjs` → `public/chinese-data/*` из `data-src/` |
| **M1. Фундамент китайского модуля** | ⏳ ждёт M0b | `features/chinese/**` + маршрут `/chinese` (хаб со счётчиками), `idb@8` |
| **M2–M5** | ⏳ | уроки → повторения/упражнения → справочники/паки → экзамены HSK |
| **M6. DeepSeek + полировка** | ⏳ нужен ключ | `lib/ai/**`, `/api/ai/*`, ассистент, `EssayChecker`, тёмная тема, реальные `/profile` и `/dashboard` |
| **M7. Vision/OCR/TTS (опц.)** | 💤 бэклог | после M6 |

Инвариант, который теперь соблюдён и должен соблюдаться дальше: **новый код живёт только в `scoreDeep`**, `hsk-trainer` читается как справочник (`reference/hsk-trainer-core/`), а данные берутся из `data-src/`.

### M0a. Языковой режим, дизайн-система и консолидация (✅ сделано, ~0,5 дня)

Задачи (выполнены):
1. `features/language/`: `languages.ts` (каталог `zh`/`en`, `LanguageCode`, `LANGUAGE_STORAGE_KEY = "scoredeep_language"`, `DEFAULT_LANGUAGE = "en"`), `LanguageProvider.tsx` (контекст на `useSyncExternalStore` — без `setState` в эффектах, синхронизация между вкладками, `html[data-language]`), `curriculum.ts` (по каждому языку: экзамен, заголовок, миссия со стадиями, уроки, навыки, лексика, план на день, прогресс по навыкам).
2. `components/layout/LanguageSwitcher.tsx`: вариант `pill` (шапка приложения) и `card` (настройки, главная).
3. `components/ui/{Card,ProgressBar,Segmented,Toggle,Pill,SectionLabel}.tsx` — примитивы, повторяющие визуал ScoreDeep (белая карточка + `border-gray-100` + `shadow-sm`, акцент `#8B77E8`, микро-лейблы 10 px uppercase).
4. Подключение: `app/layout.tsx` (`LanguageProvider` вокруг `Header`/`children`/`Footer`), `Header` (переключатель + огонёк + аватар), `home` (блок «Язык обучения», динамический hero, миссия, теги), `learn` (уроки трека + сводка), `practice` (навыки трека, «скоро»-бейджи для китайских модулей), `library` (табы через `Segmented`, поиск, лексика трека), `settings` (карточка «Язык обучения» + `Toggle`), `dashboard` (план и навыки трека), `profile` (экзамен трека).
5. Консолидация: `data-src/` (5 JSON), `reference/hsk-trainer-core/` (`types`, `constants`, `db`, `services`, `stores`, `main.css`), `docs/INTEGRATION_PLAN.md`; `reference`/`data-src` исключены из `tsconfig.json` и `eslint.config.mjs`.
6. Убрано чтение `localStorage` через `setState` в эффектах (правило React 19 `react-hooks/set-state-in-effect`): новый хук `src/lib/useStoredValue.ts` на `useSyncExternalStore`, `notifyStoredChange()` в `lib/auth.ts` (`login`/`logout`), на хук переведены `Header`, `(app)/layout.tsx`, `app/page.tsx`, `profile`.

Приёмка (проверено):
- [x] `npx tsc --noEmit` — без ошибок.
- [x] `npm run build` — 16 маршрутов; `next start` отдаёт 200 на `/`, `/home`, `/learn`, `/practice`, `/library`, `/settings`, `/dashboard`, `/profile`, `/login`.
- [x] В HTML есть `data-language="en"` и переключатель (`aria-label="Язык обучения"`).
- [x] Переключение языка меняет содержимое home / learn / practice / library / settings / dashboard / profile.
- [x] `npx eslint` — 0 замечаний. Исторический долг (11 ошибок в `app/api_backup/check-essay-mock`, `components/sections/EssayChecker.tsx` и `components/sections/mobile/*`) закрыт в M0b.

### M0b. Гигиена репозитория и данные (0,5 дня) — выполнено, кроме п. 1

Задачи:
1. ⏳ `scripts/chinese/build-data.mjs` → `public/chinese-data/*` из **`data-src/`** (`hsk_all.json`, `grammar_all.json`, `lessonTopics.json`, `hsk-reading.json`, `radicals.json`).
2. ✅ `src/app/api_backup/**` удалён (попадал в сборку как маршрут `/api_backup/check-essay-mock` и ломал `npm run lint`); вместе с ним удалены неиспользуемые `components/sections/LeadForm.tsx`, `src/data/reminders.json` и 9 ассетов из `public/` без ссылок.
3. ✅ `.env.example` с переменными DeepSeek (`DEEPSEEK_API_KEY`, `DEEPSEEK_BASE_URL`, `DEEPSEEK_MODEL`, `AI_MODE`), Yandex-переменные остались только в локальном `.env.local`, `.env*` в `.gitignore` (кроме `!.env.example`).
4. ✅ `next.config.ts`: `output: "export"` + `images.unoptimized` включаются по `NEXT_OUTPUT=export`; кросс-платформенный запуск — `npm run build:static` (`scripts/build-static.mjs`). `outputFileTracingRoot` не потребовался.
5. ✅ `README.md` обновлён: запуск, `npm run build:static` для APK, `.env.example`, что такое `data-src/`, `reference/`, `docs/`.
6. ✅ Линт-долг закрыт: `EssayChecker` переведён на `useStoredValue` вместо `setState` в эффекте, убраны `any`, экранированы кавычки, `Math.random` в рендере заменён детерминированной волной.

Приёмка:
- [x] `npm run build` зелёный, 14 маршрутов (было 15 вместе с `api_backup`).
- [x] `npm run build:static` зелёный, статика в `out/` (142 файла) — путь для Capacitor работает.
- [ ] `public/chinese-data/meta.json` содержит счётчики 4 314 / 161 / 200 / 15 / 214.
- [ ] В бандле нет `hsk_all.json` (`grep` по `.next/static` → пусто).
- [x] `npm run lint` — 0 ошибок / 0 предупреждений (было 11 ошибок и 12 предупреждений).
- [x] `npm run typecheck` (`tsc --noEmit`) — чисто.

### M1. Фундамент китайского модуля (1–1,5 дня)

Задачи: `types.ts`, `constants.ts`, `db/db.ts` + `repository.ts`, `data/loader.ts`, `ChineseProvider`, `useAppSettings`, `useVocabulary`, `useToasts`, `ui/Toast.tsx`; маршрут `/chinese` (хаб-заглушка со счётчиками загруженных данных); перенос `shuffle.ts` + `mulberry32`.

Приёмка:
- [ ] `/chinese` открывается, данные из сети залились в IndexedDB, повторная загрузка не идёт (Network пуст).
- [ ] Смена уровня HSK в хабе сохраняется после перезагрузки.
- [ ] Проверка на чистом профиле (Application → Clear storage) проходит без ошибок в консоли.
- [ ] `tsc --noEmit` чистый.

### M2. Уроки и прогресс (2–3 дня)

Задачи: `useProgress`, `useLessons`, `LevelPicker`, `LessonCard`, `LessonScreen` + страницы урока (title/words/grammar/dialogue/truefalse/exercises/finish), разблокировки, XP/streak/цели, `ProgressRing`, `SkeletonCard`, интеграция в `/learn` (трек «Китайский») и `/home` (карточка-виджет).

Приёмка:
- [ ] Первый урок HSK1 проходится целиком, после завершения даётся XP и открывается урок 2.
- [ ] Перезагрузка посреди урока сохраняет позицию (или корректно начинается заново — поведение как в hsk-trainer).
- [ ] `/home` показывает реальные XP/streak, а не 87 %.
- [ ] Мобильная ширина 375 px: нет горизонтального скролла.

### M3. Повторение и упражнения (2–3 дня)

Задачи: `services/srs.ts` (единый SM-2), `services/generators.ts` (+seed), `services/tts.ts`, `/chinese/review` (настройка), `/chinese/review/session`, все 8 типов упражнений в `components/exercises/*`, `ExerciseCard`-диспетчер, вкладка «Повторение» в `/practice`.

Приёмка:
- [ ] Сессия из 20 слов генерирует все выбранные типы упражнений без дублей и без пустых вариантов.
- [ ] Ошибка возвращает карточку в конец сессии; режим «только ошибки» работает.
- [ ] SM-2: карточка с `quality<3` сбрасывает интервал, с `quality>=3` — растёт по `easeFactor` (юнит-тест).
- [ ] Озвучка работает в Chrome/Android WebView (Web Speech API), при отсутствии голоса — тихая деградация без падения.

### M4. Справочники: глоссарий, грамматика, чтение, радикалы, паки (3–4 дня)

Задачи: `useVocabulary` (поиск/фильтры), `useGrammar`, `useReading`, глоссарий с индексом и пиньинь-поиском, грамматика (161 правило, легенда частей речи), тексты (15 текстов с вопросами), радикалы (214, фильтр по чертам), паки (создание/изучение/выбор слов), `StrokeOrder` + `CharacterDrawing` через `hanzi-writer` (`dynamic(() => import(...), { ssr: false })`), `/library` в ScoreDeep = эти справочники.

Приёмка:
- [ ] Поиск «nihao», «nǐ hǎo», «你好», «привет» — все находят одно и то же слово.
- [ ] Фильтры уровня/темы/статуса комбинируются и сбрасываются.
- [ ] Радикалы: фильтр «3 черты» даёт непустой список, рендер иероглифа не падает без сети.
- [ ] Порядок черт работает офлайн (CDN `hanzi-writer-data` — либо заменить на локальный пакет, либо явно принять зависимость от CDN; **решение зафиксировать**).
- [ ] Колода создаётся, слова добавляются, изучение колоды проходит сессию.

### M5. Экзамены HSK 1–5 (2–3 дня)

Задачи: перенос `exam-generator/**`, `useExam`, `/chinese/exams` (список, создание по уровню/секциям), `/chinese/exams/[examId]` (таймер, навигация, сохранение черновика, проверка, разбор ошибок, повтор), вкладка «Экзамены» в `/practice`.

Приёмка:
- [ ] Экзамен HSK1 генерируется за < 1 с на среднем телефоне, все секции непустые.
- [ ] Перезагрузка страницы посреди экзамена восстанавливает ответы и таймер.
- [ ] Повторное открытие завершённого экзамена показывает разбор; «пересдать» создаёт новый с тем же seed.
- [ ] Балл считается по blueprints и совпадает с ручным пересчётом на тестовом экзамене.

### M6. ИИ (DeepSeek), настройки, полировка (2–3 дня)

Задачи: `lib/ai/{config,client,prompts,errors,transport,mock}.ts`, `/api/ai/*` (chat/check-essay/translate/health), `/chinese/assistant` (стриминг, RAG-контекст, «сохранить в словарь»), `EssayChecker` на реальный роут, `/settings` (тема, шрифт, уровень, режим ИИ, ключ DeepSeek в режиме `local`, очистка данных, экспорт/импорт), `GoalSheet`, `ActivityHeatmap`, тёмная тема, перенос `SettingsView`-опций, `/profile` и `/dashboard` на реальные данные.

Приёмка:
- [ ] `/api/ai/health` с реальным ключом → `{ ok: true, model: "deepseek-flash" }`.
- [ ] Чат отвечает потоком, обрыв соединения не ломает UI (кнопка «повторить»).
- [ ] `AI_MODE=mock` (сборка без ключа) — приложение работает, чат отвечает офлайн.
- [ ] `EssayChecker` отправляет эссе и рендерит markdown-разбор; мок-режим не делает сетевых запросов.
- [ ] Очистка данных в настройках удаляет IndexedDB и localStorage и перезагружает приложение в чистое состояние.
- [ ] Экспорт прогресса → импорт на другом профиле восстанавливает XP/streak/уроки.

### 6.1 Итоговый чек-лист приёмки всего проекта

- [ ] `npm run build` и `npx tsc --noEmit` без ошибок; `npm run lint` — без новых предупреждений.
- [ ] Ни один экран ScoreDeep не показывает хардкод-цифры (87 %, 68 %, 4 урока).
- [ ] Все данные — из `public/chinese-data` → IndexedDB; сеть нужна только для ИИ.
- [ ] Ключ DeepSeek отсутствует в клиентском бандле (`grep DEEPSEEK_API_KEY .next/static` → пусто).
- [ ] Работает на 375 px и на десктопе; тап-таргеты ≥ 44 px.
- [ ] `README.md` обновлён: как запускать, как собрать данные, как включить ИИ, как собрать APK.

---

## 7. Риски и способы снижения

| Риск | Вероятность | Влияние | Снижение |
| --- | --- | --- | --- |
| Перенос `LessonScreen.vue` (42 КБ) и `ExerciseCard.vue` (33 КБ) «как есть» → неподдерживаемый React-монолит | Высокая | Средн. | Жёсткая декомпозиция по типам упражнений/страницам, каждая часть ≤ 200 строк, ревью после M2/M3 |
| Расхождение поведения SRS после объединения двух SM-2 | Средн. | Высок. | Юнит-тесты на `services/srs.ts` с эталонными парами из `reviewStore` и `packsStore` |
| IndexedDB в приватном режиме/при переполнении квоты | Средн. | Высок. | Обработка `QuotaExceededError`, деградация в in-memory режим + предупреждение в UI |
| `hanzi-writer-data` с CDN недоступен офлайн (APK) | Высокая | Низк. | Решить в M4: либо локальный пакет данных, либо скрывать блок черт без сети |
| DeepSeek API: нет ключа / лимиты / изменение контракта | Средн. | Высок. | `AI_MODE=mock` по умолчанию при отсутствии ключа, `/api/ai/health`, ошибки с человеческим текстом |
| CORS при `AI_MODE=local` | Средн. | Средн. | Документировать; при блокировке — оставить только `server` |
| `output: "export"` ломает API-роуты | Высокая (если включить безусловно) | Высок. | `output` по env, разные команды сборки для веба и APK |
| Дублирование данных в репозитории (копия JSON из hsk-trainer) | Средн. | Низк. | Данные живут только в `public/chinese-data`, скрипт — единственный производитель; в репозиторий коммитим результат (нужен для офлайн-сборки) |
| Размер бандла из-за тяжёлых зависимостей | Средн. | Средн. | `hanzi-writer` и markdown — только через `dynamic import`; проверка `next build` размеров чанков |
| Потеря прогресса пользователей ScoreDeep при смене схемы `/learn` | Низк. | Средн. | Старые IELTS-моки не хранят прогресс, миграции не нужны; но `localStorage`-ключи ScoreDeep не удалять |
| Правовые ограничения на контент HSK (источник данных) | Низк. | Высок. | Уточнить происхождение `hsk_all.json` перед публичным релизом |

---

## 8. Открытые вопросы (нужно решение до старта соответствующей вехи)

1. **Режим APK** — A (`server.url`), B (`local` ключ) или C (mock)? От этого зависит M0 и M6. *Рекомендация: A.*
2. **Ключ DeepSeek** — предоставить до M6; до этого `/api/ai/*` пишутся с плейсхолдерами и тестируются в `mock`.
3. ~~**Источник данных** — оставляем `hsk-trainer/src/data` как внешний каталог или копируем JSON в `scoreDeep/data-src/`?~~ **ЗАКРЫТ (v1.2):** JSON скопированы в `scoreDeep/data-src/`, `build-data.mjs` читает только их; `hsk-trainer` в сборке не участвует.
4. **Таб-навигация** — сейчас в шапке есть переключатель 中/EN, а таб «Библиотека» один на оба языка. Меняем ли таб «Библиотека» → «中文» при выборе китайского (и «English» при английском) или оставляем общий? *Рекомендация: оставить общий таб, а внутри «Библиотеки» показывать лексику трека (как сделано в v1.2), переименование — на M4, когда появятся глоссарий/грамматика/паки.*
5. **Чтение без иероглифов-подсказок** — нужен ли режим «только пиньинь» / «скрыть перевод» (в hsk-trainer такого нет)?
6. **Vision/OCR** — нужен ли «камера → карточка» и проверка фото-эссе? Это возможно на `deepseek-flash` (vision) или через OCR-API DeepSeek, но выходит за M0–M6 → отдельная опциональная веха M7.
7. **Экспорт в `.apk`** — собираем локально через Android Studio или нужен CI-пайплайн?
8. **Языки интерфейса** — только русский (как сейчас) или нужен i18n? *v1.2 уточняет вопрос: переключатель в шапке меняет **язык обучения**, а не язык интерфейса; i18n UI остаётся отдельной задачей.*
9. **Язык обучения по умолчанию** — сейчас `en` (`DEFAULT_LANGUAGE`), чтобы не менять опыт IELTS-пользователей. Ставим `zh` для новых устройств / после релиза китайского блока?

---

## 9. Новые зависимости и итоговые команды

| Пакет | Версия | Зачем | Этап |
| --- | --- | --- | --- |
| `idb` | `^8.0.3` (та же, что в hsk-trainer) | IndexedDB (`openDB`), чтобы `db.ts`/`helpers.ts` портировались дословно | M1 |
| `hanzi-writer` | `^3.7.3` | Порядок черт, рисование | M4 |
| `fuse.js` (опционально) | `^7.1.0` | Нечёткий поиск, если ручного индекса не хватит | M4 |

Уже есть и переиспользуются: `openai@^7.45.1` (DeepSeek), `react-markdown` + `remark-gfm`, `lucide-react`, `@capacitor/core`/`@capacitor/android`/`@capacitor/cli@^8.6.0`.

Опционально (только для APK, если Web Speech API окажется недостаточно): `@capacitor-community/text-to-speech@^6.1.0` — как в hsk-trainer.

Отклонены: `vue`, `pinia`, `vue-router`, `uuid` (есть `crypto.randomUUID()`), `vue-advanced-cropper` (кроп для камеры — не нужен без vision), `vue-virtual-scroller` (заменяется постраничным рендером).

Команды:

```powershell
cd C:\Projects\progect-Integration-ScoreDeep\scoreDeep
npm install
node scripts/chinese/build-data.mjs      # генерация public/chinese-data
npx tsc --noEmit
npm run dev                               # http://localhost:3000
npm run build                             # веб (без export)
$env:NEXT_OUTPUT="export"; npm run build  # статическая сборка для APK
```

---

## 10. Итог

* **Что переносим:** весь движок обучения (4 314 слов, 161 правило, 200 уроков, 15 текстов, 214 радикалов, 8 типов упражнений, SRS, экзамены HSK1–5, свои колоды) — как `features/chinese/**` с чистым TS-ядром и React-UI в стиле ScoreDeep.
* **Что улучшаем в ScoreDeep:** убираем все хардкод-заглушки, связываем `/home`, `/learn`, `/practice`, `/library`, `/profile`, `/dashboard` с реальными данными, чиним `EssayChecker`, `api_backup`, `next.config.ts`, добавляем `.env.example` и рабочие настройки.
* **Что меняем в ИИ:** Yandex → DeepSeek через OpenAI-совместимый SDK, три режима (`server`/`local`/`mock`), ключ только на сервере, стриминг чата, RAG из локальной базы знаний.
* **Порядок:** M0 (гигиена+данные) → M1 (фундамент) → M2 (уроки/прогресс) → M3 (повторение) → M4 (справочники) → M5 (экзамены) → M6 (ИИ/настройки/полировка). Оценка суммарно ≈ 13–17 рабочих дней.
* **Блокер:** ключ DeepSeek для живой проверки на M6; до этого всё разрабатывается и тестируется в режиме `mock`.
