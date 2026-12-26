#!/bin/sh
# Prints a greeting for a name on standard output.
#
#   sh greet.sh Ada    prints "Hello, Ada!"
#   sh greet.sh        prints "Hello, world!"
#
# The name is the first argument, printed exactly as given; there are no options. An empty
# name counts as no name, and any further argument is ignored.

# An unset or an empty first argument falls back to "world".
printf 'Hello, %s!\n' "${1:-world}"
