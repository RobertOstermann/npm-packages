# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

## [0.0.5] - 2026-12-11

- Remove the `preinstall: npx only-allow npm` script, which broke installs
  with pnpm, yarn and bun.
- Add `types` conditions to `exports`. Only `.`, `./tailwind` and
  `./tailwind-v3` are exported.
- Mark `prettier-plugin-tailwindcss` as an optional peer dependency; only the
  Tailwind configs need it.
- Add an `engines` field (Node 20 or later).
- Fix the examples in the README and JSDoc comments.

## [0.0.4] - 2026-03-18

- Add [prettier-plugin-packagejson](https://github.com/matzkoh/prettier-plugin-packagejson) to the base configuration.

## [0.0.3] - 2025-10-27

- Fix build

## [0.0.2] - 2025-10-27

- Update `printWidth` to `80`

## [0.0.1] - 2025-10-27

- INITIAL RELEASE
