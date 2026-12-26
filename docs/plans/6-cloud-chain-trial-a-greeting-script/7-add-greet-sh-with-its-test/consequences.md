# Issue #7 — Add greet.sh with its test (consequences)

- **Covers:** `SpartanLaboratories/cloud-write-test#7` — *"Add greet.sh with its test"*.
- **Plan:** [`plan.md`](plan.md).

## Published artifacts

None. The repository publishes nothing and carries no version, so this landing moves no
version and makes no release.

## What the landing changes

It adds `greet.sh`, `greet.test.sh` and `CHANGELOG.md` at the repository root, and this issue's
documents and board in this folder. `README.md` and `write-check.md` stay as they are.

- **Callers.** None is affected: nothing in the repository runs a script.
- **Adoption.** Nothing moves onto `greet.sh`: the repository has no earlier script or test.
- **The boards** that show the greeting script as planned are brought up to date. The state
  board in `docs/dashboards/` also calls it undecided what the script does with an empty name
  and with a second argument. The plan decides both ([Requirements](plan.md#requirements)), so
  that part of the board changes too.
- **Later changes.** The repository has a changelog from here on, so a later change that is
  more than documentation adds its entry there.

## The sibling unit

**#8** can start once this has landed, and gets
[what its sentence relies on](plan.md#interfaces-with-sibling-units). How the script treats an
empty name or further words does not change that sentence. Until #8 lands, `README.md` does
not mention the script.

## Neighbouring issues

None. The only other open issues are #6 and #8.

## Follow-ups

None. What the plan leaves as it is stands under [Non-goals](plan.md#non-goals).
