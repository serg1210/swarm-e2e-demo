---
title: Drop punctuation and repeated separators from slugs
size: S
outcome: Titles with punctuation become clean URL slugs
paths: ["src/text.mjs", "test/**"]
verify: ["node --test .swarm/projects/demo/tasks/slugify-clean.test.mjs"]
---
## Goal
Fix https://github.com/serg1210/swarm-e2e-demo/issues/1. `slugify('Hello,  World!')` returns `hello,--world!`; it should return `hello-world`.

## Acceptance
- Characters other than ASCII letters and digits act as separators.
- A run of separators becomes one hyphen, with no hyphen at either end.
- `slugify('Hello World')` still returns `hello-world`.
