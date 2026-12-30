<!-- https://deploycenter.app/guides/vercel-build-machines-and-what-they-cost/ · 2026-12-30 · made by scripts/build-docs.py -->

# Which Vercel build machine costs what

Vercel bills builds on paid teams by CPU minute, which is build minutes times the machine's vCPUs. A bigger machine builds faster but uses more CPU minutes per minute, so a faster build can cost more.

## The machines

| Type | vCPUs | Memory (GB) |
| --- | --- | --- |
| Basic | 2 | 8 |
| Standard | 4 | 8 |
| Enhanced | 8 | 16 |
| Turbo | 30 | 60 |
| Elastic | 4 to 30 | 8 to 60 |

Vercel's documentation names $0.0035 per CPU minute for Basic on paid teams, and Elastic starting at the same rate. Check the [pricing page](https://vercel.com/docs/pricing#builds) for your plan and the current rates.

## Why faster can cost more

Vercel's own example: three billable minutes on Standard are 12 CPU minutes (3 × 4). The same build in 90 seconds on Enhanced is rounded up to two minutes and billed as 16 CPU minutes (2 × 8).

## Check what you use

```
vercel inspect <deployment url>
```

With CLI 59.23.1 or later it shows the billable duration and CPU minutes. Choose the machine under **Settings → Build and Deployment**, for the team or for one project; this needs [Pro or Enterprise and the owner role](https://vercel.com/docs/builds/managing-builds), and Hobby always uses Basic.

**Trade-offs.** A small machine is cheaper per minute and slower. A build that runs out of memory ships nothing.

## Go back

Select the earlier machine type in the same setting.

## Questions

### Which machine is the default?

Vercel says Elastic is the default for new teams.

### Is build time rounded?

Yes, the billable duration is rounded up to the next whole minute.

### What lowers the bill most simply?

Building less often. Turn auto-deploy off and deploy when you mean to.
