# npm packages

Shared configuration packages, published to npm.

| Package                                                  | Description                                                                      |
| -------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [@ostermann/eslint-config](./packages/eslint-config)     | ESLint flat configs for TypeScript, React, Tailwind, TanStack Router and i18next |
| [@ostermann/prettier-config](./packages/prettier-config) | Prettier configs, with optional Tailwind class sorting                           |

## Install

```sh
npm install --save-dev --save-exact @ostermann/eslint-config
npm install --save-dev --save-exact @ostermann/prettier-config
```

Each package's README covers setup and usage.

## Development

This is an npm workspaces repository. Use npm; the `preinstall` script
rejects other package managers.

```sh
npm install           # installs dependencies and builds both packages
npm run build         # rebuild both packages
npm run lint          # lint the repository with the built eslint-config
npm run format:check  # check formatting with the built prettier-config
npm test              # smoke tests against the built configs
```

The repository lints and formats itself with its own packages, so run
`npm run build` after changing a config.

### Tests

[test/smoke.test.js](./test/smoke.test.js) loads every config and lints the
fixture project in [test/fixture](./test/fixture).

CI ([.github/workflows/ci.yml](./.github/workflows/ci.yml)) runs build, lint,
format check and tests. It also packs both packages, installs them in a new
project with ESLint 9 and with ESLint 10, and runs the smoke tests there.

## Publish

1. Bump `version` in the package's `package.json` and add a `CHANGELOG.md`
   entry.
2. Commit as `<package>: v<version>`, for example `eslint-config: v0.2.0`.
3. Push a tag named `<package>-v<version>`:

   ```sh
   git tag eslint-config-v0.2.0
   git push origin eslint-config-v0.2.0
   ```

   [.github/workflows/release.yml](./.github/workflows/release.yml) checks
   that the tag matches `package.json`, runs lint and tests, and publishes
   with npm provenance. It needs an `NPM_TOKEN` repository secret.

To publish by hand instead:

```sh
npm login
npm run publish-eslint-config
npm run publish-prettier-config
```
