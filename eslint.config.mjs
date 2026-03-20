// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tsParser from "@typescript-eslint/parser";
import prettier from "eslint-plugin-prettier";
import unusedImports from "eslint-plugin-unused-imports";
const eslintConfig = defineConfig([
  // Override default ignores of eslint-config-next.
  // Apply Next.js configs first
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Additional ignores
    "node_modules/**",
    "*.config.ts",
    "*.config.mjs",
    "*.config.js",
  ]),
  ...nextVitals, // Then override with custom config
  ...nextTs,
  {
    files: ["**/*.ts", "**/*.tsx"],
    ignores: ["*.config.*"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    plugins: {
      prettier,
      "unused-imports": unusedImports,
    },
    rules: {
      // ===== TypeScript =====
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": "error",

      // ===== React =====
      "react/react-in-jsx-scope": "off",
      "react/jsx-key": "error",
      "react/self-closing-comp": "warn",

      // ===== Hooks =====
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // ===== Import =====
      "import/order": [
        "warn",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling"],
          "newlines-between": "never",
        },
      ],

      // ===== General =====
      "prefer-const": "error",
      "no-console": ["error", { allow: ["warn", "error"] }],

      // ===== Prettier =====
      "prettier/prettier": "error",
      // ===== No array index =====
      "react/no-array-index-key": "error",

      // ===== No import React or * from "react" =====
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "react",
              importNames: ["default"],
              message:
                "Default imports from 'react' are forbidden. Use 'import * as React from \"react\"' instead.",
            },
          ],
          patterns: [
            {
              group: ["react"],
              importNames: ["*"],
              message:
                "Namespace imports (import * as React) are forbidden. Use named imports instead.",
            },
          ],
        },
      ],

      // ===== No jsx-uses-react =====
      "react/jsx-uses-react": "off",

      // ===== No react-in-jsx-scope =====
      "react/react-in-jsx-scope": "off",

      // ===== No unused imports =====
      "unused-imports/no-unused-imports": "error",

      // ===== No unused variables =====
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],
    },

    settings: {
      react: { version: "detect" },
      "import/resolver": {
        typescript: {},
      },
    },
  },
  ...storybook.configs["flat/recommended"],
  {
    files: ["stories/**/*.ts", "stories/**/*.tsx"],
    rules: {
      "storybook/no-renderer-packages": "off",
      "no-console": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "react/no-array-index-key": "off",
      "prettier/prettier": "warn",
    },
  },
]);

export default eslintConfig;
