# Issue #6 — Cloud chain trial: a greeting script (architecture)

- **Covers:** `SpartanLaboratories/cloud-write-test#6` — *"Cloud chain trial: a greeting
  script"*.
- **What this designs:** how its two sub-issues,
  [#7](https://github.com/SpartanLaboratories/cloud-write-test/issues/7) and
  [#8](https://github.com/SpartanLaboratories/cloud-write-test/issues/8), divide the
  repository's files, what #8 relies on from #7, and the order and route they land by.
- **Status:** systems design — implementation plans to follow.
- **Baseline:** `main` at `91ee054`.

## Requirements

1. `greet.sh` is a POSIX shell script: `sh greet.sh Ada` prints `Hello, Ada!`, and with no
   name it prints `Hello, world!`.
2. `greet.test.sh`, beside it, checks both and exits 1 when either is wrong.
3. `README.md` gains one sentence saying that the greeting script `greet.sh` prints a
   greeting for a name.

Requirements 1 and 2 are #7's, and requirement 3 is #8's. The work is done when both have
landed on `main`.

## Current state

At `91ee054` the repository holds two files: `README.md`, a heading and the line
"Throwaway: tests GitHub writes. Safe to delete." (`README.md:1-2`), and `write-check.md`,
one line. It has no script, test, source folder, build file, `CHANGELOG.md`, workflow, tag
or release, so it carries no version, and no branch rule or required check applies to
`main`. #7 and #8 are both open, and #8 is blocked by #7.

## Non-goals

The two units add no build tool, dependency, published artifact or version. The one file
they add beyond what #7 and #8 ask for is `CHANGELOG.md`, where a change that is more than
documentation is recorded. Two things stay as they are:

- **Nothing runs the test by itself.** The repository has no workflow, so `greet.test.sh`
  runs by hand.
- **Nothing fixes the scripts' line endings.** In a checkout that converts them to CRLF,
  `greet.sh` can print a stray carriage return before the `!`.

## Systems

```mermaid
flowchart LR
    TEST["greet.test.sh<br/>(#7)"] -->|"runs it and compares what it prints"| GREET["greet.sh<br/>(#7)"]
    README["README.md, one sentence<br/>(#8)"] -.->|"names it and says what it does"| GREET
```

The work has three parts: the script, its test and the README sentence. Both dependencies
point at the script, which depends on neither. Nothing existing is replaced or adopted: the
repository has no earlier script or test, and `write-check.md` takes no part. No stability
tier is assigned: the repository publishes no artifact and carries no version, so nothing
here is a published surface.

The repository's boards land with this plan and bring two lines of their own to
`README.md`, one pointing at `docs/dashboards/` and one at `docs/plans/`. Those lines say
nothing about the script, and neither unit writes or changes them.

## Decomposition

| Order | Unit | Slug | Scope | Depends on |
|---|---|---|---|---|
| 1 | [#7](#7-add-greetsh-with-its-test) | `greet-script` | `greet.sh`, `greet.test.sh` and the repository's first `CHANGELOG.md` | — |
| 2 | [#8](#8-say-in-the-readme-what-greetsh-does) | `readme-sentence` | One sentence in `README.md` about `greet.sh` | #7 |

### #7: Add greet.sh with its test

- **Adds `greet.sh` and `greet.test.sh` at the repository root.** `sh greet.sh Ada` names
  the script with no folder, and the repository has no source folder. The test stands
  beside the script, not in a test folder of its own: there is no test source root to put
  one under, no build tool to run it from, and only this one test.
- **Creates `CHANGELOG.md`**, the repository's first, in the Keep a Changelog layout, with
  its entry under `## [Unreleased]`, there being no version to file it under.
- **Changes nothing in `README.md`.** A new command ordinarily brings its README line in
  the same change; here that line is the whole of #8, which would otherwise have nothing
  to land.
- **Gives #8** the script's name (`greet.sh`), its place (the repository root) and its
  behaviour (given a name, it prints a greeting for it).
- **Left to its plan:** how the script reads its argument, what it does with an empty name
  or a second argument, and how the test is written.

### #8: Say in the README what greet.sh does

- **Adds one sentence to `README.md`** saying that the greeting script `greet.sh` prints a
  greeting for a name. Its wording and its position in the file are #8's own.
- **Changes nothing else:** not the script, not its test, and not `CHANGELOG.md`, where a
  documentation-only change adds no entry.
- **Relies on #7** for the script's name, place and behaviour, and for a `README.md` in
  which #7 has written nothing. It describes the script as it stands on `main` once #7 has
  landed.

### Order and route

The order is #7 and then #8: #8 is blocked by #7, because its sentence names a file that
has to exist first. The landing of #8 completes #6.

The units take the standard route: this plan lands on `main`, and then each unit lands
there on its own, with no shared branch and no unit for a final review of their combined
change. A shared branch is for a plan in which one unit's landing would leave `main`
holding an incompatible change to a published interface while later units are still to
land. No landing here does that: the repository publishes nothing and carries no version,
and #7 only adds files and #8 only a sentence. Between the two landings `main` holds a
script the README does not mention yet, which is an incomplete description and no break,
and #8 ends it. No other repository is touched.
