# ScoreDeep

Мобильное веб-приложение (Next.js 16 · React 19 · Tailwind 4 · Capacitor) для подготовки
к **IELTS Academic** и **китайскому языку (HSK 1–6)**. Один аккаунт, один интерфейс,
переключение языка обучения — в шапке (`中 / EN`) и в настройках.

## Быстрый старт

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # прод-сборка (серверная, с /api)
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
```

Сборка для APK (статический экспорт в `out/`, его забирает Capacitor):

```bash
npm run build:static   # NEXT_OUTPUT=export next build → out/
npx cap sync android
```

`npm run build` и `npm run build:static` — разные режимы: первый оставляет сервер
(нужен для route handlers `src/app/api/**` и ключа `DEEPSEEK_API_KEY`), второй
генерирует статику без сервера (`output: "export"`, `images.unoptimized`).

## Структура

| Путь | Что это |
| --- | --- |
| `src/app/(app)/**` | экраны приложения под авторизацией: `home`, `learn`, `practice`, `library`, `settings`, `dashboard`, `profile` |
| `src/app/page.tsx` | публичный лендинг |
| `src/features/language/**` | **язык обучения**: `languages.ts` (каталог), `LanguageProvider.tsx` (контекст на `useSyncExternalStore`), `curriculum.ts` (уроки/навыки/лексика/план по каждому языку) |
| `src/features/chinese/**` | китайский движок (появляется по вехам M1–M5, см. `docs/INTEGRATION_PLAN.md`) |
| `src/components/ui/**` | примитивы дизайн-системы: `Card`, `ProgressBar`, `Segmented`, `Toggle`, `Pill`, `SectionLabel` |
| `src/lib/useStoredValue.ts` | реактивное чтение `localStorage` (без `setState` в эффектах) |
| `scripts/build-static.mjs` | кросс-платформенный запуск статического билда (`NEXT_OUTPUT=export`) |
| `data-src/**` | исходные JSON контента (`hsk_all`, `grammar_all`, `lessonTopics`, `hsk-reading`, `radicals`) — источник для скрипта генерации данных |
| `reference/hsk-trainer-core/**` | справочная копия TS-ядра `hsk-trainer` для портирования; **не компилируется и не линтуется** |
| `docs/INTEGRATION_PLAN.md` | план интеграции, вехи M0–M7, чек-листы и риски |

## Язык обучения

* Выбор хранится в `localStorage["scoredeep_language"]` (`zh` \| `en`), по умолчанию — `en`.
* Хук `useLanguage()` → `{ language, meta, setLanguage, toggleLanguage, ready }`.
* Контент экранов берётся из `getTrack(language)`; `html[data-language]` позволяет точечно стилизовать под язык.
* Переключатель: `<LanguageSwitcher variant="pill" />` (шапка) и `variant="card"` (настройки, главная).

## Переменные окружения

Шаблон — `.env.example` (коммитится), реальные значения — `.env.local` (в `.gitignore`).

`DEEPSEEK_API_KEY`, `DEEPSEEK_BASE_URL`, `DEEPSEEK_MODEL`, `AI_MODE`
(`server` \| `local` \| `mock`) — этап M6, DeepSeek. Ключ живёт только на сервере.

## Проверки

`npm run typecheck`, `npm run lint` и `npm run build` должны проходить без ошибок —
это же условие приёмки вехи M0b в `docs/INTEGRATION_PLAN.md`.
