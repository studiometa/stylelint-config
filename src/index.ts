/**
 * Tailwind CSS 4 at-rules and functions.
 * See https://tailwindcss.com/docs/functions-and-directives
 */
const tailwindAtRules = [
  'theme',
  'source',
  'utility',
  'variant',
  'custom-variant',
  'apply',
  'reference',
  'config',
  'plugin',
];
const tailwindFunctions = ['--alpha', '--spacing', '--theme', 'theme'];

export default {
  extends: ['stylelint-config-recommended', './rules/property-order.js', './rules/selector.js'],
  plugins: ['stylelint-high-performance-animation'],
  rules: {
    'plugin/no-low-performance-animation-properties': [true, { ignore: 'paint-properties' }],
    'at-rule-no-unknown': [true, { ignoreAtRules: tailwindAtRules }],
    'at-rule-no-deprecated': [true, { ignoreAtRules: ['apply'] }],
    'at-rule-prelude-no-invalid': [true, { ignoreAtRules: tailwindAtRules }],
    'function-no-unknown': [true, { ignoreFunctions: tailwindFunctions }],
    'no-invalid-position-at-import-rule': [true, { ignoreAtRules: tailwindAtRules }],
    'no-invalid-position-declaration': [true, { ignoreAtRules: tailwindAtRules }],
    'media-query-no-invalid': [true, { ignoreFunctions: tailwindFunctions }],
    'declaration-property-value-no-unknown': [
      true,
      {
        ignoreProperties: { '/.+/': new RegExp(`(^|[^\\w-])(${tailwindFunctions.join('|')})\\(`) },
      },
    ],
    'nesting-selector-no-missing-scoping-root': [
      true,
      { ignoreAtRules: ['utility', 'variant', 'custom-variant'] },
    ],
    'rule-empty-line-before': [
      'always',
      {
        except: ['after-single-line-comment'],
        ignore: ['after-comment', 'first-nested'],
      },
    ],
  },
  overrides: [
    {
      files: ['*.html', '**/*.html', '*.vue', '**/*.vue'],
      customSyntax: 'postcss-html',
    },
  ],
};
