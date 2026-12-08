"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;
    
    // Мок-авторизация
    login(username);
    router.push("/home");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#fdfbfe] to-[#f4e8f8]">
      <div className="w-full max-w-sm">
        <h1 className="text-4xl font-black text-[#DC2A95] text-center mb-2">ScoreDeep</h1>
        <p className="text-gray-500 text-center mb-8">Войди, чтобы отслеживать прогресс</p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4 bg-white/80 p-6 rounded-3xl shadow-xl border border-white/50 backdrop-blur-md">
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Логин (любой)</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="student123" 
              className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#DC2A95]" 
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Пароль (любой)</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#DC2A95]" 
            />
          </div>
          <Button type="submit" className="w-full mt-2 bg-[#DC2A95] text-white py-3 rounded-xl font-bold">
            Войти в приложение
          </Button>
        </form>
      </div>
    </div>
  );
}