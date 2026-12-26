/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/cloud-write-test",
  "issue": 7,
  "slug": "7-add-greet-sh-with-its-test",
  "folder": "docs/plans/6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test",
  "kind": "issue",
  "title": "Add greet.sh with its test",
  "issueTitle": "Add greet.sh with its test",
  "function": "Adds `greet.sh`, a POSIX shell script that prints a greeting: `sh greet.sh Ada` prints `Hello, Ada!`, and with no name it prints `Hello, world!`. Its test, `greet.test.sh`, stands beside it, checks both greetings and exits 1 when either is wrong. The change also starts the repository's `CHANGELOG.md`. It adds no build tool, no dependency and no published artifact, and it leaves the README's sentence about the script to #8.",
  "status": "built",
  "sized": "2026-12-25T23:57:56Z",
  "parent": {
    "issue": 6,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-7-add-greet-sh-with-its-test",
  "baseline": {
    "ref": "main",
    "sha": "3cbf823ef6bd1e7ee85102cbf07104bbd2405a07",
    "date": "2026-12-25"
  },
  "asBuilt": {
    "sha": "b40f439cab04fdbb9e3ac25a73fe3374b5deb06c",
    "merge": "b40f439cab04fdbb9e3ac25a73fe3374b5deb06c",
    "pr": 10,
    "date": "2026-12-26",
    "at": "2026-12-26T00:39:56Z",
    "footprint": {
      "computed": {
        "base": "3cbf823",
        "merge": "b40f439",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 25,
        "add": 16042,
        "del": 338,
        "byKind": {
          "code": {
            "files": 2,
            "add": 46,
            "del": 0
          },
          "documents": {
            "files": 5,
            "add": 305,
            "del": 0
          },
          "boards": {
            "files": 18,
            "add": 15691,
            "del": 338
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 22,
          "add": 15984,
          "del": 338,
          "kinds": {
            "documents": 293,
            "boards": 16029
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 13,
              "add": 12165,
              "del": 180,
              "kinds": {
                "documents": 293,
                "boards": 12052
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/",
                  "files": 10,
                  "add": 11700,
                  "del": 84,
                  "kinds": {
                    "documents": 293,
                    "boards": 11491
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test/",
                      "files": 6,
                      "add": 9809,
                      "del": 0,
                      "kinds": {
                        "documents": 292,
                        "boards": 9517
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 9,
              "add": 3819,
              "del": 158,
              "kinds": {
                "boards": 3977
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/greeting-script/",
                  "files": 4,
                  "add": 3597,
                  "del": 0,
                  "kinds": {
                    "boards": 3597
                  },
                  "system": null
                }
              ]
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test/dashboard.html",
          "add": 6976,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/greeting-script/index.html",
          "add": 2985,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test/plan.js",
          "add": 1272,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test/plan.json",
          "add": 1269,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/dashboard.html",
          "add": 630,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/plan.js",
          "add": 630,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/plan.json",
          "add": 630,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/greeting-script/content.json",
          "add": 554,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test/plan.md",
          "add": 219,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 111,
          "del": 79,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 155,
          "del": 32,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 155,
          "del": 32,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 155,
          "del": 32,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 94,
          "del": 62,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/greeting-script/workspace.dsl",
          "add": 50,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test/consequences.md",
          "add": 45,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "greet.test.sh",
          "add": 35,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "greeting-script"
        },
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test/final-implementation.md",
          "add": 28,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 7,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 6,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 12,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "greet.sh",
          "add": 11,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "greeting-script"
        },
        {
          "path": "docs/dashboards/greeting-script/state.json",
          "add": 8,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/6-cloud-chain-trial-a-greeting-script/consequences.md",
          "add": 1,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 0,
        "add": 0,
        "del": 0
      }
    }
  },
  "systems": [
    {
      "slug": "greeting-script",
      "name": "Greeting script",
      "slot": 1,
      "top": "Greeting script",
      "status": "built",
      "board": "docs/dashboards/greeting-script/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-26T00:43:08Z",
    "updated": "2026-12-26T00:43:08Z",
    "detail": "Landed in PR #10.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "When `greet.sh` is given more than one word, as in `sh greet.sh Ada Lovelace`, what does it print?",
        "options": [
          "`Hello, Ada!`: the first word is the name and the rest is ignored.",
          "`Hello, Ada Lovelace!`: all the words together are the name.",
          "No greeting: a usage line on standard error and exit status 2."
        ],
        "answer": "`Hello, Ada!`: the first word is the name and the rest is ignored.",
        "asked": "2026-12-26T00:04:27Z",
        "answered": "2026-12-26T00:06:32Z"
      },
      {
        "text": "Does an empty name, as in `sh greet.sh \"\"`, count as no name?",
        "options": [
          "Yes: it prints `Hello, world!`.",
          "No: the empty name is printed as given, `Hello, !`."
        ],
        "answer": "Yes: an empty name counts as no name and gets the default greeting, `Hello, world!`.",
        "asked": "2026-12-26T00:04:27Z",
        "answered": "2026-12-26T00:06:32Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-26T00:43:08Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T23:57:56Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-25T23:57:56Z",
          "ended": "2026-12-26T00:04:27Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-25T23:57:56Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "When `greet.sh` is given more than one word, as in `sh greet.sh Ada Lovelace`, what does it print?",
              "options": [
                "`Hello, Ada!`: the first word is the name and the rest is ignored.",
                "`Hello, Ada Lovelace!`: all the words together are the name.",
                "No greeting: a usage line on standard error and exit status 2."
              ],
              "answer": "`Hello, Ada!`: the first word is the name and the rest is ignored.",
              "asked": "2026-12-26T00:04:27Z",
              "answered": "2026-12-26T00:06:32Z"
            },
            {
              "text": "Does an empty name, as in `sh greet.sh \"\"`, count as no name?",
              "options": [
                "Yes: it prints `Hello, world!`.",
                "No: the empty name is printed as given, `Hello, !`."
              ],
              "answer": "Yes: an empty name counts as no name and gets the default greeting, `Hello, world!`.",
              "asked": "2026-12-26T00:04:27Z",
              "answered": "2026-12-26T00:06:32Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-26T00:06:32Z",
          "ended": "2026-12-26T00:07:08Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-26T00:06:32Z"
          },
          "detail": "The first word is the name and the rest is ignored; an empty name counts as no name and gets the default greeting.",
          "interview": [
            {
              "text": "When `greet.sh` is given more than one word, as in `sh greet.sh Ada Lovelace`, what does it print?",
              "options": [
                "`Hello, Ada!`: the first word is the name and the rest is ignored.",
                "`Hello, Ada Lovelace!`: all the words together are the name.",
                "No greeting: a usage line on standard error and exit status 2."
              ],
              "answer": "`Hello, Ada!`: the first word is the name and the rest is ignored.",
              "asked": "2026-12-26T00:04:27Z",
              "answered": "2026-12-26T00:06:32Z"
            },
            {
              "text": "Does an empty name, as in `sh greet.sh \"\"`, count as no name?",
              "options": [
                "Yes: it prints `Hello, world!`.",
                "No: the empty name is printed as given, `Hello, !`."
              ],
              "answer": "Yes: an empty name counts as no name and gets the default greeting, `Hello, world!`.",
              "asked": "2026-12-26T00:04:27Z",
              "answered": "2026-12-26T00:06:32Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-26T00:07:08Z",
          "ended": "2026-12-26T00:19:55Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-26T00:19:16Z"
          },
          "detail": "The surroundings are written down: nothing is published, no caller is affected, the landing unblocks #8, and no follow-up is left.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-26T00:07:08Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-26T00:07:08Z",
                "finished": "2026-12-26T00:08:40Z",
                "report": "The design of this unit holds against main as it stands: every place it cites reads as cited, nothing in the repository calls the script it adds, and what the script does with an empty name and with further words is settled."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-26T00:08:40Z",
                "finished": "2026-12-26T00:13:27Z",
                "report": "The plan is drafted in full: three new files at the repository root, with the text of the script, of its test with five checks, and of the first changelog entry."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-26T00:13:27Z",
                "finished": "2026-12-26T00:17:12Z",
                "report": "The plan is accepted: it covers everything the issue asks and gives #8 what it relies on, and its script and test, run exactly as written, pass in dash and in bash.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-26T00:17:12Z",
                "finished": "2026-12-26T00:19:16Z",
                "report": "The surroundings are written down: nothing is published, no caller is affected, the landing unblocks #8, and no follow-up is left."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-26T00:19:16Z",
                "finished": "2026-12-26T00:19:55Z",
                "report": "The plan adds the script, its test with five checks and the repository's first changelog, and leaves nothing open."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-26T00:19:55Z",
          "ended": "2026-12-26T00:20:49Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-26T00:19:55Z"
          },
          "detail": "The plan adds the script, its test with five checks and the repository's first changelog, and leaves nothing open.",
          "branch": "feat/issue-7-add-greet-sh-with-its-test"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-26T00:20:49Z",
          "ended": "2026-12-26T00:21:41Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T00:21:40Z"
          },
          "detail": "The script, its test and the changelog are built as planned; the test's five checks pass where `sh` is dash and where it is bash."
        }
      ],
      "qa": [
        {
          "since": "2026-12-26T00:21:41Z",
          "ended": "2026-12-26T00:22:58Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T00:21:41Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "date": "2026-12-26",
              "at": "2026-12-26T00:22:58Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              }
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-26T00:22:58Z",
          "ended": "2026-12-26T00:39:08Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-26T00:36:33Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-26T00:22:59Z",
                "finished": "2026-12-26T00:24:55Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-26T00:24:55Z",
                "finished": "2026-12-26T00:26:09Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-26T00:26:09Z",
                "finished": "2026-12-26T00:28:51Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-26T00:28:51Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-26T00:28:51Z",
                "finished": "2026-12-26T00:33:50Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-26T00:33:50Z",
                "finished": "2026-12-26T00:36:33Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-26T00:39:08Z",
          "ended": "2026-12-26T00:39:27Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-26T00:39:08Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-26T00:39:27Z",
          "ended": "2026-12-26T00:43:08Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-26T00:39:27Z",
            "note": "merging"
          },
          "detail": "Merge: merging it."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "approved",
        "date": "2026-12-26",
        "at": "2026-12-26T00:22:58Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        }
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-26T00:04:27Z",
        "ended": "2026-12-26T00:06:32Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-26T00:22:59Z",
          "finished": "2026-12-26T00:24:55Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-26T00:24:55Z",
          "finished": "2026-12-26T00:26:09Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-26T00:26:09Z",
          "finished": "2026-12-26T00:28:51Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-26T00:28:51Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-26T00:28:51Z",
          "finished": "2026-12-26T00:33:50Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-26T00:33:50Z",
          "finished": "2026-12-26T00:36:33Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written from the design of #6",
      "date": "2026-12-25",
      "ref": "../architecture.md#7-add-greetsh-with-its-test",
      "note": "read against main at 3cbf823; the design of #6 needed no research"
    },
    {
      "column": "considered",
      "label": "Options taken from the design of #6",
      "date": "2026-12-25",
      "ref": "../architecture.md#7-add-greetsh-with-its-test",
      "note": "where the test stands, and which sub-issue changes the README; this issue's own plan adds to them"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "three new files at the repository root, landing together as one change; the README, a workflow and the line endings stay as they are"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-26",
      "ref": "PR #10",
      "note": "merged as b40f439"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (two answers on what the script prints: for more than one word, and for an empty name)"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The design of this unit holds against main as it stands: every place it cites reads as cited, nothing in the repository calls the script it adds, and what the script does with an empty name and with further words is settled."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in full: three new files at the repository root, with the text of the script, of its test with five checks, and of the first changelog entry."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted: it covers everything the issue asks and gives #8 what it relies on, and its script and test, run exactly as written, pass in dash and in bash."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The surroundings are written down: nothing is published, no caller is affected, the landing unblocks #8, and no follow-up is left."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Branch `feat/issue-7-add-greet-sh-with-its-test` cut; implementation starts"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Implementation stage reported"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: approved"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Landed in PR #10, merge b40f439",
      "ref": "PR #10"
    }
  ],
  "rows": [
    {
      "id": "greet-script",
      "group": "Code",
      "name": "The greeting script",
      "system": "greeting-script",
      "where": "`greet.sh`",
      "gap": {
        "kind": "missing",
        "summary": "The repository holds no script. Nothing in it prints a greeting for a name, or a default greeting when no name is given.",
        "evidence": [
          "the tree at 3cbf823 holds `README.md`, `write-check.md` and the documents and boards under `docs/`: no `greet.sh`, and no other script"
        ],
        "source": "https://github.com/SpartanLaboratories/cloud-write-test/issues/7"
      },
      "options": [
        {
          "id": "script-at-root",
          "name": "The script at the repository root",
          "summary": "`sh greet.sh Ada` prints `Hello, Ada!`, and `sh greet.sh` prints `Hello, world!`. How the script reads its argument, and what it does with an empty name or a second argument, is left to this issue's own plan.",
          "verdict": "accepted",
          "why": "The command `sh greet.sh Ada` names the script with no folder, and the repository has no source folder.",
          "source": "architecture.md of #6, #7",
          "link": "../architecture.md#7-add-greetsh-with-its-test"
        },
        {
          "id": "all-words-as-the-name",
          "name": "Every word taken as the name",
          "summary": "`sh greet.sh Ada Lovelace` would print `Hello, Ada Lovelace!`.",
          "verdict": "declined",
          "why": "The interview settled that the first word is the name and the rest is ignored.",
          "source": "the interview; plan.md, Requirements",
          "link": "plan.md#requirements"
        },
        {
          "id": "refuse-further-words",
          "name": "More than one word refused",
          "summary": "`sh greet.sh Ada Lovelace` would print no greeting, only a usage line on standard error, and exit 2.",
          "verdict": "declined",
          "why": "The interview settled that the first word is the name and the rest is ignored.",
          "source": "the interview; plan.md, Requirements",
          "link": "plan.md#requirements"
        },
        {
          "id": "empty-name-as-given",
          "name": "An empty name printed as given",
          "summary": "The default would stand in for a missing name only, so `sh greet.sh \"\"` would print `Hello, !`.",
          "verdict": "declined",
          "why": "The interview settled that an empty name counts as no name and gets `Hello, world!`.",
          "source": "the interview; plan.md, Requirements",
          "link": "plan.md#requirements"
        },
        {
          "id": "print-with-echo",
          "name": "The greeting printed with `echo`",
          "verdict": "declined",
          "why": "What `echo` prints for a name with a backslash in it is left to each shell: dash turns `\\t` into a tab, and bash prints it as it is. `printf '%s'` prints any name unchanged in both.",
          "source": "plan.md, Current state",
          "link": "plan.md#current-state"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`greet.sh` is added at the repository root.",
            "ref": "plan.md#file-by-file-changes",
            "excerpt": {
              "ref": "plan.md#file-by-file-changes",
              "heading": "File-by-file changes",
              "paragraph": "All three files are new and stand at the repository root, with LF endings.",
              "hash": "d9cc6deebba6"
            }
          },
          {
            "text": "The first argument is the name, and any further argument is ignored.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`sh greet.sh Ada` prints `Hello, Ada!` on standard output. · With no name, the script prints `Hello, world!`. An empty name counts as no name. · The name is the first argument, and any further argument is ignored: `sh greet.sh Ada Lovelace` prints `Hello, Ada!`. · The name is printed exactly as given, whatever characters it holds. There are no options. · Both scripts are POSIX shell scripts: they rely on nothing that only one shell has. · `greet.test.sh`, beside it, checks 1 to 4. It exits 1 when any greeting is wrong, and 0 when every one is right. · `CHANGELOG.md` records the script under …",
              "hash": "9ef503d6490e"
            }
          },
          {
            "text": "An empty name counts as no name, so it gets `Hello, world!`.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`sh greet.sh Ada` prints `Hello, Ada!` on standard output. · With no name, the script prints `Hello, world!`. An empty name counts as no name. · The name is the first argument, and any further argument is ignored: `sh greet.sh Ada Lovelace` prints `Hello, Ada!`. · The name is printed exactly as given, whatever characters it holds. There are no options. · Both scripts are POSIX shell scripts: they rely on nothing that only one shell has. · `greet.test.sh`, beside it, checks 1 to 4. It exits 1 when any greeting is wrong, and 0 when every one is right. · `CHANGELOG.md` records the script under …",
              "hash": "9ef503d6490e"
            }
          },
          {
            "text": "The name is printed exactly as given: no part of it is read as an option or as a format.",
            "ref": "plan.md#design",
            "excerpt": {
              "ref": "plan.md#design",
              "heading": "Design",
              "paragraph": "`greet.sh` is one `printf` command. The greeting is its format and the name is its argument, so a `%` or a backslash in a name is printed and never interpreted. `${1:-world}` gives the default for a missing name and for an empty one, and since the script reads only `$1`, any further argument is ignored. The script has no failure of its own: its exit status is that of `printf`, which is 0 unless the greeting cannot be written.",
              "hash": "6a8ac0bcfc67"
            }
          }
        ],
        "defense": "The script is one `printf` command: the greeting is its format and the name its argument, so nothing in a name is interpreted. One default covers a missing name and an empty one, and only the first argument is read. It uses only what POSIX defines, so it holds in any shell that follows the standard, and it is run through `sh`, so it is not made executable.",
        "steps": [
          {
            "id": "greet.sh",
            "what": "Add the script at the repository root: one command under a comment that states what it promises.",
            "files": [
              "greet.sh"
            ],
            "check": "`sh greet.sh Ada` prints `Hello, Ada!`, `sh greet.sh` prints `Hello, world!`, and `sh greet.test.sh` exits 0",
            "link": "plan.md#greetsh"
          }
        ],
        "tests": [
          "component: `greet.test.sh`, all five of its checks, run once where `sh` is dash and once where it is bash"
        ],
        "risks": [
          "Only dash and bash were run: another `sh` is assumed to read the script the same way",
          "A name made only of blanks is not empty, so it is printed as given"
        ],
        "source": "plan.md, Design and greet.sh",
        "link": "plan.md#greetsh"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`greet.sh` was added at the repository root: the one command the plan gives, with one more line comment above it.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Three new files at the repository root, each with mode 100644 and LF endings: `greet.sh`, its component test `greet.test.sh` and `CHANGELOG.md`. The changelog has the text the plan gives. The two scripts have the commands the plan gives, with four more line comments.",
              "hash": "c3008e2fcdb6"
            }
          },
          {
            "text": "It reads only its first argument: `sh greet.sh Ada Lovelace` printed `Hello, Ada!`.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "`sh greet.test.sh` makes five checks. It printed nothing and exited 0 where `sh` is dash and where it is bash, run from the repository root and from another folder. Beside a script that greets an empty name as given, it named that greeting and exited 1 in both.",
              "hash": "5e416efafd0e"
            }
          },
          {
            "text": "An empty name got `Hello, world!`, as no name did.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "`sh greet.test.sh` makes five checks. It printed nothing and exited 0 where `sh` is dash and where it is bash, run from the repository root and from another folder. Beside a script that greets an empty name as given, it named that greeting and exited 1 in both.",
              "hash": "5e416efafd0e"
            }
          },
          {
            "text": "The name is `printf`'s argument and never its format: a name holding `-n`, `%` and `\\t` was printed as given.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "`sh greet.test.sh` makes five checks. It printed nothing and exited 0 where `sh` is dash and where it is bash, run from the repository root and from another folder. Beside a script that greets an empty name as given, it named that greeting and exited 1 in both.",
              "hash": "5e416efafd0e"
            }
          }
        ],
        "changes": [
          {
            "what": "`greet.sh` has a line comment above its `printf` that says when the greeting falls back to `world`.",
            "why": "`${1:-world}` is easy to misread, and the comment that opens the script says only what the script does.",
            "when": "Document step · documentation check",
            "ref": "d6e1808",
            "link": "final-implementation.md#deviations"
          }
        ],
        "link": "final-implementation.md#what-was-built",
        "files": [
          "greet.sh"
        ],
        "commits": [
          "92209a7",
          "d6e1808"
        ],
        "verified": "`greet.test.sh` printed nothing and exited 0 where `sh` is dash and where it is bash, from the repository root and from another folder."
      }
    },
    {
      "id": "greet-test",
      "group": "Tests",
      "name": "The script's test",
      "system": "greeting-script",
      "where": "`greet.test.sh`",
      "gap": {
        "kind": "missing",
        "summary": "The repository holds no test. Nothing would show that either greeting is wrong.",
        "evidence": [
          "the tree at 3cbf823 holds no `greet.test.sh`, no test folder and no build file that could run a test"
        ],
        "source": "https://github.com/SpartanLaboratories/cloud-write-test/issues/7"
      },
      "options": [
        {
          "id": "beside-the-script",
          "name": "The test beside the script",
          "summary": "`greet.test.sh` stands at the repository root, checks both greetings and exits 1 when either is wrong. How it is written is left to this issue's own plan.",
          "verdict": "accepted",
          "why": "There is only this one test, and #7 asks for it beside the script.",
          "source": "architecture.md of #6, #7",
          "link": "../architecture.md#7-add-greetsh-with-its-test"
        },
        {
          "id": "test-folder",
          "name": "The test in a folder of its own",
          "verdict": "declined",
          "why": "There is no test source root to put one under, no build tool to run it from, and only this one test.",
          "source": "architecture.md of #6, #7",
          "link": "../architecture.md#7-add-greetsh-with-its-test"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`greet.test.sh` stands beside the script at the repository root, not in a folder of its own.",
            "ref": "plan.md#test-plan",
            "excerpt": {
              "ref": "plan.md#test-plan",
              "heading": "Test plan",
              "paragraph": "`greet.test.sh` belongs to the component tests: it runs the repository's one component in isolation, with no outside call to stand in for. It stands beside the script and not in a folder for its set, because the repository has no test source root and only this one test; its first comment names the set instead. It takes no more than a moment, so it is also the check to run before a commit.",
              "hash": "a66b8b23cf35"
            }
          },
          {
            "text": "It makes five checks: the two greetings the issue names, an empty name, a further argument, and a name with awkward characters.",
            "ref": "plan.md#greettestsh",
            "excerpt": {
              "ref": "plan.md#greettestsh",
              "heading": "greet.test.sh",
              "paragraph": "Five checks, each naming the behaviour it holds the script to, the greeting it expects and the arguments it passes.",
              "hash": "0a8377996c18"
            }
          },
          {
            "text": "It goes on after a wrong greeting, so one run names every wrong one.",
            "ref": "plan.md#design",
            "excerpt": {
              "ref": "plan.md#design",
              "heading": "Design",
              "paragraph": "`greet.sh` is one `printf` command. The greeting is its format and the name is its argument, so a `%` or a backslash in a name is printed and never interpreted. `${1:-world}` gives the default for a missing name and for an empty one, and since the script reads only `$1`, any further argument is ignored. The script has no failure of its own: its exit status is that of `printf`, which is 0 unless the greeting cannot be written.",
              "hash": "6a8ac0bcfc67"
            }
          },
          {
            "text": "It exits 1 when any greeting is wrong, and 0 when every one is right.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`sh greet.sh Ada` prints `Hello, Ada!` on standard output. · With no name, the script prints `Hello, world!`. An empty name counts as no name. · The name is the first argument, and any further argument is ignored: `sh greet.sh Ada Lovelace` prints `Hello, Ada!`. · The name is printed exactly as given, whatever characters it holds. There are no options. · Both scripts are POSIX shell scripts: they rely on nothing that only one shell has. · `greet.test.sh`, beside it, checks 1 to 4. It exits 1 when any greeting is wrong, and 0 when every one is right. · `CHANGELOG.md` records the script under …",
              "hash": "9ef503d6490e"
            }
          }
        ],
        "defense": "The test runs the script through `sh`, as it is meant to be run, and compares what it prints with the greeting it should print. It finds the script by its own path, so it runs from any folder. A script that is missing or does not run prints no greeting, and so fails every check.",
        "steps": [
          {
            "id": "greet.test.sh",
            "what": "Add the test beside the script: five checks, each naming the behaviour, the greeting it expects and the arguments it passes.",
            "files": [
              "greet.test.sh"
            ],
            "check": "`sh greet.test.sh` prints nothing and exits 0, once where `sh` is dash and once where it is bash",
            "link": "plan.md#greettestsh"
          }
        ],
        "tests": [
          "component: the file is the repository's one test, and its first comment names its set"
        ],
        "risks": [
          "It does not check the newline that ends the greeting, or the script's exit status: both follow from the script's one command"
        ],
        "source": "plan.md, Test plan",
        "link": "plan.md#test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`greet.test.sh` was added beside the script at the repository root, with the commands the plan gives and three more line comments.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Three new files at the repository root, each with mode 100644 and LF endings: `greet.sh`, its component test `greet.test.sh` and `CHANGELOG.md`. The changelog has the text the plan gives. The two scripts have the commands the plan gives, with four more line comments.",
              "hash": "c3008e2fcdb6"
            }
          },
          {
            "text": "It makes the five checks planned.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "`sh greet.test.sh` makes five checks. It printed nothing and exited 0 where `sh` is dash and where it is bash, run from the repository root and from another folder. Beside a script that greets an empty name as given, it named that greeting and exited 1 in both.",
              "hash": "5e416efafd0e"
            }
          },
          {
            "text": "Each check records a wrong greeting and the test goes on, so one run names every wrong one.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Three new files at the repository root, each with mode 100644 and LF endings: `greet.sh`, its component test `greet.test.sh` and `CHANGELOG.md`. The changelog has the text the plan gives. The two scripts have the commands the plan gives, with four more line comments.",
              "hash": "c3008e2fcdb6"
            }
          },
          {
            "text": "It exited 1 beside a script that greets an empty name as given, and 0 with every greeting right.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "`sh greet.test.sh` makes five checks. It printed nothing and exited 0 where `sh` is dash and where it is bash, run from the repository root and from another folder. Beside a script that greets an empty name as given, it named that greeting and exited 1 in both.",
              "hash": "5e416efafd0e"
            }
          }
        ],
        "changes": [
          {
            "what": "`greet.test.sh` has three line comments the plan did not give: on `$0`, on the final newline that `$(...)` drops, and on the characters in the last check's name.",
            "why": "Each explains shell syntax on the line below it that is easy to misread.",
            "when": "Document step · documentation check",
            "ref": "d6e1808",
            "link": "final-implementation.md#deviations"
          }
        ],
        "link": "final-implementation.md#what-was-built",
        "files": [
          "greet.test.sh"
        ],
        "commits": [
          "92209a7",
          "d6e1808"
        ],
        "verified": "`greet.test.sh` printed nothing and exited 0 where `sh` is dash and where it is bash, from the repository root and from another folder. Beside a script that greets an empty name as given, it named that greeting and exited 1 in both."
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The repository's first changelog",
      "system": "greeting-script",
      "where": "`CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no changelog. A change that is more than documentation is recorded in one, and this is the first such change here.",
        "evidence": [
          "the tree at 3cbf823 holds no `CHANGELOG.md`"
        ],
        "source": "../architecture.md#non-goals"
      },
      "options": [
        {
          "id": "first-changelog",
          "name": "A new changelog with an unreleased entry",
          "summary": "`CHANGELOG.md` is created in the Keep a Changelog layout, with this change's entry under `## [Unreleased]`.",
          "verdict": "accepted",
          "why": "The repository carries no version to file the entry under.",
          "source": "architecture.md of #6, #7",
          "link": "../architecture.md#7-add-greetsh-with-its-test"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` is created at the repository root, in the Keep a Changelog layout.",
            "ref": "plan.md#changelogmd",
            "excerpt": {
              "ref": "plan.md#changelogmd",
              "heading": "CHANGELOG.md",
              "paragraph": "The repository's first changelog, in the Keep a Changelog layout, with one entry.",
              "hash": "af7085e6d2a2"
            }
          },
          {
            "text": "The script's entry stands under `## [Unreleased]`, because the repository carries no version to file it under.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Inline documentation (level 1). The comment that opens each script is its contract: for `greet.sh`, what it prints for which argument; for `greet.test.sh`, how to run it and what its exit status says. · `CHANGELOG.md` (level 3) is created with the entry above. The entry stands under `## [Unreleased]` because the repository carries no version to file it under. · `README.md` (level 3) needs no change here (Non-goals). · The boards (level 4) show the greeting script as planned, and are brought up to date with this landing.",
              "hash": "3b2ccbce2498"
            }
          }
        ],
        "defense": "The script is the first change here that is more than documentation, so the changelog starts with it. From this landing on, a later change of that kind adds its entry to the same file.",
        "steps": [
          {
            "id": "CHANGELOG.md",
            "what": "Create the changelog with one entry, under Added, that says what the script prints.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#changelogmd"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md, CHANGELOG.md",
        "link": "plan.md#changelogmd"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`CHANGELOG.md` was created at the repository root, in the Keep a Changelog layout.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Three new files at the repository root, each with mode 100644 and LF endings: `greet.sh`, its component test `greet.test.sh` and `CHANGELOG.md`. The changelog has the text the plan gives. The two scripts have the commands the plan gives, with four more line comments.",
              "hash": "c3008e2fcdb6"
            }
          },
          {
            "text": "Its one entry, for the script, stands under `## [Unreleased]`.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Three new files at the repository root, each with mode 100644 and LF endings: `greet.sh`, its component test `greet.test.sh` and `CHANGELOG.md`. The changelog has the text the plan gives. The two scripts have the commands the plan gives, with four more line comments.",
              "hash": "c3008e2fcdb6"
            }
          }
        ],
        "changes": [],
        "link": "final-implementation.md#what-was-built",
        "files": [
          "CHANGELOG.md"
        ],
        "commits": [
          "92209a7"
        ]
      }
    },
    {
      "id": "readme",
      "group": "Left for later",
      "name": "The README's sentence about the script",
      "system": "greeting-script",
      "where": "`README.md`",
      "gap": {
        "kind": "missing",
        "summary": "The README does not mention a greeting script. It says that the repository is throwaway and points at the boards.",
        "evidence": [
          "`README.md:1-5` — the title, \"Throwaway: tests GitHub writes. Safe to delete.\" and the two lines that point at `docs/dashboards/` and `docs/plans/`"
        ],
        "source": "#8"
      },
      "options": [
        {
          "id": "leave-to-8",
          "name": "The README left to #8",
          "summary": "This change writes nothing in `README.md`. Until #8 lands, `main` holds a script the README does not mention, which is an incomplete description and no break.",
          "verdict": "accepted",
          "why": "The line about the script is the whole of #8, which lands after this change.",
          "source": "architecture.md of #6, #7",
          "link": "../architecture.md#7-add-greetsh-with-its-test"
        },
        {
          "id": "readme-line-here",
          "name": "A README line in the same landing as the script",
          "verdict": "declined",
          "why": "A new command ordinarily brings its README line in the same change, but here #8 would then have nothing to land.",
          "source": "architecture.md of #6, #7",
          "link": "../architecture.md#7-add-greetsh-with-its-test"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "`README.md` is not changed: the sentence that says what `greet.sh` does is the whole of #8.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "`README.md` is not changed. The sentence that says what `greet.sh` does is the whole of #8. · Nothing runs the test by itself. The repository has no workflow, so `greet.test.sh` is run by hand. · Nothing fixes the scripts' line endings. Both are committed with LF endings. What happens where a checkout converts them is under Risks and edge cases. · Neither script is made executable. Both are run through `sh`, so they keep mode 100644. · Nothing is published or versioned. No build tool, dependency, published artifact, version or tag is added.",
              "hash": "41088a31067b"
            }
          }
        ],
        "defense": "#8 gets a `README.md` in which this change has written nothing, and the script's name, place and behaviour to describe. Its landing follows this one.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until #8 lands, `README.md` does not mention the script"
        ],
        "source": "plan.md, Non-goals and Interfaces with sibling units",
        "link": "plan.md#interfaces-with-sibling-units"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`README.md` was left as it was.",
            "state": "as-planned",
            "ref": "consequences.md#what-the-landing-changes",
            "excerpt": {
              "ref": "consequences.md#what-the-landing-changes",
              "heading": "What the landing changes",
              "paragraph": "It adds `greet.sh`, `greet.test.sh` and `CHANGELOG.md` at the repository root, and this issue's documents and board in this folder. `README.md` and `write-check.md` stay as they are.",
              "hash": "71c524ea455e"
            }
          }
        ],
        "changes": [],
        "link": "consequences.md#what-the-landing-changes"
      }
    },
    {
      "id": "automatic-test-run",
      "group": "Left for later",
      "name": "Running the test automatically",
      "system": "greeting-script",
      "where": "`greet.test.sh`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the repository would run the test by itself. It has no workflow, so `greet.test.sh` runs by hand.",
        "evidence": [
          "the tree at 3cbf823 holds no `.github/` folder, so no workflow"
        ],
        "source": "../architecture.md#non-goals"
      },
      "options": [
        {
          "id": "run-by-hand",
          "name": "The test run by hand",
          "summary": "No workflow is added.",
          "verdict": "accepted",
          "why": "The design of #6 keeps this out of both of its sub-issues and leaves no follow-up for it.",
          "source": "architecture.md of #6, Non-goals",
          "link": "../architecture.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Nothing runs the test by itself: the repository has no workflow, so `greet.test.sh` is run by hand.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "`README.md` is not changed. The sentence that says what `greet.sh` does is the whole of #8. · Nothing runs the test by itself. The repository has no workflow, so `greet.test.sh` is run by hand. · Nothing fixes the scripts' line endings. Both are committed with LF endings. What happens where a checkout converts them is under Risks and edge cases. · Neither script is made executable. Both are run through `sh`, so they keep mode 100644. · Nothing is published or versioned. No build tool, dependency, published artifact, version or tag is added.",
              "hash": "41088a31067b"
            }
          }
        ],
        "defense": "The test takes no more than a moment, so it is also the check to run by hand before a commit.",
        "steps": [],
        "tests": [],
        "risks": [
          "A later change to the script is checked only when someone runs the test"
        ],
        "source": "plan.md, Non-goals and Test plan",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No workflow was added; the test was run by hand.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Three new files at the repository root, each with mode 100644 and LF endings: `greet.sh`, its component test `greet.test.sh` and `CHANGELOG.md`. The changelog has the text the plan gives. The two scripts have the commands the plan gives, with four more line comments.",
              "hash": "c3008e2fcdb6"
            }
          }
        ],
        "changes": [],
        "link": "final-implementation.md#what-was-built"
      }
    },
    {
      "id": "line-endings",
      "group": "Left for later",
      "name": "The scripts' line endings",
      "system": "greeting-script",
      "where": "`greet.sh` · `greet.test.sh`",
      "gap": {
        "kind": "risk",
        "summary": "Nothing in the repository fixes the line endings of a script. In a checkout that converts them to CRLF, `greet.sh` can print a stray carriage return before the `!`.",
        "evidence": [
          "the tree at 3cbf823 holds no `.gitattributes`"
        ],
        "source": "../architecture.md#non-goals"
      },
      "options": [
        {
          "id": "endings-as-they-are",
          "name": "The line endings left as they are",
          "summary": "No line-ending rule is added.",
          "verdict": "accepted",
          "why": "The design of #6 keeps this out of both of its sub-issues and leaves no follow-up for it.",
          "source": "architecture.md of #6, Non-goals",
          "link": "../architecture.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Nothing is added to fix the scripts' line endings: both are committed with LF endings.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "`README.md` is not changed. The sentence that says what `greet.sh` does is the whole of #8. · Nothing runs the test by itself. The repository has no workflow, so `greet.test.sh` is run by hand. · Nothing fixes the scripts' line endings. Both are committed with LF endings. What happens where a checkout converts them is under Risks and edge cases. · Neither script is made executable. Both are run through `sh`, so they keep mode 100644. · Nothing is published or versioned. No build tool, dependency, published artifact, version or tag is added.",
              "hash": "41088a31067b"
            }
          }
        ],
        "defense": "The scripts are right as committed. Only a checkout that converts line endings changes them, and the plan records what happens there.",
        "steps": [],
        "tests": [],
        "risks": [
          "In a checkout that converts to CRLF, `greet.sh` prints a stray carriage return before the `!`, and the shell complains of its blank line",
          "In the same checkout, `greet.test.sh` stops on a shell error, with exit status 2 and not 1"
        ],
        "source": "plan.md, Risks and edge cases",
        "link": "plan.md#risks-and-edge-cases"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No line-ending rule was added; both scripts were committed with LF endings.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Three new files at the repository root, each with mode 100644 and LF endings: `greet.sh`, its component test `greet.test.sh` and `CHANGELOG.md`. The changelog has the text the plan gives. The two scripts have the commands the plan gives, with four more line comments.",
              "hash": "c3008e2fcdb6"
            }
          }
        ],
        "changes": [],
        "link": "final-implementation.md#what-was-built"
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "The repository publishes nothing and carries no version, so this landing moved no version and made no release. It added `greet.sh`, `greet.test.sh` and `CHANGELOG.md` at the repository root and left `README.md` and `write-check.md` as they were. #8 can start now that it has landed. The boards that showed the script as planned show it as built, and the state board says what it does with an empty name and with a second argument.",
    "none": "Nothing in the repository runs the script but its own test, so no caller is affected; there is no earlier script or test to move onto `greet.sh`, and nothing is published for another repository to use.",
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "the repository publishes nothing and carries no version"
    },
    "downstream": [],
    "adaptation": [],
    "api": [],
    "conversion": [],
    "changes": [],
    "source": "consequences.md",
    "link": "consequences.md#what-the-landing-changes",
    "dump": {
      "computed": {
        "base": "3cbf823",
        "merge": "b40f439",
        "from": "git"
      },
      "dumps": []
    }
  },
  "tests": {
    "base": "main",
    "updated": "2026-12-26T00:22:58Z",
    "added": [
      {
        "class": "greet.test.sh",
        "module": "cloud-write-test",
        "testSet": "component",
        "path": "greet.test.sh",
        "tests": 5,
        "rows": [
          "greet-script",
          "greet-test"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T00:22:58Z",
          "note": null
        }
      }
    ],
    "amended": [],
    "relevant": []
  },
  "roadmap": {
    "issue": 6,
    "title": "Cloud chain trial: a greeting script",
    "asOf": "2026-12-25",
    "items": [
      {
        "issue": 7,
        "title": "Add greet.sh with its test",
        "state": "OPEN"
      },
      {
        "issue": 8,
        "title": "Say in the README what greet.sh does",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [],
  "documents": [
    {
      "label": "Issue #7",
      "path": "https://github.com/SpartanLaboratories/cloud-write-test/issues/7",
      "note": "what the script and its test do"
    },
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the requirements, the text of the three files, the test plan and the risks"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the landing changes, and what #8 gets from it; no follow-up is left"
    },
    {
      "label": "As built",
      "path": "final-implementation.md",
      "note": "what was built and how it was checked; the scripts carry four line comments the plan did not give"
    },
    {
      "label": "Architecture of #6",
      "path": "../architecture.md",
      "note": "this issue's part of the design, what it gives #8, and what stays as it is"
    },
    {
      "label": "Consequences of #6",
      "path": "../consequences.md",
      "note": "what each landing changes; nothing is published"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The Consequences said that nothing in the repository runs a script. The script's own test runs it, as the reconciled consequences say.",
        "when": "2026-12-26T00:33:33Z"
      }
    ]
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "greeting-script": "../../../dashboards/greeting-script/index.html"
    }
  }
}
);
