import Image from "next/image";

export function HowItWorks() {
  return (
    <section id="how" className="hidden md:block relative w-full py-16 bg-gradient-to-tr from-[#f4e8f8] to-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-row items-center justify-between">
        
        {/* ЛЕВАЯ ЧАСТЬ (Карточки и таймлайн) - занимает 75% */}
        <div className="w-[75%] pr-8">
          
          {/* Шапка */}
          <div className="mb-12">
            {/* Обновленный градиент плашки */}
            <div className="inline-block px-4 py-1 mb-4 rounded-full bg-gradient-to-r from-[#FF42AF] to-[#755FF5] text-white font-bold text-xs tracking-wider uppercase">
              IELTS
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-[#DC2A95] mb-2">Как это работает</h2>
            <p className="text-[#4e4e4e] text-lg font-medium">Три шага от текста до понятного плана.</p>
          </div>

          {/* Таймлайн и карточки */}
          <div className="relative">
            {/* Горизонтальная пунктирная линия, соединяющая точки (находится на уровне точек) */}
            <div className="absolute top-[24px] left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-[#DC2A95]/30 z-0"></div>

            <div className="grid grid-cols-3 gap-6 relative z-10">
              
              {/* Шаг 1 */}
              <div className="flex flex-col items-center">
                <span className="text-xs font-bold text-[#4e4e4e] uppercase tracking-wider mb-2">ШАГ 1</span>
                <div className="w-5 h-5 rounded-full bg-[#DC2A95] border-4 border-white shadow-[0_0_15px_rgba(220,42,149,0.5)] z-10"></div>
                
                {/* Вертикальная полоска вниз */}
                <div className="w-[2px] h-8 border-l-2 border-dashed border-[#DC2A95]/50 -mt-[2px]"></div>
                
                {/* Карточка */}
                <div className="glass-panel p-6 rounded-2xl bg-white/70 w-full h-[260px] flex flex-col text-left">
                  <span className="text-[#DC2A95] font-bold text-lg mb-1">01</span>
                  <h3 className="text-lg font-bold text-black mb-2">Выполните задания</h3>
                  <p className="text-[#4e4e4e] text-sm mb-4">Пройдите пробный экзамен</p>
                  <div className="mt-auto relative w-20 h-20 self-start">
                    <Image src="/icon-step1.png" alt="Step 1" fill unoptimized className="object-contain" />
                  </div>
                </div>
              </div>

              {/* Шаг 2 */}
              <div className="flex flex-col items-center">
                <span className="text-xs font-bold text-[#4e4e4e] uppercase tracking-wider mb-2">ШАГ 2</span>
                <div className="w-5 h-5 rounded-full bg-[#DC2A95] border-4 border-white shadow-[0_0_15px_rgba(220,42,149,0.5)] z-10"></div>
                
                <div className="w-[2px] h-8 border-l-2 border-dashed border-[#DC2A95]/50 -mt-[2px]"></div>
                
                <div className="glass-panel p-6 rounded-2xl bg-white/70 w-full h-[260px] flex flex-col text-left">
                  <span className="text-[#DC2A95] font-bold text-lg mb-1">02</span>
                  <h3 className="text-lg font-bold text-black mb-2">Поймите ошибки</h3>
                  <p className="text-[#4e4e4e] text-sm mb-4">Фрагмент, критерий и причина — прямо в тексте.</p>
                  <div className="mt-auto relative w-full h-16">
                    <Image src="/icon-step2.png" alt="Step 2" fill unoptimized className="object-contain" />
                  </div>
                </div>
              </div>

              {/* Шаг 3 */}
              <div className="flex flex-col items-center">
                <span className="text-xs font-bold text-[#4e4e4e] uppercase tracking-wider mb-2">ШАГ 3</span>
                <div className="w-5 h-5 rounded-full bg-[#DC2A95] border-4 border-white shadow-[0_0_15px_rgba(220,42,149,0.5)] z-10"></div>
                
                <div className="w-[2px] h-8 border-l-2 border-dashed border-[#DC2A95]/50 -mt-[2px]"></div>
                
                <div className="glass-panel p-6 rounded-2xl bg-white/70 w-full h-[260px] flex flex-col text-left">
                  <span className="text-[#DC2A95] font-bold text-lg mb-1">03</span>
                  <h3 className="text-lg font-bold text-black mb-2">Следующий шаг</h3>
                  <p className="text-[#4e4e4e] text-sm mb-4">Куда двигаться дальше, без готового эссе.</p>
                  <div className="mt-auto relative w-full h-16">
                    <Image src="/icon-step3.png" alt="Step 3" fill unoptimized className="object-contain" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ПРАВАЯ ЧАСТЬ (Робот) - занимает 25% */}
        <div className="w-[25%] relative flex justify-center">
           <div className="relative w-full max-w-[300px] h-[500px]">
              <Image
                src="/robot-how.png"
                alt="Robot Guide"
                fill
                unoptimized
                className="object-contain object-bottom drop-shadow-xl"
              />
           </div>
        </div>

      </div>
    </section>
  );
}