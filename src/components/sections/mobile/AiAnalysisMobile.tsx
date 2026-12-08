"use client";
import { useState } from "react";
import Image from "next/image";

const tabs = ["Listening", "Writing", "Speaking", "Reading"];

// Детерминированная «аудио-волна»: Math.random() в рендере даёт разные значения
// на сервере и клиенте (react-hooks/purity + рассинхрон гидрации).
const WAVE_HEIGHTS = Array.from({ length: 25 }, (_, i) => 25 + ((i * 37) % 70));

export function AiAnalysisMobile() {
  const [activeTab, setActiveTab] = useState("Writing"); // По умолчанию Writing, как было

  return (
    <section id="analysis" className="w-full py-16 px-6 bg-[#f8f4fb] relative overflow-hidden">
      <div className="mb-6">
        <h2 className="text-4xl font-black text-[#DC2A95]">ИИ анализ</h2>
      </div>

      {/* Табы */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors duration-200 border ${
              activeTab === tab 
                ? "bg-gradient-to-r from-[#FF42AF] to-[#755FF5] text-white border-transparent shadow-md"
                : "bg-white text-gray-500 border-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Карточка с контентом */}
      <div className="bg-white/90 backdrop-blur-md p-5 rounded-3xl shadow-sm border border-white/50 relative z-10 mb-6 min-h-[160px]">
        
        {/* 1. LISTENING (Аудио-волна) */}
        {activeTab === "Listening" && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#DC2A95] rounded-full flex items-center justify-center text-white shrink-0 text-xs">▶</div>
              <div className="w-full flex items-center gap-[2px] opacity-40 h-8">
                {WAVE_HEIGHTS.map((height, i) => (
                  <div key={i} className="w-full bg-[#DC2A95] rounded-full" style={{ height: `${height}%` }}></div>
                ))}
              </div>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-gray-400 px-2">
              <span>Part 1</span><span>Part 2</span><span>Part 3</span><span>Part 4</span>
            </div>
          </div>
        )}

        {/* 2. WRITING (Твой старый текст с ошибками) */}
        {activeTab === "Writing" && (
          <div className="text-[12px] text-gray-700 leading-relaxed">
            Remote work, <span className="bg-red-100 text-red-700 px-1 rounded border-b border-red-400">despite of</span> its flexibility, weakens team cohesion. If companies <span className="bg-yellow-100 text-yellow-700 px-1 rounded border-b border-yellow-400">would invest</span> in training, employees would adapt faster. Yet the amount of <span className="bg-purple-100 text-purple-700 px-1 rounded border-b border-purple-400">people</span> who prefer home offices keeps growing.
          </div>
        )}

        {/* 3. READING (True/False/Not Given) */}
        {activeTab === "Reading" && (
          <div className="text-[12px] text-gray-700 leading-relaxed">
            The study did not examine the long-term effects on adults.
            <br/><br/>
            <span className="bg-[#DC2A95]/10 text-[#DC2A95] px-1 border-b border-[#DC2A95]">Results were consistent across all age groups.</span>
            <br/><br/>
            The effect lasts into adulthood.
            <div className="flex gap-2 mt-3">
              <span className="px-3 py-1 rounded border border-gray-200 text-gray-500 text-[10px]">True</span>
              <span className="px-3 py-1 rounded border border-gray-200 text-gray-500 text-[10px]">False</span>
              <span className="px-3 py-1 rounded border border-[#DC2A95] text-[#DC2A95] bg-[#DC2A95]/5 text-[10px] font-bold">Not Given</span>
            </div>
          </div>
        )}

        {/* 4. SPEAKING (Заглушка) */}
        {activeTab === "Speaking" && (
          <div className="text-[12px] text-gray-700 leading-relaxed">
            <p className="mb-2 font-bold">Part 2: Individual long turn</p>
            <p>Describe something you own which is very important to you. You will have to talk about the topic for 1 to 2 minutes.</p>
            <span className="inline-block mt-2 bg-gray-100 text-gray-500 text-[10px] px-2 py-1 rounded">Оценка произношения в разработке</span>
          </div>
        )}
      </div>

      {/* Робот (общий для всех табов) */}
      <div className="relative w-full flex justify-center mb-6 -mt-10 z-20 pointer-events-none">
        <div className="absolute top-[-20px] w-[2px] h-6 bg-gradient-to-b from-transparent to-[#CF7DE8]"></div>
        <div className="relative w-32 h-32 rounded-full bg-[#f0e6f6] shadow-[0_0_30px_rgba(207,125,232,0.6)] flex items-center justify-center border-4 border-white">
          <div className="relative w-24 h-24">
             <Image src="/robot-ai-mobile.png" alt="AI Robot" fill unoptimized className="object-contain" />
          </div>
        </div>
      </div>

      {/* Список ошибок (динамический) */}
      <div className="flex flex-col gap-3 relative z-10">
        {(activeTab === "Listening" ? [
          { id: 1, err: "Вы услышали Tuesday, но в записи Thursday.", fix: "Tuesday → Thursday" },
          { id: 2, err: "Пропущено слово not.", fix: "is not" },
          { id: 3, err: "Артикль: '15 kg' (не '15 a kg').", fix: "15 kg" }
        ] : activeTab === "Writing" ? [
          { id: 1, err: "Despite без of.", fix: "Исправьте: despite its flexibility." },
          { id: 2, err: "После if нет would.", fix: "Исправьте: if companies invested." },
          { id: 3, err: "People исчисляемое, нужен number.", fix: "Исправьте: the number of people." }
        ] : activeTab === "Reading" ? [
          { id: 1, err: "В тексте нет данных о долгосрочном эффекте.", fix: "Ответ: Not Given" },
          { id: 2, err: "Сравнение 'across all age groups' — это факт.", fix: "Ответ: True" }
        ] : [
          { id: 1, err: "Оценка Speaking появится позже.", fix: "В разработке" }
        ]).map((item) => (
          <div key={item.id} className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-sm border border-white/50 flex gap-3 items-start">
            <div className="w-6 h-6 shrink-0 bg-[#DC2A95] text-white rounded-full flex items-center justify-center font-bold text-xs mt-0.5">
              {item.id}
            </div>
            <div>
              <h4 className="font-bold text-black text-sm">{item.err}</h4>
              <p className="text-gray-500 text-xs mt-1 font-medium">{item.fix}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}