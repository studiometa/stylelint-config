import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import stylelint from 'stylelint';

/**
 * Lint a fixture with the built configuration.
 * @param {string} file
 */
async function lint(file) {
  const { results } = await stylelint.lint({
    files: new URL(file, import.meta.url).pathname,
    config: { extends: [new URL('../dist/index.js', import.meta.url).pathname] },
  });
  const [result] = results;
  assert.deepEqual(result.invalidOptionWarnings, []);
  assert.deepEqual(result.deprecations, []);
  return result.warnings.map(({ line, rule }) => `${line}:${rule}`).sort();
}

test('a valid file has no warnings', async () => {
  assert.deepEqual(await lint('./valid.css'), []);
});

test('an invalid file has the expected warnings', async () => {
  assert.deepEqual(await lint('./invalid.css'), [
    '10:selector-class-pattern',
    '15:selector-nested-pattern',
    '20:nesting-selector-no-missing-scoping-root',
    '20:no-descending-specificity',
    '7:order/properties-order',
    '9:rule-empty-line-before',
  ]);
});

for (const file of readdirSync(new URL('./tailwind/', import.meta.url))) {
  test(`the Tailwind CSS 4 fixture ${file} has no warnings`, async () => {
    assert.deepEqual(await lint(`./tailwind/${file}`), []);
  });
}

test('an invalid Tailwind CSS file has the expected warnings', async () => {
  assert.deepEqual(await lint('./invalid-tailwind.css'), [
    '14:media-query-no-invalid',
    '1:at-rule-no-unknown',
    '21:declaration-property-value-no-unknown',
    '24:nesting-selector-no-missing-scoping-root',
    '2:at-rule-no-unknown',
    '5:declaration-property-value-no-unknown',
    '5:function-no-unknown',
    '8:media-query-no-invalid',
  ]);
});
