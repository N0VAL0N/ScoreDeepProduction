"use client";
import { useState } from "react";

export function FaqMobile() {
  const [openItems, setOpenItems] = useState<number[]>([0]);
  
  const faqs = [
    { q: "Это официальный IELTS?", a: "Нет, мы не связаны с Cambridge. Это тренажер для подготовки." },
    { q: "Когда выйдет приложение?", a: "Мы работаем над этим. Подписчики почтовой рассылки получат доступ первыми." },
    { q: "Как ИИ проверяет Writing?", a: "Мы используем официальные критерии и обученные модели." },
    { q: "Можно ли оплатить картой РФ?", a: "Да, после запуска мы будем принимать карты РФ." },
  ];

  const toggleItem = (index: number) => {
    setOpenItems((prev) => 
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section id="faq" className="py-16 bg-[#fdfbfe] px-6">
      <h2 className="text-3xl font-black text-[#DC2A95] mb-8 text-center">Вопросы</h2>
      <div className="flex flex-col gap-3">
        {faqs.map((faq, i) => {
          const isOpen = openItems.includes(i);
          return (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <button 
                onClick={() => toggleItem(i)}
                className="w-full text-left font-bold text-sm px-5 py-4 flex justify-between items-center"
              >
                <span className="pr-4">{faq.q}</span>
                <span className="text-[#DC2A95] text-xl">{isOpen ? "−" : "+"}</span>
              </button>
              <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-4 text-xs text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}