#!/usr/bin/env node
/**
 * Статический билд для Capacitor (`out/`).
 *
 * `NEXT_OUTPUT=export next build` не работает в PowerShell/cmd, поэтому
 * переменная выставляется здесь, а сам билд запускается как отдельный процесс.
 * Серверная сборка (`npm run build`) этот скрипт не использует.
 */
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const nextBin = path.join(path.dirname(require.resolve("next/package.json")), "dist", "bin", "next");

const result = spawnSync(process.execPath, [nextBin, "build"], {
  stdio: "inherit",
  env: { ...process.env, NEXT_OUTPUT: "export" },
});

if (result.error) {
  console.error(result.error);
}

process.exit(result.status ?? 1);
