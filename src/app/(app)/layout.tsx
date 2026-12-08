"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { MobileNav } from "@/components/layout/MobileNav";
import { useStoredValueHydrated } from "@/lib/useStoredValue";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  // undefined — значение ещё не прочитано (SSR/первый рендер),
  // null — гость (ключа нет в localStorage), "true" — авторизован
  const auth = useStoredValueHydrated("scoredeep_auth");

  useEffect(() => {
    if (auth !== "true") router.push("/login");
  }, [auth, router]);

  // Пока статус неизвестен или пользователь не авторизован — контент не показываем
  if (auth !== "true") return <div className="min-h-screen bg-[#fdfbfe]"></div>;

  return (
    <div className="min-h-screen bg-[#f8f9fc] pb-20">
      {children}
      <MobileNav /> {/* <--- ТУТ ДОЛЖЕН БЫТЬ ТОЛЬКО ОДИН MobileNav */}
    </div>
  );
}
