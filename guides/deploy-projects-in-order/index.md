<!-- https://deploycenter.app/guides/deploy-projects-in-order/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy projects in order: the API first, then the frontend

`deploys pairs` reads the deploy journal and names the projects that are often deployed within a few minutes of each other. `deploys group add` saves them as an ordered group, and `deploys group run <name> --yes` deploys the members one after the other: each is waited for until it is live, and the run stops at the first failure. Without `--yes` (or a "y" on a terminal) it only shows the order and starts nothing.

## 1. Which projects go together

```
deploys pairs                        # the last 90 days, within 10 minutes, 3 times or more
deploys pairs --within 30m --min 5
```

The answer (made-up names):

```
Projects deployed together in the last 90 days (within 10 minutes, 3 times or more)
  shop-api + shop-web  14 times together (93% of the rounds of the rarer one)
  docs-web + shop-web  4 times together (40% of the rounds of the rarer one)
  Deploy them in an order: deploys group add <name> shop-api shop-web
```

Deploys that follow each other with gaps of at most `--within` form one round. "Together" is how many rounds of the rarer of the two had the other one too; 100% means never one without the other.

## 2. Save the order and run it

```
deploys group add shop shop-api shop-web    # first the API, then the frontend
deploys group list
deploys group run shop                     # shows the order and starts nothing
deploys group run shop --yes               # starts them one after the other
deploys group remove shop
```

```
Group shop, in this order:
  1. shop-api
  2. shop-web
[1/2] shop-api
...
[2/2] shop-web
...
Group shop is live.
```

When a member does not go live, the rest of the group is not started and the command says which one stopped it. `--preview` deploys every member as a preview instead.

## 3. Deploy window and locks

The deploy window and project locks are asked for the whole group before the first member starts, so a closed window or a locked member cannot stop a group halfway. To deploy anyway, `--force "why"` gives a reason that goes into the journal: see [a deploy freeze for Friday afternoon](https://deploycenter.app/guides/deploy-freeze-friday/).

## 4. Groups for the whole team

A `deploys group` lives in `groups.json` of your own config folder. A group the whole team shares goes into the shared config, and `deploys deploy group:<name>` starts it:

```
{
  "groups": { "shop": ["shop-api", "shop-web"] }
}
```

See [team mode](https://deploycenter.app/docs/team/). For deploys that wait for each other in a line instead, see [the deploy queue](https://deploycenter.app/guides/deploy-queue/).

## Questions

### Does pairs create a group?

No. It reads the journal and suggests the command. You decide which projects go in a group and in which order.

### What if the second project fails?

The first one stays live; nothing is rolled back on its own. Roll it back by hand if the two only work together: [roll back a deployment](https://deploycenter.app/guides/roll-back-vercel-render-deployment/).

### Can a group mix hosts?

Yes. Each member is a project on any host that is on, for example an API on Render and a frontend on Vercel.
