"use client";
import { useState } from "react";
import Image from "next/image";
import { Headphones, Play } from "lucide-react";
import { PracticeHeader } from "@/components/app/PracticeHeader";
import { Button } from "@/components/ui/Button";
import { listeningTasks } from "@/data/tasks";

// Генерируем полоски ОДИН РАЗ при загрузке файла, чтобы они не менялись
const audioBars = Array.from({ length: 30 }, () => Math.floor(Math.random() * 80) + 20);

export default function ListeningPractice() {
  const task = listeningTasks[0];
  const [selected, setSelected] = useState<string | null>(null);

  return (
    // Увеличили отступ сверху до pt-24, чтобы хедер не перекрывал
    <div className="p-4 pt-24 max-w-md mx-auto pb-24">
      <PracticeHeader title="Listening" subtitle="АУДИРОВАНИЕ" icon={<Headphones size={16} />} />

      <div className="flex justify-between items-start mb-4 mt-4">
        <h1 className="text-lg font-black text-gray-900 leading-tight pr-16">
          {task.title}<br/>
          <span className="text-sm font-bold text-gray-500">{task.subtitle}</span>
        </h1>
        {/* Уменьшили робота и сдвинули, чтобы не залезал на текст */}
        <div className="absolute right-4 w-16 h-16 shrink-0 -mt-2">
           <Image src="/robot-ai-mobile.png" alt="AI" fill className="object-contain" />
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm mb-4 text-[11px] text-gray-600">
        {task.instruction}
      </div>

      <div className="bg-white/80 rounded-3xl p-4 shadow-sm border border-gray-100 mb-6 flex items-center gap-4">
        <button className="w-10 h-10 bg-[#DC2A95] rounded-full flex items-center justify-center text-white shrink-0">
          <Play size={18} fill="currentColor" />
        </button>
        <div className="flex-1">
          <div className="flex justify-between text-[10px] font-bold text-gray-500 mb-1">
            <span>0:00</span>
            <span>/ --:--</span>
          </div>
          <div className="w-full h-8 flex items-center gap-[2px] opacity-40">
             {audioBars.map((height, i) => (
               <div key={i} className="w-full bg-[#DC2A95] rounded-full" style={{ height: `${height}%` }}></div>
             ))}
          </div>
        </div>
      </div>

      {task.questions.map((q) => (
        <div key={q.id} className="bg-white/90 backdrop-blur-md p-5 rounded-3xl border border-white/50 shadow-sm mb-6">
          <div className="flex items-start gap-3 mb-4">
            <span className="w-5 h-5 bg-[#DC2A95] text-white rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">{q.num}</span>
            <h3 className="text-sm font-bold text-gray-900">{q.question}</h3>
          </div>
          
          <div className="flex flex-col gap-2">
            {q.options.map((opt) => {
              const isSelected = selected === opt.text;
              return (
                <button 
                  key={opt.text} 
                  onClick={() => setSelected(opt.text)}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-colors ${isSelected ? "border-[#DC2A95] bg-[#DC2A95]/5" : "border-gray-100 hover:border-gray-200"}`}
                >
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${isSelected ? "border-[#DC2A95]" : "border-gray-300"}`}>
                    {isSelected && <div className="w-2 h-2 bg-[#DC2A95] rounded-full"></div>}
                  </div>
                  <span className="text-xs font-bold text-gray-500 mr-2">{opt.letter}</span>
                  <span className="text-sm font-medium text-gray-800">{opt.text}</span>
                </button>
              )
            })}
          </div>
        </div>
      ))}

      <Button className="w-full bg-[#DC2A95] text-white rounded-full py-4 font-bold shadow-[0_8px_20px_rgba(220,42,149,0.3)] text-sm">
        Проверить
      </Button>
    </div>
  );
}