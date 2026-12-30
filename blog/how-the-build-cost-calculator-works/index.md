<!-- https://deploycenter.app/blog/how-the-build-cost-calculator-works/ · 2026-12-30 · made by scripts/build-docs.py -->

# How the build cost calculator works, line by line

The calculator multiplies projects, pushes a day, cost per build and working days for auto-deploy, and does the same with your deploys by hand. The difference is the saving. It is an estimate with stated limits, and it runs in your browser.

## The formula

```
auto-deploy  = projects × pushes × cost per build × working days
by hand      = projects × min(deploys, pushes) × cost per build × working days
saving       = auto-deploy − by hand
```

The `min` matters: you cannot deploy by hand more often than you push, so setting deploys above pushes does not make the hand-deploy line grow past the other.

## Each slider

- **Projects connected to Git.** One build per project per push. Several projects on one repository count separately.
- **Pushes per project per working day.** Count pushes, not commits. Agents push often.
- **Average cost per build**, in cents. Take last month's build cost and divide by the builds in the same period.
- **Deploys by hand** per project per day.
- **Working days**, 22 to start; weekend pushes add to the first line.

## What it leaves out

Previews count only if you include them in the pushes. Included build minutes in a plan are not subtracted, so the result is an upper bound. Function, image and bandwidth costs do not change when you deploy less. And `deploys simulate` counts real pushes scaled to 30 days instead of an assumed 22 working days, so the two numbers can differ.

## Share and embed

Your numbers and settings are in the address, so a copied link shows the same result, and nothing leaves your browser. The page also has an embed snippet, and `?p=12&u=8&c=6&d=1&w=22` starts it with your own numbers.

## Questions

### Is my input sent anywhere?

No. It stays in the page. The share link contains only the numbers and settings you chose on the page.

### Why does my real bill differ?

Included allowance, previews, failed builds and non-build costs. The calculator names these limits on its page.

### Can I use it for Render or Netlify?

The formula is host-neutral if you enter your own cost per build. The example scenarios and the "cost per build" help text are written for Vercel and Render.
