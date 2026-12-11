import type { Linter } from "eslint";
import { defineConfig } from "eslint/config";
import tailwindPlugin from "eslint-plugin-better-tailwindcss";

import { commonIgnores, tsFiles } from "../utilities/utilities.js";

export interface TailwindConfigOptions {
  /**
   * Path to the Tailwind CSS v4 stylesheet.
   * @defaultValue "src/styles/tailwind.css"
   */
  entryPoint?: string;
  /** Path to the Tailwind CSS v3 config file (`tailwind.config.js`). */
  tailwindConfig?: string;
}

/**
 * ### Tailwind ESLint configuration
 *
 * Add-on for projects that use Tailwind CSS, through
 * `eslint-plugin-better-tailwindcss`.
 *
 * Expects the Tailwind stylesheet at `src/styles/tailwind.css`. Pass
 * `entryPoint` (Tailwind v4) or `tailwindConfig` (Tailwind v3) to change it.
 *
 * Use it together with `baseConfig`. Requires
 * `eslint-plugin-better-tailwindcss`.
 *
 * ### Usage
 *
 * ```js
 * // eslint.config.js
 * import { defineConfig } from "eslint/config";
 *
 * import { baseConfig } from "@ostermann/eslint-config";
 * import { tailwindConfig } from "@ostermann/eslint-config/tailwind";
 *
 * export default defineConfig({
 *   extends: [
 *     baseConfig,
 *     tailwindConfig({ entryPoint: "src/styles/tailwind.css" }),
 *   ],
 * });
 * ```
 *
 * @param options - Where to find the Tailwind stylesheet or config.
 */
export const tailwindConfig = (
  options: TailwindConfigOptions = {},
): Linter.Config[] =>
  defineConfig([
    commonIgnores,
    {
      files: tsFiles,
      plugins: {
        "better-tailwindcss": tailwindPlugin,
      },
      settings: {
        // Only default the v4 entry point when no v3 config is given.
        "better-tailwindcss": options.tailwindConfig
          ? options
          : { entryPoint: "src/styles/tailwind.css", ...options },
      },
      languageOptions: {
        parserOptions: {
          ecmaFeatures: {
            jsx: true,
          },
        },
      },
      rules: {
        // better-tailwindcss
        "better-tailwindcss/enforce-consistent-variable-syntax": "error",
        "better-tailwindcss/enforce-shorthand-classes": "error",
      },
    },
  ]);
