import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify, truncate } from '../src/text.mjs';

test('slugify lowercases and joins words', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('slugify drops punctuation and collapses separators', () => {
  assert.equal(slugify('Hello,  World!'), 'hello-world');
  assert.equal(slugify('  --Swarm: v2.0--  '), 'swarm-v2-0');
  assert.equal(slugify('!!!'), '');
});

test('truncate leaves short text alone', () => {
  assert.equal(truncate('abc', 5), 'abc');
});
