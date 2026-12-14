import { test } from 'node:test';
import assert from 'node:assert/strict';
import { truncate } from '../../../../src/text.mjs';

test('truncate keeps the result within max, ellipsis included', () => {
  assert.equal(truncate('abcdefgh', 5), 'ab...');
  assert.equal(truncate('abcde', 5), 'abcde');
  assert.equal(truncate('abcdef', 2), 'ab');
});
