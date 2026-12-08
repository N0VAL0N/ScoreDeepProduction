"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { useStoredValue } from "@/lib/useStoredValue";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Если true — результат генерируется прямо в браузере (для сборки APK).
// Если false — делается запрос к /api/check-essay (для локальной разработки или VPS).
const USE_CLIENT_MOCK = true; 

const TASK_PROMPT = "Some people think that technology has made our lives more complicated, while others believe it has made them easier. Discuss both views and give your own opinion.";

export function EssayChecker() {
  // Черновик эссе и email хранятся в localStorage. Читаем их через useStoredValue,
  // а не через setState в эффекте (это запрещает react-hooks/set-state-in-effect).
  const storedEssay = useStoredValue("scoredeep_essay", "");
  const storedEmail = useStoredValue("scoredeep_email", "");
  const [essayDraft, setEssayDraft] = useState<string | null>(null);
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const essay = essayDraft ?? storedEssay ?? "";
  const email = emailDraft ?? storedEmail ?? "";

  // Пишем только после ввода пользователя: иначе первая отрисовка затрёт
  // сохранённый черновик пустой строкой.
  useEffect(() => {
    if (essayDraft !== null) localStorage.setItem("scoredeep_essay", essayDraft);
  }, [essayDraft]);

  useEffect(() => {
    if (emailDraft !== null) localStorage.setItem("scoredeep_email", emailDraft);
  }, [emailDraft]);

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;
  const isOverLimit = wordCount > 280;
  const isEmailValid = email.includes("@") && email.includes(".");
  const canSubmit = wordCount > 0 && !isOverLimit && isEmailValid && !loading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // 1. ВАРИАНТ ДЛЯ СБОРКИ APK (Клиентская заглушка)
      if (USE_CLIENT_MOCK) {
        await new Promise(resolve => setTimeout(resolve, 2000)); // Имитация загрузки
        const mockResult = `### Общий балл: 6.5

**1. Task Response (Оценка: 6.0)**
Вы раскрыли тему, но аргументация местами поверхностна. Не хватает конкретных примеров.

**2. Coherence and Cohesion (Оценка: 7.0)**
Логическая структура хорошая, но есть проблемы с переходами между абзацами.

**3. Lexical Resource (Оценка: 6.5)**
Словарный запас достаточный, но есть повторы и неточные выражения.

**4. Grammatical Range and Accuracy (Оценка: 6.5)**
Есть несколько грамматических ошибок, но в целом текст понятен.

---
**Ключевые ошибки:**
*   *people is* — нужно *people are*
*   *very good* — лучше использовать *beneficial* или *effective*

**Рекомендации:**
Уделите больше внимания структуре абзацев и используйте больше сложных конструкций.`;
        setResult(mockResult);
        setLoading(false);
        return;
      }

      // 2. ВАРИАНТ ДЛЯ САЙТА (Запрос к API)
      const res = await fetch("/api/check-essay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ essay, email }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Ошибка при проверке");
      setResult(data.result);

    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось проверить эссе. Попробуйте ещё раз.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {!result ? (
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
          <div className="bg-[#f8f4fb] border-2 border-[#DC2A95]/20 p-6 rounded-2xl relative">
            <h4 className="font-bold text-[#DC2A95] mb-2 uppercase tracking-wide text-sm">Writing Task 2</h4>
            <p className="text-gray-800 font-medium text-lg leading-relaxed italic">
              &quot;{TASK_PROMPT}&quot;
            </p>
            <p className="text-gray-500 text-xs mt-3">Напишите не менее 250 слов.</p>
          </div>

          <div className="relative">
            <textarea
              value={essay}
              onChange={(e) => setEssayDraft(e.target.value)}
              placeholder="Вставьте текст вашего эссе здесь..."
              className={`w-full h-56 p-4 border-2 rounded-xl focus:outline-none transition-colors text-base resize-none ${
                isOverLimit ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-[#DC2A95]"
              }`}
            />
            <div className="flex justify-between text-xs font-medium mt-1">
              <span className={isOverLimit ? "text-red-500" : wordCount > 0 && wordCount < 250 ? "text-yellow-600" : "text-gray-500"}>
                Слов: {wordCount} / 280 {wordCount > 0 && wordCount < 250 && " (Меньше нормы)"}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">Ваш Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmailDraft(e.target.value)}
              placeholder="name@example.com"
              className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#DC2A95] text-base"
              required
            />
          </div>

          <Button 
            type="submit" 
            disabled={!canSubmit}
            className="w-full bg-gradient-to-r from-[#EF2BA7] to-[#D60E8E] text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "ИИ анализирует..." : "Проверить эссе"}
          </Button>
        </form>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4">
           <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-4 text-sm font-medium">
             ✅ Проверка завершена!
           </div>
           
           <div className="bg-white p-6 rounded-xl border border-gray-200 max-h-[400px] overflow-y-auto text-sm text-gray-700 leading-relaxed">
             <ReactMarkdown 
               remarkPlugins={[remarkGfm]}
               components={{
                 h1: ({node, ...props}) => <h1 className="text-xl font-bold text-[#DC2A95] mt-4 mb-2" {...props} />,
                 h2: ({node, ...props}) => <h2 className="text-lg font-bold text-[#DC2A95] mt-4 mb-2" {...props} />,
                 h3: ({node, ...props}) => <h3 className="text-base font-bold text-gray-900 mt-4 mb-2" {...props} />,
                 strong: ({node, ...props}) => <strong className="font-bold text-black" {...props} />,
                 ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-1" {...props} />,
                 ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-1" {...props} />,
                 li: ({node, ...props}) => <li className="mb-1" {...props} />,
                 p: ({node, ...props}) => <p className="mb-3" {...props} />,
                 blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-[#DC2A95] pl-4 italic text-gray-600 my-4 bg-gray-50 py-2" {...props} />,
               }}
             >
               {result}
             </ReactMarkdown>
           </div>
           
           <Button onClick={() => setResult(null)} className="mt-4 w-full bg-gray-100 text-gray-700 hover:bg-gray-200">
             Проверить другое эссе
           </Button>
        </div>
      )}
      
      {error && <div className="mt-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-xl text-center text-sm">{error}</div>}
    </div>
  );
}