import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wordCount } from '../../../../src/text.mjs';

test('wordCount counts whitespace-separated words', () => {
  assert.equal(wordCount('hello world'), 2);
  assert.equal(wordCount('  a  b\n c '), 3);
  assert.equal(wordCount(''), 0);
  assert.equal(wordCount('   '), 0);
});
