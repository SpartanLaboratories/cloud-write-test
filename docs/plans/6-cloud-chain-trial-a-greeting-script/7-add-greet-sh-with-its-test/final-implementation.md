# Issue #7 — Add greet.sh with its test (as built)

- **Plan:** [`plan.md`](plan.md).
- **What it leaves behind:** [`consequences.md`](consequences.md).

## What was built

Three new files at the repository root, each with the text the plan gives, mode 100644 and LF
endings: `greet.sh`, its component test `greet.test.sh` and `CHANGELOG.md`.

## Acceptance

`sh greet.test.sh` makes five checks. It printed nothing and exited 0 where `sh` is dash and
where it is bash, run from the repository root and from another folder.

## Deviations

None.
