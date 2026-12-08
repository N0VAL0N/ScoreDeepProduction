import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function PracticeHeader({ title, subtitle, icon }: { title: string, subtitle: string, icon: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-6 bg-white/60 backdrop-blur-md p-2 pr-4 rounded-full border border-gray-100 shadow-sm">
      <Link href="/practice" className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full shadow-sm text-xs font-bold text-gray-600 hover:text-[#DC2A95] transition-colors">
        <ArrowLeft size={14} />
        Назад
      </Link>
      
      <div className="flex flex-col items-center">
        <span className="font-bold text-sm text-gray-900">{title}</span>
        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{subtitle}</span>
      </div>

      <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-[#DC2A95]">
        {icon}
      </div>
    </div>
  );
}