/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/cloud-write-test",
  "issue": 6,
  "slug": "6-cloud-chain-trial-a-greeting-script",
  "folder": "docs/plans/6-cloud-chain-trial-a-greeting-script",
  "kind": "tracking",
  "title": "Cloud chain trial a greeting script",
  "issueTitle": "Cloud chain trial: a greeting script",
  "function": "Adds a greeting script, `greet.sh`, that prints a greeting for a name, with its test beside it (#7), and then one sentence in `README.md` that says what the script does (#8). It is a trial: the smallest work that takes a tracking issue and its sub-issues through every step in the cloud. The two sub-issues are all of the plan; beyond what they ask for, the work adds only the repository's first `CHANGELOG.md`. The issue is done when both have landed.",
  "status": "building",
  "sized": "2026-12-25T22:50:29Z",
  "parent": null,
  "fixOf": null,
  "branch": "docs/issue-6-cloud-chain-trial-a-greeting-script",
  "baseline": {
    "ref": "main",
    "sha": "91ee0546502c050e597c055f761fe1e5097b2027",
    "date": "2026-12-24"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "greeting-script",
      "name": "Greeting script",
      "slot": 1,
      "top": "greeting-script",
      "status": "built",
      "board": "docs/dashboards/greeting-script/index.html"
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-25T23:57:56Z",
    "updated": "2026-12-26T00:22:58Z",
    "detail": "0 of 2 units landed; #7 complete, awaiting its landing; #8 up next.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "architecture",
      "document",
      "landing",
      "merge",
      "sub-issues",
      "implementation",
      "landed"
    ],
    "current": [
      "greet-script.built"
    ],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "Should #7 leave README.md to #8, or also change it in its own landing?",
        "options": [
          "#8 alone changes README.md, so main holds the script without a README mention until #8 lands",
          "#7 changes README.md too, with a line of its own on running the script and its test, and #8's text is amended"
        ],
        "answer": "Only #8 changes README.md; #7 leaves it as it is.",
        "asked": "2026-12-25T23:02:40Z",
        "answered": "2026-12-25T23:06:15Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "sub-issues-filed",
      "at": "2026-12-25T23:51:24Z",
      "note": "final: filing done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T22:50:29Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-25T22:50:29Z",
          "ended": "2026-12-25T23:02:40Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-25T22:50:29Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "Should #7 leave README.md to #8, or also change it in its own landing?",
              "options": [
                "#8 alone changes README.md, so main holds the script without a README mention until #8 lands",
                "#7 changes README.md too, with a line of its own on running the script and its test, and #8's text is amended"
              ],
              "answer": "Only #8 changes README.md; #7 leaves it as it is.",
              "asked": "2026-12-25T23:02:40Z",
              "answered": "2026-12-25T23:06:15Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-25T23:06:15Z",
          "ended": "2026-12-25T23:06:16Z",
          "endedBy": "researched",
          "to": "architecture",
          "event": {
            "name": "resumed",
            "at": "2026-12-25T23:06:15Z"
          },
          "detail": "Only #8 changes README.md; #7 leaves it as it is.",
          "interview": [
            {
              "text": "Should #7 leave README.md to #8, or also change it in its own landing?",
              "options": [
                "#8 alone changes README.md, so main holds the script without a README mention until #8 lands",
                "#7 changes README.md too, with a line of its own on running the script and its test, and #8's text is amended"
              ],
              "answer": "Only #8 changes README.md; #7 leaves it as it is.",
              "asked": "2026-12-25T23:02:40Z",
              "answered": "2026-12-25T23:06:15Z"
            }
          ]
        }
      ],
      "architecture": [
        {
          "since": "2026-12-25T23:06:16Z",
          "ended": "2026-12-25T23:30:47Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-25T23:29:48Z"
          },
          "detail": "The design is accepted with its two units, their order and their route; a contradiction about the CHANGELOG was corrected in it, and the question about README.md stays open.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-25T23:06:16Z",
                "finished": "2026-12-25T23:27:18Z",
                "report": "The draft splits the work into two units, the script with its test and then the README sentence, each landing on main by itself, and leaves one question about README.md open."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-25T23:27:18Z",
                "finished": "2026-12-25T23:29:48Z",
                "report": "The design is accepted with its two units, their order and their route; a contradiction about the CHANGELOG was corrected in it, and the question about README.md stays open.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-25T23:29:48Z"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Is the design approved: #7 first, then #8, both kept as filed, each landing on main by itself?",
              "answer": "Approved as proposed.",
              "asked": "2026-12-25T23:30:47Z",
              "answered": "2026-12-25T23:34:32Z"
            }
          ]
        },
        {
          "since": "2026-12-25T23:34:32Z",
          "ended": "2026-12-25T23:36:49Z",
          "endedBy": "plan-accepted",
          "to": "document",
          "event": {
            "name": "architecture-signed-off",
            "at": "2026-12-25T23:34:33Z"
          },
          "detail": "The design is approved as proposed: #7 adds the script and its test, then #8 adds the README sentence, each landing on main by itself.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-25T23:06:16Z",
                "finished": "2026-12-25T23:27:18Z",
                "report": "The draft splits the work into two units, the script with its test and then the README sentence, each landing on main by itself, and leaves one question about README.md open."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-25T23:27:18Z",
                "finished": "2026-12-25T23:29:48Z",
                "report": "The design is accepted with its two units, their order and their route; a contradiction about the CHANGELOG was corrected in it, and the question about README.md stays open.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-25T23:29:48Z",
                "finished": "2026-12-25T23:34:33Z",
                "report": "The design is approved as proposed: #7 adds the script and its test, then #8 adds the README sentence, each landing on main by itself."
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-25T23:34:33Z",
                "finished": "2026-12-25T23:36:49Z",
                "report": "The consequences are written: nothing is published, README.md is the one existing file that changes, and no follow-up is left."
              }
            ]
          }
        }
      ],
      "document": [
        {
          "since": "2026-12-25T23:36:49Z",
          "ended": "2026-12-25T23:47:18Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-25T23:44:39Z",
            "note": "3 of 3 stages done"
          },
          "detail": "Document: 3 of 3 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-25T23:37:56Z",
                "finished": "2026-12-25T23:38:54Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-25T23:39:30Z",
                "finished": "2026-12-25T23:42:13Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-25T23:42:13Z",
                "finished": "2026-12-25T23:44:39Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-25T23:47:18Z",
          "ended": "2026-12-25T23:47:40Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-25T23:47:18Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-25T23:47:40Z",
          "ended": "2026-12-25T23:51:19Z",
          "endedBy": "sub-issues-filed",
          "to": "sub-issues",
          "event": {
            "name": "landed",
            "at": "2026-12-25T23:49:26Z"
          },
          "detail": "The plan landed in PR #9; its units are filed next."
        }
      ],
      "sub-issues": [
        {
          "since": "2026-12-25T23:51:19Z",
          "ended": "2026-12-25T23:57:56Z",
          "endedBy": "sized",
          "to": "implementation",
          "event": {
            "name": "sub-issues-filed",
            "at": "2026-12-25T23:51:24Z",
            "note": "final: filing done"
          },
          "detail": "0 of 2 units filed as sub-issues, 2 kept; each unit's board appears when its run starts.",
          "units": {
            "done": 2,
            "total": 2
          }
        }
      ]
    },
    "next": "readme-sentence",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": {
      "pr": 9,
      "merge": "3cbf823ef6bd1e7ee85102cbf07104bbd2405a07"
    },
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-25T23:02:40Z",
        "ended": "2026-12-25T23:06:15Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-25T23:30:47Z",
        "ended": "2026-12-25T23:34:32Z",
        "by": "halted"
      }
    ],
    "architecture": null,
    "asked": [
      {
        "step": "architecture",
        "text": "Is the design approved: #7 first, then #8, both kept as filed, each landing on main by itself?",
        "answer": "Approved as proposed.",
        "asked": "2026-12-25T23:30:47Z",
        "answered": "2026-12-25T23:34:32Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-25T23:37:56Z",
          "finished": "2026-12-25T23:38:54Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-25T23:39:30Z",
          "finished": "2026-12-25T23:42:13Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-25T23:42:13Z",
          "finished": "2026-12-25T23:44:39Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written from the sub-issues",
      "date": "2026-12-25",
      "ref": "https://github.com/SpartanLaboratories/cloud-write-test/issues/6",
      "note": "one gap for each of #7 and #8, read against main at 91ee054; there was nothing to research"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-25",
      "ref": "architecture.md",
      "note": "where the test stands, which sub-issue changes the README, and whether the two share a branch"
    },
    {
      "column": "verdict",
      "label": "Architecture final",
      "date": "2026-12-25",
      "ref": "architecture.md",
      "note": "two units, #7 and then #8, each landing on main on its own"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (which sub-issue changes the README when the script lands)"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Nothing to research; the architecture next"
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Architecture stage: check/accept · write: done — The draft splits the work into two units, the script with its test and then the README sentence, each landing on main by itself, and leaves one question about README.md open."
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Architecture stage: report · check/accept: accepted — The design is accepted with its two units, their order and their route; a contradiction about the CHANGELOG was corrected in it, and the question about README.md stays open."
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (the sign-off of the design and its two sub-issues)"
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Resumed at the architecture"
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Architecture signed off"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Architecture final, with its units",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Planning branch `docs/issue-6-cloud-chain-trial-a-greeting-script` confirmed"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: 1 of 3 stages done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "The plan landed in PR #9, merge 3cbf823",
      "ref": "PR #9"
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "0 of 2 units filed as sub-issues, 1 kept, 1 open and still to keep or amend"
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "0 of 2 units filed as sub-issues, 2 kept"
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "0 of 2 units filed as sub-issues, 2 kept; filing done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "#7 started"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "#7 complete: the review approved"
    }
  ],
  "rows": [
    {
      "id": "greet-script",
      "group": "Code",
      "name": "Add greet.sh with its test",
      "system": "greeting-script",
      "where": "`greet.sh` · `greet.test.sh`",
      "unit": {
        "n": 1,
        "slug": "greet-script",
        "issue": 7,
        "blockedBy": [],
        "versions": "none",
        "branch": null,
        "folder": "7-add-greet-sh-with-its-test/",
        "board": "7-add-greet-sh-with-its-test/dashboard.html",
        "prior": "open",
        "dates": {
          "created": "2026-12-25",
          "landed": null
        },
        "entry": "kept",
        "live": {
          "step": "document",
          "since": "2026-12-26T00:22:58Z",
          "updated": "2026-12-26T00:36:33Z",
          "detail": "Document: 6 of 6 stages done; every stage done.",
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
          "waitingOn": null,
          "resume": null,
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
          "status": "building",
          "branch": "feat/issue-7-add-greet-sh-with-its-test",
          "event": {
            "name": "document",
            "at": "2026-12-26T00:36:33Z",
            "note": "6 of 6 stages done"
          },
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
            ]
          },
          "recon": {
            "research": {
              "reconstructed": true,
              "ended": "2026-12-26",
              "trail": [
                {
                  "date": "2026-12-26",
                  "label": "Nothing to research; the plan next"
                }
              ],
              "milestones": [
                {
                  "date": "2026-12-25",
                  "label": "Gaps written from the design of #6",
                  "ref": "../architecture.md#7-add-greetsh-with-its-test",
                  "note": "read against main at 3cbf823; the design of #6 needed no research"
                }
              ]
            },
            "remediation": {
              "reconstructed": true,
              "ended": null,
              "trail": [],
              "milestones": []
            }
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
          "relevant": [],
          "rowNames": {
            "greet-script": "The greeting script",
            "greet-test": "The script's test"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-25T23:57:56Z",
              "to": "2026-12-26T00:04:27Z",
              "ms": 391000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-26T00:06:32Z",
              "to": "2026-12-26T00:07:08Z",
              "ms": 36000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-26T00:07:08Z",
              "to": "2026-12-26T00:07:08Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-26T00:07:08Z",
              "to": "2026-12-26T00:19:55Z",
              "ms": 767000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-26T00:19:55Z",
              "to": "2026-12-26T00:20:49Z",
              "ms": 54000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-26T00:20:49Z",
              "to": "2026-12-26T00:21:41Z",
              "ms": 52000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 50,
              "from": "2026-12-26T00:21:41Z",
              "to": "2026-12-26T00:22:58Z",
              "ms": 77000
            }
          ],
          "activeMs": 1377000,
          "untimed": 1,
          "rows": 6,
          "asBuilt": {
            "amended": 2,
            "as-planned": 4
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "at": "2026-12-26T00:22:58Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "route": null
            }
          ],
          "sized": "2026-12-25T23:57:56Z",
          "merged": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The repository holds no script and no test. Nothing in it prints a greeting for a name, or a default greeting when no name is given.",
        "evidence": [
          "the tree at 91ee054 holds `README.md` and `write-check.md` only: no `greet.sh`, no `greet.test.sh`"
        ],
        "source": "#7"
      },
      "options": [
        {
          "id": "script-and-test-at-root",
          "name": "The script and its test side by side at the repository root",
          "summary": "`greet.sh` prints `Hello, Ada!` for `sh greet.sh Ada` and `Hello, world!` with no name; `greet.test.sh` beside it checks both and exits 1 when either is wrong. `README.md` is left to #8.",
          "verdict": "accepted",
          "why": "`sh greet.sh Ada` names the script with no folder, and the repository has no source folder to put it in.",
          "source": "architecture.md, #7",
          "link": "architecture.md#7-add-greetsh-with-its-test"
        },
        {
          "id": "test-folder",
          "name": "The test in a folder of its own",
          "verdict": "declined",
          "why": "There is no test source root to put one under, no build tool to run it from, and only this one test.",
          "source": "architecture.md, #7",
          "link": "architecture.md#7-add-greetsh-with-its-test"
        },
        {
          "id": "readme-line-here",
          "name": "A README line in the same landing as the script",
          "verdict": "declined",
          "why": "A new command ordinarily brings its README line in the same change, but here that line is the whole of #8, which would otherwise have nothing to land.",
          "source": "architecture.md, #7",
          "link": "architecture.md#7-add-greetsh-with-its-test"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`greet.sh` and `greet.test.sh` are added at the repository root, the test beside the script.",
            "ref": "architecture.md#7-add-greetsh-with-its-test",
            "excerpt": {
              "ref": "architecture.md#7-add-greetsh-with-its-test",
              "heading": "#7: Add greet.sh with its test",
              "paragraph": "Adds `greet.sh` and `greet.test.sh` at the repository root. `sh greet.sh Ada` names the script with no folder, and the repository has no source folder. The test stands beside the script, not in a test folder of its own: there is no test source root to put one under, no build tool to run it from, and only this one test. · Creates `CHANGELOG.md`, the repository's first, in the Keep a Changelog layout, with its entry under `## [Unreleased]`, there being no version to file it under. · Changes nothing in `README.md`. A new command ordinarily brings its README line in the same change; here that …",
              "hash": "c6dbbf882d81"
            }
          },
          {
            "text": "`CHANGELOG.md` is created, the repository's first, with its entry under `## [Unreleased]`, as there is no version to file it under.",
            "ref": "architecture.md#7-add-greetsh-with-its-test",
            "excerpt": {
              "ref": "architecture.md#7-add-greetsh-with-its-test",
              "heading": "#7: Add greet.sh with its test",
              "paragraph": "Adds `greet.sh` and `greet.test.sh` at the repository root. `sh greet.sh Ada` names the script with no folder, and the repository has no source folder. The test stands beside the script, not in a test folder of its own: there is no test source root to put one under, no build tool to run it from, and only this one test. · Creates `CHANGELOG.md`, the repository's first, in the Keep a Changelog layout, with its entry under `## [Unreleased]`, there being no version to file it under. · Changes nothing in `README.md`. A new command ordinarily brings its README line in the same change; here that …",
              "hash": "c6dbbf882d81"
            }
          },
          {
            "text": "`README.md` is not changed: its line about the script is the whole of #8.",
            "ref": "architecture.md#7-add-greetsh-with-its-test",
            "excerpt": {
              "ref": "architecture.md#7-add-greetsh-with-its-test",
              "heading": "#7: Add greet.sh with its test",
              "paragraph": "Adds `greet.sh` and `greet.test.sh` at the repository root. `sh greet.sh Ada` names the script with no folder, and the repository has no source folder. The test stands beside the script, not in a test folder of its own: there is no test source root to put one under, no build tool to run it from, and only this one test. · Creates `CHANGELOG.md`, the repository's first, in the Keep a Changelog layout, with its entry under `## [Unreleased]`, there being no version to file it under. · Changes nothing in `README.md`. A new command ordinarily brings its README line in the same change; here that …",
              "hash": "c6dbbf882d81"
            }
          },
          {
            "text": "#8 is given the script's name, its place and its behaviour: given a name, it prints a greeting for it.",
            "ref": "architecture.md#7-add-greetsh-with-its-test",
            "excerpt": {
              "ref": "architecture.md#7-add-greetsh-with-its-test",
              "heading": "#7: Add greet.sh with its test",
              "paragraph": "Adds `greet.sh` and `greet.test.sh` at the repository root. `sh greet.sh Ada` names the script with no folder, and the repository has no source folder. The test stands beside the script, not in a test folder of its own: there is no test source root to put one under, no build tool to run it from, and only this one test. · Creates `CHANGELOG.md`, the repository's first, in the Keep a Changelog layout, with its entry under `## [Unreleased]`, there being no version to file it under. · Changes nothing in `README.md`. A new command ordinarily brings its README line in the same change; here that …",
              "hash": "c6dbbf882d81"
            }
          },
          {
            "text": "How the script reads its argument, what it does with an empty name or a second argument, and how the test is written are left to the unit's own plan.",
            "ref": "architecture.md#7-add-greetsh-with-its-test",
            "excerpt": {
              "ref": "architecture.md#7-add-greetsh-with-its-test",
              "heading": "#7: Add greet.sh with its test",
              "paragraph": "Adds `greet.sh` and `greet.test.sh` at the repository root. `sh greet.sh Ada` names the script with no folder, and the repository has no source folder. The test stands beside the script, not in a test folder of its own: there is no test source root to put one under, no build tool to run it from, and only this one test. · Creates `CHANGELOG.md`, the repository's first, in the Keep a Changelog layout, with its entry under `## [Unreleased]`, there being no version to file it under. · Changes nothing in `README.md`. A new command ordinarily brings its README line in the same change; here that …",
              "hash": "c6dbbf882d81"
            }
          }
        ],
        "defense": "The script depends on nothing, and both the test and the README sentence depend on it, so it lands first. The landing only adds files, and nothing in the repository is replaced.",
        "tests": [
          "`greet.test.sh`, run by hand: the greeting for a name and the greeting with none, exit 1 when either is wrong"
        ],
        "risks": [
          "Nothing runs the test by itself: the repository has no workflow",
          "In a checkout that converts the scripts to CRLF, `greet.sh` can print a stray carriage return before the `!`",
          "Until #8 lands, `main` holds a script the README does not mention: an incomplete description, and no break"
        ],
        "source": "architecture.md, #7",
        "link": "architecture.md#7-add-greetsh-with-its-test"
      },
      "asBuilt": {
        "state": "complete",
        "summary": "#7's run: the review approved; it is not merged yet."
      }
    },
    {
      "id": "readme-sentence",
      "group": "Documents",
      "name": "Say in the README what greet.sh does",
      "system": "greeting-script",
      "where": "`README.md`",
      "unit": {
        "n": 2,
        "slug": "readme-sentence",
        "issue": 8,
        "blockedBy": [
          7
        ],
        "versions": "none",
        "branch": null,
        "folder": null,
        "board": null,
        "prior": "open",
        "dates": {
          "created": "2026-12-25",
          "landed": null
        },
        "entry": "kept"
      },
      "gap": {
        "kind": "missing",
        "summary": "`README.md` says only that the repository is throwaway. A reader learns nothing from it about a greeting script.",
        "evidence": [
          "`README.md:1-2` — the title and one line, \"Throwaway: tests GitHub writes. Safe to delete.\""
        ],
        "source": "#8"
      },
      "options": [
        {
          "id": "sentence-after-script",
          "name": "One sentence in the README, landing on its own after the script",
          "summary": "`README.md` gains one sentence saying that the greeting script `greet.sh` prints a greeting for a name. It lands on `main` by itself once #7 is there.",
          "verdict": "accepted",
          "why": "The sentence names a file that has to exist first, and it then describes the script as it stands on `main`.",
          "source": "architecture.md, #8",
          "link": "architecture.md#8-say-in-the-readme-what-greetsh-does"
        },
        {
          "id": "shared-branch",
          "name": "A shared branch for both units, with a final review of the combined change",
          "verdict": "declined",
          "why": "A shared branch is for a plan in which one landing would leave `main` with an incompatible change to a published interface while later units are still to land. The repository publishes nothing, and the two units only add files and a sentence.",
          "source": "architecture.md, Order and route",
          "link": "architecture.md#order-and-route"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`README.md` gains one sentence saying that the greeting script `greet.sh` prints a greeting for a name; its wording and its position in the file are the unit's own.",
            "ref": "architecture.md#8-say-in-the-readme-what-greetsh-does",
            "excerpt": {
              "ref": "architecture.md#8-say-in-the-readme-what-greetsh-does",
              "heading": "#8: Say in the README what greet.sh does",
              "paragraph": "Adds one sentence to `README.md` saying that the greeting script `greet.sh` prints a greeting for a name. Its wording and its position in the file are #8's own. · Changes nothing else: not the script, not its test, and not `CHANGELOG.md`, where a documentation-only change adds no entry. · Relies on #7 for the script's name, place and behaviour, and for a `README.md` in which #7 has written nothing. It describes the script as it stands on `main` once #7 has landed.",
              "hash": "5965050f47c1"
            }
          },
          {
            "text": "Nothing else changes: not the script, not its test, and not `CHANGELOG.md`, where a documentation-only change adds no entry.",
            "ref": "architecture.md#8-say-in-the-readme-what-greetsh-does",
            "excerpt": {
              "ref": "architecture.md#8-say-in-the-readme-what-greetsh-does",
              "heading": "#8: Say in the README what greet.sh does",
              "paragraph": "Adds one sentence to `README.md` saying that the greeting script `greet.sh` prints a greeting for a name. Its wording and its position in the file are #8's own. · Changes nothing else: not the script, not its test, and not `CHANGELOG.md`, where a documentation-only change adds no entry. · Relies on #7 for the script's name, place and behaviour, and for a `README.md` in which #7 has written nothing. It describes the script as it stands on `main` once #7 has landed.",
              "hash": "5965050f47c1"
            }
          },
          {
            "text": "The sentence is written once #7 has landed, from the script as it then stands on `main`.",
            "ref": "architecture.md#8-say-in-the-readme-what-greetsh-does",
            "excerpt": {
              "ref": "architecture.md#8-say-in-the-readme-what-greetsh-does",
              "heading": "#8: Say in the README what greet.sh does",
              "paragraph": "Adds one sentence to `README.md` saying that the greeting script `greet.sh` prints a greeting for a name. Its wording and its position in the file are #8's own. · Changes nothing else: not the script, not its test, and not `CHANGELOG.md`, where a documentation-only change adds no entry. · Relies on #7 for the script's name, place and behaviour, and for a `README.md` in which #7 has written nothing. It describes the script as it stands on `main` once #7 has landed.",
              "hash": "5965050f47c1"
            }
          }
        ],
        "defense": "Documentation only, and blocked by #7. Its landing ends the time in which `main` holds a script the README does not mention, and completes #6.",
        "risks": [
          "#8 opens by saying that `README.md` says only that the repository is throwaway. That is no longer exact once this plan has landed with the two lines that point at the boards; the sentence to add stays the same"
        ],
        "source": "architecture.md, #8",
        "link": "architecture.md#8-say-in-the-readme-what-greetsh-does"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Kept as #8; its run has not started. It starts once #7 has landed."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "The repository publishes nothing and carries no version, so no landing here moves a version or makes a release. #7 adds `greet.sh`, `greet.test.sh` and `CHANGELOG.md`; #8 adds one sentence to `README.md`, the one file at the baseline that changes. This plan's own landing adds its documents, the repository's first boards and the two lines in `README.md` that point at them.",
    "none": "Neither file at the baseline runs a script, so no caller is affected, and nothing is published for another repository to use.",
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
    "units": [
      {
        "unit": "greet-script",
        "basis": "plan",
        "summary": "Adds `greet.sh`, `greet.test.sh` and the repository's first `CHANGELOG.md`; `README.md` and `write-check.md` stay as they are. Nothing in the repository runs a script, so no caller is affected, and nothing is published. The landing unblocks #8 and leaves no follow-up.",
        "release": {
          "bump": "none",
          "version": null,
          "nothingPublished": true,
          "note": "the repository publishes nothing and carries no version"
        },
        "changes": [],
        "source": "7-add-greet-sh-with-its-test/consequences.md",
        "link": "7-add-greet-sh-with-its-test/consequences.md#what-the-landing-changes"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#what-each-landing-changes"
  },
  "tests": null,
  "roadmap": null,
  "followUps": [],
  "documents": [
    {
      "label": "Issue #6",
      "path": "https://github.com/SpartanLaboratories/cloud-write-test/issues/6",
      "note": "the tracking issue and its two sub-issues, #7 and #8"
    },
    {
      "label": "Architecture",
      "path": "architecture.md",
      "note": "requirements, current state, non-goals, the two units, their order and route"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what each landing changes; nothing is published and no follow-up is left"
    }
  ],
  "notes": {},
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "greeting-script": "../../dashboards/greeting-script/index.html"
    }
  }
}
);
