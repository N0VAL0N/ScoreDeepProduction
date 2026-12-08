/**
 * Языковой слой ScoreDeep: выбор языка обучения + контент трека.
 *
 * `LanguageProvider` должен стоять выше всех экранов (см. `app/layout.tsx`).
 * Доступ к выбору — через хук `useLanguage()`, контент — через `getTrack()`.
 */

export {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LANGUAGES,
  getLanguageMeta,
  isLanguageCode,
  readStoredLanguage,
  type LanguageCode,
  type LanguageMeta,
} from "./languages";

export { LanguageProvider, useLanguage } from "./LanguageProvider";

export {
  CURRICULUM,
  getTrack,
  type LanguageTrack,
  type Lesson,
  type LessonStatus,
  type LexiconEntry,
  type MissionStage,
  type PlanItem,
  type Skill,
  type SkillProgress,
} from "./curriculum";
