<!-- https://deploycenter.app/guides/common-build-errors-and-what-fixes-them/ · 2026-12-30 · made by scripts/build-docs.py -->

# Common build errors and what usually fixes them

Most failed builds have one of a few causes: an outdated lockfile, too little memory, the wrong Node version, a missing environment variable or a module that is not there. Find the line in the table, then run the command next to it. Deploy Center recognises these lines in a build log and shows the hint above it.

## Installing packages

| In the log | What it means | What helps |
| --- | --- | --- |
| `ERR_PNPM_OUTDATED_LOCKFILE`, `npm ci can only install` | `package.json` and the lockfile disagree | install locally, commit the lockfile |
| `ERESOLVE unable to resolve dependency tree` | two packages want versions that do not fit | update the one that lags, or `npm install --legacy-peer-deps` |
| `401 Unauthorized`, `403 Forbidden` | a private package or API refused the build's token | renew the token and update it at the host |
| `ECONNRESET`, `ETIMEDOUT` | a download was cut off | build again; it is usually short |
| `429 Too Many Requests` | the registry limits requests | build again in a few minutes, or use a token |
| `gyp ERR!` | a native module could not be compiled | a version with prebuilt binaries, or another Node version |

## Building

| In the log | What it means | What helps |
| --- | --- | --- |
| `JavaScript heap out of memory`, `exit code 137` | the build ran out of memory | `NODE_OPTIONS=--max-old-space-size=4096`, or smaller steps |
| `The engine "node" is incompatible` | the Node version does not fit | set `engines.node` in `package.json` |
| `Cannot find module`, `Module not found` | an import points to nothing | check upper and lower case: macOS ignores it, the build machine does not |
| `error TS2…`, `Type error:` | a TypeScript error | `npx tsc --noEmit` locally |
| `Failed to collect page data` | Next.js failed while preparing a page | mark the page as dynamic, or fix what it reads |
| `@prisma/client did not initialize` | the Prisma client was not generated | `npx prisma generate` as part of the build |
| `ERR_OSSL_EVP_UNSUPPORTED` | an old webpack meets OpenSSL 3 | update the build tool |
| `ENOSPC` | the build machine's disk is full | clear the build cache at the host |

## Starting

| In the log | What it means | What helps |
| --- | --- | --- |
| `No open ports detected` (Render) | the app does not listen where Render looks | listen on `0.0.0.0` and the port in `PORT` |
| `Health check failed` | the new version did not answer in time | check that the path exists and returns 200 |
| `Exited with status 1` | the app stopped right after its start | the lines above it say why; often a missing variable |

## Let the app find the line

In Deploy Center, open the log of a failed build. When it knows the error, the hint stands above the log with a button to copy the command. When several projects failed for the same reason, they are grouped. The check runs on your Mac; no log is sent anywhere for it.

An error only you have: choose **Remember as pattern …**, enter the text from the log, what it means and the command. The next log with that text shows your own note.

In the terminal, `deploys logs <project>` prints the log. It only reads.

## Questions

### The build works on my Mac. Why does it fail at the host?

Most often a file name with different upper and lower case, a package that is installed on your Mac but not in `package.json`, a variable that exists only in your `.env`, or another Node version.

### Is it worth building again without a change?

Only for a cut-off download, a rate limit or an outage of the host. All other errors in the tables come back with the same commit.

### Which line of a long log matters?

The first error, not the last. What follows is often a consequence. The app has a button that jumps to it.
