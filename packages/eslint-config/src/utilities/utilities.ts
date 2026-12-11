import { globalIgnores } from "eslint/config";

/** Folders every config skips. */
export const commonIgnores = globalIgnores([
  "**/node_modules",
  "**/dist",
  "**/scripts",
]);

/** JavaScript and TypeScript source files. */
export const jsTsFiles = ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"];

/** Files that run in Node.js: tool config files and `.mjs`/`.cjs` scripts. */
export const nodeFiles = [
  "**/*.config.{js,mjs,cjs,ts,mts,cts}",
  "**/*.{mjs,cjs}",
];

/** TypeScript source files. */
export const tsFiles = ["**/*.{ts,tsx,mts,cts}"];

/** Message for `check-file/filename-naming-convention`. */
export const filenameErrorMessage =
  'The filename "{{ target }}" does not match the "{{ pattern }}" pattern. See the README for details';
