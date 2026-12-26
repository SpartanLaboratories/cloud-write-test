# Issue #7 — Add greet.sh with its test (as built)

- **Plan:** [`plan.md`](plan.md).
- **What it leaves behind:** [`consequences.md`](consequences.md).

## What was built

Three new files at the repository root, each with mode 100644 and LF endings: `greet.sh`, its
component test `greet.test.sh` and `CHANGELOG.md`. The changelog has the text the plan gives.
The two scripts have the commands the plan gives, with four more line comments.

## Acceptance

`sh greet.test.sh` makes five checks. It printed nothing and exited 0 where `sh` is dash and
where it is bash, run from the repository root and from another folder. Beside a script that
greets an empty name as given, it named that greeting and exited 1 in both.

## Deviations

- **The scripts carry four line comments beyond the plan's text**
  ([File-by-file changes](plan.md#file-by-file-changes)). In `greet.sh`, one above the `printf`
  says when the greeting falls back to `world`. In `greet.test.sh`, one above `script=` says
  that `$0` is the path the file was started by, so `greet.sh` is found beside it from any
  folder; one in `check` says that `$(...)` drops the final newline; and one above the last
  check says which characters the name passed there holds, and why. Each explains shell syntax
  on the line below it that is easy to misread, where the comments that open the scripts say
  only what the scripts do. No command differs from the plan, so what the
  [architecture](../architecture.md#7-add-greetsh-with-its-test) says of this unit still holds.
