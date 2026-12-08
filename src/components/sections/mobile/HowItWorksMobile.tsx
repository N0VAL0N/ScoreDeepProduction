import Image from "next/image";

const steps = [
  { id: 1, title: "Выполните задания", desc: "Пройдите пробный экзамен", img: "/icon-step1.png" },
  { id: 2, title: "Поймите ошибки", desc: "Фрагмент, критерий и причина — прямо в тексте.", img: "/icon-step2.png" },
  { id: 3, title: "Следующий шаг", desc: "Куда двигаться дальше, без готового эссе.", img: "/icon-step3.png" },
];

export function HowItWorksMobile() {
  return (
    <section id="how" className="w-full py-16 px-6 bg-[#fdfbfe] relative">
      <div className="mb-10 text-center">
        {/* IELTS с радужной подсветкой (градиентом) */}
        <span className="inline-block px-4 py-1 mb-3 text-[10px] font-bold text-white bg-gradient-to-r from-[#FF42AF] to-[#755FF5] rounded-full uppercase tracking-wider shadow-md">IELTS</span>
        <h2 className="text-3xl font-black mb-1 text-[#DC2A95]">Как это работает</h2>
        <p className="text-gray-500 text-sm">Три шага от текста до плана.</p>
      </div>

      <div className="flex flex-col gap-6 relative">
        {/* Вертикальная линия (сдвинута под кружки) */}
        <div className="absolute left-[24px] top-10 bottom-10 w-[2px] border-l-2 border-dashed border-[#DC2A95]/30 z-0"></div>
        
        {steps.map((step) => (
          <div key={step.id} className="flex gap-4 relative z-10">
            
            {/* Левая колонка с шагом */}
            <div className="flex flex-col items-center shrink-0">
              <span className="text-[10px] font-bold text-[#DC2A95] uppercase tracking-wider mb-1">ШАГ {step.id}</span>
              <div className="w-10 h-10 rounded-full bg-white border-4 border-[#DC2A95] text-[#DC2A95] flex items-center justify-center font-bold text-sm shadow-[0_0_15px_rgba(220,42,149,0.3)]">
                {step.id}
              </div>
            </div>
            
            {/* Карточка шага */}
            <div className="glass-panel p-5 rounded-2xl w-full bg-white/80 border border-white/60 flex gap-4 items-center">
              <div className="flex-1">
                <h3 className="font-bold text-black text-base mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
              {/* Картинка справа (30% ширины) */}
              <div className="relative w-[30%] aspect-square shrink-0">
                <Image src={step.img} alt={step.title} fill unoptimized className="object-contain" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}