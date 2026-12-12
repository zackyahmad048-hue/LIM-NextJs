import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "generated/**",
    "prisma/generated/**",
    // Kode vendoring upstream ReUI (ADR-016): dipertahankan apa adanya,
    // termasuk memo internalnya; perubahan lokal ditinjau di file pemakai.
    "components/reui/**",
    "next-env.d.ts",
  ]),
  {
    files: ["modules/**/presentation/**/*.{ts,tsx}", "modules/**/domain/**/*.{ts,tsx}"],
    ignores: ["**/*.test.ts", "**/*.test.tsx"],
    rules: {
      "no-restricted-imports": ["error", {
        paths: [
          { name: "@/lib/prisma", message: "Prisma hanya boleh di-import di layer infrastructure/." },
          { name: "@prisma/client", message: "Gunakan @/generated/client hanya di layer infrastructure/." },
        ],
      }],
    },
  },
]);

export default eslintConfig;
