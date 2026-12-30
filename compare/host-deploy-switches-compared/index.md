<!-- https://deploycenter.app/compare/host-deploy-switches-compared/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy hooks, build hooks, direct upload, approvals or Deploy Center

A deploy hook or build hook is a secret URL that starts a build and checks nothing. Cloudflare direct upload moves the build to your machine or your CI. GitHub environment reviewers hold one workflow job until someone approves. Deploy Center shows what waits in all your projects and deploys on your click.

## Side by side

|  | Vercel Deploy Hook / Netlify build hook | Cloudflare Pages direct upload | GitHub environment with reviewers | Deploy Center |
| --- | --- | --- | --- | --- |
| What starts a deploy | Anyone who POSTs to the URL | Your command: `wrangler pages deploy` | A workflow, then an approval | Your click, or a command with `--yes` |
| Who builds | The host | You or your CI | Your workflow | The host |
| Shows what is waiting | No | No | The waiting run | Commits and pull requests per project |
| Several hosts at once | One URL per project | Cloudflare only | Only what your workflow calls | Yes |
| Secret to guard | The hook URL | An API token | Repository secrets | API keys in the keychain |

## Which to pick

- **One project and a script:** a hook is the smallest way. Treat the URL like a password.
- **You already build in CI:** direct upload keeps the host from building at all.
- **A team that needs a named approval:** environment reviewers. For private repositories this depends on your GitHub plan, so check GitHub's documentation.
- **Many projects on several hosts:** Deploy Center, which can also call hooks for hosts it has no API for.

**Turn push builds off where you deploy by hand.** A hook or an approval does not stop the host from building on every push by itself.

## Questions

### Does a deploy hook turn off auto-deploy?

No. A hook only adds a way to start a build. Switch push builds off at the host as well.

### Can Deploy Center use a deploy hook?

Yes. A deploy hook is one of the hosts it supports, for hosts without their own API support.

### Does a GitHub approval work without GitHub Actions?

No. Environment reviewers hold a job of a workflow. A build that the host starts from a push does not wait for it.
