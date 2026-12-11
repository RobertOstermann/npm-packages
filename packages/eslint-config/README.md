# @ostermann/eslint-config

Shareable ESLint flat configs for TypeScript projects, with add-ons for
React, Tailwind CSS, TanStack Router and i18next.

Works with ESLint 9 (9.22 or later) and ESLint 10.

## Configs

| Config                 | Import from                                | Use for                                                           |
| ---------------------- | ------------------------------------------ | ----------------------------------------------------------------- |
| `baseConfig`           | `@ostermann/eslint-config`                 | Every TypeScript project. The other configs are add-ons to it.    |
| `reactConfig`          | `@ostermann/eslint-config/react`           | React, React Hooks (with React Compiler rules) and TanStack Query |
| `tailwindConfig()`     | `@ostermann/eslint-config/tailwind`        | Tailwind CSS class checks (a function that takes options)         |
| `tanstackRouterConfig` | `@ostermann/eslint-config/tanstack-router` | TanStack Router file-based routes: naming, import order           |
| `i18nextConfig`        | `@ostermann/eslint-config/i18next`         | Untranslated string literals in JSX                               |

### What `baseConfig` includes

- `@eslint/js` and `typescript-eslint` recommended rules, with typed linting
  through the TypeScript project service
- Prettier, as an ESLint rule (`eslint-plugin-prettier`)
- Import rules (`eslint-plugin-import-x`, under the `import/` rule prefix):
  no default exports, no duplicates, no cycles, type imports at the top level
- Sorted imports and exports (`eslint-plugin-simple-import-sort`)
- `@/` imports instead of parent-relative imports
  (`eslint-plugin-no-relative-import-paths`, as a warning)
- File naming: `PascalCase` for `.tsx`/`.jsx`, `camelCase` for `.ts`/`.js`
- `package.json` linting (`eslint-plugin-package-json`). Fields that only
  libraries need aren't required in private packages.
- Node.js globals (`process`, `__dirname`, and so on) in tool config files
  (`*.config.*`) and `.mjs`/`.cjs` scripts. `.cjs` files are parsed as
  CommonJS.

### What `reactConfig` includes

- [`@eslint-react/eslint-plugin`](https://eslint-react.xyz) recommended
  TypeScript rules for components, JSX and the DOM
- `eslint-plugin-react-hooks` recommended rules: the rules of hooks,
  `exhaustive-deps` (as an error) and the React Compiler rules (`purity`,
  `refs`, `set-state-in-effect`, `immutability`, and others).
  `@eslint-react`'s copies of these rules are turned off.
- TanStack Query rules (`@tanstack/eslint-plugin-query`)
- JSX style: explicit boolean values (`disabled={true}`, autofixable),
  self-closing tags and no needless curly braces (`@stylistic`)
- No `children` prop, except render functions such as TanStack Form's
  `<form.Field children={(field) => ...} />`

### Project layout the configs expect

- A `tsconfig.json` in the folder you run ESLint from, ideally with an
  `@/*` path alias:

  ```json
  {
    "compilerOptions": {
      "paths": {
        "@/*": ["./src/*"]
      }
    }
  }
  ```

- `reactConfig`: shadcn components in `src/components/shadcn` (exempt from
  file-naming rules).
- `tailwindConfig()`: the Tailwind v4 stylesheet at
  `src/styles/tailwind.css`, unless you pass another path.
- `tanstackRouterConfig`: routes in `src/router/routes`.

Default exports are allowed in `eslint.config.*`, `prettier.config.*`,
`vite.config.*`, `src/types/global/**` and `**/codegen/**`.

## Install

```bash
npm install --save-dev --save-exact @ostermann/eslint-config
```

npm installs the base config's plugins automatically. Install the plugins
for each add-on you use yourself:

| Add-on                 | Install                                                                                                        |
| ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| `reactConfig`          | `@eslint-react/eslint-plugin eslint-plugin-react-hooks @stylistic/eslint-plugin @tanstack/eslint-plugin-query` |
| `tailwindConfig()`     | `eslint-plugin-better-tailwindcss`                                                                             |
| `tanstackRouterConfig` | `@tanstack/eslint-plugin-router eslint-plugin-react-refresh`                                                   |
| `i18nextConfig`        | `eslint-plugin-i18next`                                                                                        |

## Usage

Create `eslint.config.js` in your project:

```js
import { defineConfig } from "eslint/config";

import { baseConfig } from "@ostermann/eslint-config";

export default defineConfig({
  extends: [baseConfig],
});
```

A React app with Tailwind and TanStack Router:

```js
import { defineConfig } from "eslint/config";

import { baseConfig } from "@ostermann/eslint-config";
import { reactConfig } from "@ostermann/eslint-config/react";
import { tailwindConfig } from "@ostermann/eslint-config/tailwind";
import { tanstackRouterConfig } from "@ostermann/eslint-config/tanstack-router";

export default defineConfig({
  extends: [
    baseConfig,
    reactConfig,
    tailwindConfig({ entryPoint: "src/styles/tailwind.css" }),
    tanstackRouterConfig,
  ],
});
```

`tailwindConfig()` options:

| Option           | Description                                           | Default                     |
| ---------------- | ----------------------------------------------------- | --------------------------- |
| `entryPoint`     | Tailwind v4 stylesheet                                | `"src/styles/tailwind.css"` |
| `tailwindConfig` | Tailwind v3 config file, such as `tailwind.config.js` | none                        |

### Override rules

Add your own config objects after the shared configs:

```js
import { defineConfig } from "eslint/config";

import { baseConfig } from "@ostermann/eslint-config";

export default defineConfig(
  {
    extends: [baseConfig],
  },
  {
    files: ["**/*"],
    rules: {
      "import/no-default-export": "off",
    },
  },
);
```

### Upgrading from 0.1.x

- Import add-ons from their own subpath. `@ostermann/eslint-config` now
  exports only `baseConfig`.
- `reactConfig` no longer includes `baseConfig`. Use
  `extends: [baseConfig, reactConfig]`.
- Install the plugins for the add-ons you use (see [Install](#install)).
  They're optional peer dependencies now.
- Import rules come from `eslint-plugin-import-x` instead of
  `eslint-plugin-import`. Rule names are unchanged (`import/...`).
- `reactConfig` uses `@eslint-react/eslint-plugin` instead of
  `eslint-plugin-react`, which doesn't support ESLint 10. Rename overrides of
  `react/...` rules: `react/jsx-boolean-value` is now
  `@ostermann/jsx-boolean-value`, `react/no-children-prop` is
  `@ostermann/no-children-prop`, and `react/self-closing-comp` and
  `react/jsx-curly-brace-presence` are `@stylistic/jsx-self-closing-comp` and
  `@stylistic/jsx-curly-brace-presence`.
- `reactConfig` turns on the React Compiler rules from
  `eslint-plugin-react-hooks`. Expect new reports in existing code.

See the [CHANGELOG](./CHANGELOG.md) for the full list of changes.

---

## Contributing

### Get started

From the repository root:

```bash
npm install    # also builds both packages
npm test       # smoke tests against the built configs
npm run lint
```

`npm run build --workspace @ostermann/eslint-config` rebuilds only this
package.

### Add or change a config

1. Edit or add a file in [src/config](./src/config).
2. For a new add-on, add a subpath to `exports` in
   [package.json](./package.json) and mark its plugins as optional in
   `peerDependenciesMeta`.
3. Add or update a test in [test/smoke.test.js](../../test/smoke.test.js).
4. Bump the version in [package.json](./package.json) and add an entry to
   the [CHANGELOG](./CHANGELOG.md).
5. Release it: see [Publish](../../README.md#publish).

---

## External links

- [ESLint shareable configs](https://eslint.org/docs/latest/extend/shareable-configs)
