# reference/hsk-trainer-core

Справочная копия **не-UI части** проекта `hsk-trainer` (Vue 3 + Pinia), перенесённая в `scoreDeep`,
чтобы дальше работать в одной папке (см. `docs/INTEGRATION_PLAN.md`, раздел 6.0).

| Что | Откуда | Куда в ScoreDeep |
| --- | --- | --- |
| `types/index.ts` | доменные типы (слова, упражнения, уроки, чтение, экзамены, SRS, паки, прогресс) | `src/features/chinese/types.ts` |
| `constants/` | `HSKLevel`, `ExerciseType`, `HSK_LEVEL_COLORS`, `REVIEW_MODES`, `PRESET_GOALS`, `THEMES`, `shuffle.ts` | `src/features/chinese/constants.ts` (+ `mulberry32`) |
| `db/{db.ts,helpers.ts}` | схема IndexedDB на `idb` (`openDB`, БД `HSK_Trainer` v12, 16 хранилищ) + CRUD-хелперы | `src/features/chinese/db/{db.ts,repository.ts}` |
| `services/` | генераторы 8 типов упражнений, `exam-generator/**`, `assistantEngine.ts`, `tts.ts` | `src/features/chinese/services/**` |
| `stores/` | Pinia-сторы (логика прогресса, повторов, колод) | `src/features/chinese/state/**` (React-хуки) |
| `main.css` | исходная тема hsk-trainer (CSS-переменные) | справочник по токенам для `.chinese-scope` |

**Важно:**

* эти файлы **не компилируются** и **не линтуются** — они исключены в `tsconfig.json` (`"exclude": ["reference", …]`) и `eslint.config.mjs` (`globalIgnores`);
* часть файлов импортирует `vue`/`pinia` и алиасы hsk-trainer — держите это в голове, копируйте код в `src/features/chinese/**` и правьте импорты;
* данные (JSON) лежат отдельно, в `scoreDeep/data-src/` — их читает `scripts/chinese/build-data.mjs`.
