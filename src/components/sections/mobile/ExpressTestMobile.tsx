"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const tests = [
  {
    id: 1,
    title: "Reading",
    sub: "ЧТЕНИЕ",
    img: "/express-reading.png",
    inside: "Тексты и вопросы",
    demo: {
      type: "reading",
      passage: "The debate over remote work has intensified. While employees value flexibility, experts argue that office collaboration remains essential for creativity.",
      question: "The author believes remote work is the ultimate future for all companies.",
      userAnswer: "True",
      correctAnswer: "False",
      explanation: "В тексте сказано, что офисная коллаборация остается важной. Автор не поддерживает полностью удаленку."
    }
  },
  {
    id: 2,
    title: "Writing",
    sub: "ПИСЬМО",
    img: "/express-writing.png",
    inside: "Эссе и письмо",
    demo: {
      type: "writing",
      task: "Some people think technology has made our lives more complicated. To what extent do you agree?",
      userEssay: "Remote work, [despite of] its flexibility, weakens team cohesion. If companies [would invest] in training, employees would adapt faster.",
      score: 6.5,
      errors: [
        { text: "despite of", fix: "despite", reason: "Лишний предлог of." },
        { text: "would invest", fix: "invested", reason: "В условных предложениях 2-го типа не используется would в условии." }
      ]
    }
  },
  {
    id: 3,
    title: "Listening",
    sub: "АУДИРОВАНИЕ",
    img: "/express-listening.png",
    inside: "Записи и ответы",
    demo: {
      type: "listening",
      audioText: "[Аудио: Разговор двух студентов о выборе страховки]",
      question: "Type of insurance chosen",
      options: ["A. Economy", "B. Standard", "C. Premium"],
      userAnswer: "B. Standard",
      correctAnswer: "B. Standard",
      explanation: "В записи студент четко говорит: 'I'll go with the standard plan'."
    }
  },
  {
    id: 4,
    title: "Speaking",
    sub: "ГОВОРЕНИЕ",
    img: "/express-speaking.png",
    inside: "Диалог с экзаменатором",
    demo: {
      type: "speaking",
      part: "Part 2: Individual long turn",
      topic: "Describe something you own which is very important to you.",
      userAudioText: "[Аудио пользователя: 1 мин 45 сек]",
      feedback: "Хорошая беглость и словарный запас. Оценка: 7.0. Рекомендация: следите за паузами.",
      score: 7.0
    }
  }
];

export function ExpressTestMobile() {
  const [modalData, setModalData] = useState<typeof tests[0]["demo"] | null>(null);

  return (
    <>
      <section id="test" className="w-full py-16 bg-[#fdfbfe] px-6">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-black text-[#DC2A95] mb-1">Экспресс-тест</h2>
          <p className="text-gray-500 text-sm">Проверь уровень по 4 навыкам</p>
        </div>

        <div className="flex flex-col gap-6">
          {tests.map((test) => (
            <div key={test.id} className="flex flex-col gap-3">
              
              {/* Карточка с демо */}
              <div 
                onClick={() => setModalData(test.demo)}
                className="relative glass-panel bg-white/80 rounded-[24px] p-6 h-[220px] overflow-hidden cursor-pointer"
              >
                <div className="relative z-10 flex flex-col h-full w-[60%]">
                  <h4 className="text-2xl font-bold text-[#DC2A95] mb-1">{test.title}</h4>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">{test.sub}</p>
                  <div className="w-12 h-[2px] bg-gradient-to-r from-[#FF42AF] to-[#755FF5] mb-2"></div>
                  <span className="text-[50px] font-black leading-none text-[#DC2A95] opacity-30 select-none">{test.id}</span>
                  <div className="flex flex-col items-start mt-auto">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">НАВЫК</p>
                  </div>
                </div>
                <div className="absolute right-[5%] top-[5%] bottom-[5%] w-[55%] z-0 pointer-events-none">
                  <Image src={test.img} alt={test.title} fill unoptimized className="object-contain object-right drop-shadow-2xl" />
                </div>
              </div>
              
              {/* Кнопка на авторизацию (Исправлен текст) */}
              <Link 
                href="/login"
                className="text-left w-full glass-panel bg-white/90 hover:bg-white rounded-[20px] p-4 flex items-center justify-between transition-colors group"
              >
                <span className="font-bold text-black text-sm">{test.inside}</span>
                <div className="flex items-center gap-1 text-[#DC2A95]">
                  <span className="text-[10px] font-bold uppercase">Попробовать</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Модалка с демо */}
      {modalData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in" onClick={() => setModalData(null)}>
          <div 
            className="bg-white rounded-[32px] p-6 w-full max-w-lg shadow-2xl relative animate-in zoom-in-95 duration-300 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setModalData(null)} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 z-50">✕</button>
            
            {/* --- READING DEMO --- */}
            {modalData.type === "reading" && (
              <div>
                <h3 className="text-xl font-black text-[#DC2A95] mb-4">Демо: Reading</h3>
                <div className="bg-[#f8f4fb] p-4 rounded-xl mb-4 text-sm text-gray-700 italic">&quot;{modalData.passage}&quot;</div>
                <p className="font-bold text-sm mb-2">Вопрос: {modalData.question}</p>
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 bg-gray-100 rounded text-xs">True</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 font-bold rounded text-xs">False (Вы)</span>
                  <span className="px-3 py-1 bg-gray-100 rounded text-xs">Not Given</span>
                </div>
                <div className="p-3 bg-red-50 text-red-700 rounded-lg text-xs mb-2">Ваш ответ: {modalData.userAnswer} (Неверно)</div>
                <div className="p-3 bg-green-50 text-green-700 rounded-lg text-xs mb-2">Правильно: {modalData.correctAnswer}</div>
                <p className="text-xs text-gray-500">{modalData.explanation}</p>
              </div>
            )}

            {/* --- WRITING DEMO (Исправлены ошибки TS) --- */}
            {modalData.type === "writing" && (
              <div>
                <h3 className="text-xl font-black text-[#DC2A95] mb-4">Демо: Writing</h3>
                <div className="bg-[#f8f4fb] p-4 rounded-xl mb-4 text-sm text-gray-700 italic">&quot;{modalData.task}&quot;</div>
                <div className="bg-white border p-4 rounded-xl mb-4 text-sm leading-relaxed">
                  {/* Добавили ?. перед .split */}
                  {modalData.userEssay?.split(/(\[.*?\])/).map((part, i) => {
                    if (part.startsWith("[") && part.endsWith("]")) {
                      return <span key={i} className="bg-red-100 text-red-700 px-1 rounded border-b border-red-400">{part.slice(1, -1)}</span>;
                    }
                    return part;
                  })}
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold text-sm">Оценка:</span>
                  <span className="bg-[#DC2A95] text-white px-3 py-0.5 rounded-full text-xs font-bold">{modalData.score}</span>
                </div>
                <div className="flex flex-col gap-2">
                  {/* Добавили ?. перед .map */}
                  {modalData.errors?.map((err, i) => (
                    <div key={i} className="text-xs bg-gray-50 p-2 rounded border">
                      <span className="line-through text-red-600">{err.text}</span> → <span className="text-green-600 font-bold">{err.fix}</span>
                      <p className="text-gray-500 mt-1">{err.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- LISTENING DEMO (Исправлены ошибки TS) --- */}
            {modalData.type === "listening" && (
              <div>
                <h3 className="text-xl font-black text-[#DC2A95] mb-4">Демо: Listening</h3>
                <div className="bg-gray-100 p-4 rounded-xl mb-4 text-sm text-gray-500 italic flex items-center gap-2">
                   <span className="w-6 h-6 bg-[#DC2A95] rounded-full flex items-center justify-center text-white text-xs">▶</span>
                   {modalData.audioText}
                </div>
                <p className="font-bold text-sm mb-2">{modalData.question}</p>
                <div className="flex flex-col gap-1 mb-4">
                  {/* Добавили ?. перед .map */}
                  {modalData.options?.map((opt: string) => (
                    <span key={opt} className={`px-3 py-1 rounded text-xs ${opt === modalData.correctAnswer ? "bg-green-100 text-green-700 font-bold" : "bg-gray-50"}`}>{opt}</span>
                  ))}
                </div>
                <div className="p-3 bg-green-50 text-green-700 rounded-lg text-xs mb-2">Вы: {modalData.userAnswer} (Верно)</div>
                <p className="text-xs text-gray-500">{modalData.explanation}</p>
              </div>
            )}

            {/* --- SPEAKING DEMO --- */}
            {modalData.type === "speaking" && (
              <div>
                <h3 className="text-xl font-black text-[#DC2A95] mb-4">Демо: Speaking</h3>
                <p className="font-bold text-sm mb-2">{modalData.part}</p>
                <p className="text-sm text-gray-700 mb-4">{modalData.topic}</p>
                <div className="bg-gray-100 p-3 rounded-xl mb-4 text-xs text-gray-500 italic">{modalData.userAudioText}</div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold text-sm">Балл:</span>
                  <span className="bg-[#DC2A95] text-white px-3 py-0.5 rounded-full text-xs font-bold">{modalData.score}</span>
                </div>
                <p className="text-sm text-gray-700 bg-blue-50 p-3 rounded-xl border border-blue-100">{modalData.feedback}</p>
              </div>
            )}

            {/* Кнопка внизу модалки (Исправлен текст) */}
            <Link href="/login" className="mt-6 w-full bg-[#DC2A95] text-white py-3 rounded-xl font-bold text-center block hover:bg-[#b00078] transition-colors">
              Попробовать
            </Link>
          </div>
        </div>
      )}
    </>
  );
}