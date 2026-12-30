<!-- https://deploycenter.app/blog/why-the-cli-stays-on-bash-3-2/ · 2026-12-30 · made by scripts/build-docs.py -->

# Why the CLI stays on Bash 3.2

`deploys`, the command line behind Deploy Center, is a Bash script that sticks to Bash 3.2, because that is the Bash macOS ships. It runs on a fresh Mac without installing a language runtime, and you can read what it does before you give it a key. The price is living without associative arrays and a few other comforts.

## The reason is the Mac you already have

macOS includes Bash 3.2 as `/bin/bash`. A newer Bash comes only through Homebrew or similar. A script that needs one works on the author's machine and fails on the next one with a message about `declare: -A: invalid option`.

The Mac app is a window over the same script. It cannot ask you to install a shell first. So the rule is: what ships has to run on the Bash that is there.

## Why a shell script at all

The work is mostly calling things: `gh`, the host's API through `curl`, `jq` for the answers, `launchd` for a schedule. That is what a shell is for.

It also matters who can check it. The script handles your deploy keys. You can open it, search for the host it talks to, and see how the key gets there.

## What we do without

| Bash 4 and newer | What we write instead |
| --- | --- |
| `declare -A` | a JSON object in `jq`, or a `case` |
| `mapfile` | `while IFS= read -r line` |
| `${x,,}` | `tr '[:upper:]' '[:lower:]'` |
| `wait -n` | `xargs -P` |
| `&>>` | `>> file 2>&1` |

The trap that costs the most time is none of these. Inside `$( … )`, Bash 3.2 can stumble over a `case` pattern: it takes the closing parenthesis for the end of the substitution. The file parses; the error appears only when that line runs.

## A rule nobody checks is a wish

`scripts/check-bash32.py` reads every script that ships and looks for syntax newer than 3.2, the `case` trap included. On a Mac, a second pass parses the files with the real `/bin/bash`. A line behind a version check can opt out with a comment. It runs before every pull request, because the people and agents writing the code mostly have a newer Bash at hand.

## Would we do it again?

For this job, yes. It is the wrong choice when the data structures are the hard part; ours sit in JSON, and `jq` carries them. The parts that need a real language have one: the app is Swift, the MCP server is JavaScript, and the checks are Python.
