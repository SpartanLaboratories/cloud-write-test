# Issue #7 — Add greet.sh with its test (consequences)

- **Covers:** `SpartanLaboratories/cloud-write-test#7` — *"Add greet.sh with its test"*.
- **Plan:** [`plan.md`](plan.md).

## Published artifacts

None. The repository publishes nothing and carries no version, so this landing moves no
version and makes no release.

## What the landing changes

It adds `greet.sh`, `greet.test.sh` and `CHANGELOG.md` at the repository root, and this issue's
documents and board in this folder. `README.md` and `write-check.md` stay as they are.

- **Callers.** None is affected: nothing in the repository runs the script but its own test.
- **Adoption.** Nothing moves onto `greet.sh`: the repository has no earlier script or test.
- **The boards** that showed the greeting script as planned show it as built. The state board
  in `docs/dashboards/` had also called it undecided what the script does with an empty name
  and with a second argument. The script settles both ([Requirements](plan.md#requirements)),
  and the board says how.
- **Later changes.** The repository has a changelog from here on, so a later change that is
  more than documentation adds its entry there.

## The sibling unit

**#8** can start once this has landed, and gets
[what its sentence relies on](plan.md#interfaces-with-sibling-units), built as planned. How the
script treats an empty name or further words does not change that sentence. Until #8 lands,
`README.md` does not mention the script.

## Neighbouring issues

None. The only other open issues are #6 and #8.

## Follow-ups

None. What the plan leaves as it is stands under [Non-goals](plan.md#non-goals).

## Known gaps

- **What the test does not see:** the newline that ends a greeting, and the exit status of
  `greet.sh` ([Test plan](plan.md#test-plan)).
- **Other shells.** Only dash and bash have run the scripts, so the plan's
  [assumption](plan.md#assumptions) about every other `sh` has neither failed nor been shown.
