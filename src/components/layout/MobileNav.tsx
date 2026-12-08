"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, PenTool, Library, Settings } from "lucide-react";

const navItems = [
  { href: "/home", icon: Home, label: "Главное" },
  { href: "/learn", icon: BookOpen, label: "Учеба" },
  { href: "/practice", icon: PenTool, label: "Практика" },
  { href: "/library", icon: Library, label: "Библиотека" },
  { href: "/settings", icon: Settings, label: "Настройки" },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-gray-200 z-50 pb-safe">
      <div className="flex justify-around items-center h-16 px-1 max-w-3xl mx-auto">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                isActive ? "text-[#8B77E8]" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <div className={`p-1.5 rounded-full ${isActive ? "bg-[#8B77E8]/10" : ""}`}>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[9px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}