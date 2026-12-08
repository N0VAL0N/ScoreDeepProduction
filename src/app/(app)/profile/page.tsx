"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { logout } from "@/lib/auth";
import { useStoredValue } from "@/lib/useStoredValue";
import { useLanguage } from "@/features/language/LanguageProvider";
import { LogOut, ChevronRight, Settings, BarChart2, ArrowLeft, Bell, Book, Target, Zap } from "lucide-react";

export default function ProfilePage() {
  const { meta } = useLanguage();
  const username = useStoredValue("scoredeep_user");
  const [showNotifications, setShowNotifications] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/"); 
  };

  const menuItems = [
    { icon: BarChart2, label: "Аналитика", href: "#" },
    { icon: Book, label: "Журнал", href: "#" },
    { icon: Target, label: "Привычки (Habits)", href: "#" },
    { icon: Zap, label: "Фокус режим", href: "#" },
    { icon: Settings, label: "Настройки", href: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fc] pt-20 pb-24 relative">
      
      <header className="flex justify-between items-center px-6 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100 fixed top-0 left-0 w-full z-50">
        <Link href="/home" className="p-2 bg-white rounded-full shadow-sm text-gray-600 hover:text-[#8B77E8] transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-lg font-black text-[#8B77E8]">Профиль</h1>
        <button onClick={() => setShowNotifications(!showNotifications)} className="p-2 bg-white rounded-full shadow-sm text-gray-600 hover:text-[#8B77E8] transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#DC2A95] rounded-full border border-white"></span>
        </button>
      </header>

      {showNotifications && (
        <div className="absolute top-20 right-6 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50">
          <p className="text-xs font-bold text-gray-400 uppercase mb-2">Уведомления</p>
          <p className="text-sm text-gray-700">Пора сделать ежедневную практику!</p>
        </div>
      )}

      <div className="px-6 mt-4">
        {/* Картинка */}
        <div className="relative w-full h-56 mb-6 rounded-[32px] overflow-hidden bg-[#f0f0f5]">
          <Image src="/profile-robot.png" alt="Profile" fill className="object-contain object-bottom" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8f9fc] via-[#f8f9fc]/80 to-transparent"></div>
          <div className="absolute bottom-4 left-6">
            <h2 className="text-2xl font-black text-gray-900 uppercase">{username || "User"}</h2>
            <p className="text-[#8B77E8] text-[10px] font-bold uppercase tracking-widest mt-1">{meta.exam}</p>
          </div>
        </div>

        {/* Расширенная статистика */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-xl font-black text-gray-900">7</p>
            <p className="text-[9px] font-bold text-gray-400 uppercase mt-1">Дней подряд</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-xl font-black text-gray-900">12</p>
            <p className="text-[9px] font-bold text-gray-400 uppercase mt-1">Заданий</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-xl font-black text-gray-900">240</p>
            <p className="text-[9px] font-bold text-gray-400 uppercase mt-1">Опыт (XP)</p>
          </div>
        </div>

        {/* Меню */}
        <div className="flex flex-col gap-2 mb-8">
          {menuItems.map((item, i) => (
            <Link key={i} href={item.href} className="w-full flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center gap-4">
                <item.icon size={18} className="text-gray-400 group-hover:text-[#8B77E8] transition-colors" />
                <span className="font-bold text-sm text-gray-700">{item.label}</span>
              </div>
              <ChevronRight size={18} className="text-gray-300" />
            </Link>
          ))}
        </div>

        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 py-4 rounded-2xl font-bold text-sm hover:bg-red-100 transition-colors">
          <LogOut size={18} /> Выйти
        </button>
      </div>
    </div>
  );
}