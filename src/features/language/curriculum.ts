import type { LanguageCode } from "./languages";

export type LessonStatus = "done" | "active" | "locked";

export type Lesson = {
  id: string;
  title: string;
  desc: string;
  progress: number;
  status: LessonStatus;
};

export type Skill = {
  key: string;
  title: string;
  desc: string;
  /** Если ссылки нет — модуль ещё не подключён, показываем бейдж */
  href?: string;
  badge?: string;
};

export type LexiconEntry = {
  id: string;
  word: string;
  /** Пиньинь / транскрипция (для китайского) */
  reading?: string;
  translation: string;
  pos?: string;
  level: string;
};

export type MissionStage = {
  label: string;
  value: number;
  locked?: boolean;
};

export type PlanItem = {
  id: string;
  title: string;
  done: boolean;
};

export type SkillProgress = {
  label: string;
  value: number;
};

export type LanguageTrack = {
  exam: string;
  /** Первая строка заголовка на главной */
  headlineTop: string;
  /** Акцентная (градиентная) часть заголовка */
  headlineAccent: string;
  /** Подпись над заголовком */
  headlineKicker: string;
  missionTitle: string;
  missionProgress: number;
  missionStages: MissionStage[];
  /** План на сегодня (дашборд) */
  plan: PlanItem[];
  /** Прогресс по навыкам (дашборд) */
  skillProgress: SkillProgress[];
  lessons: Lesson[];
  skills: Skill[];
  lexicon: LexiconEntry[];
  /** Пояснение под списком навыков (если нужно) */
  note?: string;
};

const zh: LanguageTrack = {
  exam: "HSK 1–6",
  headlineKicker: "Путь к цели",
  headlineTop: "千里之行，",
  headlineAccent: "始于足下.",
  missionTitle: "Сдать HSK 2",
  missionProgress: 42,
  missionStages: [
    { label: "Пиньинь и тоны", value: 100 },
    { label: "Слова HSK 1", value: 42 },
    { label: "Иероглифы", value: 0, locked: true },
  ],
  plan: [
    { id: "zh-p1", title: "词汇 · 20 слов HSK 1 (SRS)", done: true },
    { id: "zh-p2", title: "声调 · тренировка тонов", done: false },
    { id: "zh-p3", title: "阅读 · текст HSK 1", done: false },
  ],
  skillProgress: [
    { label: "词汇", value: 62 },
    { label: "听力", value: 48 },
    { label: "阅读", value: 35 },
  ],
  lessons: [
    {
      id: "zh-1",
      title: "HSK 1 · Приветствия и знакомство",
      desc: "你好 · 我叫… · 你是哪国人？",
      progress: 100,
      status: "done",
    },
    {
      id: "zh-2",
      title: "HSK 1 · Числа, даты и время",
      desc: "一到一百 · 今天几号 · 现在几点",
      progress: 60,
      status: "active",
    },
    {
      id: "zh-3",
      title: "HSK 1 · Семья и люди",
      desc: "爸爸 · 妈妈 · 朋友 · 老师",
      progress: 0,
      status: "locked",
    },
    {
      id: "zh-4",
      title: "HSK 2 · Покупки и еда",
      desc: "多少钱 · 太贵了 · 我要这个",
      progress: 0,
      status: "locked",
    },
  ],
  skills: [
    {
      key: "zh-vocabulary",
      title: "词汇 · Слова",
      desc: "4 314 слова HSK 1–6, интервальные повторения",
      badge: "M1",
    },
    {
      key: "zh-characters",
      title: "汉字 · Иероглифы",
      desc: "214 радикалов, порядок черт, пропись",
      badge: "M2",
    },
    {
      key: "zh-grammar",
      title: "语法 · Грамматика",
      desc: "161 правило с примерами и упражнениями",
      badge: "M3",
    },
    {
      key: "zh-reading",
      title: "阅读 · Чтение",
      desc: "15 адаптированных текстов с разбором",
      badge: "M3",
    },
  ],
  lexicon: [
    { id: "zh-1", word: "爱", reading: "ài", translation: "любить; любовь", pos: "v", level: "HSK 1" },
    { id: "zh-2", word: "爱好", reading: "àihào", translation: "увлечение, хобби", pos: "n", level: "HSK 1" },
    { id: "zh-3", word: "八", reading: "bā", translation: "восемь", pos: "num", level: "HSK 1" },
    { id: "zh-4", word: "爸爸", reading: "bàba", translation: "папа", pos: "n", level: "HSK 1" },
    { id: "zh-5", word: "白天", reading: "báitiān", translation: "день (светлое время суток)", pos: "n", level: "HSK 1" },
    { id: "zh-6", word: "百", reading: "bǎi", translation: "сто", pos: "num", level: "HSK 1" },
  ],
  note: "Данные HSK (4 314 слова · 161 правило · 200 уроков · 15 текстов) уже лежат в проекте — экраны подключаем по вехам M1–M4.",
};

const en: LanguageTrack = {
  exam: "IELTS Academic",
  headlineKicker: "Путь к цели",
  headlineTop: "Сначала одиноко, потом",
  headlineAccent: "Легендарно.",
  missionTitle: "Стать лучшей версией",
  missionProgress: 68,
  missionStages: [
    { label: "База", value: 100 },
    { label: "Практика", value: 45 },
    { label: "Прорыв", value: 0, locked: true },
  ],
  plan: [
    { id: "en-p1", title: "Утренняя разминка (Vocabulary)", done: true },
    { id: "en-p2", title: "Написать эссе (Task 2)", done: false },
    { id: "en-p3", title: "Практика Reading", done: false },
  ],
  skillProgress: [
    { label: "Writing", value: 65 },
    { label: "Reading", value: 80 },
    { label: "Listening", value: 40 },
  ],
  lessons: [
    {
      id: "en-1",
      title: "Введение в IELTS Academic",
      desc: "Формат экзамена, критерии оценки",
      progress: 100,
      status: "done",
    },
    {
      id: "en-2",
      title: "Writing Task 1: Графики",
      desc: "Как описывать тренды и данные",
      progress: 60,
      status: "active",
    },
    {
      id: "en-3",
      title: "Writing Task 2: Эссе",
      desc: "Структура, аргументация и связки",
      progress: 0,
      status: "locked",
    },
    {
      id: "en-4",
      title: "Reading: True/False/Not Given",
      desc: "Стратегии поиска ответов",
      progress: 0,
      status: "locked",
    },
  ],
  skills: [
    { key: "writing", title: "Writing", desc: "Эссе и письмо", href: "/practice/writing" },
    { key: "reading", title: "Reading", desc: "Тексты и вопросы", href: "/practice/reading" },
    { key: "listening", title: "Listening", desc: "Записи и ответы", href: "/practice/listening" },
    { key: "speaking", title: "Speaking", desc: "Диалог с экзаменатором", href: "/practice/speaking" },
  ],
  lexicon: [
    { id: "en-1", word: "Abundant", translation: "Изобилующий", pos: "adj", level: "C1" },
    { id: "en-2", word: "Mitigate", translation: "Смягчать", pos: "verb", level: "B2" },
    { id: "en-3", word: "Cohesion", translation: "Связность", pos: "noun", level: "B2" },
    { id: "en-4", word: "Paramount", translation: "Первостепенный", pos: "adj", level: "C1" },
  ],
};

export const CURRICULUM: Record<LanguageCode, LanguageTrack> = { zh, en };

export function getTrack(language: LanguageCode): LanguageTrack {
  return CURRICULUM[language];
}

