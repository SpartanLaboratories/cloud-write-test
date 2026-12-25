/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/cloud-write-test",
  "generated": "2026-12-25T23:42:17Z",
  "asOf": "2026-12-25",
  "tree": {
    "ref": "main",
    "sha": "5205b68"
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
      "status": "planned",
      "board": null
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
      "branch": "docs/issue-6-cloud-chain-trial-a-greeting-script",
      "system": null,
      "step": "document",
      "detail": "Document: 2 of 3 stages done; Document commit current.",
      "since": "2026-12-25T23:36:49Z",
      "updated": "2026-12-25T23:42:13Z",
      "qa": [],
      "qaMax": 3,
      "status": "planning",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": 0,
        "total": 2
      },
      "active": false,
      "chain": {
        "total": 2,
        "landed": 0,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": true,
        "done": false,
        "current": [],
        "next": {
          "issue": 7,
          "slug": "greet-script",
          "blockedBy": []
        },
        "units": [
          {
            "n": 1,
            "issue": 7,
            "name": "Add greet.sh with its test",
            "state": "todo"
          },
          {
            "n": 2,
            "issue": 8,
            "name": "Say in the README what greet.sh does",
            "state": "todo"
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
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": 6,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 8,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "greeting-script",
      "step": null,
      "detail": "Open as #7; its run has not started. It starts first.",
      "qa": [],
      "qaMax": null,
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [],
      "systemName": "Greeting script",
      "run": null,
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
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "greeting-script",
      "step": null,
      "detail": "Open as #8; its run has not started. It starts once #7 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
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
          "state": "OPEN"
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
