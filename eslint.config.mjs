import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
    rules: {
      // 🔴 desativa o warning de aspas não escapadas
      "react/no-unescaped-entities": "off",
    },
    "@typescript-eslint/ban-ts-comment": [
      "error",
      {
        "ts-ignore": false // permite @ts-ignore
      }
    ]
  },
];

export default eslintConfig;
