# Issue #6 — Cloud chain trial: a greeting script (consequences)

- **Covers:** `SpartanLaboratories/cloud-write-test#6` — *"Cloud chain trial: a greeting
  script"*.
- **Design:** [`architecture.md`](architecture.md).

## Published artifacts

None. The repository publishes nothing and carries no version, so no landing here moves a
version or makes a release.

## What each landing changes

| Landing | Changes |
|---|---|
| This plan | Adds its documents and the repository's first boards, under `docs/plans/` and `docs/dashboards/`, and the two lines in `README.md` that point at them |
| [#7](architecture.md#7-add-greetsh-with-its-test) | Adds `greet.sh`, `greet.test.sh` and `CHANGELOG.md` |
| [#8](architecture.md#8-say-in-the-readme-what-greetsh-does) | Adds one sentence to `README.md` |

Each unit's landing also brings the boards up to date, and #7's adds its plan documents. Of
the two files at the baseline, `README.md` changes and `write-check.md` does not. Neither of
them runs a script, so no caller is affected and nothing moves onto `greet.sh`. Nothing is
published for another repository to use.

## The two units

- **#7** leaves `main` with a script the README does not mention until #8 lands
  ([Order and route](architecture.md#order-and-route)).
  As built: [what it gives #8](7-add-greet-sh-with-its-test/consequences.md#the-sibling-unit).
- **#8** opens by saying that `README.md` says only that the repository is throwaway. That
  is no longer exact once this plan has landed, because the boards' two lines are there by
  then. The sentence #8 adds stays the same.

## Neighbouring issues

None. No other issue is open in the repository.

## Follow-ups

None. The test that runs by hand and the scripts' line endings stay as they are, as
[Non-goals](architecture.md#non-goals) says.
