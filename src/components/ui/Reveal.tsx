"use client";

import { useEffect, useRef, useState } from "react";

export function Reveal({ 
  children, 
  delay = 0,
  className = ""
}: { 
  children: React.ReactNode; 
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Вместо того чтобы включать один раз и удалять observer,
        // мы просто обновляем состояние в зависимости от того, 
        // находится блок в зоне видимости или нет.
        setVisible(entry.isIntersecting);
      },
      { 
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px" // Блок появится, когда чуть-чуть заедет на экран
      }
    );

    if (ref.current) observer.observe(ref.current);
    
    // Отключаем observer только если компонент полностью удаляется
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }} // Задержка только для появления
      className={`transition-all duration-700 ease-out ${
        visible 
          ? "opacity-100 translate-y-0" 
          : "opacity-0 translate-y-12" // Когда уходит, прячется обратно
      } ${className}`}
    >
      {children}
    </div>
  );
}