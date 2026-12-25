// cloud-write-test — C4 model as code (Structurizr DSL): the systems and how they interact. Source of truth for the board beside it.
// As-is at cloud-write-test docs/issue-6-cloud-chain-trial-a-greeting-script 5205b68 (2026-12-25). Code is authoritative on any conflict.
workspace "cloud-write-test" "A throwaway repository for testing writes to GitHub." {

    !identifiers hierarchical

    model {
        user = person "Someone at a shell" "Works in a checkout of the repository and runs its scripts by hand."
        repo = softwareSystem "cloud-write-test" "A throwaway repository for testing writes to GitHub. It holds documents only so far." {
            // planned by the plan in the board's Context and not built yet: drawn dashed, never as built
            greeting = container "Greeting script" "Will print a greeting for a name, or a default greeting with none: greet.sh, with its test greet.test.sh beside it." "POSIX shell script" "Planned"
        }
        user -> repo.greeting "Would run by hand (planned)"
    }

    views {
        systemContext repo "Context" "cloud-write-test and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems in the repository: one, planned." {
            include *
            autoLayout lr
        }
        dynamic repo "Greeting" "How the script and its test would be run, as planned." {
            user -> repo.greeting "sh greet.sh Ada"
            user -> repo.greeting "sh greet.test.sh"
            autoLayout lr
        }
        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 }
            element "Standalone"      { background #eeeeee color #000000 border dotted }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
