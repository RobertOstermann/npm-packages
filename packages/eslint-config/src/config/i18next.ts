import type { Linter } from "eslint";
import { defineConfig } from "eslint/config";
import i18next from "eslint-plugin-i18next";

import { commonIgnores, jsTsFiles } from "../utilities/utilities.js";

/**
 * ### i18next ESLint configuration
 *
 * Add-on for projects that use i18next: reports untranslated string
 * literals in JSX (`eslint-plugin-i18next` recommended rules).
 *
 * Use it together with `baseConfig`. Requires `eslint-plugin-i18next`.
 *
 * ### Usage
 *
 * ```js
 * // eslint.config.js
 * import { defineConfig } from "eslint/config";
 *
 * import { baseConfig } from "@ostermann/eslint-config";
 * import { i18nextConfig } from "@ostermann/eslint-config/i18next";
 *
 * export default defineConfig({
 *   extends: [baseConfig, i18nextConfig],
 * });
 * ```
 */
export const i18nextConfig = defineConfig([
  commonIgnores,
  {
    files: jsTsFiles,
    extends: [i18next.configs["flat/recommended"] as unknown as Linter.Config],
  },
]);
