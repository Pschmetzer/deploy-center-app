<!-- https://deploycenter.app/guides/vercel-spend-management-budget-and-pause/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to set a Vercel budget, and what happens when it is reached

A budget in Vercel Spend Management does not stop usage on its own. To stop further build and production usage, turn on **Pause production deployments** on a team or project budget; your sites are then unavailable until you resume them. Storage, AI Gateway and existing previews [can still cost money](https://vercel.com/docs/spend-management).

Vercel offers Spend Management to Pro teams and to Enterprise teams on the Flexible Commitment plan. A budget is an amount in USD per billing cycle.

## 1. Set a budget

1. Open **Spend Management** in your team.
2. Add a budget for the team or for one project.
3. Choose the amount.

## 2. Decide whether to pause

Turn on **Pause production deployments** and confirm. A team budget pauses every project of the team, a project budget only that one. Product and organization budgets cannot pause.

While paused, websites, APIs and functions are unavailable to visitors.

## 3. Leave room for the delay

Vercel checks spend every few minutes, not continuously. Pausing can happen some minutes after the amount is reached, so set it below what you are really willing to pay.

**Trade-offs.** Pausing limits the bill and takes your site down. A notification alone keeps the site up and the meter running.

## Turn it back on

Resume each paused project by hand, on the Spend Management page or in the dashboard. Raising the budget does not resume projects by itself.

## Questions

### Does a budget lower build costs?

No. It watches them. Fewer builds or smaller machines lower them.

### Does Deploy Center set this budget?

Only the amount: `deploys vercel-budget --set <dollars>` asks first. It cannot turn on pausing; do that in Vercel.

### Does AI Gateway usage count?

On Pro it does not count toward these budgets. AI Gateway has its own budgets.
