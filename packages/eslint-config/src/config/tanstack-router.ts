import tanstackRouterPlugin from "@tanstack/eslint-plugin-router";
import type { ESLint } from "eslint";
import { defineConfig } from "eslint/config";
import checkFilePlugin from "eslint-plugin-check-file";
import reactRefresh from "eslint-plugin-react-refresh";
import simpleImportSortPlugin from "eslint-plugin-simple-import-sort";

import {
  commonIgnores,
  filenameErrorMessage,
  jsTsFiles,
  tsFiles,
} from "../utilities/utilities.js";

/**
 * ### TanStack Router ESLint configuration
 *
 * Add-on for projects that use TanStack Router with file-based routing:
 * route property order, route file and folder naming, React Refresh
 * checks for route files, and an import order that groups router imports.
 *
 * Expects routes in `src/router/routes`, set in the TanStack Router Vite
 * plugin:
 *
 * ```js
 * // vite.config.ts
 * plugins: [
 *   tanstackRouter({
 *     target: "react",
 *     routesDirectory: "./src/router/routes",
 *   }),
 * ];
 * ```
 *
 * Works best with these path aliases in `tsconfig.json`:
 *
 * ```json
 * {
 *   "compilerOptions": {
 *     "paths": {
 *       "@routes/*": ["./src/router/routes/{-$locale}/*"],
 *       "@/*": ["./src/*"]
 *     }
 *   }
 * }
 * ```
 *
 * Use it together with `baseConfig` (and usually `reactConfig`). Requires
 * `@tanstack/eslint-plugin-router` and `eslint-plugin-react-refresh`.
 *
 * ### Usage
 *
 * ```js
 * // eslint.config.js
 * import { defineConfig } from "eslint/config";
 *
 * import { baseConfig } from "@ostermann/eslint-config";
 * import { reactConfig } from "@ostermann/eslint-config/react";
 * import { tanstackRouterConfig } from "@ostermann/eslint-config/tanstack-router";
 *
 * export default defineConfig({
 *   extends: [baseConfig, reactConfig, tanstackRouterConfig],
 * });
 * ```
 */
export const tanstackRouterConfig = defineConfig([
  commonIgnores,
  // Rules for all js/ts files
  {
    files: jsTsFiles,
    plugins: {
      "simple-import-sort": simpleImportSortPlugin,
    },
    languageOptions: {
      sourceType: "module",
    },
    rules: {
      // simple-import-sort
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            // Side effect imports
            ["^\\u0000"],
            // React imports and packages
            ["React", "^react", "^@?\\w"],
            // Router paths
            ["^(router|@routes|@/router)(/.*|$)"],
            // Path aliases and relative paths (exclude svg paths)
            ["^(@)(/.*)(?<!\\.svg)$", "^\\."],
            ["^(@)(/.*)\\.svg$", "^\\."],
            // Styles and images
            ["(\\.)(s?css|png|svg|otf)$"],
          ],
        },
      ],
      "simple-import-sort/exports": "error",
    },
  },
  // Rules for all ts files
  {
    files: tsFiles,
    plugins: {
      "@tanstack/router": tanstackRouterPlugin as unknown as ESLint.Plugin,
    },
    rules: {
      // @tanstack
      "@tanstack/router/create-route-property-order": "error",
    },
  },
  // Enforce route specific filename conventions
  {
    files: ["src/router/routes/**/*.tsx"],
    ignores: [
      // Folders starting with `-` are not routes.
      "**/routes/**/-*/**/*",
      "**/routes/**/-*",
      // Files starting with _ are pathless layout routes.
      "**/routes/**/_*",
    ],
    plugins: {
      "check-file": checkFilePlugin,
      "react-refresh": reactRefresh,
    },
    rules: {
      // check-file
      "check-file/filename-naming-convention": [
        "error",
        {
          "**/*.{jsx,tsx}": "KEBAB_CASE",
        },
        {
          errorMessage: filenameErrorMessage,
        },
      ],
      "check-file/folder-naming-convention": [
        "error",
        {
          // Allows kebab-case, folders starting with `_` or `$`, folders
          // wrapped in parentheses, and snake_case.
          "src/router/routes/\\{\\-$locale\\}/**/":
            "{\\(,_,\\$,[a-z]}*([a-z\\-\\_]){\\),_,[a-z]}",
        },
        {
          errorMessage:
            'The folder name "{{ target }}" does not match the "KEBAB_CASE" pattern. See the README for details',
          ignoreWords: ["{-$locale}"],
        },
      ],
      // react-refresh
      "react-refresh/only-export-components": [
        "error",
        { extraHOCs: ["createRootRouteWithContext", "createFileRoute"] },
      ],
    },
  },
  // Disable filename conventions
  {
    files: [
      "src/router/router.tsx",
      "src/router/routes/__root.tsx",
      // Redirect routes from the old app
      "**/routes/**/(redirect)/**/*",
      // Files named +layout are layout routes.
      "**/routes/**/+layout.tsx",
      // Files named +page are index routes.
      "**/routes/**/+page.tsx",
      // Files starting with $ are parameter routes.
      "**/routes/**/$*.tsx",
    ],
    rules: {
      // check-file
      "check-file/filename-naming-convention": "off",
    },
  },
]);
