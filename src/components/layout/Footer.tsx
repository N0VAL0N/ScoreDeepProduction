import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="hidden md:block relative w-full bg-[#f8f4fb] pt-12 pb-8 overflow-hidden">
      {/* Робот строго в правом нижнем углу, уходит за край */}
      <div className="absolute bottom-0 right-0 w-[200px] lg:w-[320px] h-[200px] lg:h-[350px] pointer-events-none z-0">
        <Image src="/footer-robot.png" alt="ScoreDeep Robot" fill unoptimized className="object-contain object-bottom" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-4 gap-4">
          
          <div className="col-span-1">
            <Link href="/" className="text-2xl font-bold text-[#DC2A95] tracking-tight block mb-2">ScoreDeep</Link>
            <p className="text-[#4e4e4e] text-sm leading-relaxed max-w-[160px]">Подготовка к IELTS с ИИ-анализом</p>
          </div>

          <div className="col-span-1">
            <h5 className="font-bold text-[#DC2A95] mb-3 text-sm uppercase tracking-wider">Сайт</h5>
            <ul className="flex flex-col gap-2 text-sm text-[#4e4e4e]">
              <li><a href="#how" className="hover:text-[#DC2A95] transition-colors">Как это работает</a></li>
              <li><a href="#test" className="hover:text-[#DC2A95] transition-colors">Экспресс-тест</a></li>
              <li><a href="#essay-check" className="hover:text-[#DC2A95] transition-colors">Проверка эссе</a></li>
              <li><a href="#lead-form" className="hover:text-[#DC2A95] transition-colors">Лист ожидания</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h5 className="font-bold text-[#DC2A95] mb-3 text-sm uppercase tracking-wider">Навыки</h5>
            <ul className="flex flex-col gap-2 text-sm text-[#4e4e4e]">
              <li><a href="#" className="hover:text-[#DC2A95] transition-colors">Reading</a></li>
              <li><a href="#" className="hover:text-[#DC2A95] transition-colors">Writing</a></li>
              <li><a href="#" className="hover:text-[#DC2A95] transition-colors">Listening</a></li>
              <li><a href="#" className="hover:text-[#DC2A95] transition-colors">Speaking</a></li>
            </ul>
          </div>

          {/* Добавил pr-32, чтобы текст не наезжал на робота */}
          <div className="col-span-1 relative z-20 pr-32">
            <h5 className="font-bold text-[#DC2A95] mb-3 text-sm uppercase tracking-wider">Связь</h5>
            <div className="flex flex-col gap-2 items-start">
              <span className="text-xs text-[#DC2A95] border border-dashed border-[#DC2A95]/50 rounded-full px-3 py-1.5 cursor-pointer hover:bg-white transition-colors whitespace-nowrap">Контакты — добавить</span>
              <span className="text-xs text-[#DC2A95] border border-dashed border-[#DC2A95]/50 rounded-full px-3 py-1.5 cursor-pointer hover:bg-white transition-colors whitespace-nowrap">Соцсети — добавить</span>
            </div>
          </div>
        </div>

        {/* Уменьшил mt-20 до mt-10 */}
        <div className="mt-10 pt-6 border-t border-[#DC2A95]/10 flex items-center justify-between text-xs text-[#4e4e4e] relative z-20">
          <p>© 2026 ScoreDeep</p>
          <div className="flex items-center gap-6">
            <span className="border border-dashed border-[#DC2A95]/50 rounded-full px-3 py-1 text-[#DC2A95] text-[10px] uppercase font-bold tracking-wider">Лицскордер</span>
            <a href="#" className="hover:text-[#DC2A95] transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-[#DC2A95] transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
}