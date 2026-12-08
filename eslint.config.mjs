import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // react-markdown прокидывает `node` в кастомные компоненты, поэтому
      // паттерн `({ node, ...props })` — намеренный отброс, а не мусор.
      "@typescript-eslint/no-unused-vars": ["warn", { ignoreRestSiblings: true }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Исходники hsk-trainer для портирования (Vue/pinia) — не часть сборки Next
    "reference/**",
    "data-src/**",
  ]),
]);

export default eslintConfig;
