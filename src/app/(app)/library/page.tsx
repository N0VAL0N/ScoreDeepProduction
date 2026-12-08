"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { useLanguage } from "@/features/language/LanguageProvider";
import { getTrack } from "@/features/language/curriculum";
import { Card } from "@/components/ui/Card";
import { Segmented } from "@/components/ui/Segmented";
import { Pill } from "@/components/ui/Pill";

type LibraryTab = "words" | "rules" | "packs";

const TABS: { value: LibraryTab; label: string }[] = [
  { value: "words", label: "Слова" },
  { value: "rules", label: "Правила" },
  { value: "packs", label: "Мои паки" },
];

export default function LibraryPage() {
  const { language, meta } = useLanguage();
  const track = getTrack(language);
  const [activeTab, setActiveTab] = useState<LibraryTab>("words");
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();
  const words = track.lexicon.filter((item) => {
    if (!normalized) return true;
    return (
      item.word.toLowerCase().includes(normalized) ||
      item.translation.toLowerCase().includes(normalized) ||
      (item.reading ?? "").toLowerCase().includes(normalized)
    );
  });

  return (
    <div className="min-h-screen bg-[#f8f9fc] p-6 pb-24">
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Библиотека</h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
            {meta.native} · {track.exam}
          </p>
        </div>
        <Pill tone="brand">{meta.level}</Pill>
      </div>

      {/* Табы */}
      <Segmented
        options={TABS}
        value={activeTab}
        onChange={setActiveTab}
        stretch
        ariaLabel="Раздел библиотеки"
        className="mb-5"
      />

      {/* Поиск и фильтр */}
      <div className="flex gap-2 mb-6">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={language === "zh" ? "搜索 или перевод…" : "Поиск…"}
            className="w-full bg-white border border-gray-100 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-[#8B77E8]"
          />
        </div>
        <button className="w-12 h-12 bg-white rounded-xl border border-gray-100 flex items-center justify-center shrink-0 hover:bg-gray-50">
          <SlidersHorizontal size={18} className="text-gray-600" />
        </button>
      </div>

      {activeTab === "words" ? (
        <div className="flex flex-col gap-3">
          {words.map((item) => (
            <Card key={item.id} padding="sm" radius="md" className="flex justify-between items-center">
              <div className="min-w-0">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-bold text-gray-900">{item.word}</h3>
                  {item.reading ? (
                    <span className="text-[11px] font-bold text-[#8B77E8]">{item.reading}</span>
                  ) : null}
                </div>
                <p className="text-xs text-gray-500 truncate">{item.translation}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                {item.pos ? <Pill>{item.pos}</Pill> : null}
                <Pill tone="brand">{item.level}</Pill>
              </div>
            </Card>
          ))}

          {words.length === 0 ? (
            <Card padding="md" radius="md" className="text-center">
              <p className="text-xs text-gray-400 font-bold">Ничего не найдено</p>
            </Card>
          ) : null}
        </div>
      ) : (
        <Card padding="lg" radius="lg" className="text-center">
          <p className="text-sm font-black text-gray-900 mb-1">
            {activeTab === "rules" ? "Правила и грамматика" : "Мои паки"}
          </p>
          <p className="text-xs text-gray-400">
            Раздел подключаем к данным {meta.exam.split(" ")[0]} на следующей вехе — сейчас доступен вклад «Слова».
          </p>
        </Card>
      )}

      {/* Плавающая кнопка добавления */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-[#8B77E8] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#8B77E8]/40 hover:scale-105 transition-transform z-40">
        <Plus size={24} />
      </button>
    </div>
  );
}
