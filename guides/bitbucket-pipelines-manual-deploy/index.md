<!-- https://deploycenter.app/guides/bitbucket-pipelines-manual-deploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to make the deploy step manual in Bitbucket Pipelines

Add `trigger: manual` to the deploy step in `bitbucket-pipelines.yml`. The steps before it run on every push; the deploy waits until someone with write access starts it in the Pipelines page.

## The pipeline

```
pipelines:
  branches:
    main:
      - step:
          name: Build
          script:
            - npm run build
          artifacts:
            - dist/**
      - step:
          name: Deploy
          trigger: manual
          script:
            - ./deploy.sh
```

## The rules of a manual step

- The first step of a pipeline cannot be manual. Keep a build or test step before it.
- Manual steps run in their order, and only after the step before succeeded.
- Only users with write access to the repository can start one, in the Pipelines web interface.

To make a whole pipeline manual, use a [custom pipeline](https://support.atlassian.com/bitbucket-cloud/docs/pipeline-start-conditions/) instead.

If your host also builds from the repository on its own, turn that off there too. Otherwise a push still ships.

**Trade-offs.** Unstarted deploy steps collect. Start the newest one, not an older run, or you deploy an old state.

## Turn it back on

Remove the line `trigger: manual`.

## Questions

### Do tests still run on every push?

Yes. Only the step with the manual trigger waits.

### Can a stage be manual too?

Yes. Bitbucket allows `trigger: manual` on a stage.

### Who can start the deploy?

Anyone with write access to the repository.
