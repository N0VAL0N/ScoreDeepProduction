"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { User, Flame } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useStoredValue } from "@/lib/useStoredValue";

const navItems = [
  { id: "how", label: "Как это работает" },
  { id: "test", label: "Навыки" },
  { id: "faq", label: "Вопросы" },
];

export function Header() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("how");
  const username = useStoredValue("scoredeep_user");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname.startsWith("/practice/") && pathname !== "/practice" && pathname !== "/practice/") {
    return null;
  }

  const isAppRoute = ["/home", "/learn", "/practice", "/library", "/settings", "/profile", "/dashboard"].some(path => pathname.startsWith(path));

  let appTitle = "ScoreDeep";
  if (pathname.startsWith("/learn")) appTitle = "Учеба";
  if (pathname.startsWith("/practice")) appTitle = "Практика";
  if (pathname.startsWith("/library")) appTitle = "Библиотека";
  if (pathname.startsWith("/settings")) appTitle = "Настройки";
  if (pathname.startsWith("/profile")) appTitle = "Профиль";
  if (pathname.startsWith("/dashboard")) appTitle = "Дашборд";

  const initials = username ? username.slice(0, 2).toUpperCase() : "U";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Логотип или Название вкладки (Фиолетовый цвет) */}
        {isAppRoute ? (
          <h1 className="text-xl font-black text-[#8B77E8]">{appTitle}</h1>
        ) : (
          <Link href={username ? "/home" : "/"} className="text-2xl font-bold text-[#8B77E8] tracking-tight">
            ScoreDeep
          </Link>
        )}
        
        <div className="flex items-center gap-4">
          
          {!isAppRoute && (
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#D93A96] mr-4">
              {navItems.map((item) => (
                <a 
                  key={item.id}
                  href={`/#${item.id}`} 
                  className={`transition-opacity hover:opacity-70 ${activeSection === item.id ? "font-bold" : ""}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {isAppRoute ? (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Переключатель языка обучения: 中 / EN */}
              <LanguageSwitcher variant="pill" />

              {/* Огонек (Outline) */}
              <div className="flex items-center gap-1 bg-orange-50 text-orange-500 px-2.5 py-1 rounded-full text-xs font-bold">
                <Flame size={14} />
                <span>1</span>
              </div>
              {/* Аватарка с радужной обводкой */}
              <Link href="/profile" className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#8B77E8] to-[#DC2A95] p-[2px] shadow-sm">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-[10px] font-bold text-[#8B77E8]">
                  {initials}
                </div>
              </Link>
            </div>
          ) : (
            username ? (
              <Link 
                href="/profile" 
                className="flex items-center gap-2 bg-white border border-[#DC2A95] text-[#DC2A95] px-4 py-2 rounded-full text-sm font-bold hover:bg-gray-50 transition-colors"
              >
                <User size={16} />
                <span className="max-w-[100px] truncate">{username}</span>
              </Link>
            ) : (
              <Link 
                href="/login" 
                className="flex items-center gap-2 bg-[#DC2A95] text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-[#b00078] transition-colors"
              >
                <User size={16} />
                <span>Войти</span>
              </Link>
            )
          )}

        </div>
      </div>
    </header>
  );
}