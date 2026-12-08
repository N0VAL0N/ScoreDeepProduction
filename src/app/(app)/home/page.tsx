"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, CheckCircle2, Lock, ChevronRight } from "lucide-react";
import { useLanguage } from "@/features/language/LanguageProvider";
import { getTrack } from "@/features/language/curriculum";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Pill } from "@/components/ui/Pill";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export default function HomePage() {
  const { language, meta } = useLanguage();
  const track = getTrack(language);

  return (
    <div className="min-h-screen bg-[#f8f9fc] pt-20 pb-24">
      <div className="px-4 mt-2">
        {/* Язык обучения */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2 px-1">
            <SectionLabel>Язык обучения</SectionLabel>
            <span className="text-[10px] font-bold text-[#8B77E8]">{meta.level}</span>
          </div>
          <LanguageSwitcher variant="card" />
        </div>

        {/* Hero-блок */}
        <div className="relative w-full h-[360px] rounded-[32px] overflow-hidden mb-6 shadow-lg">
          <Image src="/home-hero.png" alt="Hero" fill className="object-cover object-top" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/80 to-transparent h-[80%] top-auto"></div>
          <div className="absolute bottom-0 left-0 w-full p-6 z-10">
            <p className="text-[10px] font-bold text-[#a48fff] tracking-widest uppercase mb-2">
              {track.headlineKicker} · {meta.exam}
            </p>
            <h2 className="text-3xl font-black text-white leading-tight uppercase mb-3">
              {track.headlineTop} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a48fff] to-[#ff4db8]">
                {track.headlineAccent}
              </span>
            </h2>
            <Link href="/practice">
              <button className="flex items-center justify-center gap-2 bg-[#8B77E8] text-white px-6 py-3.5 rounded-2xl text-sm font-bold shadow-lg w-full mt-4">
                Начать фокус-режим <Play size={16} fill="currentColor" />
              </button>
            </Link>
          </div>
        </div>

        {/* График (Кликабельный, ведет в Дашборд) */}
        <Link href="/dashboard" className="block mb-6">
          <Card padding="lg" radius="xl" className="hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-center mb-4">
              <SectionLabel className="group-hover:text-[#8B77E8] transition-colors">Прогресс за неделю</SectionLabel>
              <div className="flex items-center gap-1 text-[#8B77E8]">
                <span className="text-xs font-bold">{track.missionProgress}%</span>
                <ChevronRight size={14} />
              </div>
            </div>
            <div className="w-full h-24 relative group/chart">
              <svg viewBox="0 0 300 100" className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B77E8" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#8B77E8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,80 C30,80 40,40 70,50 C100,60 120,20 150,30 C180,40 200,70 230,50 C260,30 280,10 300,20 L300,100 L0,100 Z"
                  fill="url(#chartGradient)"
                />
                <path
                  d="M0,80 C30,80 40,40 70,50 C100,60 120,20 150,30 C180,40 200,70 230,50 C260,30 280,10 300,20"
                  fill="none"
                  stroke="#8B77E8"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute top-[30%] left-[22%] w-3 h-3 bg-white border-2 border-[#8B77E8] rounded-full opacity-0 group-hover/chart:opacity-100 transition-opacity"></div>
              <div className="absolute top-[20%] right-[0%] w-3 h-3 bg-white border-2 border-[#8B77E8] rounded-full opacity-0 group-hover/chart:opacity-100 transition-opacity"></div>
            </div>
            <div className="flex justify-between text-[9px] font-bold text-gray-400 mt-2 px-1">
              {["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"].map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </Card>
        </Link>

        {/* Roadmap (Текущая миссия) */}
        <Card padding="lg" radius="xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <SectionLabel className="mb-1">Текущая миссия</SectionLabel>
              <h3 className="text-lg font-black text-gray-900">{track.missionTitle}</h3>
            </div>
            <span className="text-[#8B77E8] font-black text-lg">{track.missionProgress}%</span>
          </div>

          <div className="space-y-5">
            {track.missionStages.map((stage) => (
              <div key={stage.label}>
                <div className="flex justify-between text-[10px] font-bold mb-1.5">
                  <span
                    className={`flex items-center gap-1 ${
                      stage.locked ? "text-gray-400" : stage.value === 100 ? "text-[#8B77E8]" : "text-gray-900"
                    }`}
                  >
                    {stage.locked ? <Lock size={10} /> : null}
                    {!stage.locked && stage.value === 100 ? <CheckCircle2 size={12} /> : null}
                    {stage.label}
                  </span>
                  <span className={stage.value === 0 ? "text-gray-300" : "text-gray-500"}>{stage.value}%</span>
                </div>
                <ProgressBar value={stage.value} tone={stage.value === 100 ? "success" : "brand"} />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-6 pt-5 border-t border-gray-100">
            <div className="flex items-center gap-2 min-w-0">
              <Pill tone="brand">{meta.native}</Pill>
              <span className="text-[10px] text-gray-400 font-bold truncate">{meta.tagline}</span>
            </div>
            <Link href="/learn" className="flex items-center gap-1 text-[11px] font-bold text-[#8B77E8] shrink-0">
              Учить <ChevronRight size={13} />
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
