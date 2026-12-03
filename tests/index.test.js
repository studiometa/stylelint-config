import { test } from 'node:test';
import assert from 'node:assert/strict';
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
  assert.deepEqual(await lint('./valid.scss'), []);
});

test('an invalid file has the expected warnings', async () => {
  assert.deepEqual(await lint('./invalid.scss'), [
    '11:prettier/prettier',
    '12:order/properties-order',
    '14:rule-empty-line-before',
    '15:scss/selector-class-pattern',
    '7:prettier/prettier',
  ]);
});
