"use client";
import Image from "next/image";
import { Mic } from "lucide-react";
import { PracticeHeader } from "@/components/app/PracticeHeader";
import { Button } from "@/components/ui/Button";
import { speakingTasks } from "@/data/tasks"; // <--- Импорт

export default function SpeakingPractice() {
  const task = speakingTasks[0];

  return (
    <div className="p-4 pt-6 max-w-md mx-auto pb-24">
      <PracticeHeader title="Speaking" subtitle="ГОВОРЕНИЕ" icon={<Mic size={16} />} />

      <div className="flex justify-between items-start mb-4 mt-4">
        <h1 className="text-lg font-black text-gray-900 leading-tight">
          {task.title}
        </h1>
        <div className="relative w-20 h-20 shrink-0 -mt-6">
           <Image src="/robot-ai-mobile.png" alt="AI" fill className="object-contain" />
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-md p-5 rounded-3xl border border-white/50 shadow-sm mb-6 text-[11px] text-gray-600 leading-relaxed">
        <p className="mb-2 font-bold text-gray-800">{task.topic}</p>
        
        <p className="text-[#8B77E8] font-bold mb-2">You should say:</p>
        <ul className="list-disc pl-4 space-y-1 mb-4 font-medium text-gray-700">
          {task.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>

        <p>{task.instruction}</p>
      </div>

      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6 relative overflow-hidden">
        <h3 className="font-bold text-gray-900 text-sm mb-1">Запись ответа</h3>
        <p className="text-[10px] text-gray-400 mb-4">Текстово-звуковой макет</p>
        
        <div className="flex justify-between items-center relative z-10">
          <button className="px-4 py-2 rounded-full border border-gray-200 text-xs font-bold text-gray-600 bg-white">
            Подготовка · 1 мин
          </button>
          <div className="absolute right-0 -bottom-8 w-24 h-24 border-4 border-[#DC2A95]/10 rounded-full pointer-events-none"></div>
        </div>
      </div>

      <Button className="w-full bg-[#DC2A95] text-white rounded-full py-4 font-bold shadow-[0_8px_20px_rgba(220,42,149,0.3)] text-sm relative z-20">
        Проверить
      </Button>
    </div>
  );
}