# Issue #7 — Add greet.sh with its test (plan)

- **Covers:** `SpartanLaboratories/cloud-write-test#7` — *"Add greet.sh with its test"*.
- **Architecture:** [`architecture.md`](../architecture.md#7-add-greetsh-with-its-test), unit
  `greet-script`.
- **What this plans:** three new files at the repository root: the greeting script, its test
  and the repository's first changelog.
- **Branch:** `feat/issue-7-add-greet-sh-with-its-test`.
- **Status:** planning only.

## Requirements

1. `sh greet.sh Ada` prints `Hello, Ada!` on standard output.
2. With no name, the script prints `Hello, world!`. An empty name counts as no name.
3. The name is the first argument, and any further argument is ignored:
   `sh greet.sh Ada Lovelace` prints `Hello, Ada!`.
4. The name is printed exactly as given, whatever characters it holds. There are no options.
5. Both scripts are POSIX shell scripts: they rely on nothing that only one shell has.
6. `greet.test.sh`, beside it, checks 1 to 4. It exits 1 when any greeting is wrong, and 0
   when every one is right.
7. `CHANGELOG.md` records the script under `## [Unreleased]`.

## Current state

The baseline is `main` at `3cbf823`. The repository holds `README.md` and `write-check.md` at
its root, and its boards and the plan of #6 under `docs/`. It has no shell script, test,
source folder, build file, workflow or `CHANGELOG.md`, and only the documents and boards under
`docs/` name the files planned here. Every file has mode 100644.

Three facts about the shell shape the two scripts. Each is in the POSIX standard, and each was
checked by running it in dash 0.5.12 and bash 5.2.21:

- `${1:-world}` stands for `world` when the first argument is missing and also when it is
  empty. Without the colon, `${1-world}` does so only when it is missing
  ([Parameter Expansion](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html#tag_19_06_02)).
- What `echo` prints for a text with a backslash in it is left to each shell
  ([echo](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/echo.html)): dash turns
  `\t` into a tab, and bash prints it as it is. `printf '%s'` prints any text unchanged in
  both.
- `$(…)` drops the newline that ends a command's output
  ([Command Substitution](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html#tag_19_06_03)).

## Assumptions

- **Every other `sh` treats the two scripts as dash and bash do.** They use only what the
  standard defines, and no other shell was run. If one reads a construct differently, that
  construct is replaced, and what the scripts promise stays the same.

## Non-goals

- **`README.md` is not changed.** The sentence that says what `greet.sh` does is the whole of
  #8.
- **Nothing runs the test by itself.** The repository has no workflow, so `greet.test.sh` is
  run by hand.
- **Nothing fixes the scripts' line endings.** Both are committed with LF endings. What
  happens where a checkout converts them is under
  [Risks and edge cases](#risks-and-edge-cases).
- **Neither script is made executable.** Both are run through `sh`, so they keep mode 100644.
- **Nothing is published or versioned.** No build tool, dependency, published artifact,
  version or tag is added.

## Design

`greet.sh` is one `printf` command. The greeting is its format and the name is its argument,
so a `%` or a backslash in a name is printed and never interpreted. `${1:-world}` gives the
default for a missing name and for an empty one, and since the script reads only `$1`, any
further argument is ignored. The script has no failure of its own: its exit status is that of
`printf`, which is 0 unless the greeting cannot be written.

`greet.test.sh` runs the script through `sh`, the way it is meant to be run, and compares the
text it prints with the greeting it should print. It finds `greet.sh` by its own path, so it
can be run from any folder. It goes on after a wrong greeting, so one run names every wrong
one. A `greet.sh` that is missing or does not run prints no greeting, and so fails every check.

## File-by-file changes

All three files are new and stand at the repository root, with LF endings.

### greet.sh

One command, under a comment that states what the script promises.

```sh
#!/bin/sh
# Prints a greeting for a name on standard output.
#
#   sh greet.sh Ada    prints "Hello, Ada!"
#   sh greet.sh        prints "Hello, world!"
#
# The name is the first argument, printed exactly as given; there are no options. An empty
# name counts as no name, and any further argument is ignored.

printf 'Hello, %s!\n' "${1:-world}"
```

### greet.test.sh

Five checks, each naming the behaviour it holds the script to, the greeting it expects and the
arguments it passes.

```sh
#!/bin/sh
# Component tests of greet.sh, the script beside this file: each check runs it and compares
# what it prints with the greeting it should print.
#
#   sh greet.test.sh
#
# Run it from any folder. It prints nothing and exits 0 when every greeting is right;
# otherwise it names each wrong one on standard error and exits 1.

script=$(dirname "$0")/greet.sh
status=0

# check <behaviour> <expected greeting> [<argument for greet.sh>...]
check() {
  behaviour=$1
  expected=$2
  shift 2
  actual=$(sh "$script" "$@")
  if [ "$actual" != "$expected" ]; then
    printf 'FAILED: %s: expected "%s", got "%s"\n' "$behaviour" "$expected" "$actual" >&2
    status=1
  fi
}

check 'greets the name it is given' 'Hello, Ada!' Ada
check 'greets the world when it is given no name' 'Hello, world!'
check 'takes an empty name as no name' 'Hello, world!' ''
check 'ignores every argument after the name' 'Hello, Ada!' Ada Lovelace
check 'prints the name exactly as it is given' 'Hello, -n 100%\t!' '-n 100%\t'

exit "$status"
```

### CHANGELOG.md

The repository's first changelog, in the Keep a Changelog layout, with one entry.

```markdown
# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- `greet.sh`, a shell script that prints a greeting for a name: `sh greet.sh Ada` prints
  `Hello, Ada!`, and with no name it prints `Hello, world!`.
```

## Documentation impact

- **Inline documentation (level 1).** The comment that opens each script is its contract: for
  `greet.sh`, what it prints for which argument; for `greet.test.sh`, how to run it and what
  its exit status says.
- **`CHANGELOG.md` (level 3)** is created with the entry above. The entry stands under
  `## [Unreleased]` because the repository carries no version to file it under.
- **`README.md` (level 3)** needs no change here ([Non-goals](#non-goals)).
- **The boards (level 4)** show the greeting script as planned, and are brought up to date with
  this landing.

Level 2 does not apply: the repository generates no API reference.

## Test plan

`greet.test.sh` belongs to the component tests: it runs the repository's one component in
isolation, with no outside call to stand in for. It stands beside the script and not in a
folder for its set, because the repository has no test source root and only this one test; its
first comment names the set instead. It takes no more than a moment, so it is also the check to
run before a commit.

| Check | Arguments | Greeting | A mistake it catches |
|---|---|---|---|
| greets the name it is given | `Ada` | `Hello, Ada!` | The greeting is worded differently. |
| greets the world when it is given no name | none | `Hello, world!` | There is no default. |
| takes an empty name as no name | `''` | `Hello, world!` | The default covers a missing name only. |
| ignores every argument after the name | `Ada Lovelace` | `Hello, Ada!` | Every argument is greeted. |
| prints the name exactly as it is given | `'-n 100%\t'` | `Hello, -n 100%\t!` | The name is part of the format, is read as an option or, where `sh` is dash, is printed with `echo`. |

- **To run it:** `sh greet.test.sh`, once where `sh` is dash and once where it is bash. For
  the second, a folder that comes first on `PATH` can hold a link named `sh` to `bash`. Both
  runs print nothing and exit 0, which also bears out requirement 5 as far as two shells can.
- **What it does not check:** the newline that ends the greeting, which `$(…)` drops, and the
  exit status of `greet.sh`. Both follow from the script's one command.
- **The other test sets** have nothing to cover. The script meets no outside interface, keeps
  no state, has no flow beyond its one line, and promises nothing about speed, security or
  accessibility. For user acceptance, requirements 1 to 4 are each one command to run and
  read.

## Risks and edge cases

- **A checkout that converts line endings to CRLF.** There, `greet.sh` prints a stray carriage
  return before the `!`, and the shell also complains of its blank line. `greet.test.sh` stops
  on a shell error, with exit status 2 and not 1.
- **A name made only of blanks** is not empty, so it is printed as given.
- **Compatibility.** Nothing but the test calls the script and nothing is published, so no
  caller is affected. The scripts write no file and keep no state, so runs at the same time do
  not meet.

## Version control

The two scripts and `CHANGELOG.md` land together on the branch above as one `feat:` change,
with this plan. The pull request closes #7. No version moves, since the repository carries
none. The working tree holds no other change to keep out.

## Interfaces with sibling units

- **#8 (`readme-sentence`) gets from this unit** the script's name, `greet.sh`; its place, the
  repository root; and its behaviour: given a name, it prints a greeting for it. It also gets a
  `README.md` in which this unit has written nothing.
- **This unit needs nothing from #8.**

## Sequencing and follow-ups

The change lands whole, with no stages. It is the first of the two units, and its landing
unblocks #8. It leaves no follow-up.
