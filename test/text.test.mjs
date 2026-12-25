import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify, truncate } from '../src/text.mjs';

test('slugify lowercases and joins words', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('truncate leaves short text alone', () => {
  assert.equal(truncate('abc', 5), 'abc');
  assert.equal(truncate('abcde', 5), 'abcde');
});

test('truncate keeps the result within max, ellipsis included', () => {
  assert.equal(truncate('abcdefgh', 5), 'ab...');
  assert.equal(truncate('abcdefgh', 3), '...');
});

test('truncate drops the ellipsis when max is below 3', () => {
  assert.equal(truncate('abcdef', 2), 'ab');
  assert.equal(truncate('abcdef', 0), '');
});

test('wordCount ignores extra whitespace', async () => {
  const { wordCount } = await import('../src/text.mjs');
  assert.equal(wordCount(' one  two\tthree\n'), 3);
  assert.equal(wordCount(' '), 0);
});
