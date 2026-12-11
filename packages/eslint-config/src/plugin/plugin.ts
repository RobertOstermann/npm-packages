import type { ESLint } from "eslint";

import { jsxBooleanValue } from "./jsxBooleanValue.js";
import { noChildrenProp } from "./noChildrenProp.js";

/**
 * Rules this package needs that its plugins don't provide.
 * Registered as `@ostermann`.
 */
export const ostermannPlugin: ESLint.Plugin = {
  meta: {
    name: "@ostermann/eslint-config",
  },
  rules: {
    "jsx-boolean-value": jsxBooleanValue,
    "no-children-prop": noChildrenProp,
  },
};
