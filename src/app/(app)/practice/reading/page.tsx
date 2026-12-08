"use client";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { PracticeHeader } from "@/components/app/PracticeHeader";
import { Button } from "@/components/ui/Button";
import { readingTasks } from "@/data/tasks"; // <--- Импорт

export default function ReadingPractice() {
  const task = readingTasks[0];

  return (
    <div className="p-4 pt-6 max-w-md mx-auto pb-24">
      <PracticeHeader title="Reading" subtitle="ЧТЕНИЕ" icon={<BookOpen size={16} />} />

      <div className="flex justify-between items-start mb-4 mt-4">
        <h1 className="text-lg font-black text-gray-900 leading-tight">
          {task.title}<br/>
          <span className="text-sm font-bold text-gray-500">{task.subtitle}</span>
        </h1>
        <div className="relative w-16 h-16 shrink-0 -mt-4">
           <Image src="/robot-ai-mobile.png" alt="AI" fill className="object-contain" />
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-md p-5 rounded-3xl border border-white/50 shadow-sm mb-4 text-[11px] text-gray-600 leading-relaxed">
        {task.instruction}
      </div>

      <div className="relative w-full h-40 bg-purple-50/50 rounded-3xl border-2 border-dashed border-purple-200 mb-4 flex flex-col items-center justify-center">
         <span className="text-xs font-bold text-purple-400">Схема (изображение будет добавлено)</span>
      </div>

      <div className="flex gap-2 mb-6">
        {task.questions.map((q) => (
          <div key={q.id} className="flex-1 relative">
            <input 
              type="text" 
              placeholder={q.label}
              className="w-full bg-white border-2 border-[#DC2A95]/30 rounded-xl py-3 pl-8 pr-2 text-center text-sm font-bold text-gray-800 focus:border-[#DC2A95] outline-none"
            />
            <span className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#DC2A95] text-white rounded-full flex items-center justify-center text-[8px] font-bold">
              {q.num}
            </span>
          </div>
        ))}
      </div>

      <Button className="w-full bg-[#DC2A95] text-white rounded-full py-4 font-bold shadow-[0_8px_20px_rgba(220,42,149,0.3)] text-sm">
        Проверить
      </Button>
    </div>
  );
}