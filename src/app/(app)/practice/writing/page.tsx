"use client";
import { useState } from "react";
import Image from "next/image";
import { PenTool } from "lucide-react";
import { PracticeHeader } from "@/components/app/PracticeHeader";
import { Button } from "@/components/ui/Button";
import { writingTasks } from "@/data/tasks"; // <--- Импорт данных

export default function WritingPractice() {
  const task = writingTasks[0]; // Берем первое задание
  const [essay, setEssay] = useState("");
  
  return (
    <div className="p-4 pt-6 max-w-md mx-auto pb-24">
      <PracticeHeader title="Writing" subtitle="ПИСЬМО" icon={<PenTool size={16} />} />
      <h1 className="text-lg font-black text-gray-900 mb-3 mt-4">{task.title}</h1>

      <div className="relative bg-white/90 backdrop-blur-md p-5 rounded-3xl border border-white/50 shadow-sm mb-4">
        <div className="absolute -top-10 -right-4 w-24 h-24 z-0 pointer-events-none">
           <Image src="/robot-ai-mobile.png" alt="AI" fill className="object-contain drop-shadow-lg" />
        </div>
        
        <div className="relative z-10 text-[11px] text-gray-600 leading-relaxed space-y-3">
          <p>{task.time}</p>
          <p>{task.intro}</p>
          <p className="font-bold text-gray-800">{task.topic}</p>
          <p className="text-[#8B77E8] font-bold">{task.question}</p>
          <p>{task.instruction}</p>
          <p className="text-[#DC2A95] font-bold">{task.minWords}</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-2 shadow-sm border border-gray-100 mb-4">
        <textarea
          value={essay}
          onChange={(e) => setEssay(e.target.value)}
          placeholder="Ваш ответ..."
          className="w-full h-48 p-4 bg-transparent outline-none resize-none text-sm text-gray-800 placeholder:text-gray-400"
        />
      </div>

      <Button className="w-full bg-[#DC2A95] text-white rounded-full py-4 font-bold shadow-[0_8px_20px_rgba(220,42,149,0.3)] text-sm">
        Проверить
      </Button>
    </div>
  );
}