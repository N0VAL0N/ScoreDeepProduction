"use client";

import { useState } from "react";
import { Moon, Bell, Volume2, Shield, ChevronLeft, Languages } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/features/language/LanguageProvider";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Card } from "@/components/ui/Card";
import { Toggle } from "@/components/ui/Toggle";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function SettingsPage() {
  const { language, meta } = useLanguage();
  const [isDark, setIsDark] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);

  return (
    <div className="min-h-screen bg-[#f8f9fc] pt-20 pb-24 px-6">
      <Link
        href="/home"
        className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-[#8B77E8] mb-6 transition-colors"
      >
        <ChevronLeft size={16} /> Назад
      </Link>

      <h1 className="text-2xl font-black text-gray-900 mb-8">Настройки</h1>

      <div className="flex flex-col gap-3">
        {/* Язык обучения */}
        <Card padding="md" radius="lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#8B77E8]/10 rounded-full flex items-center justify-center shrink-0">
              <Languages size={20} className="text-[#8B77E8]" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-sm text-gray-900">Язык обучения</p>
              <p className="text-[10px] text-gray-400">
                {meta.title} · {meta.exam} · {meta.tagline}
              </p>
            </div>
          </div>
          <LanguageSwitcher variant="card" />
        </Card>

        <SectionLabel className="mt-4 mb-1 px-1">Интерфейс</SectionLabel>

        {/* Переключатель темы */}
        <Card padding="md" radius="lg" className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Moon size={20} className="text-gray-600" />
            </div>
            <div>
              <p className="font-bold text-sm text-gray-900">Темная тема</p>
              <p className="text-[10px] text-gray-400">Включить ночной режим</p>
            </div>
          </div>
          <Toggle checked={isDark} onChange={setIsDark} label="Темная тема" />
        </Card>

        {/* Уведомления */}
        <Card padding="md" radius="lg" className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Bell size={20} className="text-gray-600" />
            </div>
            <div>
              <p className="font-bold text-sm text-gray-900">Уведомления</p>
              <p className="text-[10px] text-gray-400">Напоминания о практике</p>
            </div>
          </div>
          <Toggle checked={notifications} onChange={setNotifications} label="Уведомления" />
        </Card>

        {/* Звуки */}
        <Card padding="md" radius="lg" className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Volume2 size={20} className="text-gray-600" />
            </div>
            <div>
              <p className="font-bold text-sm text-gray-900">Звуковые эффекты</p>
              <p className="text-[10px] text-gray-400">
                {language === "zh" ? "Звуки и озвучка пиньиня" : "Звуки при нажатии"}
              </p>
            </div>
          </div>
          <Toggle checked={sound} onChange={setSound} label="Звуковые эффекты" />
        </Card>

        {/* Безопасность */}
        <Card padding="md" radius="lg" className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Shield size={20} className="text-gray-600" />
            </div>
            <div>
              <p className="font-bold text-sm text-gray-900">Безопасность</p>
              <p className="text-[10px] text-gray-400">Смена пароля и данные</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
