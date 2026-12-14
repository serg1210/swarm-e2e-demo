---
title: Keep truncated text within the maximum length
size: S
outcome: Shortened text never exceeds the requested length
paths: ["src/text.mjs", "test/**"]
verify: ["node --test .swarm/projects/demo/tasks/truncate-max.test.mjs"]
---
## Goal
Fix https://github.com/serg1210/swarm-e2e-demo/issues/2. `truncate('abcdefgh', 5)` returns `abcde...` (8 characters); the result must be at most `max` characters including the `...`.

## Acceptance
- `truncate('abcdefgh', 5)` returns `ab...`.
- Text of length `max` or less is returned unchanged.
- When `max` is less than 3, return the first `max` characters of `...`-free text, e.g. `truncate('abcdef', 2)` is `ab`.
