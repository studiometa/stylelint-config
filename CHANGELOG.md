# Changelog

All notable changes to this project will be documented in this file. Each pull request adds a fragment in `.changelog/`; the release workflow folds them in here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 6.0.1 - 2026-12-21

### Dependencies

- Update JS-DevTools/npm-publish action to v4.1.6 ([#74])

[#74]: https://github.com/studiometa/stylelint-config/pull/74

## 6.0.0 - 2026-12-09

### Added

- Support the Tailwind CSS 4 at-rules (`@theme`, `@source`, `@utility`, `@variant`, `@custom-variant`, `@apply`, `@reference`, `@config`, `@plugin`) and functions (`--alpha()`, `--spacing()`, `--theme()`, `theme()`), also in `.vue` files, in `@media` queries, in nested `@media` blocks of `@utility`, and before `@import` rules ([#75])

### Changed

- Breaking: Lint plain CSS only: the configuration no longer uses the `postcss-scss` syntax and no longer includes `stylelint-config-recommended-scss` and `stylelint-scss`, so SCSS files fail to parse and the `scss/*` rules are no longer available ([#75])
- Breaking: Replace `scss/selector-class-pattern` with the core `selector-class-pattern` rule: rename the rule in your overrides ([#75])
- Breaking: Remove the `stylelint-prettier` plugin and the `prettier/prettier` rule, and the `prettier` peer dependency: format your CSS with a formatter such as oxfmt or Prettier ([#75])
- Breaking: Remove the Tailwind CSS 3 at-rules (`@tailwind`, `@variants`, `@responsive`, `@screen`) from the allowed at-rules ([#75])
- Remove the SCSS entries (`$variables` and `@include`) from the `order/order` rule ([#75])
- Ignore the Tailwind CSS 4 `@utility` and `@variant` at-rules in the `nesting-selector-no-missing-scoping-root` rule ([#75])

### Dependencies

- Remove `postcss-scss`, `stylelint-config-recommended-scss`, `stylelint-prettier` and `stylelint-scss` ([#75])

[#75]: https://github.com/studiometa/stylelint-config/pull/75

## 5.0.0 - 2026-12-03

### Changed

- Breaking: Require stylelint 18, now a peer dependency (`^18.0.0`): install `stylelint` in your project ([#72])
- Breaking: Require Node.js `^22.22.2`, `^24.15.0` or `>=26.0.0`, as stylelint 18 does ([#72])
- Replace `selector-class-pattern` with `scss/selector-class-pattern`, because stylelint 17 removed its `resolveNestedSelectors` option ([#72])
- Update `stylelint-config-recommended` to v19 and `stylelint-config-recommended-scss` to v18, which add the `selector-no-invalid`, `value-no-invalid` and `no-invalid-position-declaration` rules and change `no-descending-specificity` for nested selectors ([#72])

### Dependencies

- Update `@studiometa/stylelint-formatter-gitlab` to v1.2, `postcss-html` to v2, `stylelint-formatter-pretty` to v5, `stylelint-high-performance-animation` to v2, `stylelint-order` to v9, `stylelint-prettier` to v5.1 and `stylelint-scss` to v7 ([#72])
- Update dependency postcss to v8.5.23 [SECURITY] ([#69])

[#69]: https://github.com/studiometa/stylelint-config/pull/69
[#72]: https://github.com/studiometa/stylelint-config/pull/72

## [v4.1.1](https://github.com/studiometa/js-toolkit/compare/4.1.0..4.1.1) (2025-06-16)

### Fixed

- Fix a new rule configuration ([5d11241](https://github.com/studiometa/stylelint-config/commit/5d11241))

## [v4.1.0](https://github.com/studiometa/js-toolkit/compare/4.0.0..4.1.0) (2025-06-16)

### Added

- Add useful dependencies ([c3299f6](https://github.com/studiometa/stylelint-config/commit/c3299f6))
- Add .github/renovate.json ([#47](https://github.com/studiometa/stylelint-config/pull/47), [7285c4b](https://github.com/studiometa/stylelint-config/commit/7285c4b))

### Changed

- Migrate to TypeScript ([2cc47fc](https://github.com/studiometa/stylelint-config/commit/2cc47fc))
- Update dependencies ([f17a1df](https://github.com/studiometa/stylelint-config/commit/f17a1df))
- Fix repository link ([2922b4f](https://github.com/studiometa/stylelint-config/commit/2922b4f))

## [v4.0.0](https://github.com/studiometa/js-toolkit/compare/3.0.2..4.0.0) (2023-04-11)

### Changed

- ⚠️ Update @studiometa/prettier-config v3 → v4 ([f5dfab0](https://github.com/studiometa/stylelint-config/commit/f5dfab0))
- ⚠️ Update peer dependencies constraints ([fc90347](https://github.com/studiometa/stylelint-config/commit/fc90347), [6e74c45](https://github.com/studiometa/stylelint-config/commit/6e74c45))
- ⚠️ Migrate to ESM only ([fc2392c](https://github.com/studiometa/stylelint-config/commit/fc2392c))
- Update Node from 16 to 20 ([044d7b1](https://github.com/studiometa/stylelint-config/commit/044d7b1))
- Update dependencies ([ba1ebdb](https://github.com/studiometa/stylelint-config/commit/ba1ebdb))
