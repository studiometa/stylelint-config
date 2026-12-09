### Added

- Support the Tailwind CSS 4 at-rules (`@theme`, `@source`, `@utility`, `@variant`, `@custom-variant`, `@apply`, `@reference`, `@config`, `@plugin`) and functions (`--alpha()`, `--spacing()`, `--theme()`, `theme()`), also in `.vue` files, in `@media` queries, in nested `@media` blocks of `@utility`, and before `@import` rules

### Changed

- Breaking: Lint plain CSS only: the configuration no longer uses the `postcss-scss` syntax and no longer includes `stylelint-config-recommended-scss` and `stylelint-scss`, so SCSS files fail to parse and the `scss/*` rules are no longer available
- Breaking: Replace `scss/selector-class-pattern` with the core `selector-class-pattern` rule: rename the rule in your overrides
- Breaking: Remove the `stylelint-prettier` plugin and the `prettier/prettier` rule, and the `prettier` peer dependency: format your CSS with a formatter such as oxfmt or Prettier
- Breaking: Remove the Tailwind CSS 3 at-rules (`@tailwind`, `@variants`, `@responsive`, `@screen`) from the allowed at-rules
- Remove the SCSS entries (`$variables` and `@include`) from the `order/order` rule
- Ignore the Tailwind CSS 4 `@utility` and `@variant` at-rules in the `nesting-selector-no-missing-scoping-root` rule

### Dependencies

- Remove `postcss-scss`, `stylelint-config-recommended-scss`, `stylelint-prettier` and `stylelint-scss`
