import eslintReact from "@eslint-react/eslint-plugin";
import stylistic from "@stylistic/eslint-plugin";
import tanstackQueryPlugin from "@tanstack/eslint-plugin-query";
import type { ESLint, Linter } from "eslint";
import { defineConfig } from "eslint/config";
import reactHooksPlugin from "eslint-plugin-react-hooks";

import { ostermannPlugin } from "../plugin/plugin.js";
import { commonIgnores, tsFiles } from "../utilities/utilities.js";

// Rules that both @eslint-react and eslint-plugin-react-hooks provide.
// eslint-plugin-react-hooks (the React Compiler's own rules) owns them, so
// turn off the @eslint-react copies.
const duplicateHookRules = Object.fromEntries(
  Object.keys(
    eslintReact.configs["disable-conflict-eslint-plugin-react-hooks"].rules ??
      {},
  ).map((rule) => [rule.replace(/^react-hooks\//, "@eslint-react/"), "off"]),
) as Linter.RulesRecord;

/**
 * ### React ESLint configuration
 *
 * Add-on for React projects:
 *
 * - `@eslint-react/eslint-plugin` recommended rules for components and JSX
 * - `eslint-plugin-react-hooks` recommended rules, including the React
 *   Compiler rules (`purity`, `refs`, `set-state-in-effect`, and others)
 * - TanStack Query rules
 * - JSX style: explicit boolean values, self-closing tags, no needless
 *   curly braces
 *
 * Use it together with `baseConfig`. Expects shadcn components in
 * `src/components/shadcn`, which are exempt from file-naming rules.
 *
 * Requires `@eslint-react/eslint-plugin`, `eslint-plugin-react-hooks`,
 * `@stylistic/eslint-plugin` and `@tanstack/eslint-plugin-query`.
 *
 * ### Usage
 *
 * ```js
 * // eslint.config.js
 * import { defineConfig } from "eslint/config";
 *
 * import { baseConfig } from "@ostermann/eslint-config";
 * import { reactConfig } from "@ostermann/eslint-config/react";
 *
 * export default defineConfig({
 *   extends: [baseConfig, reactConfig],
 * });
 * ```
 */
export const reactConfig = defineConfig([
  commonIgnores,
  // Rules for all ts files
  {
    files: tsFiles,
    extends: [
      eslintReact.configs["recommended-typescript"] as Linter.Config,
      reactHooksPlugin.configs.flat.recommended as Linter.Config,
    ],
    plugins: {
      "@ostermann": ostermannPlugin,
      "@stylistic": stylistic as ESLint.Plugin,
      "@tanstack/query": tanstackQueryPlugin as unknown as ESLint.Plugin,
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      ...duplicateHookRules,
      // @eslint-react
      // Replaced by @ostermann/no-children-prop, which allows render functions.
      "@eslint-react/jsx-no-children-prop": "off",
      // @ostermann
      "@ostermann/jsx-boolean-value": "error",
      "@ostermann/no-children-prop": "error",
      // @stylistic
      "@stylistic/jsx-curly-brace-presence": "error",
      "@stylistic/jsx-self-closing-comp": "error",
      // @tanstack
      "@tanstack/query/exhaustive-deps": "error",
      "@tanstack/query/no-rest-destructuring": "error",
      "@tanstack/query/no-unstable-deps": "error",
      "@tanstack/query/stable-query-client": "error",
      // react-hooks
      "react-hooks/exhaustive-deps": "error",
    },
  },
  // Disable filename conventions
  {
    files: [
      "src/main.tsx",
      "src/components/shadcn/**/*",
      "src/types/global/**/*",
    ],
    rules: {
      // check-file
      "check-file/filename-naming-convention": "off",
    },
  },
]);
