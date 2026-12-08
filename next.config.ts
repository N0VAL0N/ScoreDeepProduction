import type { NextConfig } from "next";

/**
 * `NEXT_OUTPUT=export` собирает статический `out/` — эту папку забирает Capacitor
 * (`capacitor.config.ts` → `webDir: 'out'`, см. `docs/INTEGRATION_PLAN.md` §5.4).
 * Без переменной окружения сборка остаётся серверной, чтобы работали route handlers
 * (`src/app/api/**`), которым нужен серверный ключ `DEEPSEEK_API_KEY`.
 */
const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : undefined,
  // В статическом экспорте нет сервера оптимизации изображений — отключаем её.
  images: isStaticExport ? { unoptimized: true } : undefined,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;