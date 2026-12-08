import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider } from "@/features/language/LanguageProvider";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "ScoreDeep | IELTS Academic · HSK",
  description: "Умная подготовка к IELTS Academic и китайскому языку (HSK).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Добавлен data-scroll-behavior="smooth" для снятия предупреждения Next.js
    <html lang="ru" data-scroll-behavior="smooth" data-language="en">
      <body className={`${inter.className} flex flex-col min-h-screen antialiased relative`}>
        <LanguageProvider>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
