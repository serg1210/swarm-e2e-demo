import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../../../../src/text.mjs';

test('slugify drops punctuation and collapses separators', () => {
  assert.equal(slugify('Hello,  World!'), 'hello-world');
  assert.equal(slugify('  --Swarm: v2.0--  '), 'swarm-v2-0');
  assert.equal(slugify('Hello World'), 'hello-world');
});
