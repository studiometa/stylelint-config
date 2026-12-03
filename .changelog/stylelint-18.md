### Changed

- Breaking: Require stylelint 18, now a peer dependency (`^18.0.0`): install `stylelint` in your project
- Breaking: Require Node.js `^22.22.2`, `^24.15.0` or `>=26.0.0`, as stylelint 18 does
- Replace `selector-class-pattern` with `scss/selector-class-pattern`, because stylelint 17 removed its `resolveNestedSelectors` option
- Update `stylelint-config-recommended` to v19 and `stylelint-config-recommended-scss` to v18, which add the `selector-no-invalid`, `value-no-invalid` and `no-invalid-position-declaration` rules and change `no-descending-specificity` for nested selectors

### Dependencies

- Update `@studiometa/stylelint-formatter-gitlab` to v1.2, `postcss-html` to v2, `stylelint-formatter-pretty` to v5, `stylelint-high-performance-animation` to v2, `stylelint-order` to v9, `stylelint-prettier` to v5.1 and `stylelint-scss` to v7
