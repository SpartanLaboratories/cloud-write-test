/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/cloud-write-test",
  "generated": "2026-12-26T00:54:25Z",
  "asOf": "2026-12-26",
  "tree": {
    "ref": "main",
    "sha": "8a30a29"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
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
  "groups": [
    {
      "key": "6",
      "issue": 6,
      "title": "Cloud chain trial: a greeting script",
      "board": "6-cloud-chain-trial-a-greeting-script/dashboard.html"
    }
  ],
  "rows": [
    {
      "issue": 6,
      "title": "Cloud chain trial: a greeting script",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "6-cloud-chain-trial-a-greeting-script/dashboard.html",
      "folder": "6-cloud-chain-trial-a-greeting-script/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "1 of 2 units landed; #8 complete, awaiting its landing.",
      "since": "2026-12-25T23:57:56Z",
      "updated": "2026-12-26T00:52:53Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 1,
        "total": 2
      },
      "active": false,
      "chain": {
        "total": 2,
        "landed": 1,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 8,
            "slug": "readme-sentence",
            "step": null
          }
        ],
        "next": null,
        "units": [
          {
            "n": 1,
            "issue": 7,
            "name": "Add greet.sh with its test",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 8,
            "name": "Say in the README what greet.sh does",
            "state": "current"
          }
        ]
      },
      "systemName": "greeting-script",
      "run": null,
      "group": "6",
      "order": 0
    },
    {
      "issue": 7,
      "title": "Add greet.sh with its test",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "parent": 6,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 8,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test/dashboard.html",
      "folder": "6-cloud-chain-trial-a-greeting-script/7-add-greet-sh-with-its-test/",
      "branch": null,
      "system": "greeting-script",
      "step": "landed",
      "detail": "Landed in PR #10.",
      "since": "2026-12-26T00:43:08Z",
      "updated": "2026-12-26T00:43:08Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 10,
        "merge": "b40f439cab04fdbb9e3ac25a73fe3374b5deb06c",
        "version": null,
        "date": "2026-12-26"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Greeting script",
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
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-26T00:22:58Z",
            "to": "2026-12-26T00:39:08Z",
            "ms": 970000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-26T00:39:08Z",
            "to": "2026-12-26T00:39:27Z",
            "ms": 19000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-26T00:39:27Z",
            "to": "2026-12-26T00:39:56Z",
            "ms": 29000
          }
        ],
        "activeMs": 2395000,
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
        "merged": "2026-12-26T00:39:56Z"
      },
      "group": "6",
      "order": 1
    },
    {
      "issue": 8,
      "title": "Say in the README what greet.sh does",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": 6,
      "waitsOn": [
        {
          "issue": 7,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T00:39:57Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "greeting-script",
      "step": "implementation",
      "detail": "1 of 2 units landed; #8 complete, awaiting its landing.",
      "qa": [],
      "qaMax": null,
      "status": "complete",
      "landed": null,
      "reconciliation": null,
      "active": true,
      "systemName": "Greeting script",
      "run": null,
      "group": "6",
      "order": 2
    }
  ],
  "roadmap": [
    {
      "issue": 6,
      "title": "Cloud chain trial: a greeting script",
      "state": "OPEN",
      "board": "6-cloud-chain-trial-a-greeting-script/dashboard.html",
      "items": [
        {
          "issue": 7,
          "title": "Add greet.sh with its test",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 8,
          "title": "Say in the README what greet.sh does",
          "state": "OPEN"
        }
      ]
    }
  ],
  "unscheduled": []
}
);
