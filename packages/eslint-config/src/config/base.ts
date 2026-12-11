import eslint from "@eslint/js";
import type { ESLint } from "eslint";
import { defineConfig } from "eslint/config";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import checkFilePlugin from "eslint-plugin-check-file";
import { importX } from "eslint-plugin-import-x";
import noRelativeImportPaths from "eslint-plugin-no-relative-import-paths";
import packageJsonPlugin from "eslint-plugin-package-json";
import prettierPluginRecommended from "eslint-plugin-prettier/recommended";
import simpleImportSortPlugin from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

import {
  commonIgnores,
  filenameErrorMessage,
  jsTsFiles,
  nodeFiles,
  tsFiles,
} from "../utilities/utilities.js";

/**
 * ### Base ESLint configuration
 *
 * Sets up ESLint for a TypeScript project: `@eslint/js` and
 * `typescript-eslint` recommended rules, Prettier, import sorting and
 * hygiene, file-naming conventions and `package.json` linting.
 *
 * Every other config in this package is an add-on: use it together with
 * `baseConfig`.
 *
 * Works best with an `@/*` path alias in `tsconfig.json`:
 *
 * ```json
 * {
 *   "compilerOptions": {
 *     "paths": {
 *       "@/*": ["./src/*"]
 *     }
 *   }
 * }
 * ```
 *
 * ### Usage
 *
 * ```js
 * // eslint.config.js
 * import { defineConfig } from "eslint/config";
 *
 * import { baseConfig } from "@ostermann/eslint-config";
 *
 * export default defineConfig({
 *   extends: [baseConfig],
 * });
 * ```
 */
export const baseConfig = defineConfig([
  commonIgnores,
  eslint.configs.recommended,
  prettierPluginRecommended,
  // Rules for package.json files
  {
    extends: [
      packageJsonPlugin.configs.recommended,
      packageJsonPlugin.configs.stylistic,
    ],
    files: ["**/package.json"],
    rules: {
      // Apps are usually private and don't need a description.
      "package-json/require-description": ["error", { ignorePrivate: true }],
      "package-json/require-files": "off",
      "package-json/require-sideEffects": "off",
    },
  },
  // Rules for all js/ts files
  {
    files: jsTsFiles,
    plugins: {
      "no-relative-import-paths": noRelativeImportPaths as ESLint.Plugin,
      "simple-import-sort": simpleImportSortPlugin,
      // Registered as `import` so rule names match eslint-plugin-import.
      import: importX as unknown as ESLint.Plugin,
    },
    languageOptions: {
      sourceType: "module",
    },
    rules: {
      // import
      "import/consistent-type-specifier-style": ["error", "prefer-top-level"],
      "import/first": "error",
      "import/newline-after-import": "error",
      "import/no-default-export": "error",
      "import/no-duplicates": "error",
      "import/no-empty-named-blocks": "error",
      // no-relative-import-paths
      "no-relative-import-paths/no-relative-import-paths": [
        "warn",
        { allowSameFolder: true, rootDir: "src", prefix: "@" },
      ],
      // simple-import-sort
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },
  // Node.js globals for config files and Node scripts
  {
    files: nodeFiles,
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: ["**/*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
    },
  },
  // Rules for all ts files
  {
    files: tsFiles,
    plugins: {
      "check-file": checkFilePlugin,
    },
    extends: [tseslint.configs.eslintRecommended, tseslint.configs.recommended],
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver()],
    },
    languageOptions: {
      parserOptions: {
        projectService: true,
        // Resolve tsconfig files from the consuming project, not this package.
        tsconfigRootDir: process.cwd(),
      },
    },
    rules: {
      // typescript-eslint
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/consistent-type-exports": "error",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          disallowTypeAnnotations: true,
          fixStyle: "separate-type-imports",
        },
      ],
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      // check-file
      "check-file/filename-naming-convention": [
        "error",
        {
          "**/*.{jsx,tsx}": "PASCAL_CASE",
          "**/*.{js,ts}": "CAMEL_CASE",
        },
        {
          errorMessage: filenameErrorMessage,
          ignoreMiddleExtensions: true,
        },
      ],
      // import
      "import/no-cycle": [
        "error",
        {
          maxDepth: 10,
          ignoreExternal: true,
        },
      ],
      // other
      eqeqeq: "error",
      "no-prototype-builtins": "off",
      // https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
      "no-undef": "off",
      "no-shadow": "off",
      "prefer-const": "warn",
    },
  },
  // Disable filename conventions
  {
    files: ["**/codegen/**/*", "**/*.d.ts"],
    rules: {
      // check-file
      "check-file/filename-naming-convention": "off",
    },
  },
  // Allow default exports
  {
    files: [
      "**/eslint.config.*",
      "**/prettier.config.*",
      "**/vite.config.*",
      "src/types/global/**/*",
      "**/codegen/**/*",
    ],
    rules: {
      // import
      "import/no-default-export": "off",
    },
  },
]);
