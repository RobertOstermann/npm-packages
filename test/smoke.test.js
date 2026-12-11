// Smoke tests for the built configs in packages/*/dist.
// Run with `npm test` after `npm run build`.
import assert from "node:assert/strict";
import path from "node:path";
import process from "node:process";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const fixtureDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "fixture",
);

// The configs read process.cwd() when imported, the same way they would when
// ESLint runs inside a consumer project.
process.chdir(fixtureDir);

const { ESLint } = await import("eslint");
const { baseConfig } = await import("@ostermann/eslint-config");
const { reactConfig } = await import("@ostermann/eslint-config/react");
const { tailwindConfig } = await import("@ostermann/eslint-config/tailwind");
const { tanstackRouterConfig } =
  await import("@ostermann/eslint-config/tanstack-router");
const { i18nextConfig } = await import("@ostermann/eslint-config/i18next");

// Pin the React version, because React isn't installed in the fixture.
const reactVersion = { settings: { "react-x": { version: "19.0.0" } } };

const createESLint = (configs, options = {}) =>
  new ESLint({
    cwd: fixtureDir,
    overrideConfigFile: true,
    overrideConfig: [...configs.flat(), reactVersion],
    ...options,
  });

const lintFixture = async (patterns, ...configs) => {
  const results = await createESLint(configs).lintFiles(patterns);
  return results.flatMap((result) =>
    result.messages
      .filter((message) => message.severity === 2)
      .map(
        (message) =>
          `${path.relative(fixtureDir, result.filePath)}: ${message.ruleId} ${message.message}`,
      ),
  );
};

const lintText = async (code, filePath, ...configs) => {
  const [result] = await createESLint(configs).lintText(code, {
    filePath: path.join(fixtureDir, filePath),
  });
  return result.messages.map((message) => message.ruleId);
};

describe("@ostermann/eslint-config", () => {
  it("baseConfig lints the fixture without errors", async () => {
    // Route files follow tanstackRouterConfig's naming rules, so skip them here.
    assert.deepEqual(
      await lintFixture(
        ["package.json", "src/components", "src/utils"],
        baseConfig,
      ),
      [],
    );
  });

  it("resolves tsconfig files from the consumer project", async () => {
    const config = await createESLint([baseConfig]).calculateConfigForFile(
      path.join(fixtureDir, "src/utils/formatName.ts"),
    );
    assert.equal(
      config.languageOptions.parserOptions.tsconfigRootDir,
      fixtureDir,
    );
  });

  it("reports unsorted imports and default exports", async () => {
    const ruleIds = await lintText(
      'import { b } from "./b.js";\nimport { a } from "./a.js";\n\nexport default [a, b];\n',
      // lintText needs a file the project service knows; its text is replaced.
      "src/utils/formatName.ts",
      baseConfig,
    );
    assert.ok(ruleIds.includes("simple-import-sort/imports"), ruleIds);
    assert.ok(ruleIds.includes("import/no-default-export"), ruleIds);
  });

  it("doesn't require library fields in a private package.json", async () => {
    const ruleIds = await lintText(
      '{\n  "name": "app",\n  "version": "0.0.0",\n  "private": true,\n  "type": "module"\n}\n',
      "package.json",
      baseConfig,
    );
    assert.deepEqual(ruleIds, []);
  });

  for (const [name, config] of [
    ["reactConfig", reactConfig],
    ["tanstackRouterConfig", tanstackRouterConfig],
    ["i18nextConfig", i18nextConfig],
    ["tailwindConfig()", tailwindConfig()],
  ]) {
    it(`${name} loads on its own`, async () => {
      const config_ = await createESLint([config]).calculateConfigForFile(
        path.join(fixtureDir, "src/components/Greeting.tsx"),
      );
      assert.ok(Object.keys(config_.rules).length > 0);
    });
  }

  it("baseConfig + reactConfig + tanstackRouterConfig lint the fixture without errors", async () => {
    assert.deepEqual(
      await lintFixture(["."], baseConfig, reactConfig, tanstackRouterConfig),
      [],
    );
  });

  it("i18nextConfig lints files on its own", async () => {
    const ruleIds = await lintText(
      "export const Title = () => <h1>Hello</h1>;\n",
      "src/components/Greeting.tsx",
      baseConfig,
      i18nextConfig,
    );
    assert.ok(ruleIds.includes("i18next/no-literal-string"), ruleIds);
  });

  it("reactConfig enforces JSX style and allows render-function children", async () => {
    const ruleIds = await lintText(
      [
        "export const Example = () => (",
        "  <section>",
        "    <input disabled />",
        '    <div className={"box"}></div>',
        '    <List children="text" />',
        "    <List children={(item) => item} />",
        "  </section>",
        ");",
        "",
      ].join("\n"),
      "src/components/Greeting.tsx",
      baseConfig,
      reactConfig,
    );
    for (const ruleId of [
      "@ostermann/jsx-boolean-value",
      "@stylistic/jsx-curly-brace-presence",
      "@stylistic/jsx-self-closing-comp",
    ]) {
      assert.ok(ruleIds.includes(ruleId), `${ruleId} in ${ruleIds}`);
    }
    // Only the string `children` prop is reported, not the render function.
    assert.equal(
      ruleIds.filter((ruleId) => ruleId === "@ostermann/no-children-prop")
        .length,
      1,
    );
  });

  it("@ostermann/jsx-boolean-value fixes implicit boolean attributes", async () => {
    const [result] = await createESLint([baseConfig, reactConfig], {
      fix: true,
    }).lintText("export const Example = () => <input disabled />;\n", {
      filePath: path.join(fixtureDir, "src/components/Greeting.tsx"),
    });
    assert.equal(
      result.output,
      "export const Example = () => <input disabled={true} />;\n",
    );
  });

  it("reactConfig enables the React Compiler rules once", async () => {
    const { rules } = await createESLint([
      baseConfig,
      reactConfig,
    ]).calculateConfigForFile(
      path.join(fixtureDir, "src/components/Greeting.tsx"),
    );
    for (const rule of ["purity", "refs", "set-state-in-effect"]) {
      assert.equal(rules[`react-hooks/${rule}`][0], 2, rule);
      assert.equal(rules[`@eslint-react/${rule}`]?.[0] ?? 0, 0, rule);
    }
    assert.equal(rules["react-hooks/exhaustive-deps"][0], 2);
  });

  it("defines Node.js globals in config files and .mjs/.cjs scripts", async () => {
    for (const filePath of ["vite.config.js", "build.mjs", "legacy.cjs"]) {
      const ruleIds = await lintText(
        "console.log(process.env.NODE_ENV);\n",
        filePath,
        baseConfig,
      );
      assert.ok(!ruleIds.includes("no-undef"), `${filePath}: ${ruleIds}`);
    }
    // Plain .js source files still report undefined globals.
    const ruleIds = await lintText(
      "console.log(process.env.NODE_ENV);\n",
      "src/utils/legacy.js",
      baseConfig,
    );
    assert.ok(ruleIds.includes("no-undef"), ruleIds);
  });

  it("tailwindConfig keeps the default entry point with partial options", () => {
    const [, config] = tailwindConfig({});
    assert.equal(
      config.settings["better-tailwindcss"].entryPoint,
      "src/styles/tailwind.css",
    );
  });
});

describe("@ostermann/prettier-config", () => {
  it("exports the base and Tailwind configs", async () => {
    const { default: base } = await import("@ostermann/prettier-config");
    const { default: tailwind } =
      await import("@ostermann/prettier-config/tailwind");
    const { default: tailwindV3 } =
      await import("@ostermann/prettier-config/tailwind-v3");
    assert.equal(base.printWidth, 80);
    // prettier-plugin-tailwindcss must be the last plugin.
    assert.equal(tailwind.plugins.at(-1), "prettier-plugin-tailwindcss");
    assert.equal(tailwindV3.plugins.at(-1), "prettier-plugin-tailwindcss");
    assert.equal(tailwindV3.tailwindConfig, "./tailwind.config.js");
  });
});
