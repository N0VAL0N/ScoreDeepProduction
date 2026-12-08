import Image from "next/image";

export function HeroMobile() {
  return (
    <section className="relative w-full pt-24 pb-40 flex flex-col items-center bg-gradient-to-b from-[#fdfbfe] to-[#f4e8f8] overflow-hidden">
      
      <div className="flex flex-col items-center text-center px-4 w-full">
        <h1 className="text-[50px] leading-[1.1] font-black text-[#DC2A95] tracking-tighter mb-2">
          <span className="block">Освой каждый</span>
          <span className="block">навык</span>
        </h1>
        <div className="inline-block px-4 py-1.5 mb-8 rounded-full bg-gradient-to-r from-[#CF7DE8] to-[#8B77E8] text-white font-medium text-xs shadow-lg">
          Необходимый для IELTS Academic
        </div>
      </div>

      {/* Робот и иконки */}
      <div className="relative w-full max-w-[340px] h-[420px] mx-auto flex flex-col items-center">
        
        {/* Робот */}
        <div className="absolute top-0 w-[300px] h-[400px] z-10">
          <Image
            src="/hero-robot-mobile.png"
            alt="ScoreDeep Robot"
            fill
            unoptimized
            className="object-contain object-top drop-shadow-xl"
            priority
          />
        </div>

        {/* Иконки 2x2 */}
        <div className="relative z-20 mt-[230px] grid grid-cols-2 gap-3 w-full px-5">
          <div className="relative w-full aspect-square bg-white/40 backdrop-blur-md border border-white/60 rounded-[24px] p-2 flex items-center justify-center shadow-lg">
            <Image src="/icon-reading-mobile.png" alt="Reading" fill unoptimized className="object-contain p-3" />
          </div>
          <div className="relative w-full aspect-square bg-white/40 backdrop-blur-md border border-white/60 rounded-[24px] p-2 flex items-center justify-center shadow-lg">
            <Image src="/icon-writing-mobile.png" alt="Writing" fill unoptimized className="object-contain p-3" />
          </div>
          <div className="relative w-full aspect-square bg-white/40 backdrop-blur-md border border-white/60 rounded-[24px] p-2 flex items-center justify-center shadow-lg">
            <Image src="/icon-listening-mobile.png" alt="Listening" fill unoptimized className="object-contain p-3" />
          </div>
          <div className="relative w-full aspect-square bg-white/40 backdrop-blur-md border border-white/60 rounded-[24px] p-2 flex items-center justify-center shadow-lg">
            <Image src="/icon-speaking-mobile.png" alt="Speaking" fill unoptimized className="object-contain p-3" />
          </div>
        </div>
      </div>
    </section>
  );
}