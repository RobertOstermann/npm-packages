import type { Rule } from "eslint";

const functionTypes = new Set([
  "ArrowFunctionExpression",
  "FunctionExpression",
]);

/**
 * Disallows passing `children` as a JSX prop, except as a function
 * (render props, such as TanStack Form's `<form.Field children={...} />`).
 *
 * Replaces `react/no-children-prop` with `allowFunctions: true`, which
 * `@eslint-react/eslint-plugin` doesn't provide.
 */
export const noChildrenProp: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Disallow passing children as a prop, unless it's a render function",
    },
    schema: [],
    messages: {
      nestChildren:
        "Pass children between the opening and closing tags, not as a prop.",
    },
  },
  create: (context) => ({
    JSXAttribute: (node: any) => {
      if (node.name.type !== "JSXIdentifier" || node.name.name !== "children") {
        return;
      }
      const expression =
        node.value?.type === "JSXExpressionContainer"
          ? node.value.expression
          : undefined;
      if (expression && functionTypes.has(expression.type)) return;
      context.report({ node, messageId: "nestChildren" });
    },
  }),
};
