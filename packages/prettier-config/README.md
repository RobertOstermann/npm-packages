# @ostermann/prettier-config

Shareable Prettier configs.

## Configs

| Config      | Import from                              | Use for                                               |
| ----------- | ---------------------------------------- | ----------------------------------------------------- |
| Base        | `@ostermann/prettier-config`             | Every project                                         |
| Tailwind v4 | `@ostermann/prettier-config/tailwind`    | Tailwind CSS v4. Expects `./src/styles/tailwind.css`. |
| Tailwind v3 | `@ostermann/prettier-config/tailwind-v3` | Tailwind CSS v3. Expects `./tailwind.config.js`.      |

The base config:

- sets `printWidth: 80` and `tabWidth: 2` (other options use Prettier's
  defaults)
- sorts `package.json` files (`prettier-plugin-packagejson`)
- skips lock files and `.github/CODEOWNERS` (`prettier-plugin-ignored`)

The Tailwind configs add `prettier-plugin-tailwindcss`, which sorts classes
in `class`, `className` and `tw` attributes and in `classnames()`, `clsx()`,
`cn()`, `cva()` and `tv()` calls.

## Install

```bash
npm install --save-dev --save-exact @ostermann/prettier-config
```

npm installs `prettier` and the base config's plugins automatically. For a
Tailwind config, also install the Tailwind plugin:

```bash
npm install --save-dev prettier-plugin-tailwindcss
```

## Usage

In your project's `package.json`:

```json
{
  "prettier": "@ostermann/prettier-config"
}
```

Or with a Tailwind config:

```json
{
  "prettier": "@ostermann/prettier-config/tailwind"
}
```

### Override options

Create `prettier.config.js` and spread the shared config:

```js
// prettier.config.js
import tailwindConfig from "@ostermann/prettier-config/tailwind";

export default {
  ...tailwindConfig,
  printWidth: 100,
  tailwindStylesheet: "./src/app.css",
};
```

### Add a plugin

Setting `plugins` replaces the shared list, so spread the shared plugins into
yours. With a Tailwind config, put your plugin first:
`prettier-plugin-tailwindcss` must be the last plugin.

```js
// prettier.config.js
import tailwindConfig from "@ostermann/prettier-config/tailwind";

export default {
  ...tailwindConfig,
  plugins: ["prettier-plugin-organize-imports", ...tailwindConfig.plugins],
};
```

> **Note:** `prettier.config.js` with `import` needs `"type": "module"` in
> your `package.json`. Otherwise, name the file `prettier.config.mjs`.

---

## Contributing

### Get started

From the repository root:

```bash
npm install    # also builds both packages
npm test
```

`npm run build --workspace @ostermann/prettier-config` rebuilds only this
package.

### Add or change a config

1. Edit or add a file in [src](./src). For a new file, add a subpath to
   `exports` in [package.json](./package.json).
2. Bump the version in [package.json](./package.json) and add an entry to
   the [CHANGELOG](./CHANGELOG.md).
3. Release it: see [Publish](../../README.md#publish).

---

## External links

- [Prettier: sharing configurations](https://prettier.io/docs/sharing-configurations)
