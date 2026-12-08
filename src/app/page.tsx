"use client"; 

import { Footer } from "@/components/layout/Footer";
import { FooterMobile } from "@/components/layout/FooterMobile";

// ПК версии
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ExpressTest } from "@/components/sections/ExpressTest";
import { Faq } from "@/components/sections/Faq";

// Мобильные версии
import { HeroMobile } from "@/components/sections/mobile/HeroMobile";
import { HowItWorksMobile } from "@/components/sections/mobile/HowItWorksMobile";
import { ExpressTestMobile } from "@/components/sections/mobile/ExpressTestMobile";
import { FaqMobile } from "@/components/sections/mobile/FaqMobile";
import { AiAnalysisMobile } from "@/components/sections/mobile/AiAnalysisMobile";


import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { useStoredValueHydrated } from "@/lib/useStoredValue";

export default function Home() {
  const router = useRouter();
  // undefined — значение ещё не прочитано (SSR/первый рендер),
  // null — гость (ключа нет в localStorage), "true" — уже авторизован
  const auth = useStoredValueHydrated("scoredeep_auth");

  useEffect(() => {
    if (auth === "true") router.push("/home");
  }, [auth, router]);

  // Гость (null) и SSR (undefined) видят лендинг. Пустой экран — только для
  // авторизованного пользователя, пока идёт редирект на /home.
  if (auth === "true") {
    return <div className="min-h-screen bg-[#fdfbfe]"></div>;
  }

  return (
    <main className="flex flex-col min-h-screen">
      
      {/* ПК версия */}
      <div className="hidden md:block">
        <Hero />
        <Reveal><HowItWorks /></Reveal>
        <Reveal><ExpressTest /></Reveal>
        <Reveal><Faq /></Reveal>
        <Footer />
      </div>

      {/* Мобильная версия */}
      <div className="block md:hidden">
        <HeroMobile />
        <Reveal><AiAnalysisMobile /></Reveal>
        <Reveal delay={100}><HowItWorksMobile /></Reveal>
        <Reveal><ExpressTestMobile /></Reveal>
        <Reveal><FaqMobile /></Reveal>
        <FooterMobile />
      </div>

    </main>
  );
}