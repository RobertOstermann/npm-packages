import type { Rule } from "eslint";

/**
 * Requires an explicit value on boolean JSX attributes:
 * `<Button disabled={true} />` instead of `<Button disabled />`.
 *
 * Replaces `react/jsx-boolean-value` with the `"always"` option, which
 * `@eslint-react/eslint-plugin` doesn't provide.
 */
export const jsxBooleanValue: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Require an explicit value on boolean JSX attributes",
    },
    fixable: "code",
    schema: [],
    messages: {
      explicitValue: "Set an explicit value: `{{ name }}={true}`.",
    },
  },
  create: (context) => ({
    JSXAttribute: (node: any) => {
      if (node.value !== null) return;
      const name = context.sourceCode.getText(node.name);
      context.report({
        node,
        messageId: "explicitValue",
        data: { name },
        fix: (fixer) => fixer.insertTextAfter(node.name, "={true}"),
      });
    },
  }),
};
