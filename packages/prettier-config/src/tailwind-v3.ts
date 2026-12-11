import type { Config } from "prettier";
import type { PluginOptions } from "prettier-plugin-tailwindcss";

import baseConfig from "./index.js";

/**
 * ### Tailwind V3 Prettier Configuration
 *
 * This configuration extends the base Prettier config with
 * settings tailored for frontend projects using Tailwind CSS v3.
 *
 * - **Tailwind v3:**
 *   Ensure your project uses Tailwind version 3.
 * - **Tailwind config location:**
 *   By default, expects your Tailwind config file at `./tailwind.config.js`.
 *
 * ### Usage
 * In your project's `package.json`:
 * ```json
 * {
 *   "prettier": "@ostermann/prettier-config/tailwind-v3"
 * }
 * ```
 *
 * ### Customization
 * To override options (such as the Tailwind config path) or add plugins,
 * create a `prettier.config.js` file in your project and spread this config.
 *
 * To add a plugin, spread `tailwindV3Config.plugins` so you keep the shared
 * plugins. Put your plugin before them: `prettier-plugin-tailwindcss` must
 * be the last plugin in the list.
 *
 * ```js
 * // prettier.config.js
 * import tailwindV3Config from "@ostermann/prettier-config/tailwind-v3";
 *
 * export default {
 *   ...tailwindV3Config,
 *   plugins: ["prettier-plugin-organize-imports", ...tailwindV3Config.plugins],
 *   // override as needed
 *   tailwindConfig: "./custom/path/to/tailwind.config.js",
 * };
 * ```
 */
export const tailwindV3Config: Config & PluginOptions = {
  ...baseConfig,
  /* Tailwind */
  plugins: [...(baseConfig.plugins ?? []), "prettier-plugin-tailwindcss"],
  tailwindConfig: "./tailwind.config.js",
  tailwindAttributes: ["class", "className", "tw"],
  tailwindFunctions: ["classnames", "clsx", "cn", "cva", "tv"],
};

export default tailwindV3Config;
