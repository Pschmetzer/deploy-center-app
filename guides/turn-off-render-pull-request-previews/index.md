<!-- https://deploycenter.app/guides/turn-off-render-pull-request-previews/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to turn off pull request previews on Render

Open the service's **Previews** page and set **Pull Request Previews** to **Manual**. Render then creates no preview on its own, only for a pull request you mark with the label `render-preview` or `[render preview]` in its title.

This is about the previews of one Git-backed service. Preview environments from a [Blueprint](https://deploycenter.app/docs/glossary/#blueprint) are a separate setting.

## 1. In the dashboard

1. Open the service in the Render Dashboard.
2. Open its **Previews** page.
3. Under **Pull Request Previews**, click **Edit**.
4. Select **Manual** and click **Save**.

## 2. In render.yaml

The [Blueprint reference](https://render.com/docs/blueprint-spec) has a `previews` field per service. Its `generation` is `manual` or `automatic`. If you leave it out, pull request previews are off for that service. The top-level `previews.generation` is for preview environments and does not change single service previews.

## 3. Skip one preview

With **Automatic**, you can still skip single pull requests: add the label `render-preview-skip`, or put `[skip preview]` in the pull request title. `[skip render]` in the title also skips the auto-deploy after the merge.

**Trade-offs.** Nobody sees a change on a live URL before the merge unless someone asks for a preview. Render bills a preview instance at the rate of the base service, prorated by the second.

## Turn them back on

Set **Pull Request Previews** to **Automatic**, or set `generation: automatic` in `render.yaml`.

## Questions

### Does this also stop auto-deploy?

No. Auto-deploy of the linked branch is its own setting.

### Where is the phrase read from?

From the pull request title, not from the commit message.

### Are previews of a free static site billed?

No. Render's documentation says previews of a free static site are free too.
