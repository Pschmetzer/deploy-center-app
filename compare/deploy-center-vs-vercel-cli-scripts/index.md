<!-- https://deploycenter.app/compare/deploy-center-vs-vercel-cli-scripts/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy Center or your own scripts around the Vercel CLI

For one or two projects a script around `vercel deploy --prod` is enough and has no extra tool to learn. With many projects or several hosts you start writing the parts around it: what is waiting, in which order, whether CI is green, and how to go back. Deploy Center is those parts, and it uses the Vercel API and CLI underneath.

## Side by side

|  | Your own Vercel CLI script | Deploy Center |
| --- | --- | --- |
| Deploy one project | `vercel deploy --prod` in its folder | `deploys deploy web`, from anywhere |
| Deploy many | a loop over folders you keep up to date | `deploys deploy-changed --yes`: only projects with waiting commits |
| See what waits | compare the live commit with the branch yourself | `deploys changed` |
| Stop builds on push | an API call per project, and a note of its repository | `deploys vercel autodeploy-off --all`, remembers the repository |
| Go back | `vercel rollback` | `deploys vercel rollback web`; `deploys verify` can do it when the site answers with errors |
| Wait for CI | a query you write | `--when-green` |
| Other hosts | another script per host | the same commands |
| A record | what you log | a journal of every deploy started here |
| What you maintain | your script | updates of one tool |

## When a script is the better choice

- One project, one person, one host.
- You need a step no tool has, for example building on your machine and uploading with `--prebuilt`.
- The script already runs in a pipeline that your team reviews.

## When Deploy Center is

- Several projects share repositories, and nobody knows which of them are behind.
- Agents or colleagues push often, and production should go live once a day.
- You also use Render, Netlify or another host.

## Use both

`deploys` is a command line tool, so a script can call it. `deploys changed --json` gives a script the waiting projects, and [the exit codes are documented](https://deploycenter.app/guides/use-deploys-in-scripts-exit-codes-and-json/).

## Questions

### Does Deploy Center replace the Vercel CLI?

No. It uses its login, or a token you save. Everything else the Vercel CLI does stays there.

### Is it Mac only?

The app is. The `deploys` command also runs on Linux, in WSL and in CI.

### Can I leave again?

Yes. `deploys vercel autodeploy-on --all` connects the projects it disconnected, and your scripts keep working the whole time.
