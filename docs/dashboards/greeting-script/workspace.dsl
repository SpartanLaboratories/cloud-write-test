// Greeting script — C4 model as code (Structurizr DSL). Source of truth for the structure on the board beside it.
// As-is at cloud-write-test feat/issue-7-add-greet-sh-with-its-test 92209a7 (2026-12-26). Code is authoritative on any conflict.
workspace "cloud-write-test" "A throwaway repository for testing writes to GitHub." {

    !identifiers hierarchical

    model {
        user = person "Someone at a shell" "Works in a checkout of the repository and runs its scripts by hand."
        repo = softwareSystem "cloud-write-test" "A throwaway repository for testing writes to GitHub. It holds one shell script with its test, and documents." {
            greeting = container "Greeting script" "Prints a greeting for a name, or a default greeting with none, with a test beside it." "POSIX shell script" {
                script = component "greet.sh" "Prints one greeting on standard output: for its first argument, or for the world when that is missing or empty." "shell script · one printf" "Public"
                test = component "greet.test.sh" "Runs greet.sh five times, compares what it prints with the greeting it should print, and exits 1 when any is wrong." "shell script · component test" "Internal"
            }
        }
        user -> repo.greeting "Runs by hand"
        user -> repo.greeting.script "Runs with a name, or with none"
        user -> repo.greeting.test "Runs to check the script"
        repo.greeting.test -> repo.greeting.script "Runs, and compares what it prints"
    }

    views {
        systemContext repo "Context" "cloud-write-test and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems in the repository: one." {
            include *
            autoLayout lr
        }
        component repo.greeting "Components" "The greeting script and its test." {
            include *
            autoLayout lr
        }
        dynamic repo.greeting "Check" "One run of the test." {
            user -> repo.greeting.test "sh greet.test.sh"
            repo.greeting.test -> repo.greeting.script "sh greet.sh Ada"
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
