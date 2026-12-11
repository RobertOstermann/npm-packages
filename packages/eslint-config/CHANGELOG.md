# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

## [0.2.0] - 2026-12-11

### Breaking

- Add-on configs moved to subpath exports: `@ostermann/eslint-config/react`,
  `/tailwind`, `/tanstack-router` and `/i18next`. The package root now exports
  only `baseConfig`.
- `reactConfig` no longer includes `baseConfig`. Use
  `extends: [baseConfig, reactConfig]`.
- Add-on plugins (React, React Hooks, TanStack Query, TanStack Router,
  React Refresh, better-tailwindcss, i18next) are now optional peer
  dependencies. Install the ones for the add-ons you use.
- Replace `eslint-plugin-import` with `eslint-plugin-import-x`, which
  supports ESLint 10. It's registered as `import`, so rule names are
  unchanged.
- `reactConfig` replaces `eslint-plugin-react` (no ESLint 10 support) with
  `@eslint-react/eslint-plugin` recommended TypeScript rules. Former
  `react/...` rules map to `@ostermann/jsx-boolean-value`,
  `@ostermann/no-children-prop`, `@stylistic/jsx-self-closing-comp` and
  `@stylistic/jsx-curly-brace-presence`.
- `reactConfig` extends `eslint-plugin-react-hooks` recommended, which turns
  on the React Compiler rules (`purity`, `refs`, `set-state-in-effect`, and
  others). `exhaustive-deps` stays an error.

### Added

- `@ostermann/jsx-boolean-value` (autofixable) and
  `@ostermann/no-children-prop` rules, which keep the old
  `jsx-boolean-value: "always"` and `no-children-prop: { allowFunctions: true }`
  behavior.
- Node.js globals for tool config files (`*.config.*`) and `.mjs`/`.cjs`
  files. `.cjs` files are parsed as CommonJS.

### Fixed

- Installing with pnpm, yarn or bun no longer fails: removed the
  `preinstall: npx only-allow npm` script from the published package.
- `no-relative-import-paths` crashed on ESLint 10 (`context.getCwd is not a
function`). Require `eslint-plugin-no-relative-import-paths` 1.7.3 or later.
- `tsconfigRootDir` pointed at this package's install folder. It now uses
  the folder ESLint runs from.
- `tanstackRouterConfig` failed when used without `baseConfig` because it
  didn't register the `check-file` plugin.
- `i18nextConfig` linted no files when used without another config.
- `tailwindConfig({})` dropped the default `entryPoint`.
- `package-json/require-description` no longer reports private packages.

### Changed

- Support ESLint 9 (9.22 or later) as well as ESLint 10.
- Remove unused dependencies: `eslint-plugin-import-newlines` and
  `eslint-plugin-tsdoc`.
- Remove the `react-hooks/react-compiler` setting; the rule no longer exists
  in `eslint-plugin-react-hooks` v7.
- Lint `.mjs`, `.cjs`, `.mts` and `.cts` files.
- Allow default exports in `prettier.config.*` and `vite.config.*`.
- Add an `engines` field (Node `^20.19.0 || ^22.13.0 || >=24`).
- Publish `src` so source maps resolve.

## [0.1.0] - 2026-08-26

- Update to eslint v10

## [0.0.10] - 2026-07-09

- Fix broken package
- Undo optional peer dependencies

## [0.0.9] - 2026-07-09

- Fix broken package

## [0.0.8] - 2026-07-09

- Mark some `peerDependencies` as `optional`

## [0.0.7] - 2026-07-09

- Migrate config files to TypeScript for automatic type generation.
- Add `tsconfig.json` to generate `.d.ts` declaration files on build.
- Separate React-specific rules into a dedicated `reactConfig`.
- Remove React, React Hooks, and TanStack Query rules from `baseConfig` to make it usable in non-React projects.
- Move `ecmaFeatures.jsx` and `react` settings from `baseConfig` to `reactConfig`.

## [0.0.6] - 2026-03-18

- Update [eslint-plugin-react-refresh](https://github.com/ArnaudBarre/eslint-plugin-react-refresh/releases/tag/v0.5.0)
  rules to avoid showing errors for TanStackRouter components.

## [0.0.5] - 2026-03-18

- Add [eslint-plugin-package-json](https://github.com/michaelfaith/eslint-plugin-package-json) to the `baseConfig`.

## [0.0.4] - 2025-12-30

- Fix `import/no-cycle` rule. Only apply it to TypeScript files.

## [0.0.3] - 2025-12-30

- Add [eslint-plugin-react-refresh](https://github.com/ArnaudBarre/eslint-plugin-react-refresh) to the `tanstackRouterConfig`

## [0.0.2] - 2025-10-27

- Correctly disable the `router.tsx` file in `tanstackRouterConfig`

## [0.0.1] - 2025-10-27

- INITIAL RELEASE
