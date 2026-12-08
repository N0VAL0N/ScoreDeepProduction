"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { MobileNav } from "@/components/layout/MobileNav";
import { useStoredValue } from "@/lib/useStoredValue";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  // null — значение ещё не прочитано (SSR/первый рендер), "true" — авторизован
  const auth = useStoredValue("scoredeep_auth");

  useEffect(() => {
    if (auth !== "true") router.push("/login");
  }, [auth, router]);

  if (auth === null) return <div className="min-h-screen bg-[#fdfbfe]"></div>;
  if (auth !== "true") return null;

  return (
    <div className="min-h-screen bg-[#f8f9fc] pb-20">
      {children}
      <MobileNav /> {/* <--- ТУТ ДОЛЖЕН БЫТЬ ТОЛЬКО ОДИН MobileNav */}
    </div>
  );
}
