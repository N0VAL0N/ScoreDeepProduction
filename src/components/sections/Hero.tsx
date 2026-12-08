import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    // hidden md:flex — скрываем этот ПК-блок на мобилках, пока не сделаем отдельный
    <section className="hidden md:flex relative w-full flex-col items-center pt-24 pb-12 overflow-hidden bg-gradient-to-b from-[#fdfbfe] to-[#f4e8f8]">
      
      {/* 1. СЛОЙ: ТЕКСТ (z-0) */}
      <div className="relative z-0 flex flex-col items-center text-center px-4 w-full max-w-6xl mx-auto pointer-events-none">
        
        {/* Заголовок */}
        <h1 className="text-[70px] lg:text-[100px] leading-[1.05] font-black text-[#DC2A95] tracking-tighter">
          {/* Первая строка */}
          <span className="block">Освой каждый</span>
          
          {/* Вторая строка (навык + плашка в ряд) */}
          <span className="flex flex-row items-center justify-center gap-6 mt-2 lg:mt-4">
            <span>навык</span>
            <span className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-[#CF7DE8] to-[#8B77E8] text-white font-medium text-lg shadow-lg tracking-normal">
              Необходимый для IELTS Academic
            </span>
          </span>
        </h1>
      </div>

      {/* 2. СЛОЙ: РОБОТ И ИКОНКИ (z-10 и z-20) */}
      <div className="relative z-10 w-full max-w-5xl flex justify-center -mt-15 lg:-mt-22 pointer-events-none h-[450px] lg:h-[600px]">
        
        {/* Робот */}
        <div className="relative w-full max-w-[500px] lg:max-w-[650px] h-full">
          <Image
            src="/hero-robot.png" 
            alt="ScoreDeep Robot"
            fill
            unoptimized
            className="object-contain object-top drop-shadow-2xl"
            priority
          />
        </div>

        {/* Иконки (только для ПК) */}
        <div className="absolute inset-0 w-full h-full max-w-6xl mx-auto">
          <div className="absolute top-[15%] left-[5%] w-32 h-32 lg:w-40 lg:h-40 drop-shadow-xl">
            <Image src="/icon-reading.png" alt="Reading" fill unoptimized className="object-contain" />
          </div>
          <div className="absolute top-[15%] right-[5%] w-32 h-32 lg:w-40 lg:h-40 drop-shadow-xl">
            <Image src="/icon-writing.png" alt="Writing" fill unoptimized className="object-contain" />
          </div>
          <div className="absolute top-[55%] left-[10%] w-28 h-28 lg:w-36 lg:h-36 drop-shadow-xl">
            <Image src="/icon-listening.png" alt="Listening" fill unoptimized className="object-contain" />
          </div>
          <div className="absolute top-[55%] right-[10%] w-28 h-28 lg:w-36 lg:h-36 drop-shadow-xl">
            <Image src="/icon-speaking.png" alt="Speaking" fill unoptimized className="object-contain" />
          </div>
        </div>
      </div>

      {/* 3. СЛОЙ: КНОПКИ (z-30) */}
      <div className="relative z-30 flex flex-row items-center justify-center gap-6 -mt-18 lg:-mt-28 px-6 w-full">
        <a href="#lead-form">
          <Button className="bg-gradient-to-r from-[#EF2BA7] to-[#D60E8E] hover:opacity-90 !text-white rounded-full px-12 py-4 text-lg font-bold shadow-[0_10px_30px_rgba(239,43,167,0.3)] transition-transform hover:-translate-y-1">
            Начать практику
          </Button>
        </a>
        
        <a href="#how">
          <Button className="bg-white/60 backdrop-blur-md border-2 border-[#B4287C] !text-[#B4287C] hover:bg-white rounded-full px-12 py-4 text-lg font-bold shadow-lg transition-all">
            Попробовать ScoreDeep
          </Button>
        </a>
      </div>

    </section>
  );
}