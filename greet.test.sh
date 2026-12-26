#!/bin/sh
# Component tests of greet.sh, the script beside this file: each check runs it and compares
# what it prints with the greeting it should print.
#
#   sh greet.test.sh
#
# Run it from any folder. It prints nothing and exits 0 when every greeting is right;
# otherwise it names each wrong one on standard error and exits 1.

# $0 is the path this file was started by, so greet.sh is found beside it from any folder.
script=$(dirname "$0")/greet.sh
status=0

# check <behaviour> <expected greeting> [<argument for greet.sh>...]
check() {
  behaviour=$1
  expected=$2
  shift 2
  # $(...) drops the newline that ends the output, so the comparison does not cover it.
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
# The \t is a backslash and a t, not a tab. The name holds a leading -n, a % and a backslash,
# none of which may be read as an option or a format.
check 'prints the name exactly as it is given' 'Hello, -n 100%\t!' '-n 100%\t'

exit "$status"
