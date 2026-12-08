"use client";

import { useState } from "react";

const faqs = [
  { q: "Это официальный IELTS?", a: "Нет, мы не связаны с Cambridge. Это тренажер для подготовки." },
  { q: "Когда выйдет приложение?", a: "Мы работаем над этим. Подписчики почтовой рассылки получат доступ первыми." },
  { q: "Как ИИ проверяет Writing?", a: "Мы используем официальные критерии (Task Response и др.) и обученные модели." },
];

export function Faq() {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setOpenItems((prev) => 
      prev.includes(index) 
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="faq" className="py-20 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Частые вопросы</h2>
      <div className="flex flex-col gap-4">
        {faqs.map((faq, i) => {
          const isOpen = openItems.includes(i);
          return (
            <div key={i} className="w-full border-b border-gray-200 pb-4 overflow-hidden">
              <button 
                onClick={() => toggleItem(i)}
                className="w-full text-left font-semibold text-lg flex justify-between items-center py-2"
              >
                <span className="pr-4">{faq.q}</span>
                <span className="text-brand-pink text-xl shrink-0">{isOpen ? "−" : "+"}</span>
              </button>
              
              {/* Анимация выезда текста вниз (grid trick) */}
              <div 
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-brand-secondary w-full">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}