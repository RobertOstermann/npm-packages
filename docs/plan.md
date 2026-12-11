# Maintenance plan

Review of `@ostermann/eslint-config` and `@ostermann/prettier-config`, started 2026-12-11.

Status: the work below is done in eslint-config 0.2.0 and prettier-config 0.0.5. Nothing is published yet. The open items are at the end.

## Verification

- `npm run lint`, `npm run format:check` and `npm test` (12 smoke tests at the time) pass in the repo on ESLint 10.17.
- Both packages were packed and installed in new consumer projects. The smoke tests pass there with ESLint 9.39 and with ESLint 10.17.
- Importing `@ostermann/eslint-config` without any add-on plugins installed works.
- `npm audit` reports 0 vulnerabilities. All the earlier findings were in dev dependencies.

## High priority (bugs that reach consumers)

- [x] Removed `preinstall: npx only-allow npm` from both published packages. It broke installs with pnpm, yarn and bun. It stays in the root `package.json`.
- [x] `tsconfigRootDir` now uses `process.cwd()` instead of the package's install folder. It's set only in `baseConfig`; the add-ons no longer repeat the parser options.
- [x] `tanstackRouterConfig` registers `check-file`, so it works without `baseConfig`.
- [x] `i18nextConfig` has a `files` glob, so it lints files on its own.
- [x] **Found during testing:** `eslint-plugin-no-relative-import-paths` 1.6.1 crashed on ESLint 10 (`context.getCwd is not a function`) whenever a file had an import, which means 0.1.0 is broken on ESLint 10. Fixed by requiring 1.7.3.

## Medium priority

- [x] Removed the unused `eslint-plugin-tsdoc`, `eslint-plugin-import-newlines` and `@stylistic/eslint-plugin`, and the `tsdoc/syntax` setting.
- [x] Removed `react-hooks/react-compiler`; the rule doesn't exist in v7.
- [x] Replaced `eslint-plugin-import` with `eslint-plugin-import-x` (supports ESLint 8–10). It's registered as `import`, so rule names and consumer overrides are unchanged. Resolution uses `import-x/resolver-next` with `eslint-import-resolver-typescript`.
- [x] Add-ons moved to subpath exports, and their plugins are optional peers in `peerDependenciesMeta`. The root export is `baseConfig` only, and barrelize is removed.
- [x] Composition model: add-ons never include `baseConfig`. `reactConfig` changed to match (breaking; documented in the README and CHANGELOG).
- [x] `tailwindConfig()` merges options over the default `entryPoint`. The default is skipped when a v3 `tailwindConfig` path is given.
- [x] `package-json` rules for apps: most `require-*` rules already skip private packages. The exception was `require-description`, which now uses `ignorePrivate: true`. A test covers it.
- [x] Root workspace: removed the duplicated plugin devDependencies. The root now pins `eslint@10.17.0` and `prettier@3.9.5` to match the packages.
- [x] Deleted the stray `package-lock.json` files in each package.
- [x] Added a root `prepare` script that builds both packages, so a fresh clone can lint.
- [x] **ESLint 9 and 10 support:** the `eslint` and `@eslint/js` peers are `^9.22.0 || ^10.0.0` (9.22 adds `eslint/config`). CI tests both versions against the packed packages.

## Low priority (docs and tidy-up)

- [x] Rewrote the JSDoc for every config (titles, import paths, examples).
- [x] Fixed the `tailwind-v3.ts` JSDoc (`tailwindV3Config`, "config file").
- [x] prettier-config README: removed the non-existent `/frontend` example and documented each config.
- [x] prettier-config `CHANGELOG.md`: it had full history (the earlier note was wrong). Added 0.0.5.
- [x] prettier-config `tsconfig.json` uses `nodenext`; dropped the unused `paths` and `jsx`.
- [x] prettier-config `exports` has `types` conditions for each subpath.
- [x] Rewrote the root `README.md` (development, tests, publishing).
- [x] The root `prettier.config.js` re-exports `@ostermann/prettier-config`.
- [x] Removed the `.gitignore` template leftovers.
- [x] Removed the useless escapes and the `no-useless-escape` disable from `tanstack-router.ts`. The glob strings are unchanged.
- [x] VS Code tasks: removed the barrelize task; added "build all" and "test".

## Suggested additions

- [x] CI (`.github/workflows/ci.yml`): build, lint, format check and smoke tests, plus a consumer-install job for ESLint 9 and 10.
- [x] Release automation (`.github/workflows/release.yml`): pushing a `<package>-v<version>` tag checks the version, runs lint and tests, and publishes with provenance.
- [x] `engines` fields on the root and both packages.

## Follow-up items (done)

- [x] **`eslint-plugin-react` and ESLint 10:** replaced with `@eslint-react/eslint-plugin` (recommended TypeScript rules), which supports ESLint 9 and 10 without an npm `overrides` entry. Its rules overlapping with `eslint-plugin-react-hooks` are turned off. The four old stylistic rules are covered:
  - `jsx-boolean-value: "always"` → `@ostermann/jsx-boolean-value`, a small local rule (autofixable). Neither `@eslint-react` nor `@stylistic` has it.
  - `no-children-prop` with `allowFunctions` → `@ostermann/no-children-prop`, a local rule. `@eslint-react/jsx-no-children-prop` has no option for render functions such as TanStack Form's.
  - `self-closing-comp` and `jsx-curly-brace-presence` → `@stylistic/jsx-self-closing-comp` and `@stylistic/jsx-curly-brace-presence`.
- [x] **React Compiler rules:** `reactConfig` extends `reactHooksPlugin.configs.flat.recommended`, keeping `exhaustive-deps` as an error. This is breaking for existing code; it's in the CHANGELOG and README.
- [x] **Node globals:** `baseConfig` adds `globals.node` for `*.config.*` and `.mjs`/`.cjs` files, and parses `.cjs` as CommonJS. Plain `.js` source files still report undefined Node globals. `globals` is a regular dependency, not a peer, because it's data, not a plugin.
- Verified: 16 smoke tests pass in the repo. The packed packages also pass them in new consumer projects on ESLint 9.39 and 10.17, installed with plain `npm install` (no `overrides`).

## Open items

- [ ] **Add an `NPM_TOKEN` secret** (an npm automation token) to the GitHub repository before using the release workflow. Or set up npm trusted publishing and remove the token.
- [ ] **Publish** eslint-config 0.2.0 and prettier-config 0.0.5, then update consuming projects (see "Upgrading from 0.1.x" in the eslint-config README).
