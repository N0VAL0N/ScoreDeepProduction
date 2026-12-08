"use client";

import Link from "next/link";
import { ChevronLeft, Flame, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/features/language/LanguageProvider";
import { getTrack } from "@/features/language/curriculum";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Pill } from "@/components/ui/Pill";

export default function DashboardPage() {
  const { language, meta } = useLanguage();
  const track = getTrack(language);

  return (
    <div className="min-h-screen bg-[#f8f9fc] pt-20 pb-24 px-4">
      <Link
        href="/home"
        className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-[#8B77E8] mb-6 transition-colors"
      >
        <ChevronLeft size={16} /> Назад
      </Link>

      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Твой прогресс</h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
            {meta.title} · {track.exam}
          </p>
        </div>
        <Pill tone="pink">{meta.native}</Pill>
      </div>

      <div className="flex flex-col gap-4">
        {/* Блок 1: Круговой прогресс и Стрик */}
        <div className="grid grid-cols-2 gap-4">
          <Card padding="md" radius="lg" className="flex flex-col items-center justify-center">
            <div className="relative w-20 h-20 rounded-full border-4 border-[#8B77E8]/20 flex items-center justify-center mb-3">
              <div className="absolute top-0 left-0 w-full h-full rounded-full border-4 border-[#8B77E8] border-r-transparent border-b-transparent rotate-45"></div>
              <span className="font-black text-lg text-gray-900">{track.missionProgress}%</span>
            </div>
            <SectionLabel className="text-center">Общий прогресс</SectionLabel>
          </Card>

          <Card padding="md" radius="lg" className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-3">
              <Flame size={32} className="text-orange-500" fill="currentColor" />
            </div>
            <p className="text-xl font-black text-gray-900 mb-1">7 дней</p>
            <SectionLabel>Фокус-стрик</SectionLabel>
          </Card>
        </div>

        {/* Блок 2: Расписание на сегодня */}
        <Card padding="lg" radius="lg">
          <h3 className="text-sm font-bold text-gray-900 mb-4">Сегодня в планах</h3>
          <div className="space-y-3">
            {track.plan.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                {item.done ? (
                  <div className="w-5 h-5 rounded-full bg-[#8B77E8] flex items-center justify-center shrink-0">
                    <CheckCircle2 size={12} className="text-white" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-gray-200 shrink-0"></div>
                )}
                <p className={`text-sm ${item.done ? "text-gray-400 line-through" : "font-bold text-gray-800"}`}>
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Блок 3: Аналитика по навыкам */}
        <Card padding="lg" radius="lg">
          <h3 className="text-sm font-bold text-gray-900 mb-4">Навыки</h3>
          <div className="space-y-4">
            {track.skillProgress.map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between text-[10px] font-bold mb-1 text-gray-600">
                  <span>{skill.label}</span>
                  <span>{skill.value}%</span>
                </div>
                <ProgressBar value={skill.value} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
