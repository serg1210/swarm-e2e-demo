---
title: Count the words in a text
size: S
outcome: Callers can count words without splitting text themselves
paths: ["src/text.mjs", "test/**"]
verify: ["node --test .swarm/projects/demo/tasks/word-count.test.mjs"]
---
## Goal
Add and export `wordCount(text)` in `src/text.mjs`. It returns how many words the text holds, where words are separated by any run of whitespace.

## Acceptance
- `wordCount('hello world')` returns `2`.
- Leading, trailing and repeated whitespace is ignored: `wordCount('  a  b\n c ')` returns `3`.
- `wordCount('')` and `wordCount('   ')` return `0`.
