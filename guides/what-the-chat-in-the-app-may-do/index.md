<!-- https://deploycenter.app/guides/what-the-chat-in-the-app-may-do/ · 2026-12-30 · made by scripts/build-docs.py -->

# What the chat in the Deploy Center app may do without asking you

A chat that runs commands raises one question: can it change production on its own? It reads and hands out tasks by itself; for everything else a card shows the exact command and waits for you.

Open it with **Windows → Chat** in the main window. It needs the Claude Code CLI and a saved Claude account.

## What it does by itself

- Reads the state of your projects, for example `deploys status`, `changed`, `why` and `logs`.
- Reads pull requests and issues on GitHub.
- Hands tasks to Claude Code sessions in the cloud and takes them back. This uses your Claude quota.

## What waits for you

For every other command or file a card shows exactly what would run. **Allow** runs it once, **Always allow** remembers this very command or reading in this project, **Decline** runs nothing. The app decides this by the words in the command, from a fixed list: one with a word such as `deploy`, `merge`, `push`, `delete`, `send`, `bash`, `python` or `node` has no **Always allow** and asks every time. The list cannot name every program or script: `npm run build` or `php task.php` can be remembered, although what they run may change. Files with keys are refused without a question.

A command inside a script does not show on the card, so read what you allow.

## Where a merge can still go live

The sessions are told to open pull requests and never to deploy or merge. Where auto-deploy is still on, or the pull request watcher you turned on merges a pull request, a merge can reach production without you. Turn auto-deploy off where that matters.

## Questions

### Can the chat deploy without my click?

No. A command that goes live is shown on a card every time, and there is no way to allow it for good.

### Does the chat cost something?

It answers and starts sessions on your own Claude account, so it uses your quota.

### How do I stop it from remembering an answer?

The Model menu lists what you allowed for good under **Always allowed**. A click there makes the chat ask again.
