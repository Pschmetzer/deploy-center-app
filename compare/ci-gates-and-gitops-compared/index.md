<!-- https://deploycenter.app/compare/ci-gates-and-gitops-compared/ · 2026-12-30 · made by scripts/build-docs.py -->

# CI approval gates, Argo CD, Flux or Deploy Center

Jenkins, CircleCI and GitLab CI can hold a pipeline until a person lets it continue. Argo CD without automated sync waits for a sync; Flux applies changes by itself until you suspend it. Deploy Center gathers what waits across projects and hosts and starts it on your click.

## Side by side

|  | Jenkins / CircleCI / GitLab CI | Argo CD | Flux | Deploy Center |
| --- | --- | --- | --- | --- |
| Where it waits | In a pipeline: `input` step, `type: approval` job, `when: manual` job | An application is out of sync | Only while suspended | A project has commits that are not live |
| Default | Runs on until you add a gate | Waits unless automated sync is on | Reconciles by itself | Turns push builds off at the host |
| How you release | Approve in the CI's page | `argocd app sync` or the Sync button | `flux resume` | One click, or a command with `--yes` |
| Made for | Any build pipeline | Kubernetes | Kubernetes | Hosted platforms such as Vercel and Render |
| Server to run | Jenkins yes; the others are hosted or self-hosted | In the cluster | In the cluster | None |

## Which to pick

- **Your CI builds and deploys:** use its manual gate.
- **Kubernetes with GitOps:** Argo CD with manual sync, or Flux with suspend for the times you want to hold.
- **Hosted platforms that build on push:** Deploy Center. It also knows Argo CD applications as an opt-in host.

**A gate holds only what goes through it.** If a host also builds from the same push, that build does not wait for your CI.

## Questions

### Does Deploy Center replace a CI system?

No. It runs no builds or tests. It decides when a host builds, and it can wait for green checks.

### How does it work with Argo CD?

Enable the argocd provider. Turning auto-deploy off removes the application's automated sync policy, and on puts it back.

### Does Flux have a manual gate?

Not as a default. You suspend a Kustomization or HelmRelease and resume it when you want the change applied.
