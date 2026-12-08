"use client";

import { PlayCircle, Lock, CheckCircle } from "lucide-react";
import { useLanguage } from "@/features/language/LanguageProvider";
import { getTrack } from "@/features/language/curriculum";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Pill } from "@/components/ui/Pill";

export default function LearnPage() {
  const { language, meta } = useLanguage();
  const track = getTrack(language);
  const doneCount = track.lessons.filter((lesson) => lesson.status === "done").length;

  return (
    <div className="min-h-screen bg-[#f8f9fc] pt-24 pb-24 px-6">
      {/* Сводка по треку */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <SectionLabel className="mb-1">Программа обучения</SectionLabel>
          <h2 className="text-lg font-black text-gray-900">
            {meta.title} · {track.exam}
          </h2>
        </div>
        <Pill tone="brand">
          {doneCount} / {track.lessons.length}
        </Pill>
      </div>

      <div className="flex flex-col gap-4">
        {track.lessons.map((lesson) => (
          <Card
            key={lesson.id}
            padding="md"
            radius="lg"
            className={lesson.status === "locked" ? "opacity-70" : "border-[#8B77E8]/20"}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="min-w-0">
                <h3
                  className={`font-bold text-sm ${
                    lesson.status === "locked" ? "text-gray-500" : "text-gray-900"
                  }`}
                >
                  {lesson.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1">{lesson.desc}</p>
              </div>
              {lesson.status === "done" && <CheckCircle size={20} className="text-green-500 shrink-0" />}
              {lesson.status === "active" && <PlayCircle size={20} className="text-[#8B77E8] shrink-0" />}
              {lesson.status === "locked" && <Lock size={18} className="text-gray-400 shrink-0" />}
            </div>

            {/* Прогресс-бар урока */}
            <ProgressBar value={lesson.progress} tone={lesson.progress === 100 ? "success" : "brand"} />
          </Card>
        ))}
      </div>

      {track.note ? (
        <Card padding="sm" radius="md" className="mt-5 bg-[#8B77E8]/5 border-[#8B77E8]/15">
          <p className="text-[10px] leading-relaxed text-gray-500 font-medium">{track.note}</p>
        </Card>
      ) : null}
    </div>
  );
}
