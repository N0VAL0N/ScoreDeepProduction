"use client";

import { useState } from "react";
import Image from "next/image";
import { EssayChecker } from "./EssayChecker";

const tests = [
  { 
    id: 1, title: "Reading", sub: "ЧТЕНИЕ", img: "/express-reading.png", inside: "Тексты и вопросы",
    purpose: { title: "Смысл задания Reading", desc: "В этом разделе вам предстоит работать с тремя длинными текстами и ответить на 40 вопросов. Мы анализируем, как быстро вы находите ключевую информацию..." },
    example: { title: "Пример задания Reading", desc: "Вопрос (True/False/Not Given):\n'The author believes that remote work is the future.'\n\nТекст: 'While some enjoy remote work, most experts agree that office collaboration will remain essential.'\n\nОтвет: False." }
  },
  { 
    id: 2, title: "Writing", sub: "ПИСЬМО", img: "/express-writing.png", inside: "Эссе и письмо",
    purpose: { title: "Смысл задания Writing", desc: "Вы пишете отчет по графику (Task 1) и эссе на заданную тему (Task 2). Наш ИИ проверяет грамматику, лексику, связность текста и то, насколько полно вы раскрыли тему." },
    isWriting: true,
    example: { title: "", desc: "" } // <--- Фикс ошибки TS
  },
  { 
    id: 3, title: "Listening", sub: "АУДИРОВАНИЕ", img: "/express-listening.png", inside: "Записи и ответы",
    purpose: { title: "В разработке", desc: "Интеграция аудирования требует подключения сервисов распознавания речи..." },
    example: { title: "Пример задания Listening", desc: "Скоро здесь появятся реальные аудиотреки." }
  },
  { 
    id: 4, title: "Speaking", sub: "ГОВОРЕНИЕ", img: "/express-speaking.png", inside: "Диалог с экзаменатором",
    purpose: { title: "В разработке", desc: "Мы внедряем голосового ИИ-собеседника..." },
    example: { title: "Пример задания Speaking", desc: "Скоро здесь появится голосовой чат." }
  },
];

export function ExpressTest() {
  const [modalData, setModalData] = useState<{ title: string; content?: string; isWriting?: boolean } | null>(null);

  return (
    <>
      <section id="test" className="hidden md:block relative w-full py-24 bg-[#fdfbfe] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-white via-transparent to-[#f4e8f8] z-0"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16">
            <h2 className="text-5xl lg:text-6xl font-black text-[#DC2A95] mb-2">Экспресс-тест</h2>
            <h3 className="text-lg md:text-xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-[#FF42AF] to-[#755FF5]">
              Проверь уровень по четырём навыкам IELTS
            </h3>
          </div>

          <div className="relative pt-12">
            <div className="absolute top-[-80px] left-[-5%] w-[110%] h-[350px] pointer-events-none z-0 flex justify-center">
              <svg viewBox="0 0 1200 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-40">
                <path d="M 0 280 Q 600 -50 1200 280" stroke="#DC2A95" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round"/>
              </svg>
            </div>

            <div className="grid grid-cols-4 gap-6 relative z-10">
              {tests.map((test) => (
                <div key={test.id} className="flex flex-col gap-4">
                  
                  <div 
                    onClick={() => setModalData({ title: test.purpose.title, content: test.purpose.desc })}
                    className="cursor-pointer glass-panel bg-white/80 rounded-[32px] p-6 flex flex-col min-h-[320px] transition-all hover:-translate-y-2 hover:shadow-xl"
                  >
                    <h4 className="text-2xl font-bold text-[#DC2A95] mb-1">{test.title}</h4>
                    <p className="text-[10px] font-bold text-[#4e4e4e] uppercase tracking-widest mb-3">{test.sub}</p>
                    <div className="w-16 h-[2px] bg-gradient-to-r from-[#FF42AF] to-[#755FF5] mb-4"></div>
                    <div className="relative w-28 h-28 mx-auto flex-shrink-0 mb-4">
                      <Image src={test.img} alt={test.title} fill unoptimized className="object-contain drop-shadow-lg" />
                    </div>
                    <div className="mt-auto flex justify-between items-end w-full">
                      <div className="flex flex-col items-start">
                        <div className="w-12 h-[1px] bg-[#755FF5] mb-1"></div>
                        <p className="text-[10px] font-bold text-[#4e4e4e] uppercase tracking-widest">НАВЫК</p>
                      </div>
                      <span className="text-[80px] font-black leading-[0.75] text-[#DC2A95] opacity-20 select-none drop-shadow-[0_0_15px_rgba(220,42,149,0.6)]">{test.id}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => {
                      if (test.isWriting) {
                        setModalData({ title: "Проверка Writing", isWriting: true });
                      } else {
                        setModalData({ title: test.example?.title || "", content: test.example?.desc || "" });
                      }
                    }}
                    className="text-left w-full glass-panel bg-white/90 hover:bg-white rounded-[24px] p-5 transition-colors border border-transparent hover:border-[#DC2A95]/30 group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-[#4e4e4e] uppercase tracking-wider">Что внутри</span>
                      <div className="w-5 h-5 rounded-full border border-[#DC2A95] text-[#DC2A95] flex items-center justify-center text-[10px] font-bold">!</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-black text-sm">{test.inside}</p>
                      <span className="text-[#DC2A95] font-bold text-lg group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {modalData && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setModalData(null)}
        >
          <div 
            className={`bg-white rounded-[32px] p-8 md:p-10 w-full shadow-2xl relative animate-in zoom-in-95 duration-200 ${modalData.isWriting ? 'max-w-2xl' : 'max-w-lg'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setModalData(null)}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors z-50"
            >
              ✕
            </button>
            <h3 className="text-2xl font-black text-[#DC2A95] mb-4 pr-8">{modalData.title}</h3>
            
            {modalData.isWriting ? (
              <EssayChecker />
            ) : (
              <p className="text-[#4e4e4e] leading-relaxed whitespace-pre-wrap">
                {modalData.content}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}