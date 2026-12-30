<!-- https://deploycenter.app/blog/what-a-preview-build-costs/ · 2026-12-30 · made by scripts/build-docs.py -->

# What a preview build costs, and how to see yours

A preview is a full build, not a cheap copy. Each push to a branch with an open pull request builds one, and every connected project builds its own. List what exists first, then decide which ones a person will open.

## A preview costs what a production build costs

The host builds the same code with the same steps, so a preview takes about as long as a production build. The difference is only who looks at it. A production build serves visitors; a preview serves a reviewer, and if there is none, it serves nobody. One exception: on Netlify's credit-based plans deploy previews cost 0 credits to build.

## See what exists

```
deploys vercel previews web
deploys env-diff web
```

`previews` lists the newest preview per pull request with its URL (Vercel, Netlify and Cloudflare Pages; it only reads). `env-diff` prints the variable names that exist in production but not in preview, and the other way round, never the values. A preview with a missing variable fails or looks wrong, which wastes the build and the review.

## Why the estimate leaves them out

`deploys simulate` counts pushes to the deploy branch, so previews are not in its number. The [calculator](https://deploycenter.app/vercel-build-cost-calculator/) includes them if you count them in the pushes slider: pushes to any branch build a preview on Vercel. For a real number, read last month's build cost on your usage page and divide it by the builds in the Deployments list.

## When a preview is worth it

When someone opens it: a pull request from a person who asks for review, a visual change, a risky one. For the rest see [Previews are for people](https://deploycenter.app/blog/previews-are-for-people/). To build one on purpose use `deploys deploy <project> --preview` on a host that has previews.

## Questions

### Is a preview cheaper than production?

Not by design. It builds the same code, so plan for similar minutes.

### Can I start a preview from the terminal?

Yes, where the host has previews: `deploys deploy <project> --preview` for Vercel, Cloudflare Pages and AWS Amplify.

### Does env-diff show secrets?

No. It prints names only, never values.
