# npm-packages

An npm workspaces monorepo that publishes shared configs to npm:

- `packages/eslint-config`: `@ostermann/eslint-config`, ESLint flat configs written in TypeScript. They support ESLint 9.22+ and 10. The root export is `baseConfig`; add-ons are subpath exports (`/react`, `/tailwind`, `/tanstack-router`, `/i18next`).
- `packages/prettier-config`: `@ostermann/prettier-config`, Prettier configs (default, `/tailwind`, `/tailwind-v3`)

## Commands

- Install: `npm install` (npm only). `prepare` builds both packages.
- Build: `npm run build` (both), or `npm run build --workspace @ostermann/eslint-config`
- Lint: `npm run lint`. The repo lints and formats itself with the built `dist/` output, so rebuild after changing a config.
- Format check: `npm run format:check`
- Test: `npm test`. Runs `test/smoke.test.js` against the built configs and the fixture project in `test/fixture`.

## Conventions

- Source is ESM TypeScript. Relative imports use the `.js` extension (`nodenext`).
- Add-on configs don't include `baseConfig`. Each one registers every plugin it uses and sets its own `files` globs, so it works on its own.
- An add-on's plugins are optional peers (`peerDependenciesMeta`). A new add-on needs a subpath in `exports`, not a re-export from `src/index.ts`; otherwise importing the root would need every optional plugin.
- Rules that no installed plugin provides live in `packages/eslint-config/src/plugin` and are registered as `@ostermann`. Add a smoke test for each one.
- Don't set `tsconfigRootDir` to `import.meta.dirname` in shared configs. That points at the installed package, not the consumer's project.
- Dependencies are pinned exactly (`save-exact=true`). Every plugin a config imports must be in both `devDependencies` and `peerDependencies`.
- When changing ESLint plugin versions, check that they still support ESLint 9 and 10. CI installs the packed packages with both versions.
- Each package has its own `CHANGELOG.md` in Keep a Changelog format. A release bumps `version` in that package's `package.json`, adds a changelog entry, and is committed as `<package>: v<version>` (for example, `eslint-config: v0.2.0`).
- The main branch is `develop`. Feature branches use the `feature/` prefix.
- Never publish to npm (`npm publish`, `npm run publish-*`) or push release tags (`*-v*`). The maintainer publishes.

## Planned work

See `docs/plan.md` for open items.
